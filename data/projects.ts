import type { Project } from "@/types/project";

// The 3 resume projects ONLY. No Power Tools, ReallyBrief, TaskFlow or
// E2E Starter anywhere — they were removed Dec 3, 2026 per Shawon.
// Card images are the polished banners (project.thumbnail), filling the
// frame panel; banners are also the detail heroes. Plain real-site
// screenshots (/projects/<slug>.png, 1280×800) are the Showcase images
// on detail pages. The *-thumb.jpg files stay staged in public/ but are
// currently unused.
export const projects: Project[] = [
  {
    "id": "p1",
    "slug": "archiconnect-academy",
    "title": "ArchiConnect Academy",
    "category": "Learning Platform",
    "status": "Published",
    "archived": false,
    "shortDescription": "Learner-facing interfaces for an online learning platform — course discovery, learner dashboards and learning resources.",
    "fullDescription": "Developed and refined learner-facing interfaces for an online learning platform, including course discovery, learner dashboards, and learning resources.",
    "technologies": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "TanStack Query"
    ],
    "role": "Frontend Developer",
    "timeline": "Jul 2025 – Aug 2026",
    "contributions": [
      "Developed and refined learner-facing interfaces for the learning platform",
      "Built course discovery, learner dashboard and learning resource views",
      "Integrated application data flows using TanStack Query and Firebase"
    ],
    "liveUrl": "https://archiconnect.academy/",
    "githubUrl": "",
    "featured": true,
    "createdAt": "2025-07-01",
    "updatedAt": "2026-08-15",
    "thumbnailAlt": "ArchiConnect Academy — promotional banner showing the real archiconnect.academy website on a laptop",
    "thumbnail": "/projects/archiconnect-academy-banner.jpg",
    "homeShot": "/projects/archiconnect-academy-thumb.jpg"
  },
  {
    "id": "p6",
    "slug": "archiconnect-store",
    "title": "ArchiConnect Store",
    "category": "E-commerce",
    "status": "Published",
    "archived": false,
    "shortDescription": "Frontend of a construction-materials e-commerce platform, helping users discover and purchase building and home-improvement supplies.",
    "fullDescription": "Contributed to the frontend of a construction-materials e-commerce platform, helping users discover and purchase building and home-improvement supplies. Supported data integration and quality assurance.",
    "technologies": [
      "Next.js",
      "TypeScript",
      "React.js",
      "TypeORM",
      "Zod",
      "Tailwind CSS",
      "TanStack Query",
      "shadcn/ui"
    ],
    "role": "Frontend Developer & QA Tester",
    "timeline": "Jul 2025 – Aug 2026",
    "contributions": [
      "Contributed to the storefront frontend for discovering and purchasing building and home-improvement supplies",
      "Supported data integration across the platform",
      "Performed quality assurance on key user flows"
    ],
    "liveUrl": "https://archiconnect.store/",
    "githubUrl": "",
    "featured": true,
    "createdAt": "2025-07-01",
    "updatedAt": "2026-08-15",
    "thumbnailAlt": "ArchiConnect Store — promotional banner showing the store on laptop and phone",
    "thumbnail": "/projects/archiconnect-store-banner.png",
    "homeShot": "/projects/archiconnect-store-thumb.jpg"
  },
  {
    "id": "p7",
    "slug": "zerofin",
    "title": "ZeroFin",
    "category": "Web Application",
    "status": "Published",
    "archived": false,
    "shortDescription": "Responsive application interfaces with frontend data flows integrated with backend services.",
    "fullDescription": "Built responsive application interfaces and integrated frontend data flows with backend services.",
    "technologies": [
      "Next.js",
      "TypeScript",
      "React.js",
      "TanStack Query",
      "shadcn/ui",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "SSE",
      "Google Auth"
    ],
    "role": "Frontend Developer",
    "timeline": "Nov 2025 – Present",
    "contributions": [
      "Built responsive application interfaces",
      "Integrated frontend data flows with backend services",
      "Built the interface with Next.js, TypeScript and shadcn/ui components"
    ],
    "liveUrl": "https://zerofin.io/",
    "githubUrl": "",
    "featured": true,
    "createdAt": "2025-07-01",
    "updatedAt": "2026-08-15",
    "thumbnailAlt": "ZeroFin — promotional banner showing the real zerofin.io website on a laptop",
    "thumbnail": "/projects/zerofin-banner.jpg",
    "homeShot": "/projects/zerofin-thumb.jpg"
  }
];

export const LIVE_PROJECT_SLUGS = ['archiconnect-academy', 'archiconnect-store', 'zerofin'] as const;
export const VISIT_PROJECT_SLUGS = ['archiconnect-academy', 'archiconnect-store', 'zerofin'] as const;

export function statusLabel(p: Project): "Live" | "Archived" {
  return (LIVE_PROJECT_SLUGS as readonly string[]).includes(p.slug) ? "Live" : "Archived";
}

export function projectDomain(p: Project): string {
  if (!p.liveUrl) return "";
  try {
    return new URL(p.liveUrl).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}
