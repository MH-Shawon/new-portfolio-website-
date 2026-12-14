import { profile, siteSettings } from "@/data/profile";
import { projects } from "@/data/projects";
import { experiences } from "@/data/experience";
import { education } from "@/data/education";
import { skillGroups, skillsExtra } from "@/data/skills";
import { socialLinks } from "@/data/social";
import { blogPosts } from "@/data/blog";
import type { Project } from "@/types/project";
import type { BlogPost } from "@/types/blog";

// Async service layer mirroring the source site's get*() functions.
//
// Phase 3: projects, blog posts and the CV download read the live
// backend when NEXT_PUBLIC_API_URL is set, so edits made in the /me
// dashboard show on the public site. The static data files stay as the
// fallback when the API is unreachable (or the variable is unset, e.g.
// local dev) — the API was seeded from these same files, so the
// rendered content is identical either way. Profile, experience,
// education, skills and social links are not managed in the dashboard,
// so they still read the static files.
//
// Reads use cache: "no-store", so the pages render the current
// database state on every request instead of the build-time snapshot —
// that is what makes a dashboard edit visible publicly without a
// redeploy. A 404 from the API means "not public" (archived project /
// unknown slug / no CV uploaded yet): it is honoured, NOT papered over
// with the static copy, so archiving in /me really hides the project.

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

type ApiResult<T> =
  | { status: "ok"; data: T }
  | { status: "not-found" }
  | { status: "unavailable" };

async function apiGet<T>(path: string): Promise<ApiResult<T>> {
  if (!API_BASE) return { status: "unavailable" };
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, { cache: "no-store" });
  } catch {
    return { status: "unavailable" };
  }
  if (res.status === 404) return { status: "not-found" };
  if (!res.ok) return { status: "unavailable" };
  try {
    return { status: "ok", data: (await res.json()) as T };
  } catch {
    return { status: "unavailable" };
  }
}

const delay = <T>(v: T): Promise<T> => Promise.resolve(v);

export async function getProfile() {
  return delay(profile);
}

export async function getSiteSettings() {
  return delay(siteSettings);
}

export async function getProjects(): Promise<Project[]> {
  const live = await apiGet<Project[]>("/api/projects");
  if (live.status === "ok" && Array.isArray(live.data)) return live.data;
  return delay(projects);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const all = await getProjects();
  return all.filter((p) => p.featured).slice(0, 3);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const live = await apiGet<Project>(`/api/projects/${encodeURIComponent(slug)}`);
  if (live.status === "ok") return live.data;
  if (live.status === "not-found") return undefined;
  return delay(projects.find((p) => p.slug === slug));
}

export async function getSkills() {
  return delay(skillGroups);
}

export async function getSkillsExtra() {
  return delay(skillsExtra);
}

export async function getExperiences() {
  return delay(experiences);
}

export async function getSocialLinks() {
  return delay(socialLinks);
}

export async function getEducation() {
  return delay(education);
}

export async function getCertifications() {
  return delay(education);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const live = await apiGet<BlogPost[]>("/api/blog");
  if (live.status === "ok" && Array.isArray(live.data)) {
    return live.data
      .map((p) => ({
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt ?? undefined,
        content: p.content ?? undefined,
        coverImage: p.coverImage ?? undefined,
        date: p.date ?? undefined,
        readTime: p.readTime ?? undefined,
        status: p.status,
      }))
      .sort((a, b) => Date.parse(b.date ?? "") - Date.parse(a.date ?? ""));
  }
  return delay(blogPosts);
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPost | undefined> {
  const live = await apiGet<BlogPost>(`/api/blog/${encodeURIComponent(slug)}`);
  if (live.status === "ok") {
    const p = live.data;
    return {
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt ?? undefined,
      content: p.content ?? undefined,
      coverImage: p.coverImage ?? undefined,
      date: p.date ?? undefined,
      readTime: p.readTime ?? undefined,
      status: p.status,
    };
  }
  if (live.status === "not-found") return undefined;
  return delay(blogPosts.find((p) => p.slug === slug));
}

export interface CvDownload {
  url: string;
  fileName: string;
}

// Latest CV uploaded via /me, or null when none has been uploaded yet
// (the static resume PDF in public/ is the download then).
export async function getCv(): Promise<CvDownload | null> {
  const live = await apiGet<{ fileUrl: string; fileName: string }>("/api/cv");
  if (live.status === "ok") {
    return { url: live.data.fileUrl, fileName: live.data.fileName };
  }
  return null;
}
