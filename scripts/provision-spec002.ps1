param([Parameter(Mandatory=$true)][string]$SourceDirectory)
$ErrorActionPreference = 'Stop'
$repoRoot = Split-Path $PSScriptRoot -Parent
$gitSafe = 'safe.directory=' + ($repoRoot -replace '\\','/')
$manifest = Get-Content -LiteralPath (Join-Path $SourceDirectory 'manifiesto-activos-spec002.md')
$assets = @()
foreach ($line in $manifest) {
  if ($line -match '^\| (hero-[^|]+\.webp) \|.*?\| (\d+) \| `([a-f0-9]{64})` \|') {
    $assetName=$Matches[1]; $bytes=[long]$Matches[2]; $hash=$Matches[3]
    if ($assetName -notmatch '^hero-0[1-4]-(ilustracion|entrevista|comunidad|reunion)-(1920|960)\.webp$') { throw 'Nombre no autorizado' }
    $source=Join-Path $SourceDirectory $assetName
    if ((Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash -ne $hash -or (Get-Item -LiteralPath $source).Length -ne $bytes) { throw "Activo alterado: $assetName" }
    $assets += [pscustomobject]@{Name=$assetName;Source=$source;Hash=$hash;Bytes=$bytes}
  }
}
if ($assets.Count -ne 8 -or @($assets.Name | Select-Object -Unique).Count -ne 8) { throw 'Se requieren exactamente ocho WebP verificados' }
Push-Location $repoRoot
try {
  $excludePath=(& git -c $gitSafe rev-parse --git-path info/exclude)
  if ($LASTEXITCODE -ne 0) { throw 'Git no disponible' }
  $exclusions=@('/public/private-spec002/','/.spec002-private/')
  foreach ($entry in $exclusions) {
    if (-not (Test-Path -LiteralPath $excludePath) -or (Get-Content -LiteralPath $excludePath) -notcontains $entry) { Add-Content -LiteralPath $excludePath -Value $entry -Encoding utf8 }
  }
  & git -c $gitSafe check-ignore public/private-spec002/hero-01-ilustracion-1920.webp .spec002-private/evidence/desktop.png
  if ($LASTEXITCODE -ne 0) { throw 'Exclusiones privadas no verificadas' }
  $target=Join-Path $repoRoot 'public/private-spec002'
  New-Item -ItemType Directory -Force -Path $target | Out-Null
  foreach ($asset in $assets) {
    $destination=Join-Path $target $asset.Name
    Copy-Item -LiteralPath $asset.Source -Destination $destination
    if ((Get-FileHash -LiteralPath $destination -Algorithm SHA256).Hash -ne $asset.Hash) { throw "Copia alterada: $($asset.Name)" }
    [pscustomobject]@{Name=$asset.Name;SHA256=$asset.Hash;Bytes=$asset.Bytes;Verified=$true}
  }
} finally { Pop-Location }
