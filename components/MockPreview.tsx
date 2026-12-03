import type { Project } from "@/types/project";
import { statusLabel } from "@/data/projects";

// Fallback browser-chrome mockup — kept as the no-thumbnail fallback
// only; it never renders for the 3 projects (all have real shots).
export function MockPreview({ project, large }: { project: Project; large?: boolean }) {
  return (
    <div className="mock">
      <div className="mock-bar">
        <i />
        <i />
        <i />
        <em>/{project.slug}</em>
      </div>
      <div className="mock-body">
        <div className="mock-hero">
          <span>
            {project.category} · {project.role}
          </span>
          <b>{project.title}</b>
        </div>
        {large && (
          <div className="mock-cols">
            <div className="mock-tile">
              <b>{project.technologies.length}</b>
              <span>Technologies</span>
            </div>
            <div className="mock-tile">
              <b>{project.contributions.length}</b>
              <span>Contributions</span>
            </div>
            <div className="mock-tile">
              <b>{statusLabel(project)}</b>
              <span>Status</span>
            </div>
          </div>
        )}
        <div className="mock-lines">
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}
