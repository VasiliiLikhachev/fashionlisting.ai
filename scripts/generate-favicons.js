#!/usr/bin/env node
'use strict';

const sharp = require('sharp');
const fs    = require('fs');
const path  = require('path');

const ROOT    = path.join(__dirname, '..');
const IMG_DIR = path.join(ROOT, 'ui_kits', 'website', 'images');

/* ---- SVG source: geometric FL monogram on yellow rounded square ---- */
const faviconSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="#F7FF9E"/>
  <!-- F -->
  <rect x="14" y="22" width="10" height="56" fill="#0B0B0D"/>
  <rect x="14" y="22" width="32" height="10" fill="#0B0B0D"/>
  <rect x="14" y="46" width="24" height="9"  fill="#0B0B0D"/>
  <!-- L -->
  <rect x="54" y="22" width="10" height="56" fill="#0B0B0D"/>
  <rect x="54" y="68" width="32" height="10" fill="#0B0B0D"/>
</svg>`);

/* ---- SVG source: OG image 1200×630 ---- */
const ogSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#F7FF9E"/>
  <!-- logo mark top-left -->
  <rect x="72"  y="72"  width="80" height="80" rx="16" fill="#0B0B0D"/>
  <!-- F in logo -->
  <rect x="85"  y="86"  width="7"  height="52" fill="#F7FF9E"/>
  <rect x="85"  y="86"  width="27" height="7"  fill="#F7FF9E"/>
  <rect x="85"  y="111" width="20" height="7"  fill="#F7FF9E"/>
  <!-- L in logo -->
  <rect x="120" y="86"  width="7"  height="52" fill="#F7FF9E"/>
  <rect x="120" y="131" width="24" height="7"  fill="#F7FF9E"/>
  <!-- wordmark -->
  <text x="72" y="330"
        font-family="'Courier New',Courier,monospace"
        font-weight="700"
        font-size="96"
        fill="#0B0B0D"
        letter-spacing="-2">fashionlisting</text>
  <text x="74" y="400"
        font-family="'Courier New',Courier,monospace"
        font-size="34"
        fill="#0B0B0D"
        opacity="0.55"
        letter-spacing="1">AI imagery for fast fashion</text>
</svg>`);

/* ---- minimal ICO builder (PNG-in-ICO, supports any sizes) ---- */
function buildIco(pngBuffers, sizes) {
  const count      = pngBuffers.length;
  const HEADER     = 6;
  const ENTRY      = 16;
  const dirSize    = HEADER + count * ENTRY;

  let offset = dirSize;
  const offsets = pngBuffers.map(buf => { const o = offset; offset += buf.length; return o; });

  const out = Buffer.alloc(offset);
  out.writeUInt16LE(0, 0);      // reserved
  out.writeUInt16LE(1, 2);      // type: icon
  out.writeUInt16LE(count, 4);  // image count

  pngBuffers.forEach((png, i) => {
    const base = HEADER + i * ENTRY;
    const sz   = sizes[i];
    out.writeUInt8(sz >= 256 ? 0 : sz, base);     // width  (0 = 256)
    out.writeUInt8(sz >= 256 ? 0 : sz, base + 1); // height
    out.writeUInt8(0,  base + 2); // color count
    out.writeUInt8(0,  base + 3); // reserved
    out.writeUInt16LE(1,  base + 4); // color planes
    out.writeUInt16LE(32, base + 6); // bits per pixel
    out.writeUInt32LE(png.length, base + 8);  // data size
    out.writeUInt32LE(offsets[i],  base + 12); // data offset
    png.copy(out, offsets[i]);
  });

  return out;
}

(async () => {
  /* favicon-32.png */
  await sharp(faviconSvg).resize(32, 32).png().toFile(path.join(ROOT, 'favicon-32.png'));
  console.log('✓  favicon-32.png');

  /* apple-touch-icon.png 180×180 */
  await sharp(faviconSvg).resize(180, 180).png().toFile(path.join(ROOT, 'apple-touch-icon.png'));
  console.log('✓  apple-touch-icon.png');

  /* favicon.ico — 16, 32, 48 */
  const icoSizes = [16, 32, 48];
  const icoBufs  = await Promise.all(
    icoSizes.map(s => sharp(faviconSvg).resize(s, s).png().toBuffer())
  );
  fs.writeFileSync(path.join(ROOT, 'favicon.ico'), buildIco(icoBufs, icoSizes));
  console.log('✓  favicon.ico (16/32/48)');

  /* og-image.png 1200×630 */
  await sharp(ogSvg).png().toFile(path.join(IMG_DIR, 'og-image.png'));
  console.log('✓  og-image.png (1200×630)');

  console.log('\nAll favicon assets generated.');
})();
