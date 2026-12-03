"use client";

import { memo, useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { socialLinks, SOCIAL_ICONS } from "@/data/social";
import type { SocialLink } from "@/types/social";

const CHAR_MS = 240; // each character's own blur cross-fade

function staggerFor(len: number): number {
  return Math.max(12, Math.min(20, Math.round(400 / Math.max(len, 1))));
}

// Per-character blur-wave rotator, verbatim logic from the source:
// each phrase holds 2300ms, then old letters blur out and new letters
// blur in, staggered left→right. Pauses in hidden tabs; reduced-motion
// users keep the static first phrase. Memoised so parent re-renders
// (e.g. the copy-email feedback) never disturb its DOM-managed spans.
const RoleRotator = memo(function RoleRotator({ phrases }: { phrases: string[] }) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = textRef.current;
    const wrap = wrapRef.current;
    if (!el || !wrap || phrases.length <= 1) return;
    const reduce = Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    if (reduce) {
      el.textContent = phrases[0];
      return;
    }

    const fillChars = (
      layer: HTMLElement,
      phrase: string,
      hidden: boolean,
      delayOffset: number,
    ) => {
      const stag = staggerFor(phrase.length);
      layer.innerHTML = "";
      Array.from(phrase).forEach((ch, idx) => {
        const s = document.createElement("span");
        s.className = "hero-char" + (hidden ? " is-hidden" : "");
        s.textContent = ch === " " ? "\u00A0" : ch;
        s.style.transitionDelay = delayOffset + idx * stag + "ms";
        layer.appendChild(s);
      });
      return stag;
    };

    let i = 0;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let removalTimer: ReturnType<typeof setTimeout> | null = null;
    fillChars(el, phrases[0], false, 0);

    const schedule = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(swap, 2300);
    };
    const swap = () => {
      if (document.hidden) {
        schedule();
        return;
      }
      const oldPhrase = phrases[i];
      i = (i + 1) % phrases.length;
      const newPhrase = phrases[i];
      const len = Math.max(oldPhrase.length, newPhrase.length);
      const oldLayer = document.createElement("span");
      oldLayer.className = "hero-role-text role-layer-old";
      oldLayer.setAttribute("aria-hidden", "true");
      fillChars(oldLayer, oldPhrase, false, 0);
      wrap.appendChild(oldLayer);
      fillChars(el, newPhrase, true, 70);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          oldLayer.querySelectorAll(".hero-char").forEach((c) => c.classList.add("is-hidden"));
          el.querySelectorAll(".hero-char").forEach((c) => c.classList.remove("is-hidden"));
        }),
      );
      const total = 70 + len * staggerFor(len) + CHAR_MS + 80;
      removalTimer = setTimeout(() => {
        oldLayer.remove();
        el.querySelectorAll(".hero-char").forEach((c) => {
          (c as HTMLElement).style.transitionDelay = "0ms";
        });
      }, total);
      schedule();
    };
    schedule();
    return () => {
      if (timer) clearTimeout(timer);
      if (removalTimer) clearTimeout(removalTimer);
    };
  }, [phrases]);

  return (
    <span className="hero-role-rotator" aria-hidden="true" ref={wrapRef}>
      <span className="hero-role-text" id="heroRoleText" ref={textRef}>
        {phrases[0]}
      </span>
    </span>
  );
});

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const [showAddress, setShowAddress] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = async () => {
    const link = socialLinks.find((l) => l.id === "email");
    const addr =
      link && link.href.startsWith("mailto:") ? link.href.slice(7) : "mohsinshawon18@gmail.com";
    const show = () => {
      setCopied(true);
      setShowAddress(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    };
    try {
      await navigator.clipboard.writeText(addr);
      show();
    } catch {
      const ta = document.createElement("textarea");
      ta.value = addr;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        show();
      } catch {
        setShowAddress(true);
        setCopied(true);
      }
      ta.remove();
    }
  };

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const link = socialLinks.find((l) => l.id === "email");
  const addr =
    link && link.href.startsWith("mailto:") ? link.href.slice(7) : "mohsinshawon18@gmail.com";

  return (
    <>
      <button
        type="button"
        className="copy-email-btn"
        onClick={copy}
        aria-label={`Copy email address ${addr}`}
        title="Copy email"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      </button>
      <span className={`copy-feedback${copied ? " show" : ""}`} aria-live="polite">
        {copied ? (showAddress ? addr : "Copied") : ""}
      </span>
    </>
  );
}

// Hero social pill (github, linkedin, x only — no Email, no Fiverr).
function HeroPill({ link }: { link: SocialLink }) {
  const tip = link.href ? link.label : link.label + " — link coming soon";
  const inner = (
    <>
      <span
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: SOCIAL_ICONS[link.icon] ?? "" }}
      />
      <span>{link.label}</span>
    </>
  );
  if (!link.href) {
    return (
      <span
        className="social-pill is-placeholder"
        data-brand={link.id}
        role="img"
        aria-label={`${link.label} (profile link not added yet)`}
        data-tooltip={tip}
        title={tip}
      >
        {inner}
      </span>
    );
  }
  const ext =
    link.href.startsWith("mailto:")
      ? {}
      : { target: "_blank" as const, rel: "noreferrer noopener" };
  return (
    <a
      className="social-pill"
      data-brand={link.id}
      href={link.href}
      {...ext}
      aria-label={link.label}
      data-tooltip={link.label}
      title={link.label}
    >
      {inner}
    </a>
  );
}

export default function Hero() {
  const heroPills = socialLinks.filter((l) => ["github", "linkedin", "x"].includes(l.id));
  return (
    <section className="hero-band">
      <div className="hero wrap">
        <div className="hero-col">
          <h1 id="heroName">{profile.name}</h1>
          <p className="hero-role">
            <span className="sr-only">
              Full-Stack Developer — React, Next.js, TypeScript, Node.js and PostgreSQL
            </span>
            <RoleRotator phrases={profile.rotatingRoles} />
          </p>
          <div className="hero-body" id="heroIntro">
            {/* Intro paragraphs 1–2: verbatim HTML from profile.intro. */}
            <p dangerouslySetInnerHTML={{ __html: profile.intro[0] }} />
            <p dangerouslySetInnerHTML={{ __html: profile.intro[1] }} />
            {/* Paragraph 3 rendered as JSX so the copy button is interactive. */}
            <p>
              Have an <strong>idea</strong> or a <strong>role</strong> in mind? Say hi at{" "}
              <a className="mail-link" href="mailto:mohsinshawon18@gmail.com">
                mohsinshawon18@gmail.com
              </a>{" "}
              <CopyEmailButton /> or find me below.
            </p>
          </div>
          <div className="social-pills" id="heroSocials" aria-label="Social links">
            {heroPills.map((l) => (
              <HeroPill key={l.id} link={l} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
