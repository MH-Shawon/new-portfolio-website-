export type ProjectStatus = "Published"; // only value in use; the pill label is derived

export interface Project {
  id: string; // "p1" | "p6" | "p7" — kept verbatim, do not renumber
  slug: "archiconnect-academy" | "archiconnect-store" | "zerofin";
  title: string;
  category: string;
  status: ProjectStatus;
  archived: boolean; // false for all three
  shortDescription: string; // card
  fullDescription: string; // detail Overview + CV
  technologies: string[]; // in order
  role: string;
  timeline?: string; // e.g. "Jul 2025 – Aug 2026" — shown in the meta block; omit when unknown
  contributions: string[]; // in order
  liveUrl: string;
  githubUrl: ""; // always "" — client work with private code; never render a GitHub button
  featured: boolean; // true for all three
  createdAt: string; // "2025-07-01"
  updatedAt: string; // "2026-08-15"
  thumbnail: string; // /projects/<slug>-banner.* (card image + detail hero)
  thumbnailAlt: string;
  homeShot: string; // /projects/<slug>-thumb.jpg (staged plain screenshot, currently unused)
}
