"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  deleteProject,
  listProjects,
  saveProject,
} from "@/lib/dashboard/api";
import type { DashboardProject } from "@/lib/dashboard/types";
import ModeBanner from "../ModeBanner";

export default function MeProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<DashboardProject[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  const load = async () => {
    try {
      setProjects(await listProjects());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load projects");
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleArchive = async (p: DashboardProject) => {
    setBusy(p.id);
    setError("");
    try {
      await saveProject({ ...p, archived: !p.archived }, false);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update project");
    } finally {
      setBusy("");
    }
  };

  const remove = async (p: DashboardProject) => {
    if (
      !window.confirm(
        `Delete "${p.title}"? This cannot be undone.`,
      )
    )
      return;
    setBusy(p.id);
    setError("");
    try {
      await deleteProject(p.id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete project");
    } finally {
      setBusy("");
    }
  };

  return (
    <>
      <h1 className="me-h">Projects</h1>
      <p className="me-sub">
        {projects === null ? "Loading…" : `${projects.length} project${projects.length === 1 ? "" : "s"}`}{" "}
        · new projects start as drafts.
      </p>
      <ModeBanner />
      {error && <p className="me-error">{error}</p>}
      <div className="me-actions" style={{ marginBottom: 20 }}>
        <Link className="me-btn" href="/me/projects/new">
          + New project
        </Link>
      </div>
      {projects === null ? (
        <p className="me-muted">Loading…</p>
      ) : projects.length === 0 ? (
        <p className="me-muted">
          No projects yet. Add your first one with “New project”.
        </p>
      ) : (
        <table className="me-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Slug</th>
              <th>Status</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td>
                  <strong>{p.title}</strong>
                  {p.archived && (
                    <>
                      {" "}
                      <span className="me-pill grey">Archived</span>
                    </>
                  )}
                  <br />
                  <span className="me-muted">{p.category}</span>
                </td>
                <td>
                  <code>{p.slug}</code>
                </td>
                <td>
                  <span
                    className={`me-pill ${p.status === "Published" ? "green" : ""}`}
                  >
                    {p.status}
                  </span>
                </td>
                <td>{p.featured ? "Yes" : "—"}</td>
                <td>
                  <div className="me-actions">
                    <button
                      type="button"
                      className="me-btn ghost sm"
                      disabled={busy === p.id}
                      onClick={() => router.push(`/me/projects/${p.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="me-btn ghost sm"
                      disabled={busy === p.id}
                      onClick={() => toggleArchive(p)}
                    >
                      {p.archived ? "Unarchive" : "Archive"}
                    </button>
                    <button
                      type="button"
                      className="me-btn danger sm"
                      disabled={busy === p.id}
                      onClick={() => remove(p)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
