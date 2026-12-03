export interface Experience {
  role: string;
  company: string;
  period: string; // uses " — " (em dash)
  type: string; // "Full-time" | "Internship"
  location: string; // "" for the internship — omit when empty
  summary: string; // home + Work only; CV omits it
  bullets: string[];
  tags: string[]; // [] for the internship — omit the tag row when empty
}
