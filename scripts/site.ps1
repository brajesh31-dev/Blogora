param([switch]$Build)
$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
$base = 'https://brajesh31-dev.github.io/Blogora/'
$homepage = Get-Content -Raw index.html
$images = @([regex]::Matches($homepage, '<img src="\./([^"]+)"') | ForEach-Object { $_.Groups[1].Value })
$paths = @('index.html', '404.html', 'style.css', 'style.css.map', 'style.scss', 'robots.txt', 'sitemap.xml', 'humans.txt', 'LICENSE', 'assets/blogora.svg', 'assets/social.png') + $images
if ($images.Count -ne 3 -or [regex]::Matches($homepage, '<h1>').Count -ne 1 -or $homepage -notmatch '<h2>Tailored Brand Solutions</h2>') {
    throw 'Unexpected image count or heading hierarchy.'
}
foreach ($path in $paths + 'NOTICE.md') {
    if (!(Test-Path -LiteralPath $path -PathType Leaf)) { throw "Missing site file $path" }
}
foreach ($fragment in ('rel="canonical" href="' + $base), ('og:image" content="' + $base + 'assets/social.png'), ('twitter:image" content="' + $base + 'assets/social.png')) {
    if (!$homepage.Contains($fragment + '"')) { throw "Missing metadata $fragment" }
}
$data = [regex]::Match($homepage, '(?s)<script type="application/ld\+json">(.+?)</script>').Groups[1].Value | ConvertFrom-Json
if (($data.'@graph'.'@type' -join ',') -ne 'Person,WebSite,WebPage') { throw 'Unexpected JSON-LD types.' }
[xml]$map = Get-Content -Raw sitemap.xml
if ($map.urlset.url.loc -ne $base -or !(Get-Content -Raw robots.txt).Contains($base + 'sitemap.xml')) {
    throw 'Crawler URL mismatch.'
}
$docs = @(Get-ChildItem -File -Filter '*.md') + @(Get-ChildItem docs,.github -File -Recurse -Filter '*.md')
foreach ($document in $docs) {
    $prose = [regex]::Replace((Get-Content -Raw $document.FullName), '(?ms)^\x60{3}[^\n]*\n.*?^\x60{3}[ \t]*$', '')
    foreach ($match in [regex]::Matches($prose, '\]\(([^\s)#]+)(?:#[^)]*)?\)')) {
        $link = $match.Groups[1].Value
        if ($link -match '^[a-z]+:') { continue }
        if (!(Test-Path -LiteralPath (Join-Path $document.DirectoryName ([uri]::UnescapeDataString($link))))) {
            throw "$($document.Name) points to missing $link"
        }
    }
}
Write-Output "Checked site assets, heading hierarchy, SEO, and local paths in $($docs.Count) Markdown files."
if ($Build) {
    if (Test-Path _site) { throw 'Build requires a fresh _site directory.' }
    $output = (New-Item -ItemType Directory _site).FullName
    New-Item -ItemType Directory (Join-Path $output 'assets') | Out-Null
    foreach ($path in $paths) {
        Copy-Item -LiteralPath $path -Destination (Join-Path $output $path)
    }
    Copy-Item NOTICE.md (Join-Path $output 'NOTICE.txt')
    $revision = git rev-parse --verify HEAD
    if ($LASTEXITCODE) { throw 'A Git commit is required for packaging.' }
    Set-Content (Join-Path $output 'revision.txt') $revision -NoNewline
}
