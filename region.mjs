// region.mjs — Capture a specific region or viewport of a URL.
// Usage:
//   node region.mjs <url> full          -> full page
//   node region.mjs <url> top           -> top viewport only (above the fold)
//   node region.mjs <url> <px>          -> top N pixels
import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const url = process.argv[2];
const mode = process.argv[3] || 'top';
if (!url) { console.error('Usage: node region.mjs <url> [full|top|<px>]'); process.exit(1); }

const outDir = path.join(__dirname, 'temporary screenshots');
fs.mkdirSync(outDir, { recursive: true });
const existing = fs.readdirSync(outDir).filter(f => /^screenshot-\d+/.test(f));
const max = existing.reduce((a, f) => { const m = f.match(/^screenshot-(\d+)/); return m ? Math.max(a, +m[1]) : a; }, 0);
const outPath = path.join(outDir, `screenshot-${String(max + 1).padStart(2, '0')}-region.png`);

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 1200));

  if (mode === 'full') {
    await page.screenshot({ path: outPath, fullPage: true });
  } else if (mode === 'top') {
    await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: 1440, height: 900 } });
  } else {
    const px = parseInt(mode, 10) || 900;
    await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: 1440, height: Math.min(px, 4000) } });
  }
  console.log('Saved:', outPath);
} finally {
  await browser.close();
}
