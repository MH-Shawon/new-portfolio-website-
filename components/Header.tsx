"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Logo mark: 5×5 dot grid, copied verbatim from the source header.
function LogoMark() {
  const dots: [number, number, boolean][] = [];
  for (const y of [2, 6, 10, 14, 18]) {
    for (const x of [2, 6, 10, 14, 18]) {
      // dim dots match the source pattern exactly
      const dim =
        (y === 2 && x !== 2 && x !== 18) ||
        (y === 6 && x === 10) ||
        (y === 10 && (x === 6 || x === 14)) ||
        (y === 14 && (x === 6 || x === 10 || x === 14)) ||
        (y === 18 && (x === 6 || x === 10 || x === 14));
      dots.push([x, y, dim]);
    }
  }
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="none">
        {dots.map(([cx, cy, dim], i) => (
          <circle key={i} cx={cx} cy={cy} r="1.7" fill="#fff" opacity={dim ? ".22" : undefined} />
        ))}
      </svg>
    </span>
  );
}

function toggleTheme() {
  const el = document.documentElement;
  const next = el.classList.contains("dark") ? "light" : "dark";
  const apply = () => {
    el.classList.remove("light", "dark");
    el.classList.add(next);
  };
  const reduce = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  if (reduce) {
    apply();
    return;
  }
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => void;
  };
  if (typeof doc.startViewTransition === "function") {
    try {
      doc.startViewTransition(apply);
      return;
    } catch {
      // fall through to the fade fallback
    }
  }
  el.classList.add("theme-fade");
  apply();
  setTimeout(() => el.classList.remove("theme-fade"), 600);
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Any navigation closes the mobile menu (source: closeMenu() runs on
  // every route change). Adjusted during render — the documented
  // "adjust state when a prop changes" pattern — not in an effect.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo">
          <LogoMark />
          <span>Md. Mohsin Hossain</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/work">Work</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/#blog" scroll={false}>
            Blog
          </Link>
          <button
            className="theme-btn"
            type="button"
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
            onClick={toggleTheme}
          >
            <svg
              className="moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
            <svg
              className="sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          </button>
        </nav>
        <button
          className="menu-btn"
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          Menu
        </button>
      </div>
      <div className={`mobile-nav${menuOpen ? " open" : ""}`}>
        <Link href="/work">Work</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/#blog" scroll={false}>
          Blog
        </Link>
      </div>
    </header>
  );
}
