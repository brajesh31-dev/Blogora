param(
    [Parameter(Mandatory)]
    [ValidatePattern('^v[0-9]+\.[0-9]+\.[0-9]+$')]
    [string]$Tag
)
$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
$assets = @{
    'style.css' = 'text/css'
    'assets/blogora.svg' = 'image/svg+xml'
    'assets/social.png' = 'image/png'
}
$commit = git rev-parse --verify "${Tag}^{commit}"
if ($LASTEXITCODE) { throw "Cannot resolve $Tag." }
foreach ($path in $assets.Keys) {
    $blob = git rev-parse "${commit}:$path"
    if ($LASTEXITCODE) { throw "Missing $path at $Tag" }
    $url = "https://cdn.jsdelivr.net/gh/brajesh31-dev/Blogora@$Tag/$path"
    $file = New-TemporaryFile
    try {
        $response = Invoke-WebRequest $url -OutFile $file.FullName -PassThru -MaximumRetryCount 3 -RetryIntervalSec 10 -TimeoutSec 30
        $mediaType = ([string]($response.Headers['Content-Type'] | Select-Object -First 1)).Split(';')[0]
        if ($mediaType -ne $assets[$path]) { throw "Unexpected content type $mediaType for $url" }
        $downloaded = git hash-object --no-filters $file.FullName
        if ($downloaded -ne $blob) { throw "Tag and CDN content differ for $path" }
        Write-Output "Verified $url ($mediaType)"
    } finally {
        Remove-Item -LiteralPath $file.FullName
    }
}
