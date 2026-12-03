# diogonmoura.com

Personal site of Diogo N. Moura. Porto, Portugal. English at `/`, Portuguese at `/pt/`.

## Stack

Astro 5, static output. Plain CSS (`src/styles/global.css`), Geist fonts self hosted via Fontsource, a small declarative motion engine (`src/scripts/motion.js`). No trackers, no cookies, no third party requests.

## Editing content

All copy, in both languages, lives in `src/data/site.ts`:

- `now`: the Now panel on the home page (update when something changes, together with the `updated` date in `home`)
- `chapters`, `lanes`: Work page and its year scrubber
- `projects`: Builds page; the first four also show on the home page
- `months`: Notebook entries
- `about`: About page

Rules: employer names only in biography, never tied to specific outcomes. Family only in general terms. No client data, screenshots or live links for builds.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy

Cloudflare Pages, connected to this repository.

- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`; other branches get preview URLs.

`public/` holds `_headers`, `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.svg` and `og.png` (rendered from `og.svg`).

## License

All content © Diogo N. Moura. Not licensed for reuse.
