"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import BlogContent from "./BlogContent";
import { getHeadings } from "@/lib/blog-md";

const CANONICAL_BASE = "https://mohsin-hossain-portfolio.vercel.app";

// One shared renderer for a blog post: the public /blog/[slug] page
// and the live preview in the dashboard editor both use this, so what
// he writes is exactly what appears publicly. Layout matches
// parthoroy.com's post page: a top row (← Blog | Copy link), the meta
// line above the title, and a sticky "On this page" sidebar on the
// left with scrollspy, like the project detail pages.
export interface BlogPostViewData {
  slug?: string;
  title: string;
  excerpt?: string | null;
  date?: string | null;
  readTime?: string | null;
  content?: string;
}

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
    const url = `${CANONICAL_BASE}/blog/${slug}`;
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
    <button type="button" className="blog-copy" onClick={copy}>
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

export default function BlogPostView({
  post,
  showBackLink = true,
}: {
  post: BlogPostViewData;
  showBackLink?: boolean;
}) {
  const headings = useMemo(() => getHeadings(post.content ?? ""), [post.content]);
  const [activeSection, setActiveSection] = useState<string>(
    headings[0]?.id ?? "",
  );
  const meta = [post.date, post.readTime].filter(Boolean).join(" · ");

  // Scrollspy — same as the project detail pages (IntersectionObserver,
  // rootMargin '-96px 0px -55% 0px', threshold 0).
  useEffect(() => {
    if (headings.length === 0) return;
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
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [headings]);

  const jump = (id: string) => {
    const t = document.getElementById(id);
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <article className="blog-post">
      <div className={headings.length > 0 ? "blog-layout" : "blog-layout single"}>
        {headings.length > 0 && (
          <nav className="blog-toc" aria-label="On this page">
            <p>
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M8 6h13" />
                <path d="M8 12h13" />
                <path d="M8 18h13" />
                <path d="M3.5 6h.01" />
                <path d="M3.5 12h.01" />
                <path d="M3.5 18h.01" />
              </svg>
              On this page
            </p>
            {headings.map((h) => (
              <button
                key={h.id}
                type="button"
                className={activeSection === h.id ? "active" : ""}
                onClick={() => jump(h.id)}
              >
                {h.text}
              </button>
            ))}
          </nav>
        )}
        <div className="blog-article">
          {showBackLink && (
            <div className="blog-crumb">
              <Link className="blog-back" href="/blog">
                ← Blog
              </Link>
              {post.slug && <CopyLinkButton slug={post.slug} />}
            </div>
          )}
          {meta && <p className="blog-post-meta">{meta}</p>}
          <h1>{post.title.trim() || "Untitled post"}</h1>
          {post.excerpt && <p className="blog-post-excerpt">{post.excerpt}</p>}
          <BlogContent content={post.content || ""} />
        </div>
      </div>
    </article>
  );
}
