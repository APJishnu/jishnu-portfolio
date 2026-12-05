"use client";

import Link from "next/link";
import { useState } from "react";

interface StackExplorerProps {
  groups: readonly { id: string; title: string; items: readonly string[] }[];
  projects: readonly { slug: string; title: string; tagline: string; stack: readonly string[] }[];
  other: readonly string[];
}

/**
 * Hover, focus or tap a skill: the projects that use it light up and the rest dim.
 * Tapping pins the selection (aria-pressed) so it works without hover.
 */
export function StackExplorer({ groups, projects, other }: StackExplorerProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const active = hovered ?? pinned;
  const used = active ? projects.filter((p) => p.stack.includes(active)) : [];

  return (
    <div className={`stack${active ? " has-active" : ""}`}>
      <div className="stack-groups">
        {groups.map((g) => (
          <div key={g.id} className="stack-group">
            <h3 className="label">{g.title}</h3>
            <ul className="skill-list">
              {g.items.map((skill) => {
                const count = projects.filter((p) => p.stack.includes(skill)).length;
                return (
                  <li key={skill}>
                    <button
                      type="button"
                      className={`skill${active === skill ? " is-active" : ""}`}
                      aria-pressed={pinned === skill}
                      onPointerEnter={(e) => e.pointerType !== "touch" && setHovered(skill)}
                      onPointerLeave={() => setHovered(null)}
                      onFocus={() => setHovered(skill)}
                      onBlur={() => setHovered(null)}
                      onClick={() => setPinned((p) => (p === skill ? null : skill))}
                    >
                      {skill}
                      {count > 0 && <span className="skill-count" aria-label={`, used in ${count} project${count > 1 ? "s" : ""}`}>{count}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p className="stack-other">
          <span className="label">Also used</span> {other.join(" · ")}
        </p>
      </div>

      <div className="stack-projects">
        <p className="stack-status" aria-live="polite">
          {active
            ? used.length
              ? `${active} → ${used.length} project${used.length > 1 ? "s" : ""}`
              : `${active} → used at work, not in these projects`
            : "Pick a skill to see where I used it"}
        </p>
        <ul>
          {projects.map((p) => {
            const match = active ? p.stack.includes(active) : false;
            return (
              <li key={p.slug} className={`stack-project${match ? " is-match" : ""}`}>
                <Link href={`/work/${p.slug}`}>
                  <strong>{p.title}</strong>
                  <span>{p.tagline}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
