// Demo store for the /me dashboard (used while NEXT_PUBLIC_API_URL is
// unset). Seed data is the 3 real projects verbatim from
// data/projects.ts — imported directly, never re-typed — and the blog
// starts empty, exactly like the public site. Writes persist in
// localStorage so edits survive reloads; "Reset demo data" restores
// the seed.
//
// Demo uploads are never sent anywhere: a picked file gets a local
// preview via URL.createObjectURL and only its file name is recorded.
// Object URLs die on reload, so on load any leftover "blob:" value is
// replaced with the recorded file name (or ""), never a broken image.

import { projects as seedProjects } from "@/data/projects";
import type { CvInfo, DashboardPost, DashboardProject } from "./types";

export const DEMO_STORAGE_KEY = "me-demo-v1";

export interface DemoState {
  projects: DashboardProject[];
  posts: DashboardPost[];
  cv: CvInfo;
  // File names of demo uploads, keyed `${id}:${field}` (projects) or
  // `post:${id}:coverImage` (posts) or `cv`.
  uploadNames: Record<string, string>;
}

// The current resume, still served from the frontend's public/ folder
// until the first real upload via the backend.
export const DEMO_CV: CvInfo = {
  fileName: "Mohsin_Hossain_Resume.pdf",
  fileUrl: "/Mohsin-Hossain-Resume.pdf",
  uploadedAt: null,
};

export function seedDemoState(): DemoState {
  return {
    projects: seedProjects.map((p) => ({
      ...p,
      technologies: [...p.technologies],
      contributions: [...p.contributions],
    })),
    posts: [],
    cv: { ...DEMO_CV },
    uploadNames: {},
  };
}

function sanitizeField(
  value: string | undefined | null,
  key: string,
  names: Record<string, string>,
): string {
  if (value && value.startsWith("blob:")) return names[key] ?? "";
  return value ?? "";
}

function readState(): DemoState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DemoState;
    const names = parsed.uploadNames ?? {};
    parsed.projects = (parsed.projects ?? []).map((p) => ({
      ...p,
      technologies: p.technologies ?? [],
      contributions: p.contributions ?? [],
      thumbnail: sanitizeField(p.thumbnail, `${p.id}:thumbnail`, names),
      homeShot: sanitizeField(p.homeShot, `${p.id}:homeShot`, names),
    }));
    parsed.posts = (parsed.posts ?? []).map((post) => ({
      ...post,
      coverImage: sanitizeField(
        post.coverImage,
        `post:${post.id}:coverImage`,
        names,
      ) || null,
    }));
    if (parsed.cv?.fileUrl?.startsWith("blob:")) {
      parsed.cv = { ...parsed.cv, fileUrl: "" };
    }
    parsed.uploadNames = names;
    return parsed;
  } catch {
    return null;
  }
}

export function loadDemoState(): DemoState {
  return readState() ?? seedDemoState();
}

export function saveDemoState(state: DemoState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
}

export function resetDemoState(): DemoState {
  const fresh = seedDemoState();
  saveDemoState(fresh);
  return fresh;
}

export function demoUploadName(
  state: DemoState,
  key: string,
): string | undefined {
  return state.uploadNames[key];
}

export function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}
