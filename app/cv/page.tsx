import type { Metadata } from "next";
import Link from "next/link";
import CvActions from "@/components/CvActions";
import { resume } from "@/data/resume";
import {
  getCv,
  getEducation,
  getExperiences,
  getProfile,
  getProjects,
  getSocialLinks,
} from "@/lib/services";

export const metadata: Metadata = {
  title: "Curriculum Vitae — Md Mohsin Hossain",
  description:
    "Curriculum Vitae of Md. Mohsin Hossain — Frontend Developer | Full-Stack Developer.",
};

// Reads the live backend (no-store fetch) — renders per request, see
// the same note on the home page (Next 16 Cache Components).
export const instant = false;

function SecHead({ num, label }: { num: string; label: string }) {
  return (
    <div className="cv-sec-head">
      <span className="cv-sec-num">{num}</span>
      <span className="cv-sec-label">{label}</span>
    </div>
  );
}

// Print-ready one-page CV (spec §1.9, §2.15, §2.16). Phone and
// Chattogram location appear ONLY here — nowhere else on the site.
export default async function CvPage() {
  const [profile, projects, experiences, links, education, cv] = await Promise.all([
    getProfile(),
    getProjects(),
    getExperiences(),
    getSocialLinks(),
    getEducation(),
    getCv(),
  ]);
  const byId = new Map(links.map((l) => [l.id, l]));
  const selected = resume.projectSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const email = byId.get("email");
  const github = byId.get("github");
  const linkedin = byId.get("linkedin");

  return (
    <main>
      <section className="wrap cv-wrap">
        <Link className="back-link" href="/">
          ← Home
        </Link>
        <CvActions
          downloadHref={cv?.url ?? "/Mohsin-Hossain-Resume.pdf"}
          downloadName={cv?.fileName ?? "Mohsin_Hossain_Resume_2026.pdf"}
        />
        <article className="cv-sheet" id="cvSheet" aria-label="Curriculum Vitae — Md. Mohsin Hossain">
          <div id="cvContent">
            <header>
              <p className="cv-eyebrow">Curriculum Vitae</p>
              <h1 className="cv-name">{profile.name}</h1>
              <p className="cv-role">{resume.title}</p>
              <div className="cv-contact">
                <span>{resume.location}</span>
                <span>{resume.phone}</span>
                {email?.href && <a href={email.href}>{email.value}</a>}
                {github?.href && (
                  <a href={github.href} target="_blank" rel="noreferrer noopener">
                    GitHub — {github.value}
                  </a>
                )}
                {linkedin?.href && (
                  <a href={linkedin.href} target="_blank" rel="noreferrer noopener">
                    LinkedIn — {linkedin.value}
                  </a>
                )}
                {resume.portfolioUrl && (
                  <a href={resume.portfolioUrl} target="_blank" rel="noreferrer noopener">
                    Portfolio — mohsin-hossain-portfolio.vercel.app
                  </a>
                )}
              </div>
            </header>
            <section className="cv-section">
              <SecHead num="01" label="Professional Summary" />
              <p className="cv-summary">{resume.summary}</p>
            </section>
            <section className="cv-section">
              <SecHead num="02" label="Professional Experience" />
              {experiences.map((e) => (
                <div className="cv-exp" key={e.role}>
                  <div className="cv-exp-top">
                    <span className="cv-exp-company">{e.company}</span>
                    <span className="cv-exp-date">{e.period}</span>
                  </div>
                  <div className="cv-exp-role">
                    {e.role}
                    {e.type ? ` · ${e.type}` : ""}
                    {e.location ? ` · ${e.location}` : ""}
                  </div>
                  <ul className="cv-exp-list">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
            <section className="cv-section">
              <SecHead num="03" label="Technical Skills" />
              {resume.skills.map((g) => (
                <div className="cv-skill-group" key={g.group}>
                  <b>{g.group}</b>
                  <span>{g.items.join(" · ")}</span>
                </div>
              ))}
            </section>
            <section className="cv-section">
              <SecHead num="04" label="Selected Projects" />
              {selected.map((p) => (
                <div className="cv-proj" key={p.slug}>
                  <div className="cv-proj-top">
                    <span className="cv-proj-title">{p.title}</span>
                    <span className="cv-proj-meta">{p.role}</span>
                  </div>
                  <p className="cv-proj-desc">{p.fullDescription}</p>
                  <p className="cv-proj-tech">{p.technologies.join(" · ")}</p>
                  <div className="cv-proj-links">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noreferrer noopener">
                        Live website ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </section>
            <section className="cv-section">
              <SecHead num="05" label="Education & Certification" />
              {education.map((e) => (
                <div className="cv-edu" key={e.title}>
                  <b>{e.title}</b>
                  <div className="sub">
                    {e.institution}
                    {e.period ? ` · ${e.period}` : ""}
                  </div>
                  {e.description ? <p>{e.description}</p> : null}
                </div>
              ))}
            </section>
          </div>
        </article>
      </section>
    </main>
  );
}
