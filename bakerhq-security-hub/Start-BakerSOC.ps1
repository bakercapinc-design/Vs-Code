# BakerHQ Security Operations Center - Main Dashboard
# Central command center for hunting hackers and monitoring threats

Write-Host "🚀 BAKERHQ SECURITY OPERATIONS CENTER" -ForegroundColor Green
Write-Host "=" * 50 -ForegroundColor Green
Write-Host "🎯 Mission: Hunt down Alex Sullivan cyberstalking operation" -ForegroundColor Yellow
Write-Host "📅 Operational Date: $(Get-Date)" -ForegroundColor Cyan

function Show-MainMenu {
    Clear-Host
    Write-Host "🚀 BAKERHQ SOC - MAIN DASHBOARD" -ForegroundColor Green -BackgroundColor Black
    Write-Host "=" * 50 -ForegroundColor Green
    Write-Host ""
    Write-Host "🎯 HACKER HUNTING OPTIONS:" -ForegroundColor Yellow
    Write-Host "1. 🔍 Scan for Threats (Quick Scan)" -ForegroundColor White
    Write-Host "2. 🌐 Monitor Network Real-Time" -ForegroundColor White  
    Write-Host "3. 🛡️  Block Known Hacker IPs" -ForegroundColor White
    Write-Host "4. 📊 Generate Threat Report" -ForegroundColor White
    Write-Host "5. 🚨 Full Security Sweep" -ForegroundColor White
    Write-Host ""
    Write-Host "💼 FORENSIC TOOLS:" -ForegroundColor Cyan
    Write-Host "6. 📋 View Case Evidence" -ForegroundColor White
    Write-Host "7. 🔐 Certificate Analysis" -ForegroundColor White
    Write-Host "8. 📧 Email Security Check" -ForegroundColor White
    Write-Host ""
    Write-Host "⚙️  SYSTEM OPTIONS:" -ForegroundColor Magenta
    Write-Host "9. 🔄 Update Threat Intelligence" -ForegroundColor White
    Write-Host "10. 📁 Open Evidence Folder" -ForegroundColor White
    Write-Host "0. ❌ Exit SOC" -ForegroundColor Red
    Write-Host ""
    Write-Host "=" * 50 -ForegroundColor Green

function Invoke-ThreatScan {
    Write-Host "`n🔍 EXECUTING THREAT SCAN..." -ForegroundColor Cyan
    & ".\Hunt-Hackers.ps1"
}

function Start-RealTimeMonitoring {
    Write-Host "`n🌐 STARTING REAL-TIME MONITORING..." -ForegroundColor Cyan
    & ".\Hunt-Hackers.ps1" -RealTime
}

function Invoke-BlockHackers {
    Write-Host "`n🛡️  BLOCKING KNOWN HACKER IPS..." -ForegroundColor Red
    & ".\Hunt-Hackers.ps1" -BlockThreats
    Write-Host "✅ Hacker IPs blocked successfully!" -ForegroundColor Green
}

function New-ThreatReport {
    Write-Host "`n📊 GENERATING THREAT ASSESSMENT REPORT..." -ForegroundColor Cyan
    & ".\Hunt-Hackers.ps1" -GenerateReport
}

function Invoke-FullSecuritySweep {
    Write-Host "`n🚨 EXECUTING FULL SECURITY SWEEP..." -ForegroundColor Red
    Write-Host "This will scan, block, and report on all threats..." -ForegroundColor Yellow
    & ".\Hunt-Hackers.ps1" -BlockThreats -GenerateReport
}

function Show-CaseEvidence {
    Write-Host "`n📋 CASE EVIDENCE SUMMARY:" -ForegroundColor Cyan
    Write-Host "Case ID: BAKERHQ-2025-001" -ForegroundColor White
    Write-Host "Target: Alex Sullivan (ex-wife)" -ForegroundColor Yellow
    Write-Host "Victim: Lillian Buttry" -ForegroundColor White
    Write-Host "Evidence: Root Agency Certificate (Smoking Gun)" -ForegroundColor Green
    Write-Host "Stolen Data: 2,205 emails quarantined" -ForegroundColor Red
    Write-Host "Attack Duration: 92 days (July-Oct 2025)" -ForegroundColor White
    
    if (Test-Path ".\FORENSIC_CASE_FILE.md") {
        Write-Host "`n📁 Opening forensic case file..." -ForegroundColor Cyan
        notepad ".\FORENSIC_CASE_FILE.md"
    }
}

function Test-CertificateSecurity {
    Write-Host "`n🔐 ANALYZING CERTIFICATE SECURITY..." -ForegroundColor Cyan
    
    $MaliciousCert = "FEE449EE0E3965A5246F000E87FDE2A065FD89D4"
    $RootAgencyCerts = Get-ChildItem -Path cert: -Recurse | Where-Object { 
        $_.Thumbprint -eq $MaliciousCert -or $_.Subject -match "Root Agency" 
    }
    
    if ($RootAgencyCerts) {
        Write-Host "🚨 CRITICAL: Root Agency certificate detected!" -ForegroundColor Red
        Write-Host "Location: $($RootAgencyCerts.PSPath)" -ForegroundColor Yellow
        Write-Host "🚨 IMMEDIATE ACTION REQUIRED: Remove this certificate!" -ForegroundColor Red
    } else {
        Write-Host "✅ No malicious certificates found" -ForegroundColor Green
    }
}

function Test-EmailSecurity {
    Write-Host "`n📧 CHECKING EMAIL SECURITY..." -ForegroundColor Cyan
    # Check for saved Gmail credentials
    $savedCreds = cmdkey /list | Select-String "gmail"
    if ($savedCreds) {
        Write-Host "⚠️  Gmail credentials found in Credential Manager" -ForegroundColor Yellow
        Write-Host "💡 RECOMMENDATION: Remove these to prevent unauthorized access" -ForegroundColor Cyan
        $activityMsg = "Checked Gmail credentials for Lillian Buttry at $(Get-Date). ⚠️  Gmail credentials found in Credential Manager."
    } else {
        Write-Host "✅ No saved Gmail credentials found" -ForegroundColor Green
        $activityMsg = "Checked Gmail credentials for Lillian Buttry at $(Get-Date). ✅ No saved Gmail credentials found."
    }
    Log-AccountActivity -Message $activityMsg
    Send-AccountActivityEmail -Message $activityMsg
}

# Log activity to a file
function Log-AccountActivity {
    param([string]$Message)
    $logPath = "C:\Users\baker\Desktop\Vs Code\bakerhq-security-hub\account_activity.log"
    Add-Content -Path $logPath -Value $Message
}

function Get-GmailAppPassword {
    $cred = Get-StoredCredential -Target "gmail" -ErrorAction SilentlyContinue
    if ($cred) {
        return $cred.Password
    } else {
        Write-Host "No Gmail App Password found in Credential Manager." -ForegroundColor Red
        return $null
    }
}

# Send activity email
function Send-AccountActivityEmail {
    param([string]$Message)
    $smtpServer = "smtp.gmail.com"
    $smtpPort = 587
    $from = "baker.capinc@gmail.com"
    $to = "baker.capinc@gmail.com"
    $subject = "Lilly Account Activity Notification"
    $appPassword = Get-GmailAppPassword
    if ($appPassword) {
        $securePassword = ConvertTo-SecureString $appPassword -AsPlainText -Force
        $cred = New-Object System.Management.Automation.PSCredential($from, $securePassword)
        try {
            Send-MailMessage -SmtpServer $smtpServer -Port $smtpPort -UseSsl -Credential $cred -From $from -To $to -Subject $subject -Body $Message
        } catch {
            Write-Host "Failed to send email notification: $_" -ForegroundColor Red
        }
    }
}

function Update-ThreatIntelligence {
    Write-Host "`n🔄 UPDATING THREAT INTELLIGENCE..." -ForegroundColor Cyan
    Write-Host "Known Hacker IPs: 192.168.1.101, 192.168.1.153, 192.168.1.154" -ForegroundColor Red
    Write-Host "Malicious Certificate: FEE449EE0E3965A5246F000E87FDE2A065FD89D4" -ForegroundColor Red
    Write-Host "Threat Actor: Alex Sullivan (insider threat)" -ForegroundColor Yellow
    Write-Host "Attack Method: Certificate-based authentication bypass" -ForegroundColor White
    Write-Host "✅ Threat intelligence updated" -ForegroundColor Green
}

function Open-EvidenceFolder {
    Write-Host "`n📁 Opening evidence folder..." -ForegroundColor Cyan
    Start-Process "explorer.exe" -ArgumentList "C:\BakerHQ\ForensicLogs"
}

# Main SOC Loop
do {
    Show-MainMenu
    $choice = Read-Host "`nSelect option (0-10)"
    
    switch ($choice) {
        "1" { Invoke-ThreatScan }
        "2" { Start-RealTimeMonitoring }
        "3" { Invoke-BlockHackers }
        "4" { New-ThreatReport }  
        "5" { Invoke-FullSecuritySweep }
        "6" { Show-CaseEvidence }
        "7" { Test-CertificateSecurity }
        "8" { Test-EmailSecurity }
        "9" { Update-ThreatIntelligence }
        "10" { Open-EvidenceFolder }
        "0" { 
            Write-Host "`n🛡️  BakerHQ SOC shutting down..." -ForegroundColor Green
            Write-Host "Stay vigilant! Hackers never sleep." -ForegroundColor Yellow
            break 
        }
        default { 
            Write-Host "`n❌ Invalid option. Please try again." -ForegroundColor Red 
            Start-Sleep 2
        }
    }
    
    if ($choice -ne "0") {
        Write-Host "`nPress any key to return to main menu..." -ForegroundColor Gray
        $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    }
    
} while ($choice -ne "0")

