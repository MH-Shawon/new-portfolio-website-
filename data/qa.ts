// DATA.qa — defined but NEVER RENDERED (the Testing & QA section was
// deleted from home Dec 3, 2026). Preserved in the data model only.
export interface QaRow {
  title: string;
  description: string;
}

export const qaRows: QaRow[] = (
  [
    [
      "End-to-End — Playwright",
      "Critical journeys covered automatically: sign-in, browsing, cart and checkout-style flows, on every meaningful change.",
    ],
    [
      "Unit & API — Jest",
      "Components, utilities and API contracts tested close to the code, with Postman collections for manual exploration.",
    ],
    [
      "Beyond functional",
      "Performance and security checks, cross-device responsive passes, and regression runs before production deploys.",
    ],
  ] as [string, string][]
).map(([title, description]) => ({ title, description }));
