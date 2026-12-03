"use client";

import { useState } from "react";
import { skillGroups, skillsExtra } from "@/data/skills";
import { SkillIcon } from "@/components/icons";

export default function SkillsSection() {
  const [showAll, setShowAll] = useState(false);
  const main = skillGroups.flatMap((g) => g.items);

  return (
    <section className="section wrap" id="skills">
      <div className="sec-head">
        <h2>Skills</h2>
        <button
          className="view-all"
          id="skillsToggle"
          aria-expanded={showAll}
          onClick={() => setShowAll((v) => !v)}
          type="button"
        >
          {showAll ? (
            "Show less"
          ) : (
            <>
              View all
              <span className="arr" aria-hidden="true">
                ↗
              </span>
            </>
          )}
        </button>
      </div>
      <div className="skills-wrap" id="skillsList">
        {main.map((name) => (
          <span className="skill-pill" key={name}>
            <SkillIcon name={name} />
            {name}
          </span>
        ))}
      </div>
      <div className="skills-wrap" id="skillsExtra" hidden={!showAll}>
        {skillsExtra.map((name) => (
          <span className="skill-pill" key={name}>
            <SkillIcon name={name} />
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
