$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
function Get-GitHubData([string]$Endpoint) {
    $result = gh api ("repos/$env:GITHUB_REPOSITORY/$Endpoint".TrimEnd('/'))
    if ($LASTEXITCODE) { throw "GitHub API failed for $Endpoint" }
    $result | ConvertFrom-Json
}
function Get-WorkflowStatus([string]$Workflow) {
    $runs = Get-GitHubData "actions/workflows/$Workflow/runs?branch=main&status=completed&per_page=1"
    $run = $runs.workflow_runs | Select-Object -First 1
    if (!$run) { return 'No completed runs' }
    return "[$($run.conclusion)]($($run.html_url))"
}
$repository = Get-GitHubData ''
$releases = Get-GitHubData 'releases?per_page=30'
$release = $releases | Where-Object { !$_.draft -and !$_.prerelease } | Select-Object -First 1
$version = if ($release) { "[$($release.tag_name)]($($release.html_url))" } else { 'No stable release' }
$docs = @(Get-ChildItem docs -File -Filter '*.md').Count
$path = 'README.md'
$readme = (Get-Content -Raw $path).Replace([string][char]13, '')
$start = '<!-- repo-status:start -->'
$end = '<!-- repo-status:end -->'
if ([regex]::Matches($readme, $start).Count -ne 1 -or [regex]::Matches($readme, $end).Count -ne 1) {
    throw 'README status markers must occur exactly once.'
}
$pattern = "(?s)$start.*?$end"
if ($readme -notmatch $pattern) { throw 'README status markers out of order.' }
$replacement = @"
$start
| Source | Latest recorded value |
| --- | --- |
| GitHub stars | $($repository.stargazers_count) |
| GitHub forks | $($repository.forks_count) |
| Technical documents | $docs |
| CI | $(Get-WorkflowStatus 'ci.yml') |
| Pages | $(Get-WorkflowStatus 'deploy-pages.yml') |
| Stable release | $version |
| CDN | $(Get-WorkflowStatus 'cdn-check.yml') |
$end
"@
$updated = [regex]::Replace($readme, $pattern, [System.Text.RegularExpressions.MatchEvaluator]{ param($match) $replacement })
if ($updated -ne $readme) { [IO.File]::WriteAllText((Resolve-Path $path), $updated) }
