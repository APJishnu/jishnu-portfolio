import { ArrowRight, Check, Crosshair, Layers } from "lucide-react";
import {
  siLaravel,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

import { profile } from "@/content/profile";
import { coreStack, type Skill } from "@/content/skills";

const logos: Partial<Record<Skill, SimpleIcon>> = {
  "Next.js": siNextdotjs,
  React: siReact,
  TypeScript: siTypescript,
  "Node.js": siNodedotjs,
  NestJS: siNestjs,
  "PHP / Laravel": siLaravel,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
};

const short: Partial<Record<Skill, string>> = { "PHP / Laravel": "Laravel", PostgreSQL: "Postgres" };
const shortName = (s: Skill) => short[s] ?? s;

/**
 * The two cards under the hero: what I build with, and what I'm good at.
 * Logos are monochrome until hovered (then their brand colour), so the row stays calm.
 */
export function Highlights() {
  return (
    <section className="highlights container" aria-label="Tech stack and focus areas">
      <div className="hl-card hl-stack" data-reveal data-spotlight>
        <div className="hl-head">
          <h2 className="hl-title">
            <Layers size={20} aria-hidden="true" /> Tech stack
          </h2>
          <a className="hl-link" href="#stack">
            Where I used each <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ul className="tech-grid">
          {coreStack.map((skill, i) => {
            const icon = logos[skill];
            // Black brand marks (Next.js) follow the text colour so they work in dark mode.
            const brand = !icon || icon.hex === "000000" ? "var(--fg)" : `#${icon.hex}`;
            return (
              <li key={skill} style={{ ["--i" as string]: i, ["--brand" as string]: brand }}>
                {icon && (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={icon.path} />
                  </svg>
                )}
                <span>{shortName(skill)}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="hl-card hl-focus" data-reveal data-spotlight>
        <div className="hl-head">
          <h2 className="hl-title">
            <Crosshair size={20} aria-hidden="true" /> Focus areas
          </h2>
        </div>
        <ul className="focus-list">
          {profile.focus.map((f, i) => (
            <li key={f.title} style={{ ["--i" as string]: i }}>
              <span className="focus-check" aria-hidden="true">
                <Check size={14} strokeWidth={2.5} />
              </span>
              <span>
                <b>{f.title}</b>
                <span>{f.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
