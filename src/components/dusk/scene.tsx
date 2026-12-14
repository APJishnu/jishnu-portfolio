/**
 * The dusk landscape, drawn in SVG so it is sharp at any size and weighs a few KB.
 * Static on purpose: nothing here moves on scroll.
 */

/** Deterministic pseudo-random, so server and client render the same stars. */
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function Stars({ count = 40, seed = 7, height = 520 }: { count?: number; seed?: number; height?: number }) {
  const r = rand(seed);
  const stars = Array.from({ length: count }, () => ({
    x: r() * 1440,
    y: r() * height * (0.4 + r() * 0.6),
    s: 0.6 + r() * 1.2,
    o: 0.25 + r() * 0.6,
  }));
  return (
    <g fill="#fff">
      {stars.map((st, i) => (
        <circle key={i} cx={st.x.toFixed(1)} cy={st.y.toFixed(1)} r={st.s.toFixed(2)} opacity={st.o.toFixed(2)} />
      ))}
    </g>
  );
}

/** Ridge lines, far → near (viewBox 0 0 1440 900). */
export const RIDGES = {
  far: "M0 590 L70 560 L150 578 L240 528 L330 566 L420 520 L520 560 L610 536 L700 570 L800 522 L900 556 L990 514 L1090 552 L1180 510 L1280 548 L1360 524 L1440 546 V900 H0 Z",
  mid: "M0 650 L90 604 L190 636 L300 568 L400 624 L500 590 L610 648 L720 606 L830 662 L940 628 L1040 668 L1140 640 L1240 676 L1340 650 L1440 670 V900 H0 Z",
  near: "M0 742 L120 690 L250 726 L370 676 L500 738 L630 704 L760 756 L900 722 L1030 770 L1160 748 L1300 780 L1440 760 V900 H0 Z",
};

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
    </defs>
  );
}
