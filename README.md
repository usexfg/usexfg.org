# usexfg.org

Source for the Fuego Reserve website (https://usexfg.org), the public site for
Fuego (XFG) — a sovereign privacy blockchain banking network — and its
ΗΞΔŦ flatcoin, Hearth exchange, and Bank of XFG.

## What's here

Static site, served via GitHub Pages (see `CNAME`):

- `index.html` — main landing page
- `cold.html` — Fuego Cold Reserve page
- `style.css`, `js/`, `assets/` — site styles and scripts
- `wightpaper.pdf` — whitepaper
- `favicons/`, `site.webmanifest` — icons and PWA manifest

## Local preview

This is a static site with no build step. Serve the directory root with any
static file server, e.g.:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Links

- Website: https://usexfg.org
- Discord: https://discord.gg/5UJcJJg
- Fuego Suite (node/wallet code): https://github.com/usexfg/fuego-suite
