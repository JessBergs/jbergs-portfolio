# SPAR Demo Day thumbnail

Thumbnail for the "SPAR Fall 2026 Demo Day" entry in `src/data/events.json`.
The live file is `public/images/spar-demo-day-2026.png`: the SPAR lockup (the
blue mark and the "SPAR" wordmark) centred on SPAR's paper colour, the way
their own site header and share image show it.

Demo Day has no share image of its own, so the tile is built from the logo.

## Files

- `make_tile.cjs`: renders `tile.png` with Playwright's Chromium
- `spar-mark.svg`: `https://sparai.org/_astro/spar-mark.3VYM_0PV.svg`, the
  header mark (`#008EE7`). The other colours are the site's own tokens:
  `--paper: #fffcf9`, `--ink: #10222d`.
- `tile.png`: the full-colour render

The wordmark is set in Reckless Standard (regular, 400), SPAR's serif. It is a
licensed font, so it is not kept in this public repo. Download it from SPAR's
site before rendering. The file name is hashed, so if the URL below has moved,
take the weight-400 `Reckless Standard` `@font-face` URL from the inline
`<style>` on `https://sparai.org/`.

## Regenerating

```bash
curl -o /tmp/reckless-400.woff2 https://sparai.org/_astro/fonts/a672ec474606b731.woff2
node docs/assets/spar-demo-day-tile/make_tile.cjs /tmp/reckless-400.woff2
python3 -c "from PIL import Image; Image.open('docs/assets/spar-demo-day-tile/tile.png').convert('RGB').quantize(colors=64).save('public/images/spar-demo-day-2026.png', optimize=True)"
```

Nothing in this folder is served by the site.
