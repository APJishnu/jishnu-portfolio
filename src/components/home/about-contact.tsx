import { Download, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

import { CopyEmail } from "@/components/home/copy-email";
import { StackExplorer } from "@/components/home/stack-explorer";
import { Endpoint } from "@/components/response/endpoint";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { otherTools, skillGroups } from "@/content/skills";
import { aboutResponse, contactResponse, stackResponse } from "@/lib/api";

export function Stack() {
  return (
    <Endpoint
      id="stack"
      path="/api/stack"
      data={stackResponse()}
      title="Stack"
      lead="What I build with, and where. The number is how many projects on this page use it."
      className="container"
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
  return (
    <Endpoint id="about" path="/api/about" data={aboutResponse()} title="About" className="container">
      <div className="about">
        <div className="about-photo">
          <Image src={profile.photo.src} alt={profile.photo.alt} width={1254} height={1254} sizes="(min-width: 1024px) 360px, 70vw" />
        </div>
        <div className="about-copy">
          {profile.about.map((p) => (
            <p key={p} className={isPlaceholder(p) ? "placeholder-text" : undefined}>
              {p}
            </p>
          ))}
          <p className="about-edu">
            <span className="label">Education</span>
            {profile.education.qualification}, {profile.education.institution} · {profile.education.period}
          </p>
        </div>
      </div>
    </Endpoint>
  );
}

export function Contact() {
  return (
    <Endpoint id="contact" path="/api/contact" data={contactResponse()} title="Contact" className="container contact-section">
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
