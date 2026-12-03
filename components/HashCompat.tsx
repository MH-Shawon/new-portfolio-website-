"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const SECTION_IDS = ["experience", "github", "skills", "blog"];

// Smooth-scroll to a home section, mirroring the source's goSectionNow:
// jump to the top instantly, then ONE smooth scroll after two animation
// frames, with a 1600ms safety-net snap unless the user took over scrolling.
function goSectionNow(id: string) {
  const jumpTop = () => {
    const el = document.documentElement;
    const prev = el.style.scrollBehavior;
    el.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    el.style.scrollBehavior = prev;
  };
  jumpTop();
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const t = document.getElementById(id);
      if (!t) return;
      t.scrollIntoView({ behavior: "smooth", block: "start" });
      let cancelled = false;
      const cancel = () => {
        cancelled = true;
      };
      window.addEventListener("wheel", cancel, { once: true, passive: true });
      window.addEventListener("touchmove", cancel, { once: true, passive: true });
      setTimeout(() => {
        window.removeEventListener("wheel", cancel);
        window.removeEventListener("touchmove", cancel);
        if (cancelled) return;
        const r = t.getBoundingClientRect();
        if (Math.abs(r.top - 70) > 120) {
          const y = window.scrollY + r.top - 70;
          const el = document.documentElement;
          const prev = el.style.scrollBehavior;
          el.style.scrollBehavior = "auto";
          window.scrollTo(0, y);
          el.style.scrollBehavior = prev;
        }
      }, 1600);
    }),
  );
}

// Hash-compat shim (spec §6): old hash URLs from the single-file site
// (#/work, #/projects, #/projects/<slug>, #/cv) redirect to the new
// real routes, and section hashes (#blog etc.) smooth-scroll on home.
export default function HashCompat() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash || "";
      if (h.startsWith("#/")) {
        if (h === "#/work") router.replace("/work");
        else if (h === "#/cv") router.replace("/cv");
        else if (h === "#/projects") router.replace("/projects");
        else if (h.startsWith("#/projects/"))
          router.replace("/projects/" + decodeURIComponent(h.slice("#/projects/".length)));
        else if (h === "#/" || h === "#") router.replace("/");
        return;
      }
      const id = h.slice(1);
      if (SECTION_IDS.includes(id)) {
        if (pathname !== "/") {
          router.push("/#" + id);
        } else {
          goSectionNow(id);
        }
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [pathname, router]);

  return null;
}
