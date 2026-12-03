import type { ResumeData } from "@/types/resume";

// CV-only facts. Phone + Chattogram location appear ONLY on the CV page.
export const resume: ResumeData = {
  "title": "Frontend Developer | Full-Stack Developer",
  "summary": "Full-Stack Developer with professional experience building responsive web applications using React, Next.js, and TypeScript. Experienced in frontend development, UI implementation, data integration, and software quality assurance, with knowledge of PostgreSQL, MongoDB, Prisma, and TypeORM.",
  "phone": "+880 1635-017181",
  "location": "Chattogram, Bangladesh",
  "portfolioUrl": "https://mohsin-hossain-portfolio.vercel.app/",
  "skills": [
    {
      "group": "Frontend",
      "items": [
        "React.js",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Framer Motion"
      ]
    },
    {
      "group": "State & Validation",
      "items": [
        "TanStack Query",
        "Redux",
        "Zod"
      ]
    },
    {
      "group": "Backend & ORM",
      "items": [
        "Express.js",
        "Prisma",
        "TypeORM"
      ]
    },
    {
      "group": "Database & Auth",
      "items": [
        "PostgreSQL",
        "MongoDB",
        "Firebase",
        "Google Authentication"
      ]
    },
    {
      "group": "Testing & Tools",
      "items": [
        "Jest",
        "Playwright",
        "Git",
        "GitHub"
      ]
    }
  ],
  "projectSlugs": [
    "archiconnect-academy",
    "archiconnect-store",
    "zerofin"
  ]
};
