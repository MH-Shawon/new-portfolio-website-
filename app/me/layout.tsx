import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import "./me.css";
import MeNav from "./MeNav";

export const metadata: Metadata = {
  title: "Dashboard — Md Mohsin Hossain",
  description: "Private dashboard: manage projects, blog posts and the CV.",
};

// Private dashboard shell. No public link points here on purpose —
// Shawon opens /me directly. The site header/footer from the root
// layout still render above/below; the dashboard nav lives inside.
// The dashboard loads all data client-side (demo store / API fetch),
// so there is nothing to prerender or prefetch here. Opt the whole
// /me segment out of instant-navigation validation (Next 16 Cache
// Components), which would otherwise block the build on the nav's
// usePathname and the editors' useParams.
export const instant = false;

export default function MeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="me-shell">
      <nav className="me-nav" aria-label="Dashboard">
        <Suspense fallback={<p className="me-nav-title">Dashboard</p>}>
          <MeNav />
        </Suspense>
        <hr className="me-divider" />
        <Link href="/" className="me-back">
          ← Back to site
        </Link>
      </nav>
      <div className="me-main">{children}</div>
    </div>
  );
}
