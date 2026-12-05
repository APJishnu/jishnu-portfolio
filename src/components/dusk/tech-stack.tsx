"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  siDocker,
  siLaravel,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

/** Logos tuned for the dark background (brand colours, lifted where they'd vanish). */
const STACK: { name: string; label: string; icon: SimpleIcon; color: string }[] = [
  { name: "Next.js", label: "Next.js", icon: siNextdotjs, color: "#f4f2ff" },
  { name: "React", label: "React", icon: siReact, color: "#61dafb" },
  { name: "TypeScript", label: "TypeScript", icon: siTypescript, color: "#4c8dff" },
  { name: "Node.js", label: "Node.js", icon: siNodedotjs, color: "#6cc24a" },
  { name: "NestJS", label: "NestJS", icon: siNestjs, color: "#ff3d6b" },
  { name: "PHP / Laravel", label: "Laravel", icon: siLaravel, color: "#ff4b3e" },
  { name: "MongoDB", label: "MongoDB", icon: siMongodb, color: "#4fbf5a" },
  { name: "PostgreSQL", label: "PostgreSQL", icon: siPostgresql, color: "#7aa2ff" },
  { name: "Tailwind CSS", label: "Tailwind", icon: siTailwindcss, color: "#38bdf8" },
  { name: "Docker", label: "Docker", icon: siDocker, color: "#4a9bff" },
];

export function TechStack() {
  const rail = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const check = () => setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    check();
    el.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const by = (dir: number) => rail.current?.scrollBy({ left: dir * 260, behavior: "smooth" });

  return (
    <section id="stack" className="dk-section dk-stack" aria-labelledby="stack-title">
      <div className="dk-container dk-stack-inner" data-reveal>
        <div className="dk-stack-head">
          <span className="dk-bar" aria-hidden="true" />
          <h2 id="stack-title" className="dk-h3">Tech Stack</h2>
          <p className="dk-muted">Technologies and tools I use to build reliable products.</p>
        </div>
        <div className="dk-stack-rail">
          <ul ref={rail} className="dk-stack-list" aria-label="Technologies">
            {STACK.map((s, i) => (
              <li key={s.name} className="dk-tech" style={{ ["--c" as string]: s.color, ["--i" as string]: i }}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={s.icon.path} />
                </svg>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
          <div className="dk-stack-nav">
            <button type="button" className="dk-round" onClick={() => by(-1)} disabled={edge.start} aria-label="Scroll technologies left">
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className="dk-round" onClick={() => by(1)} disabled={edge.end} aria-label="Scroll technologies right">
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
