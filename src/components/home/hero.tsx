import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";

import { siLaravel, siNextdotjs, siNodedotjs, siReact, siTypescript } from "simple-icons";

import { LocalTime } from "@/components/home/local-time";
import { JsonView } from "@/components/response/json-view";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { formatBytes, jsonBytes, profileResponse } from "@/lib/api";
import { monthsBetween } from "@/lib/dates";

const REQUEST = "/api/jishnu";
const orbit = [siNextdotjs, siReact, siTypescript, siNodedotjs, siLaravel];

export function Hero() {
  const data = profileResponse();
  const bytes = formatBytes(jsonBytes(data));
  // The floating card shows the head of the real response; the full body is one tap away.
  const preview = { name: data.name, role: data.role, location: data.location, current: { company: data.current.company } };

  const earliest = experience.map((e) => e.start).sort()[0]!;
  const years = Math.floor(monthsBetween(earliest, null) / 12);
  const live = projects.filter((p) => p.kind === "independent" && p.liveUrl);
  const stats = [
    { value: `${years}+`, label: "Years building production web apps" },
    { value: String(experience.length), label: "Companies, full-time" },
    { value: String(live.length), label: `Live product I run: ${live.map((p) => p.title).join(", ")}` },
  ];

  const roleHead = profile.role.slice(0, profile.role.lastIndexOf(" "));
  const roleLast = profile.role.slice(profile.role.lastIndexOf(" ") + 1);
  const city = profile.location.split(",").slice(0, 2).join(",");
  const revalo = live[0];

  return (
    <section className="hero container" aria-labelledby="hero-name" data-link-scope>
      <div className="hero-copy">
        <p className="hero-pill">
          <span className="pill-dot" aria-hidden="true" />
          {profile.availability.show ? (
            <b data-link="available">{profile.availability.label}</b>
          ) : (
            <span>
              Now at <b data-link="current">{profile.current.company}</b>
            </span>
          )}
          <span className="pill-sep" aria-hidden="true" />
          <span data-link="location">{city}</span>
        </p>

        <h1 id="hero-name" className="hero-name" data-link="name">
          {profile.name}
        </h1>
        <p className="hero-role" data-link="role">
          {roleHead} <span className="grad-text">{roleLast.toLowerCase()}</span>
        </p>
        <p className="hero-pitch" data-link="pitch">{profile.pitch}</p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#work" data-magnetic>
            See my work <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a className="btn btn-ghost" href={profile.resume.href} download={profile.resume.filename} data-magnetic>
            <Download size={18} aria-hidden="true" /> Download CV
          </a>
        </div>

        <dl className="hero-stats">
          {stats.map((s, i) => (
            <div key={s.label} className="hero-stat" style={{ ["--s" as string]: i }}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hero-visual" data-tilt>
        <span className="hero-glow" aria-hidden="true" />
        <div className="hero-orbit" aria-hidden="true">
          <span className="orbit-ring" />
          {orbit.map((icon, i) => (
            <span key={icon.slug} className="orbit-item" style={{ ["--a" as string]: `${i * (360 / orbit.length)}deg` }}>
              <span className="orbit-logo" style={{ ["--brand" as string]: icon.hex === "000000" ? "var(--fg)" : `#${icon.hex}` }}>
                <svg viewBox="0 0 24 24">
                  <path d={icon.path} />
                </svg>
              </span>
            </span>
          ))}
        </div>
        <div className="hero-frame">
          <div className="hero-photo">
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={1254}
              height={1254}
              priority
              sizes="(min-width: 1024px) 440px, 80vw"
            />
          </div>
        </div>

        {revalo?.liveUrl && (
          <a className="float-chip chip-live" href={revalo.liveUrl} target="_blank" rel="noreferrer">
            <span className="pill-dot" aria-hidden="true" />
            {revalo.title} is live
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
        <LocalTime />

        <figure className="api-card" aria-label="The start of the JSON response from /api/jishnu">
          <div className="api-card-bar">
            <span className="req-method">GET</span>
            <code className="hero-request">
              <span className="sr-only">{REQUEST}</span>
              {REQUEST.split("").map((ch, i) => (
                <span key={i} style={{ ["--c" as string]: i }} aria-hidden="true">
                  {ch}
                </span>
              ))}
            </code>
            <span className="hero-status">
              <span className="hero-status-pending" aria-hidden="true" />
              <span className="hero-status-ok">
                <b>200</b> · {bytes}
              </span>
            </span>
          </div>
          <JsonView data={preview} className="hero-json" />
          <a className="api-card-open" href={REQUEST} target="_blank" rel="noreferrer">
            Full response <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </figure>
      </div>
    </section>
  );
}
