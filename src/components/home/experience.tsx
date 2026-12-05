import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Endpoint } from "@/components/response/endpoint";
import { experience } from "@/content/experience";
import { getProject } from "@/content/projects";
import { experienceResponse } from "@/lib/api";
import { formatDuration, formatMonth, monthsBetween } from "@/lib/dates";

/**
 * Experience as a journey:
 * - a career bar (each company is a segment, sized by how long I was there),
 * - then one chapter per company: sticky meta on the left, a rail that fills as you
 *   scroll past it, and the card with what I owned.
 */
export function Experience() {
  const total = experience.reduce((sum, e) => sum + monthsBetween(e.start, e.end), 0);
  const first = [...experience].map((e) => e.start).sort()[0]!;
  const span = monthsBetween(first, null);
  const startYear = Number(first.slice(0, 4));
  const nowYear = new Date().getFullYear();
  const years = Array.from({ length: nowYear - startYear + 1 }, (_, i) => startYear + i);
  const chronological = [...experience].sort((a, b) => a.start.localeCompare(b.start));

  return (
    <Endpoint
      id="experience"
      index="02"
      path="/api/experience"
      data={experienceResponse()}
      title="Experience"
      layout="stack"
      lead={`${formatDuration(total)} of full-stack work across ${experience.length} companies.`}
    >
      <figure className="career" data-reveal>
        <figcaption className="sr-only">
          Career timeline from {formatMonth(first)} to now:{" "}
          {chronological.map((e) => `${e.company}, ${formatDuration(monthsBetween(e.start, e.end))}`).join("; ")}.
        </figcaption>
        <div className="career-track" aria-hidden="true">
          {chronological.map((e, i) => {
            const left = (monthsBetween(first, e.start) / span) * 100;
            const width = (monthsBetween(e.start, e.end) / span) * 100;
            return (
              <span
                key={e.id}
                className={`career-seg${e.end === null ? " is-current" : ""}`}
                style={{ ["--l" as string]: `${left}%`, ["--w" as string]: `${width}%`, ["--i" as string]: i }}
              >
                <b>{e.company}</b>
                <small>{formatDuration(monthsBetween(e.start, e.end))}</small>
              </span>
            );
          })}
        </div>
        <div className="career-axis" aria-hidden="true">
          <span style={{ ["--l" as string]: "0%" }}>{formatMonth(first)}</span>
          {years
            .map((y) => ({ y, l: (monthsBetween(first, `${y}-01`) / span) * 100 }))
            .filter(({ l }) => l > 22 && l < 82)
            .map(({ y, l }) => (
              <span key={y} style={{ ["--l" as string]: `${l}%` }}>
                {y}
              </span>
            ))}
          <span className="is-now" style={{ ["--l" as string]: "100%" }}>
            Now
          </span>
        </div>
      </figure>

      <ol className="exp-list">
        {experience.map((job, n) => {
          const project = job.project ? getProject(job.project) : undefined;
          const current = job.end === null;
          return (
            <li key={job.id} className={`exp${current ? " is-current" : ""}`} data-reveal>
              <div className="exp-meta">
                <span className="exp-index" aria-hidden="true">
                  {String(n + 1).padStart(2, "0")}
                </span>
                <p className="exp-period">
                  <time dateTime={job.start}>{formatMonth(job.start)}</time> —{" "}
                  {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : "Present"}
                </p>
                <h3 className="exp-company">{job.company}</h3>
                <p className="exp-role">
                  {job.role} · {job.location}
                </p>
                <p className="exp-duration">
                  {current && <span className="pill-dot" aria-hidden="true" />}
                  {formatDuration(monthsBetween(job.start, job.end))}
                  {current && " · current"}
                </p>
              </div>

              <div className="exp-rail" aria-hidden="true">
                <span className="exp-rail-fill" />
                <span className="exp-node" />
              </div>

              <article className="exp-card" data-spotlight>
                <p className="exp-owned">{job.owned}</p>
                <ul className="exp-points">
                  {job.highlights.map((h, i) => (
                    <li key={h} style={{ ["--i" as string]: i }}>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="exp-foot">
                  <ul className="chips">
                    {job.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  {project && (
                    <Link className="exp-project" href={`/work/${project.slug}`}>
                      <span>
                        <small>Worked on</small>
                        {project.title}
                      </span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </Endpoint>
  );
}
