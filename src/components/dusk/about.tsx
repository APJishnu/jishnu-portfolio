import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { siLaravel, siNextdotjs, siNodedotjs, siReact, siTypescript } from "simple-icons";

import { LocalTime } from "@/components/home/local-time";
import { JsonView } from "@/components/response/json-view";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { formatBytes, jsonBytes, profileResponse } from "@/lib/api";

const REQUEST = "/api/jishnu";
const stack = [siNextdotjs, siReact, siTypescript, siNodedotjs, siLaravel];

export function About() {
  const data = profileResponse();
  const bytes = formatBytes(jsonBytes(data));
  const preview = { name: data.name, role: data.role, location: data.location, current: { company: data.current.company } };
  const revalo = projects.find((p) => p.kind === "independent" && p.liveUrl);

  return (
    <section id="about" className="dk-section dk-about" aria-labelledby="about-title" data-scene>
      <div className="dk-container dk-about-grid">
        {/* the viewfinder portrait, with the API card docked below it */}
        <div className="hero-visual dk-about-visual" data-tilt data-reveal>
          <span className="hero-glow" aria-hidden="true" />
          <div className="hero-frame">
            <div className="frame-bar">
              <span className="frame-rec" aria-hidden="true">
                <span className="pill-dot" />
                LIVE
              </span>
              <span className="frame-file" aria-hidden="true">
                jishnu.jpg
              </span>
              <LocalTime />
            </div>
            <div className="hero-photo">
              <Image src={profile.photo.src} alt={profile.photo.alt} width={1254} height={1254} sizes="(min-width: 1024px) 460px, 92vw" />
              <span className="frame-grid" aria-hidden="true" />
              <span className="frame-scan" aria-hidden="true" />
              <span className="frame-corners" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="frame-focus" aria-hidden="true" />
              <span className="frame-meta" aria-hidden="true">
                <span>AF · locked</span>
                <span>1254 × 1254</span>
              </span>
            </div>
            <div className="frame-foot">
              <ul className="frame-stack" aria-label="Main stack">
                {stack.map((icon) => (
                  <li key={icon.slug} title={icon.title} style={{ ["--brand" as string]: icon.hex === "000000" ? "#f4f2ff" : `#${icon.hex}` }}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={icon.path} />
                    </svg>
                    <span className="sr-only">{icon.title}</span>
                  </li>
                ))}
              </ul>
              {revalo?.liveUrl && (
                <a className="frame-live" href={revalo.liveUrl} target="_blank" rel="noreferrer">
                  <span className="pill-dot" aria-hidden="true" />
                  {revalo.title} is live
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <span className="frame-link" aria-hidden="true" />
          <figure className="api-card" aria-label="The start of the JSON response from /api/jishnu">
            <div className="api-card-bar">
              <span className="req-method">GET</span>
              <code className="hero-request">{REQUEST}</code>
              <span className="hero-status">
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

        <div className="dk-about-copy" data-reveal>
          <p className="dk-eyebrow">About me</p>
          <h2 id="about-title" className="dk-h2">
            From Kerala, building for the <span className="dk-grad">web</span>
          </h2>
          {profile.about.map((p) => (
            <p key={p} className={`dk-about-p${p.startsWith("[") ? " dk-placeholder" : ""}`}>
              {p}
            </p>
          ))}
          <ul className="dk-focus">
            {profile.focus.map((f, i) => (
              <li key={f.title} style={{ ["--i" as string]: i }}>
                <b>{f.title}</b>
                <span>{f.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
