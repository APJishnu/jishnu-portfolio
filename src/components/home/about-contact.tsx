import { Download, Github, Linkedin, Mail } from "lucide-react";

import { CopyEmail } from "@/components/home/copy-email";
import { StackExplorer } from "@/components/home/stack-explorer";
import { Endpoint } from "@/components/response/endpoint";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { otherTools, skillGroups } from "@/content/skills";
import { aboutResponse, contactResponse, stackResponse } from "@/lib/api";

export function Stack() {
  return (
    <Endpoint
      id="stack"
      index="03"
      path="/api/stack"
      data={stackResponse()}
      title="Stack"
      lead="Pick a skill to see which projects use it. The number is how many."
    >
      <StackExplorer
        groups={skillGroups}
        other={otherTools}
        projects={projects.map((p) => ({ slug: p.slug, title: p.title, tagline: p.tagline, stack: p.stack }))}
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
    <Endpoint id="about" index="04" path="/api/about" data={aboutResponse()} title="About">
      <div className="about">
        <div className="about-copy">
          {profile.about.map((p) => (
            <p key={p} className={isPlaceholder(p) ? "placeholder-text" : undefined}>
              {p}
            </p>
          ))}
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
    </Endpoint>
  );
}

export function Contact() {
  return (
    <Endpoint id="contact" index="05" path="/api/contact" data={contactResponse()} title="Contact" lead="Email is the fastest way to reach me." className="contact-section">
      <div className="contact">
        <p className="contact-big">
          Hiring for a full-stack role, or building something? <span>Let’s talk.</span>
        </p>
        <div className="contact-email">
          <a href={`mailto:${profile.email}`} className="contact-address">
            {profile.email}
          </a>
          <CopyEmail />
        </div>
        <ul className="contact-links">
          <li>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`} data-magnetic>
              <Mail size={18} aria-hidden="true" /> Email
            </a>
          </li>
          <li>
            <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer" data-magnetic>
              <Linkedin size={18} aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noreferrer" data-magnetic>
              <Github size={18} aria-hidden="true" /> GitHub
            </a>
          </li>
          <li>
            <a className="btn btn-ghost" href={profile.resume.href} download={profile.resume.filename} data-magnetic>
              <Download size={18} aria-hidden="true" /> Resume
            </a>
          </li>
        </ul>
      </div>
    </Endpoint>
  );
}
