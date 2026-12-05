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
  rock: "M860 900 L905 800 L948 772 L990 742 L1032 716 L1068 676 L1104 652 L1146 640 L1196 646 L1236 664 L1282 700 L1330 728 L1386 748 L1440 760 V900 Z",
};

/** A seated developer with a laptop on his knees, facing left, back-lit by the sun. Local origin = seat. */
function FigureShape() {
  return (
    <>
      {/* backpack */}
      <path d="M10 -134 C32 -142 52 -130 54 -108 L57 -48 C57 -36 47 -29 34 -30 L14 -32 Z" />
      {/* torso / hoodie, leaning toward the screen */}
      <path d="M-26 -126 C-16 -138 8 -142 21 -133 C27 -108 27 -70 23 -32 L19 0 L-30 0 C-32 -40 -36 -94 -26 -126 Z" />
      {/* neck, head and curly hair */}
      <path d="M-11 -138 L-1 -138 L1 -124 L-13 -124 Z" />
      <circle cx="-8" cy="-152" r="16" />
      <path d="M-25 -154 C-28 -172 -12 -184 4 -179 C16 -175 22 -165 17 -150 C13 -158 2 -163 -10 -161 C-16 -160 -22 -158 -25 -154 Z" />
      <circle cx="-20" cy="-166" r="6" />
      <circle cx="-8" cy="-174" r="6.5" />
      <circle cx="6" cy="-172" r="6" />
      <circle cx="14" cy="-162" r="5.5" />
      {/* thigh up to the knee, then the shin down to the foot */}
      <path d="M-30 -20 L-66 -56 C-74 -63 -88 -55 -83 -44 L-58 -8 L-20 4 Z" />
      <path d="M-86 -48 L-70 -50 L-70 32 L-54 38 L-54 47 L-91 45 L-88 30 Z" />
      {/* arm reaching to the keyboard */}
      <path d="M-10 -116 L-30 -80 L-58 -66" fill="none" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      {/* laptop base resting on the knees */}
      <path d="M-98 -62 L-40 -54 L-41 -49 L-99 -57 Z" />
    </>
  );
}

export function Figure() {
  return (
    <g transform="translate(1096 666) scale(1.2)">
      {/* rim light: the same shape, warm and blurred, nudged toward the sun */}
      <g fill="#ffb27a" stroke="#ffb27a" opacity="0.8" filter="url(#dk-rim)" transform="translate(2.5 -1.5)">
        <FigureShape />
      </g>
      <g fill="#0b0a1c" stroke="#0b0a1c">
        <FigureShape />
      </g>
      {/* laptop screen, tilted back toward him, glowing */}
      <path d="M-99 -60 L-92 -104 L-50 -98 L-52 -54 Z" fill="url(#dk-screen)" />
      <path className="dk-screen-glow" d="M-99 -60 L-92 -104 L-50 -98 L-52 -54 Z" fill="#ff8a3d" filter="url(#dk-glow)" opacity="0.55" />
      <text x="-73" y="-73" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="13" fontWeight="700" fill="#3a1405">
        &lt;/&gt;
      </text>
    </g>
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
      <linearGradient id="dk-rock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1a1430" />
        <stop offset="1" stopColor="#0b0a1c" />
      </linearGradient>
      <linearGradient id="dk-rock-rim" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ff9a52" stopOpacity="0" />
        <stop offset="0.55" stopColor="#ffb27a" stopOpacity="0.9" />
        <stop offset="1" stopColor="#ff7a59" stopOpacity="0.3" />
      </linearGradient>
      <linearGradient id="dk-screen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffd2a1" />
        <stop offset="1" stopColor="#ff7a2f" />
      </linearGradient>
      <linearGradient id="dk-arc" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#8b7bff" stopOpacity="0" />
        <stop offset="0.35" stopColor="#b9b2ff" stopOpacity="0.75" />
        <stop offset="0.8" stopColor="#7fd6ff" stopOpacity="0.8" />
        <stop offset="1" stopColor="#7fd6ff" stopOpacity="0" />
      </linearGradient>
      <filter id="dk-rim" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
      <filter id="dk-glow" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
      <filter id="dk-soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
  );
}

/** Tiles on the orbit arc. Angles are degrees on a circle centred at (1060, 760). */
export function Orbit({ icons }: { icons: { icon: SimpleIcon; color: string; angle: number; tilt: number }[] }) {
  const cx = 1060;
  const cy = 760;
  const r = 590;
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
              <g transform={`rotate(${tilt})`}>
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
