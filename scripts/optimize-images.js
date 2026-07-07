#!/usr/bin/env node
/**
 * optimize-images.js
 * Converts PNG/JPG in ui_kits/website/images/ to WebP.
 * - Resizes to max 1600px on the long side (never upscales)
 * - WebP quality 80
 * - Output: same directory, same base name, .webp extension
 * - Idempotent: skips a file if its .webp is newer than the source
 *
 * Usage:
 *   node scripts/optimize-images.js          # convert changed/new files
 *   node scripts/optimize-images.js --dry    # list what would be processed
 *   node scripts/optimize-images.js --force  # reprocess everything
 */

'use strict';

const sharp  = require('sharp');
const fs     = require('fs');
const path   = require('path');

const IMAGES_DIR = path.join(__dirname, '..', 'ui_kits', 'website', 'images');
const MAX_PX     = 1600;
const QUALITY    = 80;
const EXTS       = new Set(['.png', '.jpg', '.jpeg']);

const args  = process.argv.slice(2);
const DRY   = args.includes('--dry');
const FORCE = args.includes('--force');

/* ---- collect source files ---- */
const sources = fs.readdirSync(IMAGES_DIR)
  .filter(f => EXTS.has(path.extname(f).toLowerCase()))
  .map(f => path.join(IMAGES_DIR, f));

if (sources.length === 0) {
  console.log('No PNG/JPG files found in', IMAGES_DIR);
  process.exit(0);
}

/* ---- decide which files need processing ---- */
function needsProcessing(src) {
  if (FORCE) return true;
  const out = replaceExt(src, '.webp');
  if (!fs.existsSync(out)) return true;
  return fs.statSync(src).mtimeMs > fs.statSync(out).mtimeMs;
}

function replaceExt(file, ext) {
  return path.join(path.dirname(file), path.basename(file, path.extname(file)) + ext);
}

const queue = sources.filter(needsProcessing);
const skip  = sources.length - queue.length;

/* ---- dry run ---- */
if (DRY) {
  console.log(`\nDRY RUN — ${queue.length} file(s) to process, ${skip} already up-to-date:\n`);
  (async () => {
    for (const src of queue) {
      const meta = await sharp(src).metadata();
      const long = Math.max(meta.width, meta.height);
      const scale = long > MAX_PX ? (MAX_PX / long).toFixed(2) : '1.00';
      const outW = long > MAX_PX
        ? (meta.width > meta.height ? MAX_PX : Math.round(meta.width * MAX_PX / meta.height))
        : meta.width;
      const outH = long > MAX_PX
        ? (meta.height > meta.width ? MAX_PX : Math.round(meta.height * MAX_PX / meta.width))
        : meta.height;
      const sizeMB = (fs.statSync(src).size / 1024 / 1024).toFixed(2);
      console.log(
        `  ${path.basename(src).padEnd(36)} ${meta.width}x${meta.height}  ${sizeMB} MB` +
        (long > MAX_PX ? `  → resize ${outW}x${outH} (×${scale})` : '  → no resize')
      );
    }
    if (skip > 0) console.log(`\n  (${skip} file(s) skipped — .webp up-to-date)`);
    console.log('\nRun without --dry to convert.\n');
  })();
  return;
}

/* ---- convert ---- */
if (queue.length === 0) {
  console.log(`All ${sources.length} file(s) already up-to-date. Use --force to reprocess.`);
  process.exit(0);
}

console.log(`\nConverting ${queue.length} file(s)  (${skip} skipped, up-to-date):\n`);

(async () => {
  let ok = 0, fail = 0;
  for (const src of queue) {
    const out = replaceExt(src, '.webp');
    try {
      const img = sharp(src).resize({
        width:  MAX_PX,
        height: MAX_PX,
        fit:    'inside',
        withoutEnlargement: true,
      });
      await img.webp({ quality: QUALITY }).toFile(out);
      const inMB  = (fs.statSync(src).size  / 1024 / 1024).toFixed(2);
      const outMB = (fs.statSync(out).size  / 1024 / 1024).toFixed(2);
      console.log(`  ✓  ${path.basename(src).padEnd(36)} ${inMB} MB  →  ${outMB} MB  (${path.basename(out)})`);
      ok++;
    } catch (e) {
      console.error(`  ✗  ${path.basename(src)}  ERROR: ${e.message}`);
      fail++;
    }
  }
  console.log(`\nDone: ${ok} converted, ${fail} failed.\n`);
})();
