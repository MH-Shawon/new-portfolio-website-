import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import { statusLabel } from "@/data/projects";
import { MockPreview } from "@/components/MockPreview";

// Framed card (spec §2.8) — identical on the home grid and the
// Projects listing. Whole card is one link; the image is the polished
// banner (project.thumbnail), filling the panel area.
export default function ProjectCard({ project }: { project: Project }) {
  const label = statusLabel(project);
  return (
    <Link
      className="proj hproj"
      href={`/projects/${project.slug}`}
      aria-label={`Open ${project.title}`}
    >
      <div className="hproj-frame">
        <div className="hproj-panel" />
        {project.thumbnail ? (
          <div className="hproj-shot-wrap">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt || project.title}
              fill
              sizes="(max-width: 640px) 335px, 312px"
              style={{ objectFit: "cover" }}
              loading="lazy"
            />
          </div>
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
