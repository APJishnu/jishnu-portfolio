import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";

import { JsonView } from "@/components/response/json-view";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { formatBytes, jsonBytes, profileResponse } from "@/lib/api";

const REQUEST = "GET /api/jishnu";

export function Hero() {
  const data = profileResponse();
  const bytes = formatBytes(jsonBytes(data));
  const previous = experience[1];
  // Keep the last word and the caret together so the caret never wraps alone.
  const nameHead = profile.name.slice(0, profile.name.lastIndexOf(" "));
  const nameLast = profile.name.slice(profile.name.lastIndexOf(" ") + 1);

  return (
    <section className="hero container" aria-labelledby="hero-name" data-link-scope>
      <div className="hero-copy">
        <p className="hero-eyebrow">
          <span data-link="role">{profile.role}</span>
          <span aria-hidden="true"> · </span>
          <span data-link="location">{profile.location}</span>
        </p>

        <h1 id="hero-name" className="hero-name" data-link="name">
          {nameHead} <span className="hero-name-last">{nameLast}</span>
        </h1>

        <p className="hero-role" data-link="current">
          Currently at <strong>{profile.current.company}</strong>
          {previous ? <>. Previously at {previous.company}.</> : "."}
        </p>

        <p className="hero-pitch" data-link="pitch">
          {profile.pitch}
        </p>

        {profile.availability.show && (
          <p className="availability" data-link="available">
            <span className="availability-dot" aria-hidden="true" />
            {profile.availability.label}
          </p>
        )}

        <div className="hero-actions">
          <a className="btn btn-primary" href="#work" data-magnetic>
            View work <ArrowDown size={18} aria-hidden="true" />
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

      <figure className="hero-response" aria-label="The same profile as the JSON response from /api/jishnu">
        <div className="hero-response-bar">
          <span className="req-method">GET</span>
          <code className="hero-request">
            <span className="sr-only">{REQUEST.slice(4)}</span>
            {REQUEST.slice(4)
              .split("")
              .map((ch, i) => (
                <span key={i} style={{ ["--c" as string]: i }} aria-hidden="true">
                  {ch}
                </span>
              ))}
          </code>
          <span className="hero-status">
            <span className="hero-status-pending" aria-hidden="true">···</span>
            <span className="hero-status-ok">
              <b>200</b> OK · {bytes}
            </span>
          </span>
        </div>
        <JsonView data={data} className="hero-json" />
        <figcaption className="hero-response-hint">
          <span className="hint-fine">Hover a line to find it on the page. </span>
          <span className="hint-touch">Tap a line to find it on the page. </span>
          <a href="/api/jishnu" target="_blank" rel="noreferrer">Open the endpoint</a>
        </figcaption>
      </figure>
    </section>
  );
}
