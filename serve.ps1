param(
    [int]$Port = 8080
)

$ErrorActionPreference = "Stop"

$RootDir = $PSScriptRoot
$DataDir = Join-Path $RootDir "data"
$DataFile = Join-Path $DataDir "enrollments.json"

if (-not (Test-Path $DataDir)) {
    New-Item -ItemType Directory -Path $DataDir | Out-Null
}
if (-not (Test-Path $DataFile)) {
    "[]" | Set-Content -Path $DataFile -Encoding UTF8
}

function Read-Enrollments {
    $raw = Get-Content -Path $DataFile -Raw -Encoding UTF8
    if ([string]::IsNullOrWhiteSpace($raw)) {
        return @()
    }
    $parsed = $raw | ConvertFrom-Json
    if ($null -eq $parsed) { return @() }
    if ($parsed -is [System.Array]) { return @($parsed) }
    return @($parsed)
}

function Write-Enrollments([object[]]$Items) {
    $json = ConvertTo-Json -InputObject @($Items) -Depth 10
    [System.IO.File]::WriteAllText($DataFile, $json, [System.Text.UTF8Encoding]::new($false))
}

function Send-Response($Response, [int]$StatusCode, [string]$ContentType, [byte[]]$Bytes) {
    $Response.StatusCode = $StatusCode
    $Response.ContentType = $ContentType
    $Response.Headers["Cache-Control"] = "no-store"
    $Response.ContentLength64 = $Bytes.Length
    $Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
    $Response.OutputStream.Close()
}

function Send-Json($Response, [int]$StatusCode, $Payload, [bool]$ForceArray = $false) {
    if ($ForceArray) {
        $json = ConvertTo-Json -InputObject @($Payload) -Depth 10
    } else {
        $json = ConvertTo-Json -InputObject $Payload -Depth 10
    }
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    Send-Response $Response $StatusCode "application/json; charset=utf-8" $bytes
}

function Read-RequestBody($Request) {
    $reader = [System.IO.StreamReader]::new($Request.InputStream, $Request.ContentEncoding)
    try {
        return $reader.ReadToEnd()
    } finally {
        $reader.Dispose()
    }
}

$Prefix = "http://localhost:$Port/"
$Listener = [System.Net.HttpListener]::new()
$Listener.Prefixes.Add($Prefix)
$Listener.Start()

Write-Host "Alderbrook University Enrollment Portal running at $Prefix"
Write-Host "Persisting enrollment applications to $DataFile"
Write-Host "Press Ctrl+C to stop."

$MimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".svg"  = "image/svg+xml"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
}

try {
    while ($Listener.IsListening) {
        $Context = $Listener.GetContext()
        $Req = $Context.Request
        $Res = $Context.Response
        $Path = $Req.Url.AbsolutePath
        $Method = $Req.HttpMethod.ToUpperInvariant()

        try {
            if ($Method -eq "GET" -and $Path -eq "/api/health") {
                Send-Json $Res 200 @{ status = "ok"; server = "powershell-httplistener" }
                continue
            }

            if ($Method -eq "GET" -and $Path -eq "/api/enrollments") {
                $items = Read-Enrollments
                Send-Json $Res 200 $items $true
                continue
            }

            if ($Method -eq "POST" -and $Path -eq "/api/enrollments") {
                $bodyText = Read-RequestBody $Req
                $incoming = $bodyText | ConvertFrom-Json
                if (-not $incoming -or -not $incoming.personal -or -not $incoming.personal.firstName -or -not $incoming.personal.email -or -not $incoming.program) {
                    Send-Json $Res 400 @{ error = "Missing required applicant or program fields." }
                    continue
                }

                $items = [System.Collections.ArrayList]::new()
                foreach ($existing in (Read-Enrollments)) {
                    [void]$items.Add($existing)
                }

                $existingIds = @($items | ForEach-Object { $_.id })
                $newId = $incoming.id
                if ([string]::IsNullOrWhiteSpace($newId)) {
                    do {
                        $num = Get-Random -Minimum 1200 -Maximum 9999
                        $newId = "AU-2027-$num"
                    } while ($existingIds -contains $newId)
                }

                $record = [PSCustomObject]@{
                    id            = $newId
                    submittedAt   = (Get-Date).ToUniversalTime().ToString("o")
                    status        = "Submitted"
                    reviewerNotes = "Application received. Pending initial document verification."
                    personal      = $incoming.personal
                    academic      = $incoming.academic
                    program       = $incoming.program
                    documents     = $incoming.documents
                    signature     = $incoming.signature
                    seatConfirmed = $false
                }

                $items.Insert(0, $record)
                Write-Enrollments $items.ToArray()
                Send-Json $Res 201 $record
                continue
            }

            if ($Method -eq "PATCH" -and $Path -match "^/api/enrollments/([^/]+)$") {
                $targetId = [System.Uri]::UnescapeDataString($Matches[1])
                $bodyText = Read-RequestBody $Req
                $patch = $bodyText | ConvertFrom-Json

                $items = @(Read-Enrollments)
                $found = $null
                foreach ($item in $items) {
                    if ($item.id -eq $targetId) {
                        if ($null -ne $patch.status) { $item.status = $patch.status }
                        if ($null -ne $patch.reviewerNotes) { $item.reviewerNotes = $patch.reviewerNotes }
                        if ($null -ne $patch.seatConfirmed) { $item.seatConfirmed = [bool]$patch.seatConfirmed }
                        $found = $item
                        break
                    }
                }

                if ($null -eq $found) {
                    Send-Json $Res 404 @{ error = "Application $targetId not found." }
                    continue
                }

                Write-Enrollments $items
                Send-Json $Res 200 $found
                continue
            }

            # Static File Serving
            $relPath = if ($Path -eq "/") { "index.html" } else { $Path.TrimStart("/") }
            if ($relPath -match "\.\.") {
                $bytes = [System.Text.Encoding]::UTF8.GetBytes("Forbidden")
                Send-Response $Res 403 "text/plain; charset=utf-8" $bytes
                continue
            }

            $filePath = Join-Path $RootDir ($relPath -replace "/", "\")
            if (-not (Test-Path $filePath -PathType Leaf)) {
                $bytes = [System.Text.Encoding]::UTF8.GetBytes("Not Found")
                Send-Response $Res 404 "text/plain; charset=utf-8" $bytes
                continue
            }

            $ext = [System.IO.Path]::GetExtension($filePath).ToLowerInvariant()
            $contentType = if ($MimeTypes.ContainsKey($ext)) { $MimeTypes[$ext] } else { "application/octet-stream" }
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            Send-Response $Res 200 $contentType $bytes
        } catch {
            $errJson = ConvertTo-Json @{ error = $_.Exception.Message }
            $bytes = [System.Text.Encoding]::UTF8.GetBytes($errJson)
            Send-Response $Res 500 "application/json; charset=utf-8" $bytes
        }
    }
} finally {
    $Listener.Stop()
    $Listener.Close()
}
