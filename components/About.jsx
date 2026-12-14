"use client";

import { educationList, stackLine } from "@/lib/data";

export default function About() {
  return (
    <section className="km-about" id="about" aria-labelledby="km-about-title">
      <div className="km-about-story">
        <p className="km-kicker">About</p>
        <h2 id="km-about-title" className="km-display">
          New Haven, agents, and a compiler nickname
        </h2>
        <p>
          I&apos;m Khaja Mujahiddin Mohammed, an agentic AI engineer in New Haven,
          Connecticut. I ship multi-agent workflows, governed RAG pipelines, and
          tool-calling services that stay tied to their sources.
        </p>
        <p>
          I earned an M.S. in Data Science at the University of New Haven, after a
          B.Tech in Computer Science. I&apos;m a Senior AI/ML Scientist at Vanguard.
          Before that: AI software for Optum Real, commerce APIs at Staples, and the
          QePOS retail platform at SRIK Consulting and Services.
        </p>
        <p>
          I also build KMC, a monthly SaaS for small stores: a tablet point of sale,
          an owner app, a delivery driver app, and an admin console for stores and
          licenses. Python, FastAPI, LangGraph, and Databricks are the tools I reach
          for first.
        </p>
      </div>

      <aside className="km-about-side">
        <div className="km-panel">
          <p className="km-kicker">Stack</p>
          <ul className="km-stack">
            {stackLine.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="km-panel">
          <p className="km-kicker">School</p>
          <ul className="km-school">
            {educationList.map((ed) => (
              <li key={ed.title}>
                <strong>{ed.title}</strong>
                <span>{ed.place}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </section>
  );
}
