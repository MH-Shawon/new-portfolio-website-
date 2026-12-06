"use client";

import { useQuery } from "@tanstack/react-query";
import { githubData } from "@/data/github";
import {
  buildHeatmap,
  fallbackDays,
  fetchGithubDays,
} from "@/lib/github";

// Live GitHub contribution heatmap (spec §2.10, §3.4). On desktop the
// grid is FLUID: it fills the section width like partho's fills his
// column (cells ~14px at 852px), with month labels positioned by
// percentage so they stay over their columns at any width. On phones
// (≤640px) the grid stays fixed at 634px and .gh-scroll clips it on
// the right with no scrollbar, exactly like his mobile view.
// Fetches the public contributions API; on any failure it falls back
// to the embedded Dec 3, 2026 counts (276 contributions) with the
// exact fallback note.
export default function GitHubSection() {
  const { data, isPending, isError } = useQuery({
    queryKey: ["github-contributions", "MH-Shawon"],
    queryFn: fetchGithubDays,
    staleTime: Infinity,
    retry: false,
  });

  const fallback = fallbackDays(
    githubData.fallback.start,
    githubData.fallback.counts,
    githubData.fallback.levels,
  );
  const heatmap = !isPending && !isError && data ? buildHeatmap(data) : buildHeatmap(fallback);
  const showFallbackNote = isError;
  const showLoadingNote = isPending;

  return (
    <section className="section wrap" id="github">
      <div className="sec-head">
        <h2>GitHub</h2>
        <a
          className="gh-link"
          href="https://github.com/MH-Shawon"
          target="_blank"
          rel="noreferrer noopener"
        >
          @MH-Shawon
          <span className="arr" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
      <div className="gh-scroll">
        <div className="gh-months" id="ghMonths" aria-hidden="true">
          {!isPending &&
            heatmap.labels.map((l) => (
              <span key={`${l.left}-${l.name}`} style={{ left: `${l.left}%` }}>
                {l.name}
              </span>
            ))}
        </div>
        <div
          className="gh-grid"
          id="ghGrid"
          role="img"
          aria-label="GitHub contribution activity over the last year"
        >
          {!isPending &&
            heatmap.columns.map((col, w) => (
              <div className="gh-col" key={w}>
                {col.map((cell, r) =>
                  cell.level < 0 ? (
                    <span className="gh-cell empty" key={r} />
                  ) : (
                    <span className={`gh-cell l${cell.level}`} title={cell.title} key={r} />
                  ),
                )}
              </div>
            ))}
        </div>
      </div>
      <div className="gh-foot">
        <span className="gh-total" id="ghTotal">
          {isPending ? "Loading contributions…" : `${heatmap.total} contributions`}
        </span>
        <span className="gh-legend" aria-hidden="true">
          Less{" "}
          <span className="gh-cell l0" />
          <span className="gh-cell l1" />
          <span className="gh-cell l2" />
          <span className="gh-cell l3" />
          <span className="gh-cell l4" /> More
        </span>
      </div>
      {showLoadingNote && <p className="gh-note" id="ghNote">Loading live contributions from GitHub…</p>}
      {showFallbackNote && (
        <p className="gh-note" id="ghNote">
          Live data couldn’t be loaded — showing the latest saved counts. Last checked Dec 3,
          2026.
        </p>
      )}
    </section>
  );
}
