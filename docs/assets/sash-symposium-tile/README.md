# SASH symposium thumbnail

Thumbnail for the "Singapore AI Safety Research Symposium" entry in
`src/data/events.json`. The live file is `public/images/sash-symposium-2026.png`:
the SASH lockup (bridge mark and wordmark) in SASH frost (`#f4f2ff`), centred
on SASH midnight (`#0b0469`), which is how their own site header and share
image show it.

The symposium has no page or share image of its own on aisafety.sg, so the
tile is built from the logo.

## Files

- `make_tile.cjs`: renders both variants with Playwright's Chromium
- `sash-navbar.svg`: `https://www.aisafety.sg/sash/logo/sash-navbar.svg`, the
  header logo (drawn in `#111111`; the site recolours it through a CSS mask,
  the script does the same). The colours are the site's own tokens:
  `--sash-midnight: #0b0469`, `--sash-frost: #f4f2ff`.
- `tile-midnight.png` (live) and `tile-frost.png` (midnight logo on frost, unused)

## Regenerating

```bash
node docs/assets/sash-symposium-tile/make_tile.cjs
python3 -c "from PIL import Image; Image.open('docs/assets/sash-symposium-tile/tile-midnight.png').convert('RGB').quantize(colors=64).save('public/images/sash-symposium-2026.png', optimize=True)"
```

Nothing in this folder is served by the site.
