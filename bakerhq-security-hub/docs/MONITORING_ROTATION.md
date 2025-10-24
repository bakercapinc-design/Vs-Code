# Monitoring and Secret Rotation — Setup & Runbook

This document explains how to configure and verify the Monitor Lilly workflow and the automated secret rotation workflow added to this repository.

## Overview

- Monitor Lilly (/.github/workflows/monitor-lilly.yml): checks the URL stored in the `LILLY_URL` repository secret and creates an issue if the endpoint returns a non-200 response or times out. It runs every 5 minutes and can be run manually.
- Rotate Secrets (/.github/workflows/rotate-secrets.yml + .github/scripts/rotate-secrets.ps1): fetches a rotated secret from a secrets provider (AWS Secrets Manager or HashiCorp Vault) and updates a repository secret using the `gh` CLI authenticated with `ROTATION_PAT`. It runs daily at 02:00 UTC and can be run manually.

## Required repository secrets

Before the workflows will run successfully, add these repository secrets (Repository → Settings → Secrets and variables → Actions):

- `LILLY_URL` — the full URL to monitor (e.g. `https://lilly.example.com`).
- `ROTATION_PAT` — a GitHub Personal Access Token with permissions to write repository secrets (repo or admin:org as appropriate).

Provider-specific secrets (one set required):
- If using AWS Secrets Manager:
  - `AWS_ACCESS_KEY_ID`
  - `AWS_SECRET_ACCESS_KEY`
- If using HashiCorp Vault:
  - `VAULT_ADDR` (e.g. `https://vault.example.com`)
  - `VAULT_TOKEN`

## How to add secrets (quick gh CLI examples)

Run these from your machine after `gh auth login`:

```bash
gh secret set LILLY_URL -b -R C-A-P-Inc/bakerhq-security-hub --body "https://lilly.example.com"
gh secret set ROTATION_PAT -b -R C-A-P-Inc/bakerhq-security-hub --body "<your-pat>"
# If using AWS
gh secret set AWS_ACCESS_KEY_ID -b -R C-A-P-Inc/bakerhq-security-hub --body "<id>"
gh secret set AWS_SECRET_ACCESS_KEY -b -R C-A-P-Inc/bakerhq-security-hub --body "<secret>"
# If using Vault
gh secret set VAULT_ADDR -b -R C-A-P-Inc/bakerhq-security-hub --body "https://vault.example.com"
gh secret set VAULT_TOKEN -b -R C-A-P-Inc/bakerhq-security-hub --body "<token>"
```

## Edit the rotation script (required before first run)

Open `.github/scripts/rotate-secrets.ps1` and update these placeholder variables to match your environment:

- `$SecretName` — the repository secret name you want rotated (e.g., `LILLY_API_KEY`).
- If using AWS: set `$awsSecretId` to the AWS Secrets Manager secret id (for example `prod/lilly/api-key`).
- If using Vault: set `$vaultPath` to the correct Vault path (for example `secret/data/lilly/apikey`) and ensure the JSON path used to extract the secret matches your Vault data shape.

You can edit the file directly in GitHub or create a small PR with the updated values.

## How to test manually

1. Add the required secrets.
2. In GitHub, go to Actions → Workflows → choose `Monitor Lilly` or `Rotate Secrets` → Run workflow → choose `main` → Run workflow.
3. Monitor the run logs for errors. For Monitor Lilly, if the check fails a GitHub issue will be created automatically in this repo.

## Troubleshooting

- gh CLI authentication failures: ensure `ROTATION_PAT` is valid and has the required scopes (repo and secrets write where applicable).
- AWS failures: ensure IAM credentials have `secretsmanager:GetSecretValue` permission for the secret id.
- Vault failures: ensure `VAULT_TOKEN` has permission to read the configured path and that `VAULT_ADDR` is reachable from the runner.
- Action runner network errors: GitHub-hosted runners must be able to reach the LILLY_URL and your secrets provider endpoints.

## Next recommended steps (I can do these for you if you want)
- I can add the repository secrets for you if you provide their values (note: do NOT paste secrets in chat unless you want me to store them in the repo — consider running the gh CLI yourself instead).
- I can open a small PR to update `.github/scripts/rotate-secrets.ps1` with your real secret path and `$SecretName`.
- I can change alerting from GitHub issues to Slack/Teams/Datadog if you provide an integration webhook or instructions.

Copilot suggestion: After adding secrets, run the Rotate Secrets workflow manually once to ensure the script can fetch and set the secret before relying on the scheduled run.
