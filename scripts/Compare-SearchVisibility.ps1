# Compare the Pages tables from two equally long Google Search Console
# Generative AI report periods. No credentials or upload are required.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$Previous,
    [Parameter(Mandatory)][string]$Current
)
$ErrorActionPreference = 'Stop'
function Read-PageMetrics([string]$File) {
    $rows = @(Import-Csv -LiteralPath $File -Encoding UTF8)
    if (!$rows.Count) { throw "No page data in $File" }
    $headers = $rows[0].PSObject.Properties.Name
    $column = $headers | Where-Object { $_ -in 'Top pages', 'Page', 'Pages', 'URL' } | Select-Object -First 1
    if (!$column -or 'Impressions' -notin $headers -or 'Clicks' -notin $headers) {
        throw "Expected a Pages CSV with English headers for page URL, clicks and impressions."
    }
    $pages = [System.Collections.Generic.Dictionary[string,object]]::new([StringComparer]::Ordinal)
    foreach ($row in $rows) {
        $url = $row.$column.Trim()
        if ($url -notmatch '^https?://' -or $pages.ContainsKey($url)) { throw "Missing or duplicate page URL in $File" }
        foreach ($metric in 'Clicks','Impressions') {
            if ($row.$metric -notmatch '^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$') { throw "Invalid $metric in $File" }
        }
        $pages.Add($url, [pscustomobject]@{
            Clicks = [long]($row.Clicks -replace ',', '')
            Impressions = [long]($row.Impressions -replace ',', '')
        })
    }
    return $pages
}
$before = Read-PageMetrics $Previous
$after = Read-PageMetrics $Current
$urls = [System.Collections.Generic.HashSet[string]]::new([StringComparer]::Ordinal)
$urls.UnionWith($before.Keys)
$urls.UnionWith($after.Keys)
$report = foreach ($url in $urls) {
    $old = $before[$url]
    $new = $after[$url]
    [pscustomobject]@{
        URL = $url
        Status = if (!$old) { 'Current export only' } elseif (!$new) { 'Previous export only' } else { 'Both' }
        Clicks = $new.Clicks
        Impressions = $new.Impressions
        ClickChange = if ($old -and $new) { $new.Clicks - $old.Clicks }
        ImpressionChange = if ($old -and $new) { $new.Impressions - $old.Impressions }
    }
}
$report | Sort-Object -Property Impressions -Descending
