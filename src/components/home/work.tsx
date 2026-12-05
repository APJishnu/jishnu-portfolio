import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { KindBadge, RequestPath } from "@/components/projects/parts";
import { Endpoint } from "@/components/response/endpoint";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { projects, type Project } from "@/content/projects";
import { projectsResponse } from "@/lib/api";

function Panel({ project, n }: { project: Project; n: number }) {
  return (
    <li className={`panel${project.featured ? " is-featured" : ""}`} style={{ ["--n" as string]: n }} data-reveal>
      <div className="panel-visual">
        <ProjectVisual project={project} priority={false} />
      </div>
      <div className="panel-info">
        <div className="panel-main">
          <div className="panel-meta">
            <span className="panel-num" aria-hidden="true">{String(n + 1).padStart(2, "0")}</span>
            <KindBadge project={project} />
            <span className="meta-period">{project.period}</span>
          </div>
          <h3 className="panel-title">
            <Link href={`/work/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="panel-tagline">{project.tagline}</p>
          <p className="panel-problem">{project.problem}</p>
        </div>
        <div className="panel-side">
          <p className="panel-role">
            <span className="label">My part</span>
            {project.role}
          </p>
          <RequestPath layers={project.architecture.slice(0, 3)} />
          <div className="panel-actions">
            <Link className="btn btn-primary btn-sm" href={`/work/${project.slug}`} data-magnetic>
              Case study <ArrowRight size={16} aria-hidden="true" />
            </Link>
            {project.liveUrl && (
              <a className="btn btn-ghost btn-sm" href={project.liveUrl} target="_blank" rel="noreferrer" data-magnetic>
                Live site <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export function Work() {
  const ordered = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  return (
    <Endpoint
      id="work"
      index="01"
      path="/api/projects"
      data={projectsResponse()}
      title="Selected work"
      lead="One product I built and run on my own, two company products I worked on, and one personal build."
      layout="stack"
    >
      <ol className="panels">
        {ordered.map((p, i) => (
          <Panel key={p.slug} project={p} n={i} />
        ))}
      </ol>
    </Endpoint>
  );
}
