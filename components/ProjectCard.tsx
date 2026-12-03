import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import { HOME_SHOTS, statusLabel } from "@/data/projects";
import { MockPreview } from "@/components/MockPreview";

// Framed card (spec §2.8) — identical on the home grid and the
// Projects listing. Whole card is one link; the shot is the plain
// real-site screenshot, never the banner.
export default function ProjectCard({ project }: { project: Project }) {
  const label = statusLabel(project);
  const shot = HOME_SHOTS[project.slug];
  return (
    <Link
      className="proj hproj"
      href={`/projects/${project.slug}`}
      aria-label={`Open ${project.title}`}
    >
      <div className="hproj-frame">
        <div className="hproj-panel" />
        {shot ? (
          <Image
            className="hproj-shot"
            src={shot}
            alt={project.thumbnailAlt || project.title}
            loading="lazy"
            width={960}
            height={600}
          />
        ) : (
          <div className="hproj-shot hproj-shot--mock">
            <MockPreview project={project} />
          </div>
        )}
        <span className={`hproj-pill ${label.toLowerCase()}`}>
          <i />
          {label}
        </span>
      </div>
      <div className="hproj-title-row">
        <span className="hproj-title">{project.title}</span>
        <span className="hproj-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <p className="hproj-desc">{project.shortDescription}</p>
    </Link>
  );
}
