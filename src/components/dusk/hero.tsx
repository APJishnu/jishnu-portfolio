import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from "lucide-react";

import { Developer } from "@/components/dusk/developer";
import { RIDGES, SceneDefs, Stars } from "@/components/dusk/scene";
import { LocalTime } from "@/components/home/local-time";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

/**
 * A full-width dusk horizon. The name is the headline; the developer sits on
 * his rock where the hills meet the sky. Everything is static — one-time
 * entrance only — so the page scrolls at full frame rate.
 */
export function Hero() {
  const place = profile.location.split(",").slice(0, 2).join(",");
  const own = projects.find((p) => p.kind === "independent" && p.liveUrl);

  return (
    <section className="dk-hero" id="top" aria-labelledby="hero-title" data-hero>
      <div className="dk-horizon" aria-hidden="true">
        <span className="dk-horizon-sun" />
        <svg className="dk-horizon-hills" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
          <SceneDefs />
          <Stars count={60} height={380} />
          <path d={RIDGES.far} fill="url(#dk-far)" />
          <path d={RIDGES.mid} fill="url(#dk-mid)" />
          <path d={RIDGES.near} fill="url(#dk-near)" />
        </svg>
        <Developer className="dk-horizon-dev" />
        <span className="dk-horizon-fade" />
      </div>

      <div className="dk-container dk-hero-inner">
        <p className="dk-kicker">
          {profile.role}
          <span className="dk-kicker-place">
            <span aria-hidden="true">/</span> {place}
          </span>
        </p>
        <h1 id="hero-title" className="dk-h1">
          {profile.name}
          <span className="dk-h1-dot" aria-hidden="true">
            .
          </span>
        </h1>
        <p className="dk-lead">{profile.pitch}</p>

        <div className="dk-actions">
          <a className="dk-btn dk-btn-primary" href="#work">
            View work <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a className="dk-btn dk-btn-ghost" href={profile.resume.href} download={profile.resume.filename}>
            <Download size={18} aria-hidden="true" /> Résumé
          </a>
          <span className="dk-icons">
            <a className="dk-btn-icon" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={20} aria-hidden="true" />
            </a>
            <a className="dk-btn-icon" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={20} aria-hidden="true" />
            </a>
          </span>
        </div>

        <ul className="dk-nowlist">
          <li>
            <span className="dk-now-dot" aria-hidden="true" />
            Now: {profile.current.title} at {profile.current.company}
          </li>
          {own?.liveUrl && (
            <li>
              <span className="dk-now-dot dk-now-dot-warm" aria-hidden="true" />
              Building{" "}
              <a href={own.liveUrl} target="_blank" rel="noreferrer">
                {own.title} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
          )}
        </ul>
      </div>

      <p className="dk-horizon-cap" aria-hidden="true">
        <LocalTime /> <span>· local time</span>
      </p>
    </section>
  );
}
