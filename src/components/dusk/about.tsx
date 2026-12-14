import Image from "next/image";

import { profile } from "@/content/profile";
import { isNote } from "@/lib/notes";


export function About() {
  return (
    <section id="about" className="dk-section" aria-labelledby="about-title">
      <div className="dk-container dk-about">
        <div className="dk-portrait" data-reveal>
          <Image src={profile.photo.src} alt={profile.photo.alt} width={1254} height={1254} sizes="(min-width: 1024px) 400px, 80vw" />
        </div>

        <div className="dk-about-copy" data-reveal>
          <h2 id="about-title" className="dk-h2">
            About
          </h2>
          {profile.about
            .filter((p) => !isNote(p))
            .map((p) => (
              <p key={p} className="dk-text dk-about-p">
                {p}
              </p>
            ))}
          <dl className="dk-focus">
            {profile.focus.map((f) => (
              <div key={f.title}>
                <dt>{f.title}</dt>
                <dd>{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
