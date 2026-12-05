/** Dotted light waves (the "data stream" behind the process cards). Server-rendered, CSS-animated. */
export function Waves({ rows = 7, dots = 110 }: { rows?: number; dots?: number }) {
  const lines = Array.from({ length: rows }, (_, r) => {
    const amp = 26 + r * 7;
    const phase = r * 0.55;
    const y0 = 150 + r * 9;
    return Array.from({ length: dots }, (_, i) => {
      const x = (i / (dots - 1)) * 1600 - 80;
      const y = y0 + Math.sin(i / 9 + phase) * amp * Math.sin(i / 40 + 0.6);
      return { x: x.toFixed(1), y: y.toFixed(1), o: (0.25 + 0.6 * Math.abs(Math.sin(i / 14 + r))).toFixed(2) };
    });
  });
  return (
    <svg className="dk-waves" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="dk-wave" x1="0" x2="1">
          <stop offset="0" stopColor="#5b7bff" stopOpacity="0" />
          <stop offset="0.3" stopColor="#7d8bff" />
          <stop offset="0.7" stopColor="#b18cff" />
          <stop offset="1" stopColor="#ff8a3d" stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines.map((pts, r) => (
        <g key={r} className="dk-wave-row" fill="url(#dk-wave)" style={{ ["--r" as string]: r }}>
          {pts.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={r % 2 ? 1.1 : 1.5} opacity={p.o} />
          ))}
        </g>
      ))}
    </svg>
  );
}
