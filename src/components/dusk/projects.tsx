"use client";

import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

import { Illustration } from "@/components/visuals/illustrations";
import type { Project } from "@/content/projects";
import { prefersReducedMotion } from "@/lib/client-actions";

const label = (p: Project) => p.company ?? (p.kind === "independent" ? "Independent · live" : "Personal");

function Visual({ project, eager }: { project: Project; eager: boolean }) {
  const shot = project.screenshots.find((s) => s.src);
  if (shot?.src)
    return (
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes="(min-width: 1024px) 520px, 90vw"
        loading={eager ? "eager" : "lazy"}
        className="dk-device-img"
      />
    );
  if (project.illustration) return <Illustration kind={project.illustration} />;
  return null;
}

/**
 * Scroll-stacked projects: every card pins under the nav, and the next one
 * slides up over it. The covered card eases back (slightly smaller, slightly
 * darker — never greyed out); the incoming card tilts up into place.
 * Without JS or with reduced motion it is a plain list of pinned cards.
 */
export function Projects({ projects }: { projects: Project[] }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = list.current;
    if (!root || prefersReducedMotion()) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(":scope > .dk-scard"));
    const movers = items.map((li) => li.querySelector<HTMLElement>(".dk-scard-move")!);
    let frame = 0;
    const clamp = (v: number) => Math.max(0, Math.min(1, v));

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const rects = items.map((li) => li.getBoundingClientRect());
      items.forEach((li, i) => {
        const r = rects[i]!;
        const stick = parseFloat(getComputedStyle(li).top) || 0;
        // how far the next card has slid over this one (0 → 1)
        const next = rects[i + 1];
        const cover = next ? clamp(1 - (next.top - r.top) / Math.max(1, r.height)) : 0;
        // how far this card still is from its pinned spot (1 at the bottom of the screen → 0 pinned)
        const enter = clamp((r.top - stick) / Math.max(1, vh - stick));
        movers[i]!.style.setProperty("--cover", cover.toFixed(3));
        movers[i]!.style.setProperty("--enter", enter.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="work" className="dk-section dk-work" aria-labelledby="work-title">
      <div className="dk-container">
        <header className="dk-head dk-head-split" data-reveal>
          <div>
            <p className="dk-eyebrow">Featured projects</p>
            <h2 id="work-title" className="dk-h2">Real-world Solutions</h2>
          </div>
          <p className="dk-muted dk-head-note">
            One product I build and run myself, two company products I worked on, and one personal build.
          </p>
        </header>

        <ol ref={list} className="dk-scards" style={{ ["--n" as string]: projects.length }}>
          {projects.map((p, i) => (
            <li key={p.slug} className="dk-scard" style={{ ["--i" as string]: i }}>
              <div className="dk-scard-move">
                <article className="dk-card" aria-labelledby={`card-${p.slug}`} data-reveal>
                  <div className="dk-card-glow" aria-hidden="true" />
                  <div className="dk-device">
                    <Visual project={p} eager={i === 0} />
                  </div>
                  <div className="dk-card-body">
                    <div className="dk-card-top">
                      <span className="dk-chip">{label(p)}</span>
                      <span className="dk-card-count" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 id={`card-${p.slug}`} className="dk-card-title">
                      {p.title}
                      <small>{p.tagline}</small>
                    </h3>
                    <p className="dk-card-text">{p.problem}</p>
                    <ul className="dk-tags" aria-label="Built with">
                      {p.stack.slice(0, 4).map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <div className="dk-card-actions">
                      <Link className="dk-btn dk-btn-outline" href={`/work/${p.slug}`}>
                        View Project <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                      {p.liveUrl && (
                        <a className="dk-icon dk-card-live" href={p.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open ${p.title} live site`}>
                          <ExternalLink size={18} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
