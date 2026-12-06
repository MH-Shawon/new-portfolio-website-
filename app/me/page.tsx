"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCv, IS_DEMO, listPosts, listProjects } from "@/lib/dashboard/api";
import { resetDemoState } from "@/lib/dashboard/demo";
import type { CvInfo, DashboardPost, DashboardProject } from "@/lib/dashboard/types";
import ModeBanner from "./ModeBanner";

export default function MeOverviewPage() {
  const [projects, setProjects] = useState<DashboardProject[] | null>(null);
  const [posts, setPosts] = useState<DashboardPost[] | null>(null);
  const [cv, setCv] = useState<CvInfo | null>(null);
  const [error, setError] = useState("");
  const [resetMsg, setResetMsg] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [p, b, c] = await Promise.all([
          listProjects(),
          listPosts(),
          getCv(),
        ]);
        if (!cancelled) {
          setProjects(p);
          setPosts(b);
          setCv(c);
        }
      } catch (err) {
        if (!cancelled)
          setError(err instanceof Error ? err.message : "Failed to load");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const published = (projects ?? []).filter((p) => p.status === "Published" && !p.archived).length;
  const drafts = (projects ?? []).filter((p) => p.status === "Draft" && !p.archived).length;
  const archived = (projects ?? []).filter((p) => p.archived).length;
  const postsPublished = (posts ?? []).filter((p) => p.status === "published").length;
  const postsDraft = (posts ?? []).filter((p) => p.status === "draft").length;

  return (
    <>
      <h1 className="me-h">Overview</h1>
      <p className="me-sub">Your portfolio, managed from here.</p>
      <ModeBanner />
      {error && <p className="me-error">{error}</p>}
      {resetMsg && <p className="me-ok">{resetMsg}</p>}
      {projects === null || posts === null ? (
        <p className="me-muted">Loading…</p>
      ) : (
        <>
          <div className="me-row">
            <div className="me-card">
              <b>{projects.length}</b>
              <span>Projects</span>
            </div>
            <div className="me-card">
              <b>{published}</b>
              <span>Published</span>
            </div>
            <div className="me-card">
              <b>{drafts}</b>
              <span>Drafts</span>
            </div>
            <div className="me-card">
              <b>{archived}</b>
              <span>Archived</span>
            </div>
          </div>
          <div className="me-row">
            <div className="me-card">
              <b>{posts.length}</b>
              <span>Blog posts ({postsPublished} published, {postsDraft} draft)</span>
            </div>
            <div className="me-card">
              <b style={{ fontSize: 16, wordBreak: "break-all" }}>
                {cv ? cv.fileName : "No CV yet"}
              </b>
              <span>Current CV</span>
            </div>
          </div>
          <hr className="me-divider" />
          <div className="me-actions">
            <Link className="me-btn" href="/me/projects">
              Manage projects
            </Link>
            <Link className="me-btn ghost" href="/me/blog">
              Manage blog
            </Link>
            <Link className="me-btn ghost" href="/me/cv">
              Manage CV
            </Link>
            {IS_DEMO && (
              <button
                type="button"
                className="me-btn ghost"
                onClick={() => {
                  if (
                    window.confirm(
                      "Reset demo data? All demo edits will be lost and the 3 real projects restored.",
                    )
                  ) {
                    resetDemoState();
                    setResetMsg("Demo data reset to the 3 real projects.");
                    listProjects().then(setProjects);
                    listPosts().then(setPosts);
                    getCv().then(setCv);
                  }
                }}
              >
                Reset demo data
              </button>
            )}
          </div>
        </>
      )}
    </>
  );
}
