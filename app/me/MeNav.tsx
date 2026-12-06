"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/me", label: "Overview" },
  { href: "/me/projects", label: "Projects" },
  { href: "/me/blog", label: "Blog" },
  { href: "/me/cv", label: "CV" },
];

export default function MeNav() {
  const pathname = usePathname();
  return (
    <>
      <p className="me-nav-title">Dashboard</p>
      {LINKS.map((l) => {
        const active =
          l.href === "/me"
            ? pathname === "/me"
            : pathname === l.href || pathname.startsWith(l.href + "/");
        return (
          <Link key={l.href} href={l.href} className={active ? "active" : ""}>
            {l.label}
          </Link>
        );
      })}
    </>
  );
}
