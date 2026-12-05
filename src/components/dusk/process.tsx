"use client";

import { CircleCheck, Code2, Lightbulb, Rocket } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Waves } from "@/components/dusk/waves";
import { prefersReducedMotion } from "@/lib/client-actions";

const STEPS = [
  { icon: Lightbulb, title: "Plan", text: "Understand the requirement, agree the scope, and design the data and screens." },
  { icon: Code2, title: "Develop", text: "Build typed, reusable components and the APIs behind them." },
  { icon: CircleCheck, title: "Test", text: "Validate forms and APIs, walk the edge cases, check on real devices." },
  { icon: Rocket, title: "Deploy", text: "Ship it, watch for errors, and keep improving." },
];

export function Process() {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLElement>(null);

  // Walk through the steps while the section is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (e?.isIntersecting) timer = window.setInterval(() => setActive((a) => (a + 1) % STEPS.length), 2600);
    });
    if (!paused) io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [paused]);

  return (
    <section ref={root} id="process" className="dk-section dk-process" aria-labelledby="process-title" data-scene>
      <div className="dk-process-bg" data-parallax="0.18" aria-hidden="true">
        <Waves />
      </div>
      <div className="dk-container">
        <header className="dk-head dk-head-split" data-reveal>
          <div>
            <p className="dk-eyebrow">My development process</p>
            <h2 id="process-title" className="dk-h2">From Idea to Deployment</h2>
          </div>
          <p className="dk-muted dk-head-note">The workflow I follow to turn requirements into reliable, maintainable products.</p>
        </header>

        <ol
          className="dk-steps"
          data-reveal
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          style={{ ["--active" as string]: active }}
        >
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li
                key={s.title}
                className={`dk-step${i === active ? " is-active" : ""}${i < active ? " is-done" : ""}`}
                style={{ ["--i" as string]: i }}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
              >
                <Icon className="dk-step-icon" size={30} strokeWidth={1.6} aria-hidden="true" />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="dk-step-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {i < STEPS.length - 1 && (
                  <svg className="dk-step-link" viewBox="0 0 80 40" aria-hidden="true">
                    <path d="M2 22 C 26 4, 52 40, 78 18" />
                    <circle cx="2" cy="22" r="3.5" />
                    <circle cx="78" cy="18" r="3.5" />
                    <path className="dk-pulse" d="M2 22 C 26 4, 52 40, 78 18" pathLength={100} />
                  </svg>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
