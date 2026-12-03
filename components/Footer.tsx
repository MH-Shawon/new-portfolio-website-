"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { socialLinks, SOCIAL_ICONS } from "@/data/social";
import type { SocialLink } from "@/types/social";

// Footer Connect icon pill (github, linkedin, x, email) or the Resume/CV pill.
function ConnectButton({ link }: { link: SocialLink }) {
  const tip = link.href ? link.label : link.label + " — link coming soon";
  const inner = (
    <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: SOCIAL_ICONS[link.icon] ?? "" }} />
  );
  if (!link.href) {
    return (
      <span
        className="social-btn is-placeholder"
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
      className="social-btn"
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

function renderFooterTime(): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Dhaka",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    const d = new Date();
    let h = d.getHours();
    const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + String(d.getMinutes()).padStart(2, "0") + " " + ap;
  }
}

export default function Footer() {
  // Live Asia/Dhaka time, updated every 30s. Written straight to the
  // span (initial DOM text is "--:--", as in the source) — no React
  // state, so there is no extra render every 30 seconds.
  const timeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      if (timeRef.current) timeRef.current.textContent = renderFooterTime();
    };
    update();
    const t = setInterval(update, 30000);
    return () => clearInterval(t);
  }, []);

  const connect = socialLinks.filter((l) =>
    ["github", "linkedin", "x", "email"].includes(l.id),
  );

  return (
    <footer>
      <div className="wrap">
        <div className="footer-profile">
          <p className="footer-name">Md. Mohsin Hossain</p>
          <p className="footer-place-time">
            Chattogram · <span id="footerTime" ref={timeRef}>--:--</span>
          </p>
          {/* Transparent pen signature — served byte-identical
              (unoptimized: never re-encoded, JPEG-converted or
              palette-quantised). */}
          <Image
            className="footer-signature"
            src="/signature.png"
            alt="Signature of Mohsin Hossain"
            width={681}
            height={176}
            unoptimized
          />
        </div>
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Navigation</h4>
            <nav aria-label="Footer">
              <Link href="/work">Work</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/#blog" scroll={false}>
                Blog
              </Link>
            </nav>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <nav id="footerConnect" aria-label="Connect">
              <div className="footer-socials">
                {connect.map((l) => (
                  <ConnectButton key={l.id} link={l} />
                ))}
                <Link
                  className="social-btn"
                  data-brand="cv"
                  href="/cv"
                  aria-label="Resume / CV"
                  data-tooltip="Resume / CV"
                  title="Resume / CV"
                >
                  <span
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: SOCIAL_ICONS.file ?? "" }}
                  />
                </Link>
              </div>
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Md. Mohsin Hossain. All rights reserved.</p>
          <p>Last updated Dec 3, 2026</p>
        </div>
      </div>
    </footer>
  );
}
