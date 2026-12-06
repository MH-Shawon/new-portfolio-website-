import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Proxy (Next 16 "proxy.ts", the renamed middleware) — runs BEFORE the
// page streams, which is the only place a 404 / redirect status can
// still be set. See node_modules/next/dist/docs, loading.md "Status
// codes": with Cache Components the prerendered shell is sent first
// (200), so a notFound()/redirect() inside the page runs after the
// headers are fixed and the status stays 200 — even with
// `export const instant = false`. The check must therefore happen
// here, before streaming starts.
//
// Only the two public slug routes are matched, so the rest of the
// site (home, listings, /me dashboard, assets) never pays for a check.
// The slug is checked against the live backend (the source of truth —
// dashboard edits take effect immediately, and drafts / archived
// projects are hidden by the public API, so they 404 here too).
// If the backend is unreachable or slow, the check fails OPEN and the
// request goes through to the page, which renders its own 404 page /
// redirect — just with the old 200 status — instead of breaking the
// page entirely.

export const config = {
  matcher: ["/blog/:slug", "/projects/:slug"],
};

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const match = pathname.match(/^\/(blog|projects)\/([^/]+)$/);
  if (!match) return NextResponse.next();
  const [, kind, slug] = match;
  // A slug ending in a file extension is a static asset (project
  // banner, screenshot, …), not a page slug — let it through
  // untouched. Without this, the matcher /projects/:slug intercepts
  // the banner images (e.g. /projects/zerofin-banner.jpg), the
  // backend answers 404 for that "slug", and the image is redirected
  // to /projects — every project thumbnail breaks and only its alt
  // text shows. Real project/blog slugs never carry an extension.
  if (/\.[a-z0-9]+$/i.test(slug)) return NextResponse.next();
  if (!API_BASE) return NextResponse.next();

  const path =
    kind === "blog" ? `/api/blog/${slug}` : `/api/projects/${slug}`;
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    return NextResponse.next();
  }

  if (res.status === 404) {
    if (kind === "blog") {
      // Unknown blog slug → the site's 404 page, with a real 404.
      return NextResponse.rewrite(new URL("/_not-found", request.url));
    }
    // Unknown project slug → redirect to the Projects listing, with a
    // real redirect status (the page's own redirect() was also
    // swallowed by the streamed 200).
    return NextResponse.redirect(new URL("/projects", request.url));
  }
  return NextResponse.next();
}
