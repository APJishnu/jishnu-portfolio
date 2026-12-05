import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Gallery } from "@/components/projects/gallery";
import { Flow, KindBadge, RequestPath } from "@/components/projects/parts";
import { Endpoint } from "@/components/response/endpoint";
import { Shot } from "@/components/ui/shot";
import { projects, type Project } from "@/content/projects";
import { projectResponse, projectsResponse } from "@/lib/api";

function Featured({ project }: { project: Project }) {
  return (
    <Endpoint
      id="work"
      path={`/api/projects/${project.slug}`}
      data={projectResponse(project.slug)}
      title={
        <>
          {project.title}
          <span className="title-sub">{project.tagline}</span>
        </>
      }
      className="featured container"
    >
      <div className="featured-meta">
        <KindBadge project={project} />
        <span className="meta-period">{project.period}</span>
      </div>

      <Gallery url={project.liveUrl?.replace(/^https?:\/\//, "") ?? project.slug} shots={project.screenshots} />

      <div className="featured-grid">
        <div>
          <h3 className="label">Problem</h3>
          <p>{project.problem}</p>
        </div>
        <div>
          <h3 className="label">My role</h3>
          <p>{project.role}</p>
        </div>
        <div>
          <h3 className="label">Stack</h3>
          <RequestPath layers={project.architecture.slice(0, 3)} />
          <ul className="chips">
            {project.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="featured-flow">
        <h3 className="label">How it works — {project.howItWorks.length} steps</h3>
        <Flow steps={project.howItWorks} />
      </div>

      <div className="featured-actions">
        {project.liveUrl && (
          <a className="btn btn-primary" href={project.liveUrl} target="_blank" rel="noreferrer" data-magnetic>
            Live site <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
        <Link className="btn btn-ghost" href={`/work/${project.slug}`} data-magnetic>
          Case study <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </Endpoint>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const shot = project.screenshots[0];
  return (
    <li className="card">
      <div className="card-media">
        {shot && <Shot shot={shot} sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 94vw" />}
        <ul className="card-stack" aria-label={`${project.title} stack`}>
          {project.stack.slice(0, 5).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      <div className="card-body">
        <KindBadge project={project} />
        <h3 className="card-title">
          <Link href={`/work/${project.slug}`} className="card-link">
            {project.title}
          </Link>
        </h3>
        <p className="card-tagline">{project.tagline}</p>
        <RequestPath layers={project.architecture.slice(0, 3)} />
        <span className="card-cta" aria-hidden="true">
          Case study <ArrowRight size={16} />
        </span>
      </div>
    </li>
  );
}

export function Work() {
  const featured = projects.find((p) => p.featured) ?? projects[0]!;
  const others = projects.filter((p) => p !== featured);
  return (
    <>
      <Featured project={featured} />
      <Endpoint
        id="projects"
        path="/api/projects"
        data={projectsResponse()}
        title="More work"
        lead="Company projects I contributed to, and things I built to learn."
        className="container"
      >
        <ul className="cards">
          {others.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </ul>
      </Endpoint>
    </>
  );
}
