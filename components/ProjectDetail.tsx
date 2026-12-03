"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import { VISIT_PROJECT_SLUGS, projectDomain, statusLabel } from "@/data/projects";
import { MockPreview } from "@/components/MockPreview";

const CANONICAL_BASE = "https://mohsin-hossain-portfolio.vercel.app";

// Plain real-site screenshots (1280×800 captures) for the Showcase.
// The hero above is the polished banner; the Showcase shows the real site.
const SHOWCASE_SHOTS: Record<string, string> = {
  "archiconnect-academy": "/projects/archiconnect-academy.png",
  "archiconnect-store": "/projects/archiconnect-store.png",
  zerofin: "/projects/zerofin.png",
};

function CopyLinkButton({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const copy = async () => {
    const url = `${CANONICAL_BASE}/projects/${slug}`;
    const done = () => {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1600);
    };
    try {
      await navigator.clipboard.writeText(url);
      done();
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch {
        // clipboard unavailable — button stays as-is
      }
      ta.remove();
    }
  };

  return (
    <button type="button" className="pd-copy" onClick={copy}>
      {!copied && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      )}
      {copied ? "Copied" : "Copy link"}
    </button>
  );
}

export default function ProjectDetail({
  project,
  prev,
  next,
}: {
  project: Project;
  prev: Project;
  next: Project;
}) {
  const [activeSection, setActiveSection] = useState("pd-overview");
  const [lightbox, setLightbox] = useState(false);

  const domain = projectDomain(project);
  const label = statusLabel(project);
  const showcaseShot = SHOWCASE_SHOTS[project.slug];
  const hasVisit =
    (VISIT_PROJECT_SLUGS as readonly string[]).includes(project.slug) &&
    Boolean(project.liveUrl) &&
    Boolean(domain);
  const hasShowcase =
    (VISIT_PROJECT_SLUGS as readonly string[]).includes(project.slug) &&
    Boolean(showcaseShot);

  const sections = useMemo(
    () => [
      { id: "pd-overview", label: "Overview" },
      ...(project.contributions.length
        ? [{ id: "pd-contributions", label: "My contributions" }]
        : []),
      ...(hasShowcase ? [{ id: "pd-showcase", label: "Showcase" }] : []),
    ],
    [project.contributions.length, hasShowcase],
  );

  // Scrollspy — verbatim from the source (IntersectionObserver,
  // rootMargin '-96px 0px -55% 0px', threshold 0).
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          setActiveSection(en.target.id);
        });
      },
      { rootMargin: "-96px 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sections]);

  const jump = (id: string) => {
    const t = document.getElementById(id);
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="pd-crumb">
        <Link className="pd-back" href="/projects">
          ← Projects
        </Link>
        <CopyLinkButton slug={project.slug} />
      </div>
      <div className="pd-title-row">
        <h1>{project.title}</h1>
        <span className={`status-badge ${label.toLowerCase()} static`}>
          <i />
          {label}
        </span>
      </div>
      {hasVisit && (
        <div>
          <a
            className="pd-visit"
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
          >
            Visit {domain}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
      <dl className="pd-meta">
        {project.role && (
          <div className="pd-meta-row">
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
        )}
        {project.technologies.length > 0 && (
          <div className="pd-meta-row">
            <dt>Stack</dt>
            <dd>
              <span className="pd-stack">
                {project.technologies.map((t) => (
                  <span className="stack-pill" key={t}>
                    {t}
                  </span>
                ))}
              </span>
            </dd>
          </div>
        )}
      </dl>
      {project.thumbnail ? (
        <div className="pd-hero">
          <Image
            src={project.thumbnail}
            alt={project.thumbnailAlt || project.title}
            width={960}
            height={600}
          />
        </div>
      ) : (
        <div className="pd-hero pd-hero-mock">
          <MockPreview project={project} large />
        </div>
      )}
      <div className="pd-layout">
        <nav className="pd-toc" aria-label="On this page">
          <p>On this page</p>
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              data-target={s.id}
              className={activeSection === s.id ? "active" : ""}
              onClick={() => jump(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <div className="pd-body">
          <section id="pd-overview">
            <h2>Overview</h2>
            <p>{project.fullDescription}</p>
          </section>
          {project.contributions.length > 0 && (
            <section id="pd-contributions">
              <h2>My contributions</h2>
              <ul>
                {project.contributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>
          )}
          {hasShowcase && showcaseShot && (
            <section id="pd-showcase">
              <h2>Showcase</h2>
              <div className="pd-showcase">
                <figure className="pd-shot-wrap">
                  <button
                    type="button"
                    className="pd-shot"
                    onClick={() => setLightbox(true)}
                    aria-label={`Open the ${project.title} screenshot larger`}
                  >
                    <Image
                      src={showcaseShot}
                      alt={`${project.title} — screenshot of the live site`}
                      loading="lazy"
                      width={1280}
                      height={800}
                    />
                  </button>
                  <figcaption className="pd-cap">
                    {project.title} — live site{domain ? ` · ${domain}` : ""}
                  </figcaption>
                </figure>
              </div>
            </section>
          )}
        </div>
      </div>
      <hr className="divider" style={{ marginTop: "52px" }} />
      <div className="pd-more" style={{ marginTop: "10px" }}>
        <Link
          className="pd-prev"
          href={`/projects/${prev.slug}`}
          aria-label={`Previous project: ${prev.title}`}
        >
          ← Previous
        </Link>
        <Link
          className="pd-next"
          href={`/projects/${next.slug}`}
          aria-label={`Next project: ${next.title}`}
        >
          Next →
        </Link>
      </div>
      {showcaseShot && (
        <div
          className={`pd-lightbox${lightbox ? " open" : ""}`}
          id="pdLightbox"
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot enlarged"
        >
          <Image
            src={showcaseShot}
            alt={`${project.title} — screenshot of the live site`}
            width={1280}
            height={800}
          />
        </div>
      )}
    </>
  );
}
