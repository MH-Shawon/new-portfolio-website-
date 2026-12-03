export interface Profile {
  name: string; // "Md. Mohsin Hossain"
  nickname: string; // "Shawon"
  role: string; // "Full-Stack Developer"
  rotatingRoles: string[]; // 4 phrases
  specialization: string;
  intro: string[]; // 3 HTML strings — the <strong>/mail-link markup is part of the data
  about: string[]; // 3 paragraphs — stored, NOT rendered on home
  focus: string[]; // 7 items — stored, NOT rendered
}

export interface SiteSettings {
  siteName: string;
}
