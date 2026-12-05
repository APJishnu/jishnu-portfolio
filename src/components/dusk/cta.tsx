import { Send } from "lucide-react";

import { RIDGES } from "@/components/dusk/scene";
import { CopyEmail } from "@/components/home/copy-email";
import { profile } from "@/content/profile";

export function Cta() {
  return (
    <section id="contact" className="dk-section dk-cta-wrap" aria-labelledby="cta-title">
      <div className="dk-container">
        <div className="dk-cta" data-scene data-reveal>
          <div className="dk-cta-sky" aria-hidden="true">
            <span className="dk-cta-sun" data-parallax="0.12" />
            <svg viewBox="0 330 1440 570" preserveAspectRatio="none" data-parallax="0.1">
              <path d={RIDGES.far} fill="#5b3f7d" opacity="0.55" />
            </svg>
            <svg viewBox="0 330 1440 570" preserveAspectRatio="none" data-parallax="0.05">
              <path d={RIDGES.mid} fill="#2c2152" opacity="0.9" />
            </svg>
            <svg viewBox="0 330 1440 570" preserveAspectRatio="none">
              <path d={RIDGES.near} fill="#16122f" />
            </svg>
          </div>
          <span className="dk-corner dk-corner-tl" aria-hidden="true" />
          <span className="dk-corner dk-corner-br" aria-hidden="true" />

          <h2 id="cta-title" className="dk-cta-title">
            Let’s Build
            <br />
            Something <span className="dk-grad-warm dk-nowrap">Great Together</span>
          </h2>
          <div className="dk-cta-side">
            <p>Have a project in mind or want to collaborate? I’d love to hear from you.</p>
            <div className="dk-cta-actions">
              <a className="dk-btn dk-btn-light" href={`mailto:${profile.email}`}>
                <Send size={17} aria-hidden="true" /> Get in Touch
              </a>
              <CopyEmail className="dk-btn dk-btn-ghost" />
            </div>
            <p className="dk-cta-mail">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
