import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { getProjectBySlug, getProjects } from "@/lib/services";

// Reads the live backend (no-store fetch) — renders per request, see
// the same note on the home page (Next 16 Cache Components).
export const instant = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Projects — Md Mohsin Hossain" };
  return {
    title: `${project.title} — Md Mohsin Hossain`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  // Unknown slug → redirect to the Projects listing (source fallback).
  if (!project) redirect("/projects");
  const all = await getProjects();
  const idx = all.findIndex((x) => x.slug === slug);
  const prev = all[(idx - 1 + all.length) % all.length];
  const next = all[(idx + 1) % all.length];
  return (
    <main>
      <section className="wrap" style={{ padding: "26px 20px 70px" }}>
        <div id="detailContent">
          <ProjectDetail project={project} prev={prev} next={next} />
        </div>
      </section>
    </main>
  );
}
