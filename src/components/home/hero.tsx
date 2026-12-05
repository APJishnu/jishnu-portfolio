import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

import { HeroExpand } from "@/components/home/hero-expand";
import { JsonView } from "@/components/response/json-view";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { formatBytes, jsonBytes, profileResponse } from "@/lib/api";
import { formatMonth, monthsBetween } from "@/lib/dates";

const REQUEST = "/api/jishnu";

export function Hero() {
  const data = profileResponse();
  const bytes = formatBytes(jsonBytes(data));
  const previous = experience[1];
  const nameHead = profile.name.slice(0, profile.name.lastIndexOf(" "));
  const nameLast = profile.name.slice(profile.name.lastIndexOf(" ") + 1);

  const earliest = experience.map((e) => e.start).sort()[0]!;
  const years = Math.floor(monthsBetween(earliest, null) / 12);
  const live = projects.filter((p) => p.kind === "independent" && p.liveUrl);
  const snapshot = [
    { value: `${years}+ yrs`, label: "building production web apps" },
    { value: String(experience.length), label: `companies — ${experience.map((e) => e.company.split(" ")[0]).join(", ")}` },
    { value: String(live.length), label: `live product I run — ${live.map((p) => p.title).join(", ")}` },
    { value: "Now", label: `${profile.current.company}, since ${formatMonth(profile.current.since)}` },
  ];

  return (
    <section className="hero container" aria-labelledby="hero-name">
      <div className="hero-grid" data-link-scope>
        <div className="hero-copy">
          <div className="hero-id">
            <Image className="hero-avatar" src={profile.photo.src} alt="" width={112} height={112} priority sizes="56px" />
            <p className="hero-eyebrow">
              <span data-link="role">{profile.role}</span>
              <span data-link="location">{profile.location}</span>
            </p>
          </div>

          <h1 id="hero-name" className="hero-name" data-link="name">
            {nameHead} <span className="hero-name-last">{nameLast}</span>
          </h1>

          <p className="hero-role" data-link="current">
            Full-stack at <strong>{profile.current.company}</strong>
            {previous ? <> · previously {previous.company}</> : null}
          </p>

          <p className="hero-pitch" data-link="pitch">{profile.pitch}</p>

          {profile.availability.show && (
            <p className="availability" data-link="available">
              <span className="availability-dot" aria-hidden="true" />
              {profile.availability.label}
            </p>
          )}

          <div className="hero-actions">
            <a className="btn btn-primary" href="#work" data-magnetic>
              See my work <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href={profile.resume.href} download={profile.resume.filename} data-magnetic>
              <Download size={18} aria-hidden="true" /> Resume
            </a>
            <span className="hero-social" data-link="links">
              <a className="icon-btn" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={20} aria-hidden="true" />
              </a>
              <a className="icon-btn" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={20} aria-hidden="true" />
              </a>
              <a className="icon-btn" href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>
                <Mail size={20} aria-hidden="true" />
              </a>
            </span>
          </div>
        </div>

        <figure className="hero-response" aria-label="The same profile, as the JSON response from /api/jishnu">
          <div className="hero-response-bar">
            <span className="req-method">GET</span>
            <code className="hero-request">
              <span className="sr-only">{REQUEST}</span>
              {REQUEST.split("").map((ch, i) => (
                <span key={i} style={{ ["--c" as string]: i }} aria-hidden="true">{ch}</span>
              ))}
            </code>
            <span className="hero-status">
              <span className="hero-status-pending" aria-hidden="true">···</span>
              <span className="hero-status-ok"><b>200</b> OK · {bytes}</span>
            </span>
          </div>
          <div id="hero-json" className="hero-json-wrap">
            <JsonView data={data} className="hero-json" />
          </div>
          <HeroExpand controls="hero-json" bytes={bytes} />
          <figcaption className="hero-response-hint">
            <span className="hint-fine">This site is also an API. Hover a line to find it on the page.</span>
            <span className="hint-touch">This site is also an API. Tap a line to find it on the page.</span>
          </figcaption>
        </figure>
      </div>

      <dl className="snapshot" data-reveal>
        {snapshot.map((s, i) => (
          <div key={s.value + s.label} className="snapshot-item" style={{ ["--s" as string]: i }}>
            <dt className="snapshot-value">{s.value}</dt>
            <dd className="snapshot-label">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
