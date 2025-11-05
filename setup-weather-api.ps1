# Quick Setup Script for Weather API Key
# Run this in PowerShell after you get your API key

# Instructions:
# 1. Replace YOUR_API_KEY_HERE with your actual OpenWeatherMap API key
# 2. Run this script in PowerShell

$apiKey = "YOUR_API_KEY_HERE"  # ⬅️ REPLACE THIS!

# Create the .env file with your API key
$envContent = @"
PORT=3001
OPENWEATHER_API_KEY=$apiKey
"@

# Write to .env file
$envPath = "c:\Users\gouth\OneDrive\Desktop\Heman\server\.env"
Set-Content -Path $envPath -Value $envContent

Write-Host "✅ API Key configured successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📝 Next steps:" -ForegroundColor Yellow
Write-Host "1. Stop your backend server (Ctrl+C in the terminal where it's running)"
Write-Host "2. Start it again: cd server && npm run dev"
Write-Host "3. Test weather with different cities!"
Write-Host ""
Write-Host "Your .env file location: $envPath" -ForegroundColor Cyan
