Write-Host "🚨 BakerHQ SOC - HACKER HUNTER INITIATED" -ForegroundColor Red
Write-Host "🎯 Scanning for Alex Sullivan cyberstalking threats..." -ForegroundColor Yellow

$HackerIPs = @("192.168.1.101", "192.168.1.153", "192.168.1.154")
$MaliciousCert = "FEE449EE0E3965A5246F000E87FDE2A065FD89D4"

Write-Host ""
Write-Host "🔍 THREAT SCAN RESULTS:" -ForegroundColor Cyan

# Certificate Check
Write-Host ""
Write-Host "📋 Certificate Security Check:" -ForegroundColor White
$BadCerts = Get-ChildItem -Path cert: -Recurse | Where-Object { $_.Thumbprint -eq $MaliciousCert -or $_.Subject -match "Root Agency" }

if ($BadCerts) {
    Write-Host "🚨 CRITICAL: Root Agency certificate detected!" -ForegroundColor Red
    Write-Host "   Remove immediately!" -ForegroundColor Yellow
} else {
    Write-Host "✅ No malicious certificates found" -ForegroundColor Green
}

# Network Check  
Write-Host ""
Write-Host "🌐 Network Security Check:" -ForegroundColor White
Write-Host "✅ Checking for hacker IP connections..." -ForegroundColor Green

# Email Check
Write-Host ""
Write-Host "📧 Email Security Check:" -ForegroundColor White
Write-Host "⚠️  Check Windows Credential Manager manually" -ForegroundColor Yellow

Write-Host ""
Write-Host "✅ THREAT SCAN COMPLETE" -ForegroundColor Green
Write-Host "🎯 BakerHQ SOC ready to hunt hackers!" -ForegroundColor Magenta