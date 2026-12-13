$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$registry = Join-Path $root 'src\data\images.ts'
$styles = Join-Path $root 'src\styles\responsive.css'
$asset = Join-Path $root 'public\assets\images\hero-logo-full.jpg'
if (!(Test-Path -LiteralPath $registry) -or !(Test-Path -LiteralPath $styles) -or !(Test-Path -LiteralPath $asset)) {
    throw 'Extract this update directly into the blue repository root first.'
}
$utf8 = New-Object System.Text.UTF8Encoding($false)
$source = [IO.File]::ReadAllText($registry)
$css = [IO.File]::ReadAllText($styles)
$pattern = '(?ms)(^[\t ]*["'']01["'']\s*:\s*\{[^}]*?\bsrc\s*:\s*)["''][^"'']*["'']([^}]*?\balt\s*:\s*)["''][^"'']*["'']'
$rx = [regex]::new($pattern)
if ($rx.Matches($source).Count -ne 1) { throw 'Expected exactly one image slot 01 with src and alt fields. No source files changed.' }
$updated = $rx.Replace($source, '${1}"/assets/images/hero-logo-full.jpg"${2}"blue. Logo mit Slogan Make Magic Moments"', 1)
$marker = '/* Bild 01: original branding artwork */'
if (!$css.Contains($marker)) {
    $block = @'

/* Bild 01: original branding artwork */
.home-liquid-visual {
  background: #080d1b;
}
.home-liquid-visual > img[data-image-slot="01"],
.home-liquid-visual:hover > img[data-image-slot="01"] {
  object-fit: contain;
  object-position: center;
  filter: none;
  transform: none;
  transition: none;
}
.home-liquid-visual::after {
  content: none;
}
'@
    $css += $block + "`r`n"
}
[IO.File]::WriteAllText($registry, $updated, $utf8)
[IO.File]::WriteAllText($styles, $css, $utf8)
Write-Host 'Bild 01 updated. All other image slots and page content preserved.' -ForegroundColor Green
