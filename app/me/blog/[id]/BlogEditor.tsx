"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import BlogPostView from "@/components/BlogPostView";
import { getPost, IS_DEMO, savePost } from "@/lib/dashboard/api";
import { todayStr } from "@/lib/dashboard/demo";
import type { DashboardPost } from "@/lib/dashboard/types";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function newPost(): DashboardPost {
  const now = todayStr();
  return {
    id: `demo-${Date.now().toString(36)}`,
    slug: "",
    title: "",
    excerpt: "",
    content: "",
    coverImage: "",
    date: "",
    readTime: "",
    status: "draft",
    createdAt: now,
    updatedAt: now,
  };
}

export default function MeBlogEditorPage({ id }: { id: string }) {
  const router = useRouter();
  const isNew = id === "new";

  const [form, setForm] = useState<DashboardPost | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isNew) {
      setForm(newPost());
      return;
    }
    let cancelled = false;
    getPost(id)
      .then((p) => {
        if (!cancelled) setForm(p);
      })
      .catch((err) => {
        if (!cancelled)
          setError(err instanceof Error ? err.message : "Failed to load post");
      });
    return () => {
      cancelled = true;
    };
  }, [id, isNew]);

  useEffect(() => {
    if (!coverFile) {
      setCoverPreview("");
      return;
    }
    const url = URL.createObjectURL(coverFile);
    setCoverPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [coverFile]);

  if (!form) {
    return (
      <>
        <h1 className="me-h">{isNew ? "New post" : "Edit post"}</h1>
        {error ? (
          <p className="me-error">{error}</p>
        ) : (
          <p className="me-muted">Loading…</p>
        )}
      </>
    );
  }

  const set = <K extends keyof DashboardPost>(
    key: K,
    value: DashboardPost[K],
  ) => setForm((f) => (f ? { ...f, [key]: value } : f));

  const coverSrc =
    coverPreview ||
    (form.coverImage &&
    (form.coverImage.startsWith("http") ||
      form.coverImage.startsWith("/") ||
      form.coverImage.startsWith("blob:"))
      ? form.coverImage
      : "");

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug)) {
      setError("Slug must be lowercase letters, numbers and hyphens only.");
      return;
    }
    if (!form.content.trim()) {
      setError("Content is required.");
      return;
    }
    setError("");
    setSaving(true);
    try {
      await savePost(form, isNew, coverFile);
      router.push("/me/blog");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save post");
    } finally {
      // Always reset: Next keeps this page mounted (hidden) in the
      // router cache after navigation, so a stuck `saving` would stay
      // stuck when coming back to edit again.
      setSaving(false);
    }
  };

  return (
    <>
      <h1 className="me-h">{isNew ? "New post" : `Edit: ${form.title}`}</h1>
      <p className="me-sub">
        {isNew ? "New posts start as drafts." : `Slug: ${form.slug}`}
      </p>
      {error && <p className="me-error">{error}</p>}
      <form onSubmit={onSave}>
        <div className="me-field">
          <label htmlFor="b-title">Title *</label>
          <input
            id="b-title"
            type="text"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            onBlur={() => {
              if (!form.slug && form.title.trim()) {
                set("slug", slugify(form.title));
              }
            }}
          />
        </div>
        <div className="me-field">
          <label htmlFor="b-slug">Slug *</label>
          <input
            id="b-slug"
            type="text"
            value={form.slug}
            onChange={(e) => set("slug", slugify(e.target.value))}
          />
        </div>
        <div className="me-field">
          <label htmlFor="b-excerpt">Excerpt</label>
          <textarea
            id="b-excerpt"
            value={form.excerpt ?? ""}
            onChange={(e) => set("excerpt", e.target.value)}
          />
        </div>
        <div className="me-field">
          <label htmlFor="b-content">Content *</label>
          <textarea
            id="b-content"
            className="tall"
            value={form.content}
            onChange={(e) => set("content", e.target.value)}
            placeholder="Write the post in Markdown — ## for headings, **bold** for lead-ins, blank lines between paragraphs."
          />
          <p className="me-hint">
            Markdown — ## headings, **bold**, [links](https://…), lists and code all render
            like the public post in the preview below.
          </p>
        </div>
        <div className="me-field">
          <label htmlFor="b-cover">Cover image URL</label>
          <input
            id="b-cover"
            type="text"
            value={form.coverImage ?? ""}
            onChange={(e) => set("coverImage", e.target.value)}
            placeholder="/projects/cover.jpg or https://…"
          />
          <div style={{ marginTop: 8 }}>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)}
            />
          </div>
          {coverFile && (
            <p className="me-hint">
              Picked: {coverFile.name}
              {IS_DEMO ? " — demo: preview only, not uploaded anywhere." : ""}
            </p>
          )}
          {!coverFile && form.coverImage && !coverSrc && (
            <p className="me-hint">
              Demo upload: {form.coverImage} — not uploaded anywhere.
            </p>
          )}
          {coverSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={coverSrc} alt="" className="me-preview me-preview-sm" />
          )}
        </div>
        <div className="me-field">
          <label htmlFor="b-date">Date</label>
          <input
            id="b-date"
            type="text"
            value={form.date ?? ""}
            onChange={(e) => set("date", e.target.value)}
            placeholder="e.g. Dec 6, 2026"
          />
        </div>
        <div className="me-field">
          <label htmlFor="b-read">Read time</label>
          <input
            id="b-read"
            type="text"
            value={form.readTime ?? ""}
            onChange={(e) => set("readTime", e.target.value)}
            placeholder="e.g. 3 min read"
          />
        </div>
        <div className="me-field">
          <label htmlFor="b-status">Status</label>
          <select
            id="b-status"
            value={form.status}
            onChange={(e) =>
              set("status", e.target.value as "draft" | "published")
            }
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <div className="me-form-actions">
          <button type="submit" className="me-btn" disabled={saving}>
            {saving ? "Saving…" : "Save post"}
          </button>
          <button
            type="button"
            className="me-btn ghost"
            onClick={() => router.push("/me/blog")}
          >
            Cancel
          </button>
        </div>
      </form>
      {(form.title.trim() || form.content.trim()) && (
        <>
          <hr className="me-divider" />
          <h2 className="me-h" style={{ fontSize: 16 }}>
            Preview
          </h2>
          <p className="me-sub">
            How this post will look on the public site once published.
          </p>
          <BlogPostView
            showBackLink={false}
            post={{
              slug: form.slug,
              title: form.title,
              excerpt: form.excerpt ?? "",
              date: form.date ?? "",
              readTime: form.readTime ?? "",
              content: form.content,
            }}
          />
        </>
      )}
    </>
  );
}
