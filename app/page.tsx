import Link from "next/link";
import Hero from "@/components/Hero";
import ExperienceList from "@/components/ExperienceList";
import ProjectCard from "@/components/ProjectCard";
import GitHubSection from "@/components/GitHubSection";
import SkillsSection from "@/components/SkillsSection";
import BlogSection from "@/components/BlogSection";
import { getExperiences, getFeaturedProjects } from "@/lib/services";

// The Projects section reads the live backend (no-store fetch), so this
// route renders per request instead of prerendering — same opt-out the
// /me dashboard uses (Next 16 Cache Components would otherwise block
// the build on the uncached data access).
export const instant = false;

function HomeDivider() {
  return (
    <div className="wrap">
      <hr className="divider" />
    </div>
  );
}

// Home order: hero → Experience → Projects → GitHub → Skills → Blog →
// quote → footer. No Testing & QA / About / Contact sections.
export default async function Home() {
  const [experiences, projects] = await Promise.all([
    getExperiences(),
    getFeaturedProjects(),
  ]);
  return (
    <main>
      <Hero />
      <HomeDivider />
      <section className="section wrap" id="experience">
        <div className="sec-head">
          <h2>Experience</h2>
          <Link
            className="view-all"
            href="/work"
            aria-label="View resume — open the full work history"
          >
            View resume
            <span className="arr" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
        <ExperienceList experiences={experiences} collapsible listId="expList" />
      </section>
      <HomeDivider />
      <section className="section wrap" id="work">
        <div className="sec-head">
          <h2>Projects</h2>
          <Link className="view-all" href="/projects">
            View all
            <span className="arr" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
        <div className="home-proj-grid" id="featuredGrid">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <HomeDivider />
      <GitHubSection />
      <HomeDivider />
      <SkillsSection />
      <HomeDivider />
      <BlogSection />
      <HomeDivider />
      <section className="quote wrap" aria-label="Quote">
        <blockquote>
          <p>“Make it work, make it right, make it fast”</p>
          <cite>Kent Beck</cite>
        </blockquote>
      </section>
    </main>
  );
}
