"use client";

import { useState } from "react";
import type { Experience } from "@/types/experience";

// One experience entry. On home the head is a <button> that collapses
// the body (E1 open, E2 collapsed by default); on /work every entry
// renders fully expanded with no button or chevron.
function ExperienceEntry({
  exp,
  collapsed,
  onToggle,
}: {
  exp: Experience;
  collapsed: boolean;
  onToggle?: () => void;
}) {
  const showPresent = /Present/.test(exp.period);
  return (
    <article className={`exp${collapsed ? " collapsed" : ""}`}>
      {onToggle ? (
        <button className="exp-head" aria-expanded={!collapsed} onClick={onToggle} type="button">
          <span className="exp-top">
            <span className="exp-company">
              {exp.company}
              {showPresent && (
                <span className="present-pill">
                  <i />
                  Present
                </span>
              )}
            </span>
            <span className="exp-date">
              {exp.period}
              <span className="chev" aria-hidden="true">
                ⌃
              </span>
            </span>
          </span>
          <span className="exp-sub">
            <span className="exp-role">
              {exp.role}
              {exp.type ? ` · ${exp.type}` : ""}
            </span>
            {exp.location ? <span className="exp-loc">{exp.location}</span> : null}
          </span>
        </button>
      ) : (
        <>
          <div className="exp-top">
            <span className="exp-company">
              {exp.company}
              {showPresent && (
                <span className="present-pill">
                  <i />
                  Present
                </span>
              )}
            </span>
            <span className="exp-date">{exp.period}</span>
          </div>
          <div className="exp-sub">
            <span className="exp-role">
              {exp.role}
              {exp.type ? ` · ${exp.type}` : ""}
            </span>
            {exp.location ? <span className="exp-loc">{exp.location}</span> : null}
          </div>
        </>
      )}
      <div className="exp-body">
        <p className="exp-summary">{exp.summary}</p>
        <ul className="exp-list">
          {exp.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <div className="tag-row">
          {exp.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ExperienceList({
  experiences,
  collapsible,
  listId,
}: {
  experiences: Experience[];
  collapsible: boolean;
  listId: string;
}) {
  // Home default: first entry open, the rest collapsed (source §1.3).
  const [collapsed, setCollapsed] = useState<boolean[]>(experiences.map((_, i) => i !== 0));

  if (!collapsible) {
    return (
      <div id={listId}>
        {experiences.map((e) => (
          <ExperienceEntry key={e.role} exp={e} collapsed={false} />
        ))}
      </div>
    );
  }
  return (
    <div id={listId}>
      {experiences.map((e, i) => (
        <ExperienceEntry
          key={e.role}
          exp={e}
          collapsed={collapsed[i]}
          onToggle={() => setCollapsed((prev) => prev.map((c, j) => (j === i ? !c : c)))}
        />
      ))}
    </div>
  );
}
