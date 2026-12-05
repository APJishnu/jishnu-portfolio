import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Gallery } from "@/components/projects/gallery";
import { Architecture, Flow, KindBadge } from "@/components/projects/parts";
import { Endpoint } from "@/components/response/endpoint";
import { Shot } from "@/components/ui/shot";
import { getProject, projects } from "@/content/projects";
import { projectResponse } from "@/lib/api";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const description = `${p.tagline}. ${p.role}`;
  return {
    title: `${p.title} — ${p.tagline}`,
    description,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: "article", url: `/work/${p.slug}`, title: `${p.title} — case study by Jishnu A P`, description },
    twitter: { card: "summary_large_image", title: `${p.title} — case study`, description },
  };
}

const isPlaceholder = (s: string) => s.includes("[ADD");

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  const prev = projects[(i - 1 + projects.length) % projects.length]!;
  const next = projects[(i + 1) % projects.length]!;
  const hasGallery = project.screenshots.filter((s) => s.src).length > 1;

  return (
    <article className="case">
      <header className="case-hero container">
        <Link href="/#work" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" /> All work
        </Link>
        <div className="case-meta">
          <KindBadge project={project} />
          <span className="meta-period">{project.period}</span>
        </div>
        <h1 className="case-title">{project.title}</h1>
        <p className="case-tagline">{project.tagline}</p>
        {project.liveUrl && (
          <a className="btn btn-primary" href={project.liveUrl} target="_blank" rel="noreferrer" data-magnetic>
            Live site <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </header>

      <div className="container case-shot">
        {hasGallery ? (
          <Gallery url={project.liveUrl?.replace(/^https?:\/\//, "") ?? project.slug} shots={project.screenshots} priority />
        ) : (
          project.screenshots[0] && (
            <div className="browser">
              <div className="browser-bar" aria-hidden="true">
                <span className="browser-dots"><i /><i /><i /></span>
                <span className="browser-url">{project.liveUrl?.replace(/^https?:\/\//, "") ?? `${project.slug} · internal`}</span>
              </div>
              <div className="browser-view">
                <Shot shot={project.screenshots[0]} sizes="(min-width: 1200px) 1100px, 94vw" priority />
              </div>
            </div>
          )
        )}
      </div>

      <Endpoint id="overview" path={`/api/projects/${project.slug}`} data={projectResponse(project.slug)} title="Overview" className="container">
        <div className="case-grid">
          <section>
            <h3 className="label">Problem</h3>
            <p className="case-lede">{project.problem}</p>
          </section>
          <section>
            <h3 className="label">My role</h3>
            <p className="case-lede">{project.role}</p>
          </section>
        </div>

        <section className="case-block">
          <h3 className="label">Architecture</h3>
          <Architecture layers={project.architecture} />
        </section>

        <section className="case-block">
          <h3 className="label">How it works</h3>
          <Flow steps={project.howItWorks} />
        </section>

        <section className="case-block">
          <h3 className="label">Key features</h3>
          <ul className="feature-list">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>

        <section className="case-block">
          <h3 className="label">Challenges & decisions</h3>
          <div className="decisions">
            {project.decisions.map((d) => (
              <div key={d.title} className={`decision${isPlaceholder(d.title) ? " placeholder-text" : ""}`}>
                <h4>{d.title}</h4>
                <p>{d.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-block">
          <h3 className="label">Outcome</h3>
          <p className="case-lede">
            {project.outcome.split(/(\[ADD[^\]]*\])/).map((part, k) =>
              part.startsWith("[ADD") ? <span key={k} className="placeholder-inline">{part}</span> : part,
            )}
          </p>
          <ul className="chips">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      </Endpoint>

      <nav className="case-nav container" aria-label="More case studies">
        <Link href={`/work/${prev.slug}`} className="case-nav-link">
          <span className="label"><ArrowLeft size={14} aria-hidden="true" /> Previous</span>
          <strong>{prev.title}</strong>
        </Link>
        <Link href={`/work/${next.slug}`} className="case-nav-link is-next">
          <span className="label">Next <ArrowRight size={14} aria-hidden="true" /></span>
          <strong>{next.title}</strong>
        </Link>
      </nav>
    </article>
  );
}
