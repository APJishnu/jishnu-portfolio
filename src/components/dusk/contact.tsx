import { Download, Github, Linkedin } from "lucide-react";

import { GetInTouch } from "@/components/dusk/get-in-touch";
import { CopyEmail } from "@/components/home/copy-email";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <section id="contact" className="dk-section" aria-labelledby="contact-title">
      <div className="dk-container">
        <div className="dk-contact" data-reveal>
          <h2 id="contact-title" className="dk-h2">
            Contact
          </h2>
          {profile.availability.show && <p className="dk-now">{profile.availability.label}</p>}
          <a className="dk-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="dk-actions">
            <GetInTouch />
            <CopyEmail className="dk-btn dk-btn-ghost" />
          </div>
          <ul className="dk-socials" aria-label="Elsewhere">
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer">
                <Github size={18} aria-hidden="true" /> GitHub
              </a>
            </li>
            <li>
              <a href={profile.resume.href} download={profile.resume.filename}>
                <Download size={18} aria-hidden="true" /> Résumé
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
