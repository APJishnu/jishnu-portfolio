import Link from "next/link";

import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { formatDuration, formatMonth, monthsBetween } from "@/lib/dates";

export function Experience() {
  return (
    <section id="experience" className="dk-section" aria-labelledby="experience-title">
      <div className="dk-container">
        <header className="dk-head" data-reveal>
          <h2 id="experience-title" className="dk-h2">
            Experience
          </h2>
        </header>

        <ol className="dk-xp">
          {experience.map((job) => (
            <li key={job.id} className="dk-xp-row" data-reveal>
              <div className="dk-xp-when">
                <p>
                  {formatMonth(job.start)} — {job.end ? formatMonth(job.end) : "Present"}
                </p>
                <p className="dk-xp-len">{formatDuration(monthsBetween(job.start, job.end))}</p>
              </div>
              <div className="dk-xp-main">
                <h3>
                  {job.role} <span className="dk-xp-at">· {job.company}</span>
                  {job.end === null && <span className="dk-badge">Current</span>}
                </h3>
                <p className="dk-xp-where">{job.location}</p>
                <p className="dk-text">{job.owned}</p>
                <ul className="dk-xp-points">
                  {job.highlights.slice(0, 2).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="dk-xp-foot">
                  <ul className="dk-tags" aria-label="Stack">
                    {job.stack.slice(0, 5).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  {job.project && (
                    <Link className="dk-link dk-link-sm" href={`/work/${job.project}`}>
                      Related project →
                    </Link>
                  )}
                </div>
              </div>
            </li>
          ))}
          <li className="dk-xp-row dk-xp-edu" data-reveal>
            <div className="dk-xp-when">
              <p>{profile.education.period}</p>
            </div>
            <div className="dk-xp-main">
              <h3>
                {profile.education.qualification} <span className="dk-xp-at">· {profile.education.institution}</span>
              </h3>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
