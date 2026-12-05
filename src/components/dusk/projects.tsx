"use client";

import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import { Illustration } from "@/components/visuals/illustrations";
import type { Project } from "@/content/projects";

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
        sizes="(min-width: 1024px) 360px, 80vw"
        loading={eager ? "eager" : "lazy"}
        className="dk-device-img"
      />
    );
  if (project.illustration) return <Illustration kind={project.illustration} />;
  return null;
}

/** Coverflow of real projects: centre card in focus, neighbours angled behind it. */
export function Projects({ projects }: { projects: Project[] }) {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const start = useRef<number | null>(null);
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  // position of each card relative to the active one: 0 centre, ±1 sides, anything else parked behind
  const pos = (i: number) => {
    const r = (i - active + n) % n;
    if (r === 0) return 0;
    if (r === 1) return 1;
    if (r === n - 1) return -1;
    return 2;
  };

  return (
    <section id="work" className="dk-section dk-work" aria-labelledby="work-title">
      <div className="dk-container">
        <header className="dk-head dk-head-split" data-reveal>
          <div>
            <p className="dk-eyebrow">Featured projects</p>
            <h2 id="work-title" className="dk-h2">Real-world Solutions</h2>
          </div>
          <div className="dk-carousel-nav">
            <button type="button" className="dk-round" onClick={() => go(-1)} aria-label="Previous project">
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className="dk-round" onClick={() => go(1)} aria-label="Next project">
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </header>

        <div
          className="dk-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects"
          data-reveal
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(-1);
            if (e.key === "ArrowRight") go(1);
          }}
          onPointerDown={(e) => (start.current = e.clientX)}
          onPointerUp={(e) => {
            if (start.current === null) return;
            const dx = e.clientX - start.current;
            start.current = null;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <ul className="dk-track">
            {projects.map((p, i) => {
              const at = pos(i);
              const focused = at === 0;
              return (
                <li
                  key={p.slug}
                  className={`dk-card${focused ? " is-active" : ""}`}
                  data-pos={at}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${n}: ${p.title}`}
                  aria-hidden={!focused}
                  inert={!focused}
                  onClick={() => !focused && setActive(i)}
                >
                  <div className="dk-card-glow" aria-hidden="true" />
                  <div className="dk-device">
                    <Visual project={p} eager={i === 0} />
                  </div>
                  <div className="dk-card-body">
                    <span className="dk-chip">{label(p)}</span>
                    <h3 className="dk-card-title">
                      {p.title}
                      <small>{p.tagline}</small>
                    </h3>
                    <p className="dk-card-text">{p.problem}</p>
                    <ul className="dk-tags" aria-label="Built with">
                      {p.stack.slice(0, 3).map((s) => (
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
                </li>
              );
            })}
          </ul>
        </div>

        <div className="dk-dots" role="group" aria-label="Choose a project">
          {projects.map((p, i) => (
            <button key={p.slug} type="button" aria-label={`Show ${p.title}`} aria-current={i === active} onClick={() => setActive(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
