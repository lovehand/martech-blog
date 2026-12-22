$files = @(
  'C:\Users\Stirista Solutions\martech-blog\docs\content-drafts\best-tools\sales-forecasting-software.md',
  'C:\Users\Stirista Solutions\martech-blog\docs\content-drafts\best-tools\customer-engagement-platforms.md',
  'C:\Users\Stirista Solutions\martech-blog\docs\content-drafts\best-tools\ecommerce-crm.md',
  'C:\Users\Stirista Solutions\martech-blog\docs\content-drafts\best-tools\crm-with-project-management.md',
  'C:\Users\Stirista Solutions\martech-blog\docs\content-drafts\best-tools\crm-for-marketing-agencies.md',
  'C:\Users\Stirista Solutions\martech-blog\docs\content-drafts\best-tools\enterprise-crm-software.md',
  'C:\Users\Stirista Solutions\martech-blog\docs\content-drafts\best-tools\crm-for-accountants.md',
  'C:\Users\Stirista Solutions\martech-blog\docs\content-drafts\best-tools\crm-for-manufacturing.md',
  'C:\Users\Stirista Solutions\martech-blog\docs\content-drafts\best-tools\crm-for-sales-teams.md'
)
foreach ($f in $files) {
  $content = Get-Content $f -Raw
  $meta = [regex]::Match($content, 'meta_description:\s*(.+)').Groups[1].Value.Trim()
  $metaLen = $meta.Length
  $h1Idx = $content.IndexOf('# ')
  $sourcesIdx = $content.IndexOf('## Sources')
  if ($h1Idx -ge 0 -and $sourcesIdx -gt $h1Idx) {
    $body = $content.Substring($h1Idx, $sourcesIdx - $h1Idx)
    $words = ($body -split '\s+' | Where-Object { $_ -ne '' }).Count
  } else {
    $words = 0
  }
  $todoVerify = ([regex]::Matches($content, 'TODO-VERIFY')).Count
  $fname = Split-Path $f -Leaf
  $line = $fname + ' | ' + $words + ' | ' + $metaLen + ' | ' + $todoVerify + ' | '
  Write-Host $line
}