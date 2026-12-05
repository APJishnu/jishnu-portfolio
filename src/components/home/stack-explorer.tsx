"use client";

import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { haptic } from "@/lib/client-actions";

interface StackExplorerProps {
  groups: readonly { id: string; title: string; items: readonly string[] }[];
  projects: readonly { slug: string; title: string; tagline: string; stack: readonly string[] }[];
  other: readonly string[];
  roles: readonly { id: string; company: string; role: string; stack: readonly string[] }[];
}

/**
 * Hover, focus or tap a skill: the projects that use it light up and the rest dim.
 * Tapping pins the selection (aria-pressed) so it works without hover.
 *
 * On phones and tablets the project list would be far below the chips, so a pinned
 * skill opens a small bottom sheet with its projects instead. The sheet closes when
 * the Stack section leaves the screen.
 */
export function StackExplorer({ groups, projects, other, roles }: StackExplorerProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const active = hovered ?? pinned;
  const used = active ? projects.filter((p) => p.stack.includes(active)) : [];
  const usedRoles = active ? roles.filter((r) => r.stack.includes(active)) : [];
  const pinnedUsed = pinned ? projects.filter((p) => p.stack.includes(pinned)) : [];
  const pinnedRoles = pinned ? roles.filter((r) => r.stack.includes(pinned)) : [];
  const summary = (skill: string, nP: number, nR: number) =>
    nP + nR === 0
      ? `${skill}: listed in my stack, not tied to a project here`
      : `${skill} → ${[nP && `${nP} project${nP > 1 ? "s" : ""}`, nR && `${nR} role${nR > 1 ? "s" : ""}`].filter(Boolean).join(" · ")}`;

  useEffect(() => {
    const el = root.current;
    if (!el || !pinned) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry && !entry.isIntersecting) setPinned(null);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [pinned]);

  let k = 0;
  return (
    <div ref={root} className={`stack${active ? " has-active" : ""}`}>
      <div className="stack-groups">
        {groups.map((g) => (
          <div key={g.id} className="stack-group">
            <h3 className="label">{g.title}</h3>
            <ul className="skill-list">
              {g.items.map((skill) => {
                const count =
                  projects.filter((p) => p.stack.includes(skill)).length + roles.filter((r) => r.stack.includes(skill)).length;
                return (
                  <li key={skill} style={{ ["--k" as string]: k++ }}>
                    <button
                      type="button"
                      className={`skill${active === skill ? " is-active" : ""}`}
                      aria-pressed={pinned === skill}
                      onPointerEnter={(e) => e.pointerType !== "touch" && setHovered(skill)}
                      onPointerLeave={() => setHovered(null)}
                      onFocus={() => setHovered(skill)}
                      onBlur={() => setHovered(null)}
                      onClick={() => {
                        haptic();
                        setPinned((p) => (p === skill ? null : skill));
                      }}
                    >
                      {skill}
                      {count > 0 && <span className="skill-count" aria-label={`, used in ${count} project${count > 1 ? "s" : ""} or role${count > 1 ? "s" : ""}`}>{count}</span>}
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
          {active ? summary(active, used.length, usedRoles.length) : "Pick a skill to see where I used it"}
        </p>
        <p className="label stack-sub">Roles</p>
        <ul className="stack-roles">
          {roles.map((r) => {
            const match = active ? r.stack.includes(active) : false;
            return (
              <li key={r.id} className={`stack-project${match ? " is-match" : ""}`}>
                <a href={`#role-${r.id}`}>
                  <strong>{r.company}</strong>
                  <span>{r.role}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="label stack-sub">Projects</p>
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

      {mounted && createPortal(
      <div className={`stack-sheet${pinned ? " is-open" : ""}`} aria-hidden={!pinned} inert={!pinned}>
        <div className="stack-sheet-head">
          <p aria-live="polite">
            <b>{pinned}</b>
            <span>{pinned ? summary(pinned, pinnedUsed.length, pinnedRoles.length).replace(`${pinned} → `, "").replace(`${pinned}: `, "") : ""}</span>
          </p>
          <button type="button" className="icon-btn" aria-label="Close project list" onClick={() => setPinned(null)}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        {pinnedRoles.length + pinnedUsed.length > 0 && (
          <ul className="stack-sheet-list">
            {pinnedRoles.map((r, i) => (
              <li key={`${pinned}-${r.id}`} style={{ ["--k" as string]: i }}>
                <a href={`#role-${r.id}`} onClick={() => setPinned(null)}>
                  <span>
                    <strong>{r.company}</strong>
                    <small>{r.role}</small>
                  </span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
            {pinnedUsed.map((p, i) => (
              <li key={`${pinned}-${p.slug}`} style={{ ["--k" as string]: i + pinnedRoles.length }}>
                <Link href={`/work/${p.slug}`}>
                  <span>
                    <strong>{p.title}</strong>
                    <small>{p.tagline}</small>
                  </span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>,
        document.body,
      )}
    </div>
  );
}
