# deploy-status.ps1
# Warner & Woods Deployment Status Checker
# Read-only deployment monitoring
# Compatible with Windows PowerShell 5.1

param(
    [string]$WorkingDirectory = "H:\Development\warnerandwoods"
)

$ErrorActionPreference = "Stop"

$statusFile = Join-Path $WorkingDirectory "deploy-status.json"

function Show-Status {
    param(
        [string]$State,
        [string]$Message,
        [int]$Code
    )

    Write-Host ""
    Write-Host "=== Warner & Woods Deployment Status ===" -ForegroundColor Cyan

    switch ($State) {
        "Running" {
            Write-Host "Status: RUNNING" -ForegroundColor Yellow
        }
        "Succeeded" {
            Write-Host "Status: SUCCEEDED" -ForegroundColor Green
        }
        "Failed" {
            Write-Host "Status: FAILED" -ForegroundColor Red
        }
        "Interrupted" {
            Write-Host "Status: INTERRUPTED" -ForegroundColor Red
        }
        default {
            Write-Host "Status: UNKNOWN" -ForegroundColor Yellow
        }
    }

    Write-Host "Details: $Message"
    Write-Host ""

    exit $Code
}

# Verify working directory
if (!(Test-Path -LiteralPath $WorkingDirectory -PathType Container)) {
    Show-Status "Unknown" "Working directory does not exist." 4
}

# Verify status file
if (!(Test-Path -LiteralPath $statusFile -PathType Leaf)) {
    Show-Status "Unknown" "No deployment status file found." 5
}

# Read deployment status, allowing for a brief file-update race
$status = $null

for ($attempt = 1; $attempt -le 3; $attempt++) {
    try {
        $json = Get-Content -LiteralPath $statusFile -Raw
        $status = $json | ConvertFrom-Json

        if (!$status.status) {
            throw "Status property is missing."
        }

        break
    }
    catch {
        if ($attempt -eq 3) {
            Show-Status "Unknown" "Cannot read deployment status: $($_.Exception.Message)" 4
        }

        Start-Sleep -Milliseconds 200
    }
}

Write-Host ""
Write-Host "Deployment Information" -ForegroundColor Cyan
Write-Host "----------------------"

if ($status.runId) {
    Write-Host "Run ID: $($status.runId)"
}

Write-Host "Worker PID: $($status.processId)"
Write-Host "Started: $($status.startTime)"

if ($status.endTime) {
    Write-Host "Finished: $($status.endTime)"
}

if ($null -ne $status.exitCode) {
    Write-Host "Exit code: $($status.exitCode)"
}

if ($status.logFile) {
    Write-Host "Log: $($status.logFile)"
}

if ($status.errorLogFile) {
    Write-Host "Error log: $($status.errorLogFile)"
}

# Evaluate recorded deployment status
switch ($status.status) {

    "Succeeded" {
        if ($null -eq $status.exitCode -or
            [int]$status.exitCode -ne 0) {

            Show-Status "Unknown" `
                "Success recorded without a valid zero exit code." 4
        }

        Show-Status "Succeeded" `
            "Deployment completed with exit code 0." 0
    }

    "Failed" {
        Show-Status "Failed" `
            "Deployment reported failure. Check the logs." 1
    }

    "Running" {

        if (!$status.processId -or
            [int]$status.processId -le 0) {

            Show-Status "Unknown" `
                "Running status has no valid worker PID." 4
        }

        try {
            $process = Get-CimInstance `
                -ClassName Win32_Process `
                -Filter "ProcessId = $($status.processId)"
        }
        catch {
            Show-Status "Unknown" `
                "Could not verify worker process: $($_.Exception.Message)" 4
        }

        if (!$process) {
            Show-Status "Interrupted" `
                "Worker process is no longer running, but no completion was recorded." 3
        }

        # Verify we found the expected worker
        if ($process.CommandLine -notmatch 'deploy-worker\.ps1') {
            Show-Status "Interrupted" `
                "Recorded PID belongs to a different process." 3
        }

        # Check process start time against recorded deployment time
        try {
            $recordedStart = [datetime]::Parse($status.startTime)
            $processStart = [datetime]$process.CreationDate

            if ($processStart -gt $recordedStart.AddSeconds(30)) {
                Show-Status "Interrupted" `
                    "Recorded PID appears to have been reused." 3
            }
        }
        catch {
            Show-Status "Unknown" `
                "Could not verify worker start time." 4
        }

        Show-Status "Running" `
            "Deployment worker is still active." 2
    }

    "Interrupted" {
        Show-Status "Interrupted" `
            "Deployment was interrupted." 3
    }

    default {
        Show-Status "Unknown" `
            "Unrecognized deployment state: $($status.status)" 4
    }
}