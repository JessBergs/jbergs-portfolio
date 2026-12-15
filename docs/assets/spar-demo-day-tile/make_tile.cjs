// Renders the SPAR Demo Day thumbnail: the SPAR lockup (mark and "SPAR" wordmark),
// centred on a 1200x675 canvas in SPAR's own paper and ink colours.
// Run from the repo root, with the wordmark font downloaded first (see README):
//   node docs/assets/spar-demo-day-tile/make_tile.cjs /path/to/reckless-400.woff2
// Writes tile.png here; the live file is a quantised copy in public/images/ (see README).
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const dir = __dirname;
const fontPath = process.argv[2];
if (!fontPath) {
  console.error('Usage: node make_tile.cjs <reckless-400.woff2>');
  process.exit(1);
}
const font = fs.readFileSync(fontPath).toString('base64');
const mark = fs.readFileSync(path.join(dir, 'spar-mark.svg'), 'utf8');

// sparai.org header: 30px mark, 10px gap, 30px wordmark in --ink on --paper. Scaled up 7x.
const SCALE = 7;
const PAPER = '#fffcf9';
const INK = '#10222d';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 675 } });
  await page.setContent(`<!doctype html><html><head><style>
    @font-face { font-family: Reckless; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 400; }
    body { margin: 0; width: 1200px; height: 675px; background: ${PAPER};
      display: flex; align-items: center; justify-content: center; }
    .logo { display: flex; align-items: center; gap: ${10 * SCALE}px; color: ${INK}; }
    .logo svg { width: ${30 * SCALE}px; height: ${30 * SCALE}px; display: block; }
    .logo span { font: 400 ${30 * SCALE}px/1 Reckless; }
  </style></head><body><div class="logo">${mark
    .replace(/width="34" height="34"/, '')
    .replace(/preserveAspectRatio="none"/, '')}<span>SPAR</span></div></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(dir, 'tile.png') });
  await browser.close();
})();
