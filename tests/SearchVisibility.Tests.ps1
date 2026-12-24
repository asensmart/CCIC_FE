# Test fixtures only. The numbers below do not represent site performance.
$ErrorActionPreference = 'Stop'
$previous = New-TemporaryFile
$current = New-TemporaryFile
try {
    @('Top pages,Clicks,Impressions', 'https://example.test/TV,4,"1,000"', 'https://example.test/old,1,9') |
        Set-Content -LiteralPath $previous.FullName -Encoding UTF8
    @('Top pages,Clicks,Impressions', 'https://example.test/TV,7,995', 'https://example.test/tv,2,2') |
        Set-Content -LiteralPath $current.FullName -Encoding UTF8
    $scriptPath = Join-Path $PSScriptRoot '../scripts/Compare-SearchVisibility.ps1'
    $result = @(& $scriptPath -Previous $previous.FullName -Current $current.FullName)
    if ($result.Count -ne 3 -or $result[0].ClickChange -ne 3 -or $result[0].ImpressionChange -ne -5) {
        throw 'Incorrect visibility comparison'
    }
    if ($null -ne $result[1].ClickChange -or $null -ne $result[2].ImpressionChange) {
        throw 'Missing data was treated as a measured change'
    }
    'Search visibility comparison passed'
} finally {
    Remove-Item -LiteralPath $previous.FullName, $current.FullName
}
