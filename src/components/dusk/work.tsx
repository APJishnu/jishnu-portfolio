import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Illustration } from "@/components/visuals/illustrations";
import type { Project } from "@/content/projects";
import { isNote } from "@/lib/notes";

const kindLabel = (p: Project) => p.company ?? (p.kind === "independent" ? "Independent" : "Personal");
/** "Techfriar · 2024 — 2025"; the period is left out while it is still a note. */
const meta = (p: Project) => (isNote(p.period) ? kindLabel(p) : `${kindLabel(p)} · ${p.period}`);

function Visual({ project, sizes, priority = false }: { project: Project; sizes: string; priority?: boolean }) {
  const shot = project.screenshots.find((s) => s.src);
  if (shot?.src)
    return (
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        priority={priority}
        className="dk-shot-img"
      />
    );
  if (project.illustration) return <Illustration kind={project.illustration} />;
  return null;
}

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="dk-tags" aria-label="Built with">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

/**
 * A numbered index: one row per project, visual and text alternating sides.
 * Rows animate in on scroll with a CSS scroll timeline (transform/opacity
 * only, so it runs off the main thread); without support they fade in once.
 */
export function Work({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;

  return (
    <section id="work" className="dk-section" aria-labelledby="work-title">
      <div className="dk-container">
        <header className="dk-head" data-reveal>
          <h2 id="work-title" className="dk-h2">
            Selected work
          </h2>
          <span className="dk-count">{String(projects.length).padStart(2, "0")}</span>
        </header>

        <ol className="dk-index">
          {projects.map((p, i) => (
            <li key={p.slug} className="dk-proj" data-reveal>
              <article aria-labelledby={`p-${p.slug}`}>
                <Link href={`/work/${p.slug}`} className="dk-shot dk-proj-shot" tabIndex={-1} aria-hidden="true">
                  {/* illustrations draw their own window bar; real screenshots get this one */}
                  {p.screenshots.some((sh) => sh.src) && (
                    <span className="dk-shot-bar">
                      <i />
                      <i />
                      <i />
                      {p.liveUrl && <span>{p.liveUrl.replace(/^https?:\/\//, "")}</span>}
                    </span>
                  )}
                  <span className="dk-shot-view">
                    <span className="dk-shot-zoom">
                      <Visual project={p} sizes="(min-width: 1024px) 640px, 92vw" priority={i === 0} />
                    </span>
                  </span>
                </Link>

                <div className="dk-proj-body">
                  <span className="dk-proj-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="dk-meta">{meta(p)}</p>
                  <h3 id={`p-${p.slug}`} className="dk-proj-title">
                    {p.title}
                  </h3>
                  <p className="dk-feature-tag">{p.tagline}</p>
                  <p className="dk-text">{p.problem}</p>
                  <Tags items={p.stack.slice(0, 5)} />
                  <div className="dk-row-actions">
                    <Link className="dk-link" href={`/work/${p.slug}`}>
                      Case study <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                    {p.liveUrl && (
                      <a className="dk-link dk-link-muted" href={p.liveUrl} target="_blank" rel="noreferrer">
                        Live site <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
