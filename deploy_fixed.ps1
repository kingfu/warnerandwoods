# Warner & Woods Website Deployment Script
# Automated deployment to Porkbun hosting using saved session "Porkbun"

param(
    [switch]$DryRun = $false
)

# Function to log messages
function Write-Log {
    param([string]$Message, [string]$Level = "INFO")
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    Write-Host "[$timestamp] [$Level] $Message"
}

# Function to write detailed logs to file
function Write-LogFile {
    param([string]$Message)
    $logPath = "deployment.log"
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    Add-Content -Path $logPath -Value "[$timestamp] $Message"
}

# Function to validate build output
function Test-BuildOutput {
    Write-Log "Validating build output directory"
    $sourceDirectory = "out"

    if (-not (Test-Path $sourceDirectory)) {
        Write-Log "Build output directory not found: $sourceDirectory" "ERROR"
        Write-LogFile "ERROR: Build output directory not found: $sourceDirectory"
        return $false
    }

    $requiredFiles = @(
        "$sourceDirectory\index.html"
    )

    foreach ($file in $requiredFiles) {
        if (-not (Test-Path $file)) {
            Write-Log "Required file not found: $file" "ERROR"
            Write-LogFile "ERROR: Required file not found: $file"
            return $false
        }
    }

    Write-Log "Build output validation passed"
    Write-LogFile "Build output validation passed"
    return $true
}

# Function to verify WinSCP session and remote destination
function Test-WinSCPSession {
    Write-Log "Verifying WinSCP session 'Porkbun' and remote destination"
    Write-LogFile "Verifying WinSCP session 'Porkbun' and remote destination"

    try {
        # Connect using the saved Porkbun session and verify hostname
        $hostnameCommand = "open Porkbun"
        $pwdCommand = "pwd"
        $lsCommand = "ls"
        $exitCommand = "exit"

        Write-LogFile "Connecting to FTP server using saved session 'Porkbun'"
        $result = & "C:\Program Files (x86)\WinSCP\WinSCP.com" /command $hostnameCommand $pwdCommand $lsCommand $exitCommand

        # Capture output for logging and verification
        $output = $result | Out-String
        Write-LogFile "FTP connection verification output: $output"

        # Extract current directory from pwd command
        $pwdMatch = $output | Select-String -Pattern "Current directory: (.+)"
        if ($pwdMatch) {
            $currentDir = $pwdMatch.Matches[0].Groups[1].Value.Trim()
            Write-LogFile "Current directory identified: $currentDir"

            # Check if current directory is root
            if ($currentDir -ne "/") {
                Write-Log "FTP directory verification failed. Expected root directory '/', got '$currentDir'" "ERROR"
                Write-LogFile "ERROR: FTP directory verification failed. Expected root directory '/', got '$currentDir'"
                return $false
            }
        } else {
            Write-Log "Could not identify current directory from pwd command" "ERROR"
            Write-LogFile "ERROR: Could not identify current directory from pwd command"
            return $false
        }

        # Check if index.html exists in remote directory listing
        if ($output -notmatch "index\.html") {
            Write-Log "index.html not found in remote directory listing" "ERROR"
            Write-LogFile "ERROR: index.html not found in remote directory listing"
            return $false
        }

        Write-Log "Saved session 'Porkbun' verified successfully with correct destination"
        Write-LogFile "Saved session 'Porkbun' verified successfully with correct destination"
        return $true
    }
    catch {
        Write-Log "Session verification failed: $($_.Exception.Message)" "ERROR"
        Write-LogFile "ERROR: Session verification failed: $($_.Exception.Message)"
        return $false
    }
}

# Function to perform preview of synchronization
function Invoke-DryRun {
    Write-Log "Performing dry-run preview"
    Write-LogFile "Performing dry-run preview"

    try {
        # Use WinSCP with saved session "Porkbun" for preview
        $winSCPCommand = "open Porkbun"
        $previewCommand = 'synchronize remote -preview -delete -mirror "out" "/"'
        $exitCommand = "exit"

        Write-LogFile "Executing dry-run preview command with -preview flag"
        $result = & "C:\Program Files (x86)\WinSCP\WinSCP.com" /command $winSCPCommand $previewCommand $exitCommand

        # Capture output for logging
        $output = $result | Out-String
        Write-LogFile "Dry-run preview output: $output"

        $exitCode = $LASTEXITCODE
        if ($exitCode -ne 0) {
            Write-Log "Dry-run preview failed with exit code: $exitCode" "ERROR"
            Write-LogFile "ERROR: Dry-run preview failed with exit code: $exitCode"
            return $false
        }

        Write-Log "Dry-run preview completed successfully"
        Write-LogFile "Dry-run preview completed successfully"
        return $true
    }
    catch {
        Write-Log "Dry-run preview execution failed: $($_.Exception.Message)" "ERROR"
        Write-LogFile "ERROR: Dry-run preview execution failed: $($_.Exception.Message)"
        return $false
    }
}

# Function to perform actual deployment
function Invoke-Deployment {
    Write-Log "Starting automated deployment process"
    Write-LogFile "=== Starting automated deployment process ==="

    # Step 1: Set working directory and build the website
    Write-Log "Setting working directory and executing build command"
    Write-LogFile "Setting working directory to current directory"

    Write-Log "Executing build command: npm run build"
    Write-LogFile "Executing build command: npm run build"

    try {
        Invoke-Expression "npm run build"
        $buildExitCode = $LASTEXITCODE

        if ($buildExitCode -ne 0) {
            Write-Log "Build failed with exit code: $buildExitCode" "ERROR"
            Write-LogFile "ERROR: Build failed with exit code: $buildExitCode"
            return $false
        }

        Write-Log "Build completed successfully"
        Write-LogFile "Build completed successfully"
    }
    catch {
        Write-Log "Build command execution failed: $($_.Exception.Message)" "ERROR"
        Write-LogFile "ERROR: Build command execution failed: $($_.Exception.Message)"
        return $false
    }

    # Step 2: Validate build output
    if (-not (Test-BuildOutput)) {
        Write-Log "Build output validation failed" "ERROR"
        Write-LogFile "ERROR: Build output validation failed"
        return $false
    }

    # Step 3: Verify WinSCP session and remote destination
    if (-not (Test-WinSCPSession)) {
        Write-Log "WinSCP session verification failed" "ERROR"
        Write-LogFile "ERROR: WinSCP session verification failed"
        return $false
    }

    # Step 4: Perform dry-run preview if requested
    if ($DryRun) {
        Write-Log "Dry-run mode enabled - showing what would be synchronized"
        if (-not (Invoke-DryRun)) {
            Write-Log "Dry-run preview failed" "ERROR"
            Write-LogFile "ERROR: Dry-run preview failed"
            return $false
        }
        Write-Log "Dry-run preview completed successfully"
        Write-LogFile "Dry-run preview completed successfully"
        Write-Log "Deployment preview completed - no actual changes made"
        Write-LogFile "Deployment preview completed - no actual changes made"
        return $true
    }

    # Step 5: Perform synchronization using saved session "Porkbun"
    Write-Log "Performing FTP synchronization using saved session 'Porkbun'"
    Write-LogFile "Performing FTP synchronization using saved session 'Porkbun'"

    try {
        $winSCPCommand = "open Porkbun"
        $syncCommand = 'synchronize remote -delete -mirror "out" "/"'
        $exitCommand = "exit"

        Write-LogFile "Executing synchronization command with -delete and -mirror flags"
        $result = & "C:\Program Files (x86)\WinSCP\WinSCP.com" /command $winSCPCommand $syncCommand $exitCommand

        # Capture output for logging
        $output = $result | Out-String
        Write-LogFile "FTP synchronization output: $output"

        $exitCode = $LASTEXITCODE
        if ($exitCode -ne 0) {
            Write-Log "FTP synchronization failed with exit code: $exitCode" "ERROR"
            Write-LogFile "ERROR: FTP synchronization failed with exit code: $exitCode"
            return $false
        }

        # Log successful operations
        if ($output -match "uploaded") {
            Write-LogFile "Files uploaded successfully"
        }
        if ($output -match "overwritten") {
            Write-LogFile "Files overwritten successfully"
        }
        if ($output -match "deleted") {
            Write-LogFile "Files deleted successfully"
        }

        Write-Log "FTP synchronization completed successfully"
        Write-LogFile "FTP synchronization completed successfully"
        Write-Log "Deployment completed successfully"
        Write-LogFile "Deployment completed successfully"
        return $true

    }
    catch {
        Write-Log "Deployment failed during synchronization: $($_.Exception.Message)" "ERROR"
        Write-LogFile "ERROR: Deployment failed during synchronization: $($_.Exception.Message)"
        return $false
    }
}

# Main execution
try {
    Write-Log "=== Warner & Woods Website Deployment ==="
    Write-LogFile "=== Warner & Woods Website Deployment ==="

    # Set error action preference to stop on errors
    $ErrorActionPreference = "Stop"

    # Execute deployment
    $success = Invoke-Deployment

    if ($success) {
        Write-Log "Deployment completed successfully"
        Write-LogFile "Deployment completed successfully"
        exit 0
    } else {
        Write-Log "Deployment failed" "ERROR"
        Write-LogFile "ERROR: Deployment failed"
        exit 1
    }
}
catch {
    Write-Log "Unexpected error during deployment: $($_.Exception.Message)" "ERROR"
    Write-LogFile "ERROR: Unexpected error during deployment: $($_.Exception.Message)"
    exit 1
}