// Restores binary assets (project screenshots, signature, resume PDF) from the
// base64 text files in assets/ into public/.
//
// Why: the GitHub push tooling available here transports UTF-8 text only, so
// binary files cannot be pushed directly. The binaries are stored in the repo
// as base64 text (assets/*.b64) and decoded on install/build. The decoded
// files are byte-identical to the originals (the signature PNG's SHA-256 is
// verified in ASSETS.md). Run automatically via `postinstall` and `prebuild`.
// Safe to run repeatedly: it only writes files that are missing.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// b64 file (in assets/) -> destination (in public/)
const FILES = {
  "projects_archiconnect-academy.png.b64": "projects/archiconnect-academy.png",
  "projects_archiconnect-academy-thumb.jpg.b64":
    "projects/archiconnect-academy-thumb.jpg",
  "projects_archiconnect-store.png.b64": "projects/archiconnect-store.png",
  "projects_archiconnect-store-thumb.jpg.b64":
    "projects/archiconnect-store-thumb.jpg",
  "projects_zerofin.png.b64": "projects/zerofin.png",
  "projects_zerofin-thumb.jpg.b64": "projects/zerofin-thumb.jpg",
  "projects_archiconnect-academy-banner.jpg.b64":
    "projects/archiconnect-academy-banner.jpg",
  "projects_zerofin-banner.jpg.b64": "projects/zerofin-banner.jpg",
  "projects_archiconnect-store-banner.png.b64":
    "projects/archiconnect-store-banner.png",
  "signature.png.b64": "signature.png",
  "Mohsin-Hossain-Resume.pdf.b64": "Mohsin-Hossain-Resume.pdf",
};

// Favicon binaries (Dec 6, 2026): same b64 mechanism, but the destination
// is app/ — Next.js file conventions serve app/favicon.ico and
// app/apple-icon.png as the tab icon and the Apple touch icon.
// app/icon.svg is text and lives in the repo directly (no b64 needed).
// OG image (Dec 7, 2026): app/opengraph-image.png is served by Next.js
// as /opengraph-image.png and used as the og:image for link previews
// (LinkedIn, Twitter, WhatsApp). Same b64 mechanism.
const APP_FILES = {
  "apple-icon.png.b64": "app/apple-icon.png",
  "favicon.ico.b64": "app/favicon.ico",
  "opengraph-image.png.b64": "app/opengraph-image.png",
};

let restored = 0;
for (const [src, dest] of Object.entries(FILES)) {
  const destPath = join(root, "public", dest);
  if (existsSync(destPath)) continue;
  const b64 = readFileSync(join(root, "assets", src), "utf8").trim();
  mkdirSync(dirname(destPath), { recursive: true });
  writeFileSync(destPath, Buffer.from(b64, "base64"));
  restored++;
  console.log(`restored public/${dest}`);
}
for (const [src, dest] of Object.entries(APP_FILES)) {
  const destPath = join(root, dest);
  if (existsSync(destPath)) continue;
  const b64 = readFileSync(join(root, "assets", src), "utf8").trim();
  mkdirSync(dirname(destPath), { recursive: true });
  writeFileSync(destPath, Buffer.from(b64, "base64"));
  restored++;
  console.log(`restored ${dest}`);
}
if (restored === 0) console.log("assets: all binary assets already present.");
