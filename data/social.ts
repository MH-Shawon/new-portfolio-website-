import type { SocialLink } from "@/types/social";

// Central config. Empty href = placeholder — never invent a URL.
export const socialLinks: SocialLink[] = [
  {
    "id": "github",
    "label": "GitHub",
    "icon": "github",
    "value": "github.com/MH-Shawon",
    "href": "https://github.com/MH-Shawon",
    "note": "Code, projects & activity"
  },
  {
    "id": "linkedin",
    "label": "LinkedIn",
    "icon": "linkedin",
    "value": "linkedin.com/in/md-mohsin-hossain-324b9b1b7",
    "href": "https://www.linkedin.com/in/md-mohsin-hossain-324b9b1b7/",
    "note": "Professional profile"
  },
  {
    "id": "fiverr",
    "label": "Fiverr",
    "icon": "fiverr",
    "value": "Profile URL to be added",
    "href": "",
    "note": "Freelance services"
  },
  {
    "id": "x",
    "label": "X / Twitter",
    "icon": "x",
    "value": "Profile URL to be added",
    "href": "",
    "note": "Posts & updates"
  },
  {
    "id": "email",
    "label": "Email",
    "icon": "mail",
    "value": "mohsinshawon18@gmail.com",
    "href": "mailto:mohsinshawon18@gmail.com",
    "note": "Fastest for roles & projects"
  }
];

// Inline SVG strings, copied verbatim from the source site.
// GitHub / LinkedIn / Fiverr / X are Simple Icons (fill="currentColor");
// mail + file are Lucide-style stroke icons.
export const SOCIAL_ICONS: Record<string, string> = {
  "github": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12\"/></svg>",
  "linkedin": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z\"/></svg>",
  "fiverr": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M22.6 9.75c-.28-.09-.57-.13-.87-.13-.24-.5-.6-.94-1.05-1.28-.66-.5-1.47-.77-2.35-.77h-.92c.02-.33.05-.68.13-1.04.17-.71.54-1.13 1.16-1.13.16 0 .3.02.44.05V3.48a5.7 5.7 0 0 0-1.24-.13c-2.1 0-3.47 1.1-4.1 3.3-.27.93-.38 1.9-.4 2.64v.28h-2.32c-.11-.5-.5-2-2.22-2H4.53v2.18h1.5v9.62h-1.5v2.18h6.13v-2.18h-1.5V9.75h2v9.62h-1.5v2.18h6.13v-2.18h-1.5V9.75h3.1c.18-.69.55-1.05 1.24-1.05.63 0 1.02.42 1.27 1.05h2.7z\"/></svg>",
  "x": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z\"/></svg>",
  "mail": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"m22 7-10 6L2 7\"/></svg>",
  "file": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/></svg>"
};
