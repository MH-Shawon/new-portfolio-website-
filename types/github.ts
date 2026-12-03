export interface GithubDay {
  date: string; // YYYY-MM-DD
  count: number;
  level: number; // 0–4
}

export interface GithubData {
  username: string; // "MH-Shawon"
  totals: Record<string, number>; // stored, NOT displayed
  fallback: {
    start: string; // "2025-12-04"
    lastYearTotal: number; // 276
    counts: number[]; // 365 values
    levels: number[]; // 365 values
  };
}
