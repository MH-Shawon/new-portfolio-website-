import type { ReactNode } from "react";

// Helpers for the Markdown blog posts: heading ids (for the
// "On this page" anchors) and the heading list for the table of
// contents. Both use the same slugify, so the TOC links always match
// the rendered heading ids.

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function isElementWithProps(
  value: unknown,
): value is { props?: { children?: ReactNode } } {
  return typeof value === "object" && value !== null && "props" in value;
}

export function extractText(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(extractText).join("");
  }
  if (isElementWithProps(children)) {
    return extractText(children.props?.children);
  }
  return "";
}

export interface PostHeading {
  id: string;
  text: string;
  level: number;
}

export function getHeadings(markdown: string): PostHeading[] {
  const out: PostHeading[] = [];
  for (const line of markdown.split("\n")) {
    const m = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (m) {
      const text = m[2].replace(/\*\*([^*]+)\*\*/g, "$1").trim();
      out.push({ id: slugifyHeading(text), text, level: m[1].length });
    }
  }
  return out;
}
