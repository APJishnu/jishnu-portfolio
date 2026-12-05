import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import { ExpPoints } from "@/components/home/exp-points";
import { Endpoint } from "@/components/response/endpoint";
import { experience } from "@/content/experience";
import { getProject } from "@/content/projects";
import { formatDuration, formatMonth, monthOffset, monthsBetween, monthsToNow, totalMonths } from "@/lib/dates";

/** "Build **this** thing" → Build <strong>this</strong> thing */
function emphasis(text: string): ReactNode {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function Experience() {
  const total = totalMonths(experience);
  const chronological = [...experience].sort((a, b) => a.start.localeCompare(b.start));
  const first = chronological[0]!.start;
  const span = monthsToNow(first);

  return (
    <Endpoint
      id="experience"
      index="02"
      title="Experience"
      layout="stack"
      lead={`${formatDuration(total)} across ${experience.length} companies.`}
    >
      {/* One track from the first role to today; segments from real dates, clamped inside. */}
      <nav className="career" aria-label="Career timeline">
        <ol className="career-track">
          {chronological.map((e) => {
            const left = clamp((monthOffset(first, e.start) / span) * 100, 0, 100);
            const len = e.end ? monthOffset(e.start, e.end) + 1 : monthsToNow(e.start);
            const width = clamp((len / span) * 100, 0, 100 - left);
            const current = e.end === null;
            return (
              <li key={e.id} className={`career-seg${current ? " is-current" : ""}`} style={{ ["--l" as string]: `${left}%`, ["--w" as string]: `${width}%` }}>
                <a href={`#role-${e.id}`}>
                  <b>{e.company}</b>
                  <small>{formatDuration(monthsBetween(e.start, e.end))}</small>
                  {current && <span className="live-dot" aria-hidden="true" />}
                </a>
              </li>
            );
          })}
        </ol>
        <div className="career-axis" aria-hidden="true">
          <span>{formatMonth(first)}</span>
          <span>Now</span>
        </div>
      </nav>

      <ol className="exp-list">
        {experience.map((job, n) => {
          const project = job.project ? getProject(job.project) : undefined;
          const current = job.end === null;
          return (
            <li key={job.id} id={`role-${job.id}`} className={`exp${current ? " is-current" : ""}`} data-reveal data-spy>
              <div className="exp-meta">
                <span className="exp-index">
                  <span className="exp-dot" aria-hidden="true" />
                  {String(n + 1).padStart(2, "0")}
                </span>
                <h3 className="exp-company">{job.company}</h3>
                <p className="exp-role">{job.role}</p>
                <p className="exp-where">
                  {job.location} · <time dateTime={job.start}>{formatMonth(job.start)}</time> –{" "}
                  {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : "Present"}
                </p>
                <p className="exp-duration">
                  {formatDuration(monthsBetween(job.start, job.end))}
                  {current && " · current"}
                </p>
              </div>

              <div className="exp-body">
                <p className="exp-owned">{job.owned}</p>
                <ExpPoints>
                  {job.highlights.map((h) => (
                    <li key={h}>{emphasis(h)}</li>
                  ))}
                </ExpPoints>
                <ul className="chips exp-chips" aria-label="Tech used">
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
            </li>
          );
        })}
      </ol>
    </Endpoint>
  );
}
