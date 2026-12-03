export interface SocialLink {
  id: "github" | "linkedin" | "fiverr" | "x" | "email";
  label: string;
  icon: string;
  value: string;
  href: string; // "" = placeholder — render a dimmed non-link span, never invent a URL
  note: string;
}
