import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Endpoint } from "@/components/response/endpoint";
import { experience } from "@/content/experience";
import { getProject } from "@/content/projects";
import { experienceResponse } from "@/lib/api";
import { formatDuration, formatMonth, monthsBetween } from "@/lib/dates";

export function Experience() {
  const total = experience.reduce((sum, e) => sum + monthsBetween(e.start, e.end), 0);
  return (
    <Endpoint
      id="experience"
      index="02"
      path="/api/experience"
      data={experienceResponse()}
      title="Experience"
      lead={`${formatDuration(total)} of full-stack work across ${experience.length} companies.`}
    >
      <ol className="timeline">
        {experience.map((job) => {
          const project = job.project ? getProject(job.project) : undefined;
          return (
            <li key={job.id} className={`tl-item${job.end === null ? " is-current" : ""}`} data-reveal>
              <span className="tl-dot" aria-hidden="true" />
              <div className="tl-when">
                <span>
                  <time dateTime={job.start}>{formatMonth(job.start)}</time> — {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : "Present"}
                </span>
                <span className="tl-duration">{formatDuration(monthsBetween(job.start, job.end))}</span>
              </div>
              <div className="tl-card">
                <div className="tl-head">
                  <h3 className="tl-company">{job.company}</h3>
                  {job.end === null && <span className="tl-now">Current</span>}
                </div>
                <p className="tl-role">{job.role} · {job.location}</p>
                <p className="tl-owned">{job.owned}</p>
                <ul className="tl-list">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="tl-foot">
                  <ul className="chips">
                    {job.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  {project && (
                    <Link className="text-link" href={`/work/${project.slug}`}>
                      {project.title} <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Endpoint>
  );
}
