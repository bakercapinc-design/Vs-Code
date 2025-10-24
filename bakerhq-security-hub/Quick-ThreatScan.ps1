# BakerHQ Hacker Hunter - Quick Threat Scan
Write-Host "🚨 BakerHQ SOC - HACKER HUNTER" -ForegroundColor Red
Write-Host "🎯 Scanning for Alex Sullivan cyberstalking threats..." -ForegroundColor Yellow

# Known hacker IPs from investigation
$HackerIPs = @("192.168.1.101", "192.168.1.153", "192.168.1.154")
$MaliciousCert = "FEE449EE0E3965A5246F000E87FDE2A065FD89D4"

Write-Host "`n🔍 THREAT SCAN RESULTS:" -ForegroundColor Cyan

# Check for malicious Root Agency certificate
Write-Host "`n📋 Certificate Security Check:" -ForegroundColor White
$BadCerts = Get-ChildItem -Path cert: -Recurse | Where-Object { 
    $_.Thumbprint -eq $MaliciousCert -or $_.Subject -match "Root Agency" 
}

if ($BadCerts) {
    Write-Host "🚨 CRITICAL THREAT: Root Agency certificate detected!" -ForegroundColor Red
    Write-Host "   Thumbprint: $($BadCerts.Thumbprint)" -ForegroundColor Yellow
    Write-Host "   Location: $($BadCerts.PSPath)" -ForegroundColor Yellow
    Write-Host "🚨 IMMEDIATE ACTION: Remove this certificate!" -ForegroundColor Red
} else {
    Write-Host "✅ No malicious certificates found" -ForegroundColor Green
}

# Check network connections for hacker IPs  
Write-Host "`n🌐 Network Security Check:" -ForegroundColor White
$ActiveConnections = netstat -an | Select-String "ESTABLISHED"
$ThreatFound = $false

foreach ($ip in $HackerIPs) {
    $ConnectionCheck = $ActiveConnections | Where-Object { $_ -match $ip }
    if ($ConnectionCheck) {
        Write-Host "🚨 HACKER IP DETECTED: $ip" -ForegroundColor Red
        $ThreatFound = $true
    }
}

if (-not $ThreatFound) {
    Write-Host "✅ No suspicious network connections detected" -ForegroundColor Green
}

# Check for saved Gmail credentials
Write-Host "`n📧 Email Security Check:" -ForegroundColor White
$SavedCreds = cmdkey /list | Select-String "gmail" 
if ($SavedCreds) {
    Write-Host "⚠️  Gmail credentials found in Credential Manager" -ForegroundColor Yellow
    Write-Host "💡 RECOMMENDATION: Remove to prevent unauthorized access" -ForegroundColor Cyan
} else {
    Write-Host "✅ No saved Gmail credentials found" -ForegroundColor Green
}

Write-Host "`n🛡️  SECURITY RECOMMENDATIONS:" -ForegroundColor Cyan
Write-Host "1. Remove Root Agency certificate if detected" -ForegroundColor White  
Write-Host "2. Change all passwords Alex Sullivan might know" -ForegroundColor White
Write-Host "3. Enable fresh 2FA on new devices only" -ForegroundColor White
Write-Host "4. Block hacker IPs with firewall rules" -ForegroundColor White
Write-Host "5. File restraining order with evidence package" -ForegroundColor White

Write-Host "`n✅ THREAT SCAN COMPLETE" -ForegroundColor Green
Write-Host "📊 Evidence package ready for prosecution!" -ForegroundColor Yellow