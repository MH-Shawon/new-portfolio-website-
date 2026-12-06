import type { GithubDay } from "@/types/github";

export const GITHUB_API_URL =
  "https://github-contributions-api.jogruber.de/v4/MH-Shawon";

export const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sept",
  "Oct",
  "Nov",
  "Dec",
] as const;

// Verbatim from the source: local-date parse/format helpers.
export function ghParseDate(str: string): Date {
  const p = str.split("-");
  return new Date(+p[0], +p[1] - 1, +p[2]);
}

export function ghDateStr(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

export interface HeatmapLabel {
  // left is a percentage of the grid width (0–100): the month starts at
  // week `left%` of the columns. Percentages keep the labels aligned
  // with their columns on the fluid desktop grid and on the fixed
  // 634px phone grid alike.
  left: number;
  name: string;
}

export interface HeatmapCell {
  level: number; // 0–4, -1 = empty (before first / after last day)
  count: number;
  title: string; // tooltip, "" for empty cells
}

export interface HeatmapData {
  labels: HeatmapLabel[];
  columns: HeatmapCell[][];
  total: number;
}

// Verbatim port of renderGithubHeatmap's grid math (no DOM): week
// columns, Sunday→Saturday top→bottom, column-major. Month labels use
// the "Sept" spelling and drop a label when the next one is < 4 weeks away.
export function buildHeatmap(days: GithubDay[]): HeatmapData {
  const byDate = new Map<string, GithubDay>();
  days.forEach((d) => byDate.set(d.date, d));
  const first = ghParseDate(days[0].date);
  const last = ghParseDate(days[days.length - 1].date);
  const gridStart = new Date(first);
  gridStart.setDate(gridStart.getDate() - first.getDay());
  const spanDays = Math.round((last.getTime() - gridStart.getTime()) / 86400000) + 1;
  const weeks = Math.ceil(spanDays / 7);

  const labelWeeks: { w: number; name: string }[] = [];
  let lastMonth = -1;
  for (let w = 0; w < weeks; w++) {
    const d = new Date(gridStart);
    d.setDate(d.getDate() + w * 7);
    const m = d.getMonth();
    if (m !== lastMonth) labelWeeks.push({ w, name: MONTH_NAMES[m] });
    lastMonth = m;
  }
  const labels = labelWeeks
    .filter((l, i) => i === labelWeeks.length - 1 || labelWeeks[i + 1].w - l.w >= 4)
    .map((l) => ({ left: (l.w / weeks) * 100, name: l.name }));

  let total = 0;
  const columns: HeatmapCell[][] = [];
  for (let w = 0; w < weeks; w++) {
    const cells: HeatmapCell[] = [];
    for (let r = 0; r < 7; r++) {
      const d = new Date(gridStart);
      d.setDate(d.getDate() + w * 7 + r);
      if (d < first || d > last) {
        cells.push({ level: -1, count: 0, title: "" });
        continue;
      }
      const entry = byDate.get(ghDateStr(d)) ?? { count: 0, level: 0 };
      const s = entry.count;
      total += s;
      const lvl = Math.max(0, Math.min(4, entry.level | 0));
      const label = d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      cells.push({
        level: lvl,
        count: s,
        title: `${s} contribution${s === 1 ? "" : "s"} on ${label}`,
      });
    }
    columns.push(cells);
  }
  return { labels, columns, total };
}

interface ApiContribution {
  date: string;
  count: number | string;
  level: number | string;
}

interface ApiResponse {
  contributions?: ApiContribution[];
  total?: Record<string, number>;
}

// Verbatim port of loadGithub's processing: sort by date ascending,
// drop days after today (local YYYY-MM-DD), take the last 365.
export function processApiContributions(data: ApiResponse): GithubDay[] {
  if (!data || !Array.isArray(data.contributions) || !data.contributions.length) {
    throw new Error("Unexpected API response");
  }
  const sorted = data.contributions
    .slice()
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  const todayStr = ghDateStr(new Date());
  const upToToday = sorted.filter((d) => d.date <= todayStr);
  const days = (upToToday.length ? upToToday : sorted)
    .slice(-365)
    .map((d) => ({ date: d.date, count: +d.count || 0, level: +d.level || 0 }));
  if (!days.length) throw new Error("No contribution days returned");
  return days;
}

export async function fetchGithubDays(): Promise<GithubDay[]> {
  const res = await fetch(GITHUB_API_URL);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = (await res.json()) as ApiResponse;
  return processApiContributions(data);
}

// Fallback days built from the embedded Dec 3, 2026 counts/levels.
export function fallbackDays(
  start: string,
  counts: number[],
  levels: number[],
): GithubDay[] {
  const startDate = ghParseDate(start);
  return counts.map((count, i) => {
    const d = new Date(startDate);
    d.setDate(d.getDate() + i);
    return { date: ghDateStr(d), count, level: levels[i] };
  });
}
