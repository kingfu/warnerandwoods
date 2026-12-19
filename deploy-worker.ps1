# deploy-worker.ps1
# Warner & Woods Background Deployment Worker
# Compatible with Windows PowerShell 5.1

param(
    [string]$WorkingDirectory = "H:\Development\warnerandwoods"
)

$ErrorActionPreference = "Stop"

$deploymentScript = Join-Path $WorkingDirectory "deploy.ps1"
$statusFile = Join-Path $WorkingDirectory "deploy-status.json"

$runId = [guid]::NewGuid().ToString()
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"

$logFile = Join-Path $WorkingDirectory "deploy-$timestamp.log"
$errorLogFile = Join-Path $WorkingDirectory "deploy-error-$timestamp.log"

$startTime = (Get-Date).ToString("o")
$exitCode = 1
$lockAcquired = $false

# Prevent overlapping deployments.
$mutex = New-Object System.Threading.Mutex(
    $false,
    "Global\WarnerAndWoodsDeployment"
)

function Save-DeploymentStatus {
    param(
        [string]$State,
        [int]$Code,
        [string]$EndTime = "",
        [string]$Message = ""
    )

    $status = @{
        runId = $runId
        status = $State
        processId = $PID
        startTime = $startTime
        endTime = $EndTime
        exitCode = $Code
        logFile = $logFile
        errorLogFile = $errorLogFile
        message = $Message
    }

    $temporaryFile = "$statusFile.$runId.tmp"

    $status |
        ConvertTo-Json -Depth 5 |
        Set-Content -LiteralPath $temporaryFile -Encoding UTF8

    if (Test-Path -LiteralPath $statusFile) {
        [System.IO.File]::Replace(
            $temporaryFile,
            $statusFile,
            "$statusFile.bak"
        )
    }
    else {
        Move-Item -LiteralPath $temporaryFile -Destination $statusFile
    }
}

try {
    # Validate required paths.
    if (!(Test-Path -LiteralPath $WorkingDirectory -PathType Container)) {
        throw "Working directory not found: $WorkingDirectory"
    }

    if (!(Test-Path -LiteralPath $deploymentScript -PathType Leaf)) {
        throw "Deployment script not found: $deploymentScript"
    }

    # Acquire exclusive deployment lock.
    try {
        $lockAcquired = $mutex.WaitOne(0)
    }
    catch [System.Threading.AbandonedMutexException] {
        # Fail safely if a previous owner terminated unexpectedly.
        throw "Previous deployment lock was abandoned. Investigate before retrying."
    }

    if (!$lockAcquired) {
        Write-Host "Another deployment is already running."
        exit 2
    }

    # Record deployment start.
    Save-DeploymentStatus -State "Running" -Code -1 `
        -Message "Deployment in progress"

    Write-Host "Starting Warner & Woods deployment..."
    Write-Host "Worker PID: $PID"

    # Run existing deployment script.
    # This worker waits, but the launcher does not.
    $process = Start-Process `
        -FilePath "powershell.exe" `
        -ArgumentList @(
            "-NoProfile"
            "-NonInteractive"
            "-ExecutionPolicy Bypass"
            "-File"
            "`"$deploymentScript`""
        ) `
        -WorkingDirectory $WorkingDirectory `
        -RedirectStandardOutput $logFile `
        -RedirectStandardError $errorLogFile `
        -PassThru `
        -Wait

    # Capture actual process exit code.
    $exitCode = $process.ExitCode
    $endTime = (Get-Date).ToString("o")

    if ($exitCode -eq 0) {
        Save-DeploymentStatus `
            -State "Succeeded" `
            -Code 0 `
            -EndTime $endTime `
            -Message "Deployment completed successfully"

        Write-Host "Deployment succeeded."
    }
    else {
        Save-DeploymentStatus `
            -State "Failed" `
            -Code $exitCode `
            -EndTime $endTime `
            -Message "Deployment returned exit code $exitCode"

        Write-Host "Deployment failed with exit code $exitCode"
    }
}
catch {
    $exitCode = 1
    $message = $_.Exception.Message

    Write-Host "Deployment error: $message"

    if ($lockAcquired) {
        Save-DeploymentStatus `
            -State "Failed" `
            -Code 1 `
            -EndTime (Get-Date).ToString("o") `
            -Message $message
    }
}
finally {
    if ($lockAcquired) {
        $mutex.ReleaseMutex()
    }

    $mutex.Dispose()
}

exit $exitCode