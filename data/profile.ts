import type { Profile, SiteSettings } from "@/types/profile";

// Mirrors DATA.profile / DATA.siteSettings from the source site.
export const profile: Profile = {
  "name": "Md. Mohsin Hossain",
  "nickname": "Shawon",
  "role": "Full-Stack Developer",
  "rotatingRoles": [
    "Full-Stack Developer",
    "React · Next.js · TypeScript",
    "Node.js · PostgreSQL · MongoDB",
    "Testing with Jest & Playwright"
  ],
  "specialization": "Full-Stack Development · React · Next.js · TypeScript",
  "intro": [
    "Hi, I'm <strong>Mohsin</strong>. I specialize in creating <strong>intuitive</strong> and <strong>user-friendly</strong> applications, focusing on performance, design, scalability and best practices.",
    "I work across both <strong>frontend</strong> and <strong>backend</strong>, through to <strong>deployment</strong>, creating clean, reliable solutions that deliver real value. I <strong>care more</strong> about choosing the right tools and achieving results than being tied to specific technologies.",
    "Have an <strong>idea</strong> or a <strong>role</strong> in mind? Say hi at <a class=\"mail-link\" href=\"mailto:mohsinshawon18@gmail.com\">mohsinshawon18@gmail.com</a> <button type=\"button\" class=\"copy-email-btn\" onclick=\"copyHeroEmail(this)\" aria-label=\"Copy email address mohsinshawon18@gmail.com\" title=\"Copy email\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/></svg></button><span class=\"copy-feedback\" aria-live=\"polite\"></span> or find me below."
  ],
  "about": [
    "I'm a Full-Stack Developer with around two years of professional experience, working primarily on Ubuntu Linux. My development journey has been built around the modern JavaScript ecosystem — React and Next.js on the frontend, Node.js and Express on the backend, with PostgreSQL and MongoDB underneath.",
    "My day-to-day work spans developing frontend and backend features, building reusable components, integrating REST APIs, managing databases, implementing authentication, testing application functionality, and deploying production applications. I also work on QA — automated testing with Jest and Playwright, API testing, and systematic bug fixing — because software quality is part of building, not a step after it.",
    "My approach is simple: clean, typed, maintainable code; thoughtful user experiences; and applications that hold up in real use. I'm interested in building useful digital products, improving my system design and problem-solving, and growing into a stronger engineer with every project."
  ],
  "focus": [
    "Full-Stack Web Development",
    "Frontend Engineering",
    "Backend Development",
    "REST API Development",
    "Database Design & Integration",
    "Automated Software Testing",
    "Application Performance & Reliability"
  ]
};

export const siteSettings: SiteSettings = {
  "siteName": "Md Mohsin Hossain — Portfolio"
};

// Intentionally empty, never rendered. Do not invent testimonials.
export const testimonials: never[] = [];
