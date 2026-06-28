// screenshot.mjs — Takes a screenshot of a URL via headless Chrome.
// Usage:
//   node screenshot.mjs <url>            -> ./temporary screenshots/screenshot-N.png
//   node screenshot.mjs <url> <label>    -> ./temporary screenshots/screenshot-N-<label>.png
// Files are auto-incremented (never overwritten).
//
// Example:
//   node screenshot.mjs http://localhost:3000 hero

import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const url = process.argv[2];
const label = process.argv[3];

if (!url) {
  console.error('Usage: node screenshot.mjs <url> [label]');
  console.error('Example: node screenshot.mjs http://localhost:3000 hero');
  process.exit(1);
}

const OUT_DIR = path.join(__dirname, 'temporary screenshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Find the next available screenshot number
function nextIndex() {
  const existing = fs.existsSync(OUT_DIR)
    ? fs.readdirSync(OUT_DIR).filter((f) => /^screenshot-\d+/.test(f))
    : [];
  const max = existing.reduce((acc, f) => {
    const m = f.match(/^screenshot-(\d+)/);
    return m ? Math.max(acc, parseInt(m[1], 10)) : acc;
  }, 0);
  return max + 1;
}

const idx = String(nextIndex()).padStart(2, '0');
const fileName = label
  ? `screenshot-${idx}-${label}.png`
  : `screenshot-${idx}.png`;
const outPath = path.join(OUT_DIR, fileName);

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

try {
  const page = await browser.newPage();

  // Desktop viewport
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });

  // Wait for web fonts to finish loading so text renders correctly
  await page.evaluate(() => document.fonts.ready);

  // Small extra settle for late-painting animations
  await new Promise((r) => setTimeout(r, 800));

  await page.screenshot({ path: outPath, fullPage: true });

  console.log(`Screenshot saved: ${outPath}`);
} finally {
  await browser.close();
}
