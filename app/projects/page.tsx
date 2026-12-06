import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { getProjects } from "@/lib/services";

export const metadata: Metadata = {
  title: "Projects — Md Mohsin Hossain",
  description:
    "Client work and side projects — the platforms, stores and tools I have designed, built and tested.",
};

// Reads the live backend (no-store fetch) — renders per request, see
// the same note on the home page (Next 16 Cache Components).
export const instant = false;

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <main>
      <section className="wrap" style={{ padding: "34px 20px 70px" }}>
        <h1 className="page-h1">Projects</h1>
        <p className="page-sub">
          Client work and side projects — the platforms, stores and tools I have designed, built
          and tested.
        </p>
        <hr className="divider" style={{ marginTop: "28px" }} />
        <div className="home-proj-grid" id="allProjectsGrid">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
