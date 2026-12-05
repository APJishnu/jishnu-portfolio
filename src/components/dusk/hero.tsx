import { ArrowUpRight, Download } from "lucide-react";
import { siLaravel, siNextdotjs, siReact, siTypescript } from "simple-icons";

import { Figure, FIT, Orbit, RIDGES, SceneDefs, Stars, VIEW } from "@/components/dusk/scene";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { monthsBetween } from "@/lib/dates";

const orbit = [
  { icon: siNextdotjs, color: "#f4f2ff", angle: 136, tilt: -12 },
  { icon: siLaravel, color: "#ff4b3e", angle: 120, tilt: -8 },
  { icon: siTypescript, color: "#4c8dff", angle: 103, tilt: 6 },
  { icon: siReact, color: "#61dafb", angle: 84, tilt: 10 },
];

/** One scene layer. `speed` > 0 lags behind the page (far away); `m` is pointer depth. */
function Layer({ speed, m = 0, className = "", children }: { speed: number; m?: number; className?: string; children: React.ReactNode }) {
  return (
    <svg className={`dk-layer ${className}`} viewBox={VIEW} preserveAspectRatio={FIT} data-parallax={speed} style={{ ["--m" as string]: m }} aria-hidden="true">
      {children}
    </svg>
  );
}

export function Hero() {
  const earliest = experience.map((e) => e.start).sort()[0]!;
  const years = Math.floor(monthsBetween(earliest, null) / 12);

  return (
    <section className="dk-hero" id="top" aria-labelledby="hero-title" data-hero data-scene data-mouse>
      {/* ── the landscape, far → near ── */}
      <div className="dk-scene" aria-hidden="true">
        <div className="dk-sun dk-layer" data-parallax="0.42" style={{ ["--m" as string]: -6 }} />
        <Layer speed={0.6} m={-4}>
          <Stars />
        </Layer>
        <Layer speed={0.46} m={-8}>
          <SceneDefs />
          <path d={RIDGES.far} fill="url(#dk-far)" />
        </Layer>
        <div className="dk-mist dk-layer" data-parallax="0.38" />
        <Layer speed={0.3} m={-12}>
          <path d={RIDGES.mid} fill="url(#dk-mid)" />
        </Layer>
        <Layer speed={0.22} m={-16} className="dk-orbit">
          <Orbit icons={orbit} />
        </Layer>
        <Layer speed={0.14} m={-18}>
          <path d={RIDGES.near} fill="url(#dk-near)" />
        </Layer>
        <Layer speed={0.04} m={-24} className="dk-fore">
          <path d={RIDGES.rock} fill="url(#dk-rock)" />
          <path d={RIDGES.rock.split(" V")[0]} fill="none" stroke="url(#dk-rock-rim)" strokeWidth="2" opacity="0.8" />
          <Figure />
        </Layer>
        <div className="dk-hero-fade" />
      </div>

      {/* ── copy ── */}
      <div className="dk-container dk-hero-inner">
        <div className="dk-hero-copy" data-parallax="0.16" style={{ ["--m" as string]: 0 }}>
          <p className="dk-hello">
            <span aria-hidden="true">👋</span> Hi, I’m {profile.shortName}
          </p>
          <h1 id="hero-title" className="dk-h1">
            <span className="sr-only">{profile.name}, </span>
            <span className="dk-h1-line">Full-Stack</span>
            <span className="dk-h1-line dk-grad">Developer</span>
          </h1>
          <p className="dk-lead">{profile.pitch}</p>
          <div className="dk-actions">
            <a className="dk-btn dk-btn-primary" href="#work">
              View My Work <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="dk-btn dk-btn-ghost" href={profile.resume.href} download={profile.resume.filename}>
              <Download size={18} aria-hidden="true" /> Download CV
            </a>
          </div>
          <dl className="dk-stats">
            <div>
              <dt>Years experience</dt>
              <dd>{years}+</dd>
            </div>
            <div>
              <dt>Companies</dt>
              <dd>{experience.length}</dd>
            </div>
            <div className="dk-stat-wide">
              <dt>Next.js • Node.js • Laravel</dt>
              <dd>Full-stack</dd>
            </div>
          </dl>
        </div>

        <p className="dk-hero-side" data-parallax="0.08" aria-hidden="true">
          Building products
          <br />
          with code
          <br />
          &amp; purpose
        </p>
      </div>

      <a className="dk-scroll" href="#stack" aria-label="Scroll to the tech stack">
        <span className="dk-mouse" aria-hidden="true">
          <i />
        </span>
        <span>Scroll to explore</span>
      </a>
    </section>
  );
}
