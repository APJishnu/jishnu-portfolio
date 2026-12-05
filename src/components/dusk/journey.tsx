import { Code2, GraduationCap, Layers } from "lucide-react";
import Link from "next/link";

import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { formatDuration, formatMonth, monthsBetween } from "@/lib/dates";

export function Journey() {
  const rows = [
    ...experience.map((job, i) => ({
      key: job.id,
      icon: i === 0 ? Layers : Code2,
      title: job.role,
      current: job.end === null,
      where: job.company,
      when: `${formatMonth(job.start)} – ${job.end ? formatMonth(job.end) : "Present"}`,
      length: formatDuration(monthsBetween(job.start, job.end)),
      text: job.owned,
      link: job.project ? `/work/${job.project}` : undefined,
    })),
    {
      key: "education",
      icon: GraduationCap,
      title: profile.education.qualification,
      current: false,
      where: profile.education.institution,
      when: profile.education.period.replace("—", "–"),
      length: "",
      text: "Computer engineering fundamentals: programming, databases, networks and the web.",
      link: undefined,
    },
  ];

  return (
    <section id="experience" className="dk-section dk-journey" aria-labelledby="journey-title">
      <div className="dk-container dk-journey-grid">
        <header className="dk-journey-head" data-reveal>
          <p className="dk-eyebrow">Experience</p>
          <h2 id="journey-title" className="dk-h2">My Professional Journey</h2>
          <p className="dk-muted">A quick look at where I’ve worked, and what I owned there.</p>
        </header>

        <ol className="dk-rows">
          {rows.map((r, i) => {
            const Icon = r.icon;
            return (
              <li key={r.key} className={`dk-row${r.current ? " is-current" : ""}`} data-reveal style={{ ["--i" as string]: i }}>
                <span className="dk-row-dot" aria-hidden="true" />
                <span className="dk-row-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <div className="dk-row-main">
                  <h3>
                    {r.link ? <Link href={r.link}>{r.title}</Link> : r.title}
                    {r.current && <em> (Current)</em>}
                  </h3>
                  <p>
                    {r.where} • {r.when}
                    {r.length && <span className="dk-row-len"> · {r.length}</span>}
                  </p>
                </div>
                <p className="dk-row-text">{r.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
