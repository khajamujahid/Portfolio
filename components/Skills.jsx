"use client";

import { skillsList } from "@/lib/data";

export default function Skills() {
  return (
    <section className="km-skills" id="skills" aria-labelledby="km-skills-title">
      <div className="km-section-head">
        <p className="km-kicker">Skills</p>
        <h2 id="km-skills-title" className="km-display">
          What I build with
        </h2>
      </div>
      <ul className="km-skill-groups">
        {skillsList.map((group) => (
          <li key={group.cat} className="km-panel">
            <h3>{group.cat}</h3>
            <ul className="km-stack">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
