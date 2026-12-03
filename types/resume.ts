import type { SkillGroup } from "./skill";

export interface ResumeData {
  title: string; // "Frontend Developer | Full-Stack Developer"
  summary: string;
  phone: string; // CV ONLY — never render elsewhere
  location: string; // CV ONLY (the footer place-time line is separate)
  portfolioUrl: string; // "https://mohsin-hossain-portfolio.vercel.app/"
  skills: SkillGroup[]; // the resume's own 5 groups
  projectSlugs: string[]; // ["archiconnect-academy","archiconnect-store","zerofin"]
}
