"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deletePost, listPosts } from "@/lib/dashboard/api";
import type { DashboardPost } from "@/lib/dashboard/types";
import ModeBanner from "../ModeBanner";

export default function MeBlogPage() {
  const router = useRouter();
  const [posts, setPosts] = useState<DashboardPost[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  const load = async () => {
    try {
      setPosts(await listPosts());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load posts");
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const remove = async (p: DashboardPost) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    setBusy(p.id);
    setError("");
    try {
      await deletePost(p.id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete post");
    } finally {
      setBusy("");
    }
  };

  return (
    <>
      <h1 className="me-h">Blog</h1>
      <p className="me-sub">
        {posts === null ? "Loading…" : `${posts.length} post${posts.length === 1 ? "" : "s"}`}{" "}
        · new posts start as drafts.
      </p>
      <ModeBanner />
      {error && <p className="me-error">{error}</p>}
      <div className="me-actions" style={{ marginBottom: 20 }}>
        <Link className="me-btn" href="/me/blog/new">
          + New post
        </Link>
      </div>
      {posts === null ? (
        <p className="me-muted">Loading…</p>
      ) : posts.length === 0 ? (
        <p className="me-muted">
          No blog posts yet — the public Blog section is empty too. Write
          your first one with “New post”.
        </p>
      ) : (
        <table className="me-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td>
                  <strong>{p.title}</strong>
                  <br />
                  <span className="me-muted">{p.slug}</span>
                </td>
                <td>{p.date || "—"}</td>
                <td>
                  <span
                    className={`me-pill ${p.status === "published" ? "green" : ""}`}
                  >
                    {p.status === "published" ? "Published" : "Draft"}
                  </span>
                </td>
                <td>
                  <div className="me-actions">
                    <button
                      type="button"
                      className="me-btn ghost sm"
                      disabled={busy === p.id}
                      onClick={() => router.push(`/me/blog/${p.id}`)}
                    >
                      Edit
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
