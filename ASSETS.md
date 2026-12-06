# Binary assets

The images and the resume PDF used by this site are binary files. The GitHub
push tooling available to this project transports UTF-8 text only, so the
binaries are stored in this repo as base64 text under `assets/*.b64` and
decoded into `public/` automatically:

- `npm install` runs `scripts/restore-assets.mjs` via `postinstall`
- `npm run build` / `npm run dev` run it via `prebuild` / `predev`

The decoded files are byte-identical to the originals. In particular the
handwritten signature (`public/signature.png`, from the transparent pen
signature) must never be re-encoded, JPEG-converted or palette-quantised —
its SHA-256 is `c9cb813485d7c0f58d43a0252571a0167d85dfd7a6cce9a0862db6eec70f81bd`.

| Asset | Source | Used as |
| --- | --- | --- |
| `projects/archiconnect-academy.png` | real screenshot of archiconnect.academy | project card thumbnail |
| `projects/archiconnect-store.png` | real screenshot of archiconnect.store | project card thumbnail |
| `projects/zerofin.png` | real screenshot of zerofin.io | project card thumbnail |
| `projects/*-thumb.jpg` | 960×600 versions of the same screenshots | card thumbnails |
| `projects/archiconnect-academy-banner.jpg` | polished banner built from the real Academy screenshot | Academy detail hero |
| `projects/zerofin-banner.jpg` | polished banner built from the real ZeroFin screenshot | ZeroFin detail hero |
| `projects/archiconnect-store-banner.png` | Store promo banner supplied by Shawon | Store detail hero |
| `signature.png` | pen-handwritten "Mohsin Hossain" signature, transparent PNG | footer |
| `Mohsin-Hossain-Resume.pdf` | Shawon's resume PDF | CV page download |
| `apple-icon.png` (restored to `app/`) | navbar LogoMark dot grid on the blue gradient tile, 180×180 | Apple touch icon |
| `favicon.ico` (restored to `app/`) | same dot-grid mark, 48/32/16px | browser tab icon (fallback) |

`app/icon.svg` is the same dot-grid mark as text (no base64 needed) and is the
primary tab icon in modern browsers. The `icons: { icon: "data:," }` override
that suppressed the favicon was removed from `app/layout.tsx` on Dec 6, 2026
so the file-convention icons take effect.
