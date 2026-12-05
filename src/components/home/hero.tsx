import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";

import { HeroResponse } from "@/components/home/hero-response";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { totalMonths } from "@/lib/dates";

export function Hero() {
  const years = Math.floor(totalMonths(experience) / 12);
  const live = projects.filter((p) => p.kind === "independent" && p.liveUrl);
  const building = live[0];
  const stats = [
    { to: years, suffix: "+", label: years === 1 ? "yr experience" : "yrs experience" },
    { to: experience.length, suffix: "", label: experience.length === 1 ? "company" : "companies" },
    { to: live.length, suffix: "", label: live.length === 1 ? "live product" : "live products" },
  ];
  const roleHead = profile.role.slice(0, profile.role.lastIndexOf(" "));
  const roleLast = profile.role.slice(profile.role.lastIndexOf(" ") + 1).toLowerCase();
  const region = profile.location.split(",")[1]?.trim() ?? profile.location;

  const response = {
    name: profile.name,
    role: profile.role,
    location: profile.location,
    current: profile.current.company,
    ...(building ? { building: `${building.title} (live)` } : {}),
    contact: profile.email,
  };

  return (
    <section className="hero container" aria-labelledby="hero-name" data-link-scope>
      <div className="hero-copy">
        <p className="hero-pill">
          <span className="live-dot" aria-hidden="true" />
          {profile.availability.show ? (
            <b>{profile.availability.label}</b>
          ) : (
            <span>
              Now at <b data-link="current">{profile.current.company}</b>
            </span>
          )}
          <span className="pill-sep" aria-hidden="true" />
          <span data-link="location">{region}, IST</span>
        </p>

        <h1 id="hero-name" className="hero-name" data-link="name">
          {profile.name}
        </h1>
        <p className="hero-role" data-link="role">
          {roleHead.charAt(0) + roleHead.slice(1).toLowerCase()} <span className="hero-word">{roleLast}</span>
        </p>
        <p className="hero-pitch">{profile.pitch}</p>

        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">
            See my work <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a className="btn btn-ghost" href={profile.resume.href} download={profile.resume.filename}>
            <Download size={18} aria-hidden="true" /> Download CV
          </a>
          <span className="hero-social">
            <a className="icon-btn" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
              <Github size={20} aria-hidden="true" />
            </a>
            <a className="icon-btn" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
              <Linkedin size={20} aria-hidden="true" />
            </a>
            <a className="icon-btn" href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}>
              <Mail size={20} aria-hidden="true" />
            </a>
          </span>
        </div>

        <dl className="hero-stats">
          {stats.map((s) => (
            <div key={s.label} className="hero-stat">
              <dt>{s.label}</dt>
              <dd>
                <span className="sr-only">
                  {s.to}
                  {s.suffix}
                </span>
                {/* Counts up once on load (CSS @property); final value without JS or with reduced motion. */}
                <span className="count" aria-hidden="true" data-suffix={s.suffix} style={{ ["--to" as string]: s.to }} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <HeroResponse data={response} buildingHref={building ? `/work/${building.slug}` : undefined} />
    </section>
  );
}
