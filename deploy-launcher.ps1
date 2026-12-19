# deploy-launcher.ps1
# Warner & Woods Background Deployment Launcher
# Compatible with Windows PowerShell 5.1

param(
    [string]$WorkingDirectory = "H:\Development\warnerandwoods"
)

$ErrorActionPreference = "Stop"

$workerScript = Join-Path $WorkingDirectory "deploy-worker.ps1"
$deploymentScript = Join-Path $WorkingDirectory "deploy.ps1"
$statusFile = Join-Path $WorkingDirectory "deploy-status.json"

try {
    Write-Host ""
    Write-Host "=== Warner & Woods Deployment Launcher ===" -ForegroundColor Cyan

    # Verify working directory.
    if (!(Test-Path -LiteralPath $WorkingDirectory -PathType Container)) {
        throw "Working directory not found: $WorkingDirectory"
    }

    # Verify worker script.
    if (!(Test-Path -LiteralPath $workerScript -PathType Leaf)) {
        throw "Deployment worker not found: $workerScript"
    }

    # Verify original deployment script.
    if (!(Test-Path -LiteralPath $deploymentScript -PathType Leaf)) {
        throw "Deployment script not found: $deploymentScript"
    }

    # Check recorded deployment status.
    if (Test-Path -LiteralPath $statusFile) {

        try {
            $status = Get-Content -LiteralPath $statusFile -Raw |
                ConvertFrom-Json
        }
        catch {
            throw "Cannot read deployment status. Investigate before retrying."
        }

        if ($status.status -eq "Running") {

            if (!$status.processId) {
                throw "Running deployment has no recorded process ID."
            }

            $existingProcess = Get-CimInstance `
                -ClassName Win32_Process `
                -Filter "ProcessId = $($status.processId)"

            if ($existingProcess) {

                if ($existingProcess.CommandLine -like "*deploy-worker.ps1*") {
                    Write-Host "A deployment is already running." -ForegroundColor Yellow
                    Write-Host "Worker PID: $($status.processId)"
                    exit 2
                }
            }

            # Do not automatically replace an interrupted deployment.
            Write-Warning "Previous deployment may have been interrupted."
            Write-Warning "Check deployment logs before starting another."
            exit 3
        }

        if ($status.status -notin @("Succeeded", "Failed")) {
            throw "Previous status is unresolved: $($status.status)"
        }
    }

    # Check for worker processes not yet recorded in status file.
    $workers = Get-CimInstance -ClassName Win32_Process |
        Where-Object {
            $_.CommandLine -and
            $_.Name -in @("powershell.exe", "pwsh.exe") -and
            $_.CommandLine -like "*deploy-worker.ps1*"
        }

    if ($workers) {
        Write-Warning "An existing deployment worker was detected."
        Write-Warning "Deployment will not be started."
        exit 2
    }

    Write-Host "Working directory: $WorkingDirectory"
    Write-Host "Starting background worker..."

    # Build command-line arguments.
    $arguments = @(
        "-NoProfile"
        "-NonInteractive"
        "-ExecutionPolicy Bypass"
        "-File"
        "`"$workerScript`""
        "-WorkingDirectory"
        "`"$WorkingDirectory`""
    )

    # Start worker without waiting.
    $process = Start-Process `
        -FilePath "powershell.exe" `
        -ArgumentList $arguments `
        -WorkingDirectory $WorkingDirectory `
        -WindowStyle Hidden `
        -PassThru

    if ($null -eq $process) {
        throw "PowerShell failed to launch the deployment worker."
    }

    Write-Host ""
    Write-Host "Background worker launched." -ForegroundColor Green
    Write-Host "Worker PID: $($process.Id)"
    Write-Host "Status file: $statusFile"

    Write-Host ""
    Write-Host "Launch completed."
    Write-Host "Deployment success has NOT yet been verified."
    Write-Host "Run deploy-status.ps1 to check progress."

    exit 0
}
catch {
    Write-Host ""
    Write-Host "Deployment launcher failed." -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red

    exit 1
}