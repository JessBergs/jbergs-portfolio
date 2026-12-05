// Renders the SASH symposium thumbnail: the SASH lockup (bridge mark and wordmark),
// centred on a 1200x675 canvas.
// Run from the repo root:  node docs/assets/sash-symposium-tile/make_tile.cjs
// Writes both variants here; the live one is copied to public/images/ (see README).
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const dir = __dirname;
// The site draws the navbar SVG in #111111 and recolours it through a CSS mask; do the same here.
const logo = (fill) =>
  fs
    .readFileSync(path.join(dir, 'sash-navbar.svg'), 'utf8')
    .replace(/<\?xml[^>]*>/, '')
    .replace(/fill="#111111"/g, `fill="${fill}"`);

const variants = {
  // Frost lockup on SASH midnight, as on their site header and share image.
  midnight: { bg: '#0b0469', logo: logo('#f4f2ff'), width: 760 },
  // Midnight lockup on frost, unused.
  frost: { bg: '#f4f2ff', logo: logo('#0b0469'), width: 760 },
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 675 } });
  for (const [name, v] of Object.entries(variants)) {
    await page.setContent(`<!doctype html><html><body style="margin:0;width:1200px;height:675px;
      background:${v.bg};display:flex;align-items:center;justify-content:center">
      <div style="width:${v.width}px">${v.logo.replace('<svg', '<svg style="width:100%;height:auto;display:block"')}</div>
      </body></html>`);
    await page.screenshot({ path: path.join(dir, `tile-${name}.png`) });
  }
  await browser.close();
})();
