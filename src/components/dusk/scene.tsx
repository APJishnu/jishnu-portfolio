import type { SimpleIcon } from "simple-icons";

/**
 * The dusk landscape, drawn in SVG so it is sharp at any size and weighs a few KB.
 * Every layer is its own <svg> with the same viewBox and the same
 * preserveAspectRatio, so they line up exactly at rest and can move at
 * different parallax depths.
 */
export const VIEW = "0 0 1440 900";
export const FIT = "xMaxYMax slice"; // keep the right side (the figure) on narrow screens

/** Deterministic pseudo-random, so server and client render the same stars. */
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function Stars({ count = 110, seed = 7, height = 520 }: { count?: number; seed?: number; height?: number }) {
  const r = rand(seed);
  const stars = Array.from({ length: count }, (_, i) => ({
    x: r() * 1440,
    y: r() * height * (0.4 + r() * 0.6),
    s: 0.5 + r() * 1.3,
    o: 0.25 + r() * 0.7,
    t: i % 5 === 0,
    d: (r() * 6).toFixed(2),
  }));
  return (
    <>
      {stars.map((st, i) => (
        <circle
          key={i}
          className={st.t ? "dk-twinkle" : undefined}
          cx={st.x.toFixed(1)}
          cy={st.y.toFixed(1)}
          r={st.s.toFixed(2)}
          fill="#fff"
          opacity={st.o.toFixed(2)}
          style={st.t ? { animationDelay: `-${st.d}s` } : undefined}
        />
      ))}
    </>
  );
}

/** Ridge lines, far → near. */
export const RIDGES = {
  far: "M0 590 L70 560 L150 578 L240 528 L330 566 L420 520 L520 560 L610 536 L700 570 L800 522 L900 556 L990 514 L1090 552 L1180 510 L1280 548 L1360 524 L1440 546 V900 H0 Z",
  mid: "M0 650 L90 604 L190 636 L300 568 L400 624 L500 590 L610 648 L720 606 L830 662 L940 628 L1040 668 L1140 640 L1240 676 L1340 650 L1440 670 V900 H0 Z",
  near: "M0 742 L120 690 L250 726 L370 676 L500 738 L630 704 L760 756 L900 722 L1030 770 L1160 748 L1300 780 L1440 760 V900 H0 Z",
};

/** A flat-bottomed cloud: `bumps` rounded crowns across `w`, `h` tall, base at y. */
function cloud(x: number, y: number, w: number, h: number, bumps: number[]) {
  const step = w / bumps.length;
  let d = `M${x} ${y}`;
  bumps.forEach((b, i) => {
    const x1 = x + step * (i + 1);
    d += ` Q${(x + step * (i + 0.5)).toFixed(1)} ${(y - h * b * 1.6).toFixed(1)} ${x1.toFixed(1)} ${y - (i === bumps.length - 1 ? 0 : h * 0.35)}`;
  });
  return `${d} Z`;
}

const CLOUDS = [
  { x: 560, y: 470, w: 520, h: 26, b: [0.6, 1, 0.8, 1.1, 0.7, 0.5], o: 0.9 },
  { x: 900, y: 400, w: 600, h: 30, b: [0.5, 0.9, 1.2, 0.8, 1, 0.6], o: 0.85 },
  { x: 700, y: 330, w: 420, h: 22, b: [0.7, 1, 0.6, 0.9], o: 0.6 },
  { x: 1120, y: 300, w: 380, h: 24, b: [0.6, 1.1, 0.8, 0.7], o: 0.55 },
  { x: 260, y: 430, w: 360, h: 18, b: [0.6, 0.9, 0.7, 0.5], o: 0.4 },
  { x: 980, y: 520, w: 460, h: 18, b: [0.7, 1, 0.8, 0.6], o: 0.7 },
];

/** Sunset cloud bands, lit from below by the sun on the horizon. */
export function Clouds() {
  return (
    <>
      <defs>
        <linearGradient id="dk-cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b2c68" />
          <stop offset="0.55" stopColor="#a4557e" />
          <stop offset="1" stopColor="#ffa274" />
        </linearGradient>
      </defs>
      {CLOUDS.map((c, i) => (
        <g key={i} className="dk-cloud" style={{ animationDelay: `${-i * 7}s` }}>
          <path d={cloud(c.x, c.y, c.w, c.h, c.b)} fill="url(#dk-cloud)" opacity={c.o} />
          <path d={`M${c.x + c.w * 0.12} ${c.y} H${c.x + c.w * 0.92}`} stroke="#ffc59a" strokeWidth="1.4" strokeLinecap="round" opacity={c.o * 0.7} />
        </g>
      ))}
    </>
  );
}

export function SceneDefs() {
  return (
    <defs>
      <linearGradient id="dk-far" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a8729e" stopOpacity="0.75" />
        <stop offset="0.45" stopColor="#5b3f7d" stopOpacity="0.9" />
        <stop offset="1" stopColor="#2a2250" />
      </linearGradient>
      <linearGradient id="dk-mid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4d3471" />
        <stop offset="1" stopColor="#1d1740" />
      </linearGradient>
      <linearGradient id="dk-near" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a1f4c" />
        <stop offset="1" stopColor="#120f2b" />
      </linearGradient>
      <linearGradient id="dk-arc" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#8b7bff" stopOpacity="0" />
        <stop offset="0.35" stopColor="#b9b2ff" stopOpacity="0.75" />
        <stop offset="0.8" stopColor="#7fd6ff" stopOpacity="0.8" />
        <stop offset="1" stopColor="#7fd6ff" stopOpacity="0" />
      </linearGradient>
      <filter id="dk-soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  );
}

/** Tiles on an orbit arc. Angles are degrees on the circle (cx, cy, r). */
export function Orbit({
  icons,
  cx = 1060,
  cy = 760,
  r = 590,
  tile = 1,
}: {
  icons: { icon: SimpleIcon; color: string; angle: number; tilt: number }[];
  cx?: number;
  cy?: number;
  r?: number;
  tile?: number;
}) {
  const arc = `M ${cx + r * Math.cos((150 * Math.PI) / 180)} ${cy - r * Math.sin((150 * Math.PI) / 180)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos((20 * Math.PI) / 180)} ${cy - r * Math.sin((20 * Math.PI) / 180)}`;
  return (
    <>
      <path d={arc} fill="none" stroke="url(#dk-arc)" strokeWidth="1.6" />
      <path d={arc} fill="none" stroke="url(#dk-arc)" strokeWidth="6" opacity="0.25" filter="url(#dk-soft)" />
      <path className="dk-comet" d={arc} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" pathLength={1000} />
      {icons.map(({ icon, color, angle, tilt }, i) => {
        const x = cx + r * Math.cos((angle * Math.PI) / 180);
        const y = cy - r * Math.sin((angle * Math.PI) / 180);
        return (
          <g key={icon.slug} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
            <g className="dk-tile" style={{ animationDelay: `${-i * 1.4}s` }}>
              <g transform={`rotate(${tilt}) scale(${tile})`}>
                <rect x="-34" y="-34" width="68" height="68" rx="16" fill="#1f1b45" fillOpacity="0.82" stroke="#ffffff" strokeOpacity="0.16" />
                <rect x="-34" y="-34" width="68" height="68" rx="16" fill="none" stroke={color} strokeOpacity="0.45" filter="url(#dk-soft)" />
                <g transform="translate(-16 -16) scale(1.333)" fill={color}>
                  <path d={icon.path} />
                </g>
              </g>
            </g>
          </g>
        );
      })}
    </>
  );
}
