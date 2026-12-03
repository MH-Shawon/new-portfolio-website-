import { SKILL_ICONS, SKILL_ICON_FALLBACK } from "@/data/skills";

// Inline Simple Icons SVG strings, copied verbatim from the source site.
// Rendered via dangerouslySetInnerHTML so the path data stays
// byte-identical — these are the app's own trusted data, not user input.
export function SkillIcon({ name }: { name: string }) {
  const svg = SKILL_ICONS[name] ?? SKILL_ICON_FALLBACK;
  return (
    <span
      className="skill-ic"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
