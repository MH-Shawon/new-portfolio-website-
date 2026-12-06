"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getProject,
  IS_DEMO,
  saveProject,
} from "@/lib/dashboard/api";
import { todayStr } from "@/lib/dashboard/demo";
import type { DashboardProject } from "@/lib/dashboard/types";
import ModeBanner from "../../ModeBanner";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function newProject(): DashboardProject {
  const now = todayStr();
  return {
    id: `demo-${Date.now().toString(36)}`,
    slug: "",
    title: "",
    category: "",
    status: "Draft",
    archived: false,
    shortDescription: "",
    fullDescription: "",
    technologies: [],
    role: "",
    timeline: "",
    contributions: [],
    liveUrl: "",
    githubUrl: "",
    featured: false,
    createdAt: now,
    updatedAt: now,
    thumbnail: "",
    thumbnailAlt: "",
    homeShot: "",
  };
}

function isViewableUrl(v: string): boolean {
  return (
    v.startsWith("http://") ||
    v.startsWith("https://") ||
    v.startsWith("/") ||
    v.startsWith("blob:") ||
    v.startsWith("data:image/")
  );
}

function ImageField({
  label,
  value,
  onUrlChange,
  file,
  onFilePick,
  hint,
}: {
  label: string;
  value: string;
  onUrlChange: (v: string) => void;
  file: File | null;
  onFilePick: (f: File | null) => void;
  hint: string;
}) {
  const [preview, setPreview] = useState("");
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const showSrc = preview || (isViewableUrl(value) ? value : "");
  return (
    <div className="me-field">
      <label>{label}</label>
      <input
        type="text"
        value={value}
        placeholder="/projects/my-banner.jpg or https://…"
        onChange={(e) => onUrlChange(e.target.value)}
      />
      <div style={{ marginTop: 8 }}>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => onFilePick(e.target.files?.[0] ?? null)}
        />
      </div>
      {file && (
        <p className="me-hint">
          Picked: {file.name}
          {IS_DEMO ? " — demo: preview only, not uploaded anywhere." : ""}
        </p>
      )}
      {!file && value && !isViewableUrl(value) && (
        <p className="me-hint">
          Demo upload: {value} — not uploaded anywhere.
        </p>
      )}
      {showSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={showSrc} alt="" className="me-preview me-preview-sm" />
      )}
      <p className="me-hint">{hint}</p>
    </div>
  );
}

export default function MeProjectEditorPage({ id }: { id: string }) {
  const router = useRouter();
  const isNew = id === "new";

  const [form, setForm] = useState<DashboardProject | null>(null);
  const [techInput, setTechInput] = useState("");
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [shotFile, setShotFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isNew) {
      setForm(newProject());
      return;
    }
    let cancelled = false;
    getProject(id)
      .then((p) => {
        if (!cancelled) setForm(p);
      })
      .catch((err) => {
        if (!cancelled)
          setError(err instanceof Error ? err.message : "Failed to load project");
      });
    return () => {
      cancelled = true;
    };
  }, [id, isNew]);

  if (!form) {
    return (
      <>
        <h1 className="me-h">{isNew ? "New project" : "Edit project"}</h1>
        <ModeBanner />
        {error ? (
          <p className="me-error">{error}</p>
        ) : (
          <p className="me-muted">Loading…</p>
        )}
      </>
    );
  }

  const set = <K extends keyof DashboardProject>(
    key: K,
    value: DashboardProject[K],
  ) => setForm((f) => (f ? { ...f, [key]: value } : f));

  const addTech = () => {
    const t = techInput.trim();
    if (!t) return;
    if (!form.technologies.includes(t)) {
      set("technologies", [...form.technologies, t]);
    }
    setTechInput("");
  };

  const validate = (): string | null => {
    if (!form.title.trim()) return "Title is required.";
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug))
      return "Slug must be lowercase letters, numbers and hyphens only.";
    if (!form.category.trim()) return "Category is required.";
    if (!form.shortDescription.trim()) return "Short description is required.";
    if (!form.fullDescription.trim()) return "Full description is required.";
    if (!form.role.trim()) return "Role is required.";
    if (form.liveUrl.trim()) {
      try {
        new URL(form.liveUrl.trim());
      } catch {
        return "Live URL must be a valid URL, or left empty.";
      }
    }
    return null;
  };

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const problem = validate();
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    setSaving(true);
    try {
      await saveProject(form, isNew, {
        thumbnailFile: thumbFile,
        homeShotFile: shotFile,
      });
      router.push("/me/projects");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save project");
    } finally {
      // Always reset: Next keeps this page mounted (hidden) in the
      // router cache after navigation, so a stuck `saving` would stay
      // stuck when coming back to edit again.
      setSaving(false);
    }
  };

  return (
    <>
      <h1 className="me-h">{isNew ? "New project" : `Edit: ${form.title}`}</h1>
      <p className="me-sub">
        {isNew
          ? "New projects start as drafts."
          : `Slug: ${form.slug} · Updated ${form.updatedAt}`}
      </p>
      <ModeBanner />
      {error && <p className="me-error">{error}</p>}
      <form onSubmit={onSave}>
        <div className="me-field">
          <label htmlFor="p-title">Title *</label>
          <input
            id="p-title"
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
          <label htmlFor="p-slug">Slug *</label>
          <input
            id="p-slug"
            type="text"
            value={form.slug}
            onChange={(e) => set("slug", slugify(e.target.value))}
          />
          <p className="me-hint">
            Lowercase letters, numbers and hyphens. Used in the project URL.
          </p>
        </div>
        <div className="me-field">
          <label htmlFor="p-category">Category *</label>
          <input
            id="p-category"
            type="text"
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            placeholder="e.g. E-commerce"
          />
        </div>
        <div className="me-field">
          <label htmlFor="p-status">Status</label>
          <select
            id="p-status"
            value={form.status}
            onChange={(e) =>
              set("status", e.target.value as "Published" | "Draft")
            }
          >
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
          </select>
        </div>
        <div className="me-field">
          <label className="me-check">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => set("featured", e.target.checked)}
            />
            Featured (shows on the home page)
          </label>
        </div>
        <div className="me-field">
          <label className="me-check">
            <input
              type="checkbox"
              checked={form.archived}
              onChange={(e) => set("archived", e.target.checked)}
            />
            Archived (hidden from the public site)
          </label>
        </div>
        <div className="me-field">
          <label htmlFor="p-short">Short description * (card)</label>
          <textarea
            id="p-short"
            value={form.shortDescription}
            onChange={(e) => set("shortDescription", e.target.value)}
          />
        </div>
        <div className="me-field">
          <label htmlFor="p-full">Full description * (detail page Overview)</label>
          <textarea
            id="p-full"
            className="tall"
            value={form.fullDescription}
            onChange={(e) => set("fullDescription", e.target.value)}
          />
        </div>
        <div className="me-field">
          <label>Technologies</label>
          <div>
            {form.technologies.map((t) => (
              <span key={t} className="me-chip">
                {t}
                <button
                  type="button"
                  aria-label={`Remove ${t}`}
                  onClick={() =>
                    set(
                      "technologies",
                      form.technologies.filter((x) => x !== t),
                    )
                  }
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="me-tagrow">
            <input
              type="text"
              value={techInput}
              placeholder="Add a technology, e.g. Next.js"
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTech();
                }
              }}
            />
            <button type="button" className="me-btn ghost" onClick={addTech}>
              Add
            </button>
          </div>
        </div>
        <div className="me-field">
          <label htmlFor="p-role">Role *</label>
          <input
            id="p-role"
            type="text"
            value={form.role}
            onChange={(e) => set("role", e.target.value)}
            placeholder="e.g. Frontend Developer"
          />
        </div>
        <div className="me-field">
          <label htmlFor="p-timeline">Timeline</label>
          <input
            id="p-timeline"
            type="text"
            value={form.timeline ?? ""}
            onChange={(e) => set("timeline", e.target.value)}
            placeholder="e.g. Jul 2025 – Aug 2026 (leave empty if unknown)"
          />
        </div>
        <div className="me-field">
          <label>Contributions</label>
          {form.contributions.map((c, i) => (
            <div key={i} className="me-listrow">
              <input
                type="text"
                value={c}
                aria-label={`Contribution ${i + 1}`}
                onChange={(e) => {
                  const next = [...form.contributions];
                  next[i] = e.target.value;
                  set("contributions", next);
                }}
              />
              <button
                type="button"
                className="me-btn ghost sm"
                onClick={() =>
                  set(
                    "contributions",
                    form.contributions.filter((_, j) => j !== i),
                  )
                }
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            className="me-btn ghost sm"
            onClick={() => set("contributions", [...form.contributions, ""])}
          >
            + Add contribution
          </button>
        </div>
        <div className="me-field">
          <label htmlFor="p-live">Live URL</label>
          <input
            id="p-live"
            type="url"
            value={form.liveUrl}
            onChange={(e) => set("liveUrl", e.target.value)}
            placeholder="https://example.com/"
          />
        </div>
        <div className="me-field">
          <label htmlFor="p-gh">GitHub URL</label>
          <input
            id="p-gh"
            type="text"
            value={form.githubUrl}
            onChange={(e) => set("githubUrl", e.target.value)}
            placeholder="Leave empty — client work has no public code"
          />
          <p className="me-hint">
            Always empty for client work; the public site never shows a
            GitHub button.
          </p>
        </div>
        <ImageField
          label="Banner / thumbnail (card + detail hero)"
          value={form.thumbnail}
          onUrlChange={(v) => set("thumbnail", v)}
          file={thumbFile}
          onFilePick={setThumbFile}
          hint="Shown on the project card and as the detail-page hero."
        />
        <div className="me-field">
          <label htmlFor="p-alt">Thumbnail alt text</label>
          <input
            id="p-alt"
            type="text"
            value={form.thumbnailAlt}
            onChange={(e) => set("thumbnailAlt", e.target.value)}
          />
        </div>
        <ImageField
          label="Showcase screenshot (detail page)"
          value={form.homeShot}
          onUrlChange={(v) => set("homeShot", v)}
          file={shotFile}
          onFilePick={setShotFile}
          hint="The plain real-site screenshot shown in the detail page Showcase."
        />
        <div className="me-form-actions">
          <button type="submit" className="me-btn" disabled={saving}>
            {saving ? "Saving…" : "Save project"}
          </button>
          <button
            type="button"
            className="me-btn ghost"
            onClick={() => router.push("/me/projects")}
          >
            Cancel
          </button>
        </div>
      </form>
    </>
  );
}
