// The only way dashboard pages talk to data. One switch:
// - NEXT_PUBLIC_API_URL set → LIVE mode: fetch the backend API
//   (portfolio-backend, base URL from the env var).
// - Unset/empty → DEMO mode: the localStorage-backed demo store
//   (lib/dashboard/demo.ts). Nothing is uploaded anywhere in demo mode.
//
// Live mode lists use the admin endpoints (GET /api/admin/projects and
// /api/admin/blog) so archived projects and draft posts show up too;
// the public endpoints hide those.

import {
  loadDemoState,
  saveDemoState,
  todayStr,
} from "./demo";
import type { CvInfo, DashboardPost, DashboardProject } from "./types";

export const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "")
  .trim()
  .replace(/\/+$/, "");
export const IS_LIVE = API_BASE.length > 0;
export const IS_DEMO = !IS_LIVE;

async function apiJson(path: string, init?: RequestInit): Promise<unknown> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const body = (await res.json()) as { error?: string };
      // Keep the status in the message: callers match on it (getCv
      // treats a 404 as "no CV yet"), so the body text must not
      // replace it.
      if (body?.error) msg = `${body.error} (${res.status})`;
    } catch {
      // keep the status message
    }
    throw new Error(msg);
  }
  return res.json() as Promise<unknown>;
}

async function apiForm(path: string, form: FormData): Promise<unknown> {
  const res = await fetch(`${API_BASE}${path}`, { method: "POST", body: form });
  if (!res.ok) {
    let msg = `Upload failed (${res.status})`;
    try {
      const body = (await res.json()) as { error?: string };
      if (body?.error) msg = `${body.error} (${res.status})`;
    } catch {
      // keep the status message
    }
    throw new Error(msg);
  }
  return res.json() as Promise<unknown>;
}

function projectPayload(p: DashboardProject): Record<string, unknown> {
  const { id: _id, createdAt: _c, updatedAt: _u, ...rest } = p;
  return rest;
}

function postPayload(p: DashboardPost): Record<string, unknown> {
  const { id: _id, createdAt: _c, updatedAt: _u, ...rest } = p;
  return rest;
}

// ----- Projects -----

export async function listProjects(): Promise<DashboardProject[]> {
  if (IS_LIVE) {
    return (await apiJson("/api/admin/projects")) as DashboardProject[];
  }
  return loadDemoState().projects;
}

export async function getProject(id: string): Promise<DashboardProject> {
  if (IS_LIVE) {
    const all = await listProjects();
    const found = all.find((p) => p.id === id);
    if (!found) throw new Error("Project not found");
    // The admin list already carries the full project — do not re-fetch
    // it from the public endpoint, which hides archived projects.
    return found;
  }
  const found = loadDemoState().projects.find((p) => p.id === id);
  if (!found) throw new Error("Project not found");
  return found;
}

export interface ProjectUploads {
  thumbnailFile?: File | null;
  homeShotFile?: File | null;
}

export async function saveProject(
  p: DashboardProject,
  isNew: boolean,
  uploads?: ProjectUploads,
): Promise<DashboardProject> {
  if (IS_LIVE) {
    let next = { ...p };
    if (uploads?.thumbnailFile) {
      const { url } = await uploadImage(uploads.thumbnailFile, "projects");
      next = { ...next, thumbnail: url };
    }
    if (uploads?.homeShotFile) {
      const { url } = await uploadImage(uploads.homeShotFile, "projects");
      next = { ...next, homeShot: url };
    }
    const body = projectPayload(next);
    if (isNew) {
      return (await apiJson("/api/admin/projects", {
        method: "POST",
        body: JSON.stringify(body),
      })) as DashboardProject;
    }
    return (await apiJson(`/api/admin/projects/${encodeURIComponent(p.id)}`, {
      method: "PUT",
      body: JSON.stringify(body),
    })) as DashboardProject;
  }
  const state = loadDemoState();
  const now = todayStr();
  let next = { ...p, updatedAt: now };
  if (uploads?.thumbnailFile) {
    next = { ...next, thumbnail: URL.createObjectURL(uploads.thumbnailFile) };
    state.uploadNames[`${p.id}:thumbnail`] = uploads.thumbnailFile.name;
  }
  if (uploads?.homeShotFile) {
    next = { ...next, homeShot: URL.createObjectURL(uploads.homeShotFile) };
    state.uploadNames[`${p.id}:homeShot`] = uploads.homeShotFile.name;
  }
  if (isNew) {
    next = { ...next, createdAt: now };
    state.projects = [...state.projects, next];
  } else {
    state.projects = state.projects.map((x) => (x.id === p.id ? next : x));
  }
  saveDemoState(state);
  return next;
}

export async function deleteProject(id: string): Promise<void> {
  if (IS_LIVE) {
    await apiJson(`/api/admin/projects/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    return;
  }
  const state = loadDemoState();
  state.projects = state.projects.filter((p) => p.id !== id);
  saveDemoState(state);
}

// ----- Blog -----

export async function listPosts(): Promise<DashboardPost[]> {
  if (IS_LIVE) {
    return (await apiJson("/api/admin/blog")) as DashboardPost[];
  }
  return loadDemoState().posts;
}

export async function getPost(id: string): Promise<DashboardPost> {
  if (IS_LIVE) {
    const all = await listPosts();
    const found = all.find((p) => p.id === id);
    if (!found) throw new Error("Post not found");
    // The admin list already carries the full post — do not re-fetch
    // it from the public endpoint, which hides drafts.
    return found;
  }
  const found = loadDemoState().posts.find((p) => p.id === id);
  if (!found) throw new Error("Post not found");
  return found;
}

export async function savePost(
  p: DashboardPost,
  isNew: boolean,
  coverFile?: File | null,
): Promise<DashboardPost> {
  if (IS_LIVE) {
    let next = { ...p };
    if (coverFile) {
      const { url } = await uploadImage(coverFile, "blog");
      next = { ...next, coverImage: url };
    }
    const body = postPayload(next);
    if (isNew) {
      return (await apiJson("/api/admin/blog", {
        method: "POST",
        body: JSON.stringify(body),
      })) as DashboardPost;
    }
    return (await apiJson(`/api/admin/blog/${encodeURIComponent(p.id)}`, {
      method: "PUT",
      body: JSON.stringify(body),
    })) as DashboardPost;
  }
  const state = loadDemoState();
  const now = todayStr();
  let next = { ...p, updatedAt: now };
  if (coverFile) {
    next = { ...next, coverImage: URL.createObjectURL(coverFile) };
    state.uploadNames[`post:${p.id}:coverImage`] = coverFile.name;
  }
  if (isNew) {
    next = { ...next, createdAt: now };
    state.posts = [...state.posts, next];
  } else {
    state.posts = state.posts.map((x) => (x.id === p.id ? next : x));
  }
  saveDemoState(state);
  return next;
}

export async function deletePost(id: string): Promise<void> {
  if (IS_LIVE) {
    await apiJson(`/api/admin/blog/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    return;
  }
  const state = loadDemoState();
  state.posts = state.posts.filter((p) => p.id !== id);
  saveDemoState(state);
}

// ----- CV -----

export async function getCv(): Promise<CvInfo | null> {
  if (IS_LIVE) {
    try {
      const rec = (await apiJson("/api/cv")) as {
        fileName: string;
        fileUrl: string;
        uploadedAt: string;
      };
      return {
        fileName: rec.fileName,
        fileUrl: rec.fileUrl,
        uploadedAt: rec.uploadedAt,
      };
    } catch (err) {
      if (err instanceof Error && err.message.includes("404")) return null;
      throw err;
    }
  }
  return loadDemoState().cv;
}

export async function uploadCv(file: File): Promise<CvInfo> {
  if (file.type !== "application/pdf") {
    throw new Error("Only PDF files are accepted for the CV");
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error("CV PDF must be 10 MB or smaller");
  }
  if (IS_LIVE) {
    const form = new FormData();
    form.append("file", file);
    const rec = (await apiForm("/api/admin/cv", form)) as {
      fileName: string;
      fileUrl: string;
      uploadedAt: string;
    };
    return {
      fileName: rec.fileName,
      fileUrl: rec.fileUrl,
      uploadedAt: rec.uploadedAt,
    };
  }
  const state = loadDemoState();
  state.cv = {
    fileName: file.name,
    fileUrl: URL.createObjectURL(file),
    uploadedAt: new Date().toISOString(),
    demo: true,
  };
  state.uploadNames["cv"] = file.name;
  saveDemoState(state);
  return state.cv;
}

// ----- Image upload -----

export async function uploadImage(
  file: File,
  folder: "projects" | "blog",
): Promise<{ url: string; name: string }> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files are accepted");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Images must be 5 MB or smaller");
  }
  if (IS_LIVE) {
    const form = new FormData();
    form.append("file", file);
    form.append("folder", folder);
    const res = (await apiForm("/api/admin/upload", form)) as { url: string };
    return { url: res.url, name: file.name };
  }
  // Demo mode: local preview only — nothing is uploaded anywhere.
  return { url: URL.createObjectURL(file), name: file.name };
}
