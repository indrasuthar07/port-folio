Add-Type -AssemblyName System.Drawing
$assetRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../public'))
$dark = [Drawing.ColorTranslator]::FromHtml('#0a0a0a')
$ink = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#ededed'))
$muted = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#a1a1a1'))
$dot = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#303030'))
$accent = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#b1c8a2'))
$line = [Drawing.Pen]::new([Drawing.ColorTranslator]::FromHtml('#252525'), 1)
$mark = @('11111011111','00100010000','00100010000','00100011111','00100000001','00100000001','11111011111')
function Draw-Pixels($graphics, $rows, $x, $y, $cell, $brush) {
  for ($row = 0; $row -lt $rows.Count; $row++) {
    for ($col = 0; $col -lt $rows[$row].Length; $col++) {
      if ($rows[$row][$col] -eq '1') { $graphics.FillRectangle($brush, [single]($x + $col * $cell), [single]($y + $row * $cell), [single]$cell, [single]$cell) }
    }
  }
}
$rects = [Collections.Generic.List[string]]::new()
for ($row=0; $row -lt 7; $row++) {
  for ($col=0; $col -lt 11; $col++) {
    if ($mark[$row][$col] -eq '1') { $rects.Add(('<rect x="{0}" y="{1}" width="6" height="6" />' -f (15+$col*6),(27+$row*6))) }
  }
}
$svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="16" fill="#0a0a0a"/><g fill="#ededed">' + ($rects -join '') + '</g></svg>'
[IO.File]::WriteAllText((Join-Path $assetRoot 'favicon.svg'), $svg)
$icoImages = [Collections.Generic.List[object]]::new()
foreach ($size in @(16,32,48,96,180,192,512)) {
  $bitmap = [Drawing.Bitmap]::new($size,$size)
  $g = [Drawing.Graphics]::FromImage($bitmap)
  $g.Clear($dark)
  $cell = [Math]::Max(1, [Math]::Floor($size * 6 / 96))
  $x = [Math]::Floor(($size - 11*$cell)/2)
  $y = [Math]::Floor(($size - 7*$cell)/2)
  Draw-Pixels $g $mark $x $y $cell $ink
  $name = switch ($size) { 180 {'apple-touch-icon.png'} 192 {'icon-192.png'} 512 {'icon-512.png'} default {"favicon-$size.png"} }
  $bitmap.Save((Join-Path $assetRoot $name), [Drawing.Imaging.ImageFormat]::Png)
  if ($size -le 48) { $icoImages.Add(@{Size=$size; Data=[IO.File]::ReadAllBytes((Join-Path $assetRoot $name))}) }
  $g.Dispose(); $bitmap.Dispose()
}
$stream = [IO.File]::Create((Join-Path $assetRoot 'favicon.ico'))
$writer = [IO.BinaryWriter]::new($stream)
$writer.Write([uint16]0); $writer.Write([uint16]1); $writer.Write([uint16]$icoImages.Count)
$offset = 6 + 16*$icoImages.Count
foreach ($entry in $icoImages) {
  $writer.Write([byte]$entry.Size); $writer.Write([byte]$entry.Size); $writer.Write([byte]0); $writer.Write([byte]0)
  $writer.Write([uint16]1); $writer.Write([uint16]32); $writer.Write([uint32]$entry.Data.Length); $writer.Write([uint32]$offset)
  $offset += $entry.Data.Length
}
foreach ($entry in $icoImages) { $writer.Write([byte[]]$entry.Data) }
$writer.Dispose(); $stream.Dispose()
$bitmap = [Drawing.Bitmap]::new(1200,630)
$g = [Drawing.Graphics]::FromImage($bitmap)
$g.Clear($dark)
$g.TextRenderingHint = [Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.DrawRectangle($line,100,48,1000,534)
for ($x=112; $x -lt 1096; $x+=12) { for ($y=60; $y -lt 230; $y+=12) { $g.FillEllipse($dot,$x,$y,2,2) } }
$g.DrawLine($line,100,240,1100,240)
$letters = @(
 @('10000','10000','10110','11001','10001','10001','10001'),
 @('00000','00000','01110','10001','11111','10000','01111'),
 @('110','010','010','010','010','010','001'),
 @('110','010','010','010','010','010','001'),
 @('00000','00000','01110','10001','10001','10001','01110'),
 @('00','00','00','00','00','11','11')
)
$column = 0
for ($i=0; $i -lt $letters.Count; $i++) {
  $brush = if ($i -eq 5) { $accent } else { $ink }
  for ($row=0; $row -lt 7; $row++) {
    for ($col=0; $col -lt $letters[$i][$row].Length; $col++) {
      if ($letters[$i][$row][$col] -eq '1') { $g.FillEllipse($brush, [single](456+($column+$col)*10), [single](104+$row*10), 6, 6) }
    }
  }
  $column += $letters[$i][0].Length+1
}
Draw-Pixels $g $mark 142 297 5 $ink
$nameFont = [Drawing.Font]::new('Arial',58,[Drawing.FontStyle]::Regular,[Drawing.GraphicsUnit]::Pixel)
$roleFont = [Drawing.Font]::new('Arial',25,[Drawing.FontStyle]::Regular,[Drawing.GraphicsUnit]::Pixel)
$domainFont = [Drawing.Font]::new('Consolas',21,[Drawing.FontStyle]::Regular,[Drawing.GraphicsUnit]::Pixel)
$g.DrawString('Indra Suthar',$nameFont,$ink,225,280)
$g.DrawString('Software engineer',$roleFont,$muted,230,352)
$g.DrawString('Full-stack applications, developer tools & generative AI.',$roleFont,$muted,140,425)
$g.DrawLine($line,100,498,1100,498)
$g.DrawString('indrasuthar.tech',$domainFont,$ink,140,527)
$bitmap.Save((Join-Path $assetRoot 'og-image.png'),[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bitmap.Dispose(); $nameFont.Dispose(); $roleFont.Dispose(); $domainFont.Dispose()
$ink.Dispose(); $muted.Dispose(); $dot.Dispose(); $accent.Dispose(); $line.Dispose()
Write-Output 'Generated pixel monogram icons and 1200 x 630 social preview.'
