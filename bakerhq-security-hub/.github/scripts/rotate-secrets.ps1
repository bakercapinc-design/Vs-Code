<#
Robust PowerShell secret rotation script for GitHub Actions.

Behavior:
- Detects provider by environment variables (AWS or Vault) and fetches the rotated secret value.
- Uses the gh CLI (authenticated via ROTATION_PAT in the workflow) to update the repository secret.

Notes / Preconditions:
- Do NOT store secrets in the repository.
- Required repo secrets for the workflow to run: ROTATION_PAT (PAT with repo and secrets write permissions).
- Provider secrets must be configured as repository secrets: AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY for AWS Secrets Manager, or VAULT_ADDR/VAULT_TOKEN for HashiCorp Vault.
- Edit $SecretName and provider-specific identifiers below to match your environment (these are non-secret metadata values).
#>

param()

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$repo = $env:GITHUB_REPOSITORY
if (-not $repo) {
    Write-Error "GITHUB_REPOSITORY is not available in environment. Ensure this script runs in GitHub Actions with GITHUB_REPOSITORY set."
    exit 1
}

# Name of the repository secret to update (non-secret value)
$SecretName = 'LILLY_API_KEY'  # <-- change to the repository secret name you want rotated

Write-Host "Starting rotation for secret: $SecretName in repo $repo"

# Default provider-specific paths (non-secret values) - edit to match your environment
$awsSecretIdDefault = 'prod/lilly/api-key'      # <-- change to your AWS Secrets Manager secret id
$vaultPathDefault   = 'secret/data/lilly/apikey' # <-- change to your Vault path

# Helper: run command and capture output
function Run-Command([string]$cmd) {
    $proc = Start-Process -FilePath pwsh -ArgumentList "-NoProfile","-Command",$cmd -RedirectStandardOutput -NoNewWindow -Wait -PassThru
    return $proc
}

# Fetch secret from AWS Secrets Manager
function Get-SecretFromAws([string]$secretId) {
    if (-not (Get-Command aws -ErrorAction SilentlyContinue)) {
        Write-Error "aws CLI not found on runner. Install/configure AWS CLI in the workflow or run in an environment with aws available."
        return $null
    }
    Write-Host "Fetching secret from AWS Secrets Manager: $secretId"
    $raw = & aws secretsmanager get-secret-value --secret-id $secretId --query SecretString --output text 2>&1
    if ($LASTEXITCODE -ne 0) {
        Write-Error "AWS CLI returned error: $raw"
        return $null
    }
    return $raw
}

# Fetch secret from Vault
function Get-SecretFromVault([string]$vaultAddr, [string]$vaultToken, [string]$vaultPath) {
    if (-not $vaultAddr -or -not $vaultToken) {
        Write-Error "Vault address or token not set"
        return $null
    }
    $url = "$($vaultAddr.TrimEnd('/'))/v1/$vaultPath"
    Write-Host "Fetching secret from Vault: $url"
    $resp = & curl -sS -H "X-Vault-Token: $vaultToken" $url
    if ($LASTEXITCODE -ne 0) {
        Write-Error "curl failed when calling Vault"
        return $null
    }
    try {
        $json = $resp | ConvertFrom-Json
    } catch {
        Write-Error "Failed to parse Vault response as JSON"
        return $null
    }
    # Attempt common JSON paths used by KV v2
    if ($json.data -and $json.data.data) {
        $val = $json.data.data.value
        if (-not $val) {
            # try first property in data.data
            $first = $json.data.data.PSObject.Properties | Select-Object -First 1
            $val = $first.Value
        }
        return $val
    }
    # Fallback: try data.value
    if ($json.data -and $json.data.value) {
        return $json.data.value
    }
    Write-Error "Unexpected Vault response shape; unable to locate secret value"
    return $null
}

# Determine provider and fetch the new secret value
$newValue = $null
if ($env:AWS_ACCESS_KEY_ID -and $env:AWS_SECRET_ACCESS_KEY) {
    $secretId = $env:AWS_SECRET_ID ? $env:AWS_SECRET_ID : $awsSecretIdDefault
    $newValue = Get-SecretFromAws -secretId $secretId
} elseif ($env:VAULT_ADDR -and $env:VAULT_TOKEN) {
    $vaultPath = $env:VAULT_PATH ? $env:VAULT_PATH : $vaultPathDefault
    $newValue = Get-SecretFromVault -vaultAddr $env:VAULT_ADDR -vaultToken $env:VAULT_TOKEN -vaultPath $vaultPath
} else {
    Write-Error "No supported secrets provider detected. Set AWS_* env vars or VAULT_* env vars in the workflow."
    exit 1
}

if (-not $newValue) {
    Write-Error "Failed to retrieve rotated secret value from provider"
    exit 1
}

# Ensure gh CLI is available to update the repository secret
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Error "gh CLI not found on runner. Ensure gh is installed and authenticated (ROTATION_PAT provided in workflow)."
    exit 1
}

Write-Host "Updating repository secret '$SecretName' for $repo via gh..."
try {
    # Use stdin to avoid exposing secrets in process list
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($newValue)
    $stream = [System.IO.MemoryStream]::new($bytes)
    $tempFile = [System.IO.Path]::GetTempFileName()
    [System.IO.File]::WriteAllBytes($tempFile, $bytes)
    # gh secret set accepts -b to read from stdin, but we'll use file to be robust in PowerShell
    gh secret set $SecretName -R $repo -b < $tempFile
    $code = $LASTEXITCODE
    Remove-Item -Path $tempFile -Force -ErrorAction SilentlyContinue
    if ($code -ne 0) {
        Write-Error "gh secret set failed with exit code $code"
        exit 1
    }
} catch {
    Write-Error "Exception while updating secret via gh: $_"
    exit 1
}

Write-Host "Repository secret '$SecretName' updated successfully for $repo"