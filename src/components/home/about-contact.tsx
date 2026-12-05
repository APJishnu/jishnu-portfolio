import { ArrowUpRight, Check, Download, Github, Linkedin } from "lucide-react";
import Image from "next/image";

import { CopyEmail } from "@/components/home/copy-email";
import { StackExplorer } from "@/components/home/stack-explorer";
import { Endpoint } from "@/components/response/endpoint";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { otherTools, skillGroups } from "@/content/skills";

export function Stack() {
  return (
    <Endpoint id="stack" index="03" title="Stack" lead="Hover or tap a skill to see the projects and roles that used it.">
      <StackExplorer
        groups={skillGroups}
        other={otherTools}
        projects={projects.map((p) => ({ slug: p.slug, title: p.title, tagline: p.tagline, stack: p.stack }))}
        roles={experience.map((e) => ({ id: e.id, company: e.company, role: e.role, stack: e.stack }))}
      />
    </Endpoint>
  );
}

const isPlaceholder = (s: string) => s.startsWith("[");

export function About() {
  const previous = experience.find((e) => e.end !== null);
  const facts = [
    { label: "Based in", value: profile.location },
    { label: "Currently", value: `${profile.current.title}, ${profile.current.company}` },
    ...(previous ? [{ label: "Previously", value: `${previous.role}, ${previous.company}` }] : []),
    { label: "Education", value: `${profile.education.qualification}, ${profile.education.institution} · ${profile.education.period}` },
  ];
  return (
    <Endpoint id="about" index="04" title="About">
      <div className="about">
        <figure className="about-photo">
          <Image src={profile.photo.src} alt={profile.photo.alt} width={1254} height={1254} sizes="(min-width: 1024px) 380px, 90vw" />
        </figure>
        <div className="about-main">
          <div className="about-copy">
            {profile.about.map((p) => (
              <p key={p} className={isPlaceholder(p) ? "placeholder-text" : undefined}>
                {p}
              </p>
            ))}
          </div>
          <div className="about-cols">
            <div>
              <h3 className="label">Focus areas</h3>
              <ul className="focus-list">
                {profile.focus.map((f) => (
                  <li key={f.title}>
                    <Check size={16} aria-hidden="true" />
                    <span>
                      <b>{f.title}</b>
                      <span>{f.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <dl className="about-facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </Endpoint>
  );
}

export function Contact() {
  return (
    <Endpoint id="contact" index="05" title="Contact" className="contact-section">
      <div className="contact">
        <p className="contact-big">Hiring for a full-stack role, or building something? Email is the fastest way to reach me.</p>
        <div className="contact-actions">
          <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
            Let’s talk <ArrowUpRight size={20} aria-hidden="true" />
          </a>
          <CopyEmail />
        </div>
        <p className="contact-address-line">
          <span className="label">Email</span> {profile.email}
        </p>
        <ul className="contact-links">
          <li>
            <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={18} aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer">
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
          </li>
          <li>
            <a className="btn btn-ghost" href={profile.resume.href} download={profile.resume.filename}>
              <Download size={18} aria-hidden="true" /> Resume
            </a>
          </li>
        </ul>
      </div>
    </Endpoint>
  );
}
