import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Endpoint } from "@/components/response/endpoint";
import { experience } from "@/content/experience";
import { getProject } from "@/content/projects";
import { experienceResponse } from "@/lib/api";

const fmt = (ym: string | null) => {
  if (!ym) return "Present";
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y!, (m ?? 1) - 1, 1)).toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
};

export function Experience() {
  return (
    <Endpoint
      id="experience"
      path="/api/experience"
      data={experienceResponse()}
      title="Experience"
      lead="Two companies, both full-stack. Open a role to see what I owned."
      className="container"
    >
      <ol className="timeline">
        {experience.map((job, i) => {
          const project = job.project ? getProject(job.project) : undefined;
          return (
            <li key={job.id} className={`tl-item${job.end === null ? " is-current" : ""}`}>
              <span className="tl-dot" aria-hidden="true" />
              <details className="tl-details" open={i === 0}>
                <summary className="tl-summary">
                  <span className="tl-period">
                    <time dateTime={job.start}>{fmt(job.start)}</time> — {job.end ? <time dateTime={job.end}>{fmt(job.end)}</time> : "Present"}
                  </span>
                  <span className="tl-head">
                    <h3 className="tl-company">{job.company}</h3>
                    <span className="tl-role">{job.role} · {job.location}</span>
                  </span>
                  <span className="tl-owned">{job.owned}</span>
                  <span className="tl-toggle" aria-hidden="true" />
                </summary>
                <div className="tl-body">
                  <ul className="tl-list">
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <ul className="chips">
                    {job.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  {project && (
                    <Link className="text-link" href={`/work/${project.slug}`}>
                      {project.title} case study <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </Endpoint>
  );
}
