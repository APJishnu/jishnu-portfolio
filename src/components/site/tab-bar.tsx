"use client";

import { BriefcaseBusiness, Layers, Mail, Route, UserRound } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { sections } from "@/lib/site";
import { useActiveSection } from "@/lib/use-active-section";

const icons = {
  work: BriefcaseBusiness,
  experience: Route,
  stack: Layers,
  about: UserRound,
  contact: Mail,
} as const;

/**
 * App-style bottom navigation for touch-sized screens (< 1024px; hidden by CSS above).
 * - The active pill slides between tabs (transform only).
 * - The bar tucks away while you scroll down and comes back when you scroll up,
 *   stop near the end of the page, or move focus into it.
 */
export function TabBar() {
  const active = useActiveSection();
  const [hidden, setHidden] = useState(false);
  const index = sections.findIndex((s) => s.id === active);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const nearEnd = window.innerHeight + y > document.documentElement.scrollHeight - 160;
        if (Math.abs(y - last) < 6) return;
        setHidden(y > last && y > 240 && !nearEnd);
        last = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      className={`tabbar${hidden ? " is-hidden" : ""}`}
      aria-label="Sections"
      onFocus={() => setHidden(false)}
      style={{ ["--i" as string]: Math.max(index, 0), ["--n" as string]: sections.length }}
    >
      <span className={`tabbar-pill${index < 0 ? " is-off" : ""}`} aria-hidden="true" />
      {sections.map((s) => {
        const Icon = icons[s.id];
        return (
          <Link key={s.id} href={`/#${s.id}`} className="tab" aria-current={active === s.id ? "true" : undefined}>
            <Icon size={20} aria-hidden="true" />
            <span>{s.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
