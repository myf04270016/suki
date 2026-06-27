$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$ApiDir = Join-Path $Root "services/api"

$BundledPython = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"
$Python = if (Test-Path $BundledPython) { $BundledPython } else { "python" }

# Some Windows shells expose both Path and PATH. Normalizing here avoids
# Start-Process failures in environments that treat keys case-insensitively.
$ExistingPath = [System.Environment]::GetEnvironmentVariable("Path", "Process")
if ([string]::IsNullOrWhiteSpace($ExistingPath)) {
  $ExistingPath = "C:\Windows\System32;C:\Windows;C:\Windows\System32\WindowsPowerShell\v1.0"
}

[System.Environment]::SetEnvironmentVariable("PATH", $null, "Process")
[System.Environment]::SetEnvironmentVariable("Path", $ExistingPath, "Process")

Start-Process powershell.exe `
  -ArgumentList @("-NoProfile", "-NoExit", "-Command", "Set-Location '$ApiDir'; & '$Python' -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000") `
  -WindowStyle Normal

Start-Process powershell.exe `
  -ArgumentList @("-NoProfile", "-NoExit", "-Command", "Set-Location '$Root'; npm --workspace apps/web run dev") `
  -WindowStyle Normal

Write-Host "API: http://127.0.0.1:8000"
Write-Host "Web: http://localhost:3000"
