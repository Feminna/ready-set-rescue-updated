/** Reusable storybook SVG pieces. All colours come from theme tokens so day/night swaps automatically. */

export function Cottage({ x, y, s = 1, roof = "var(--roof)", lit = false }: { x: number; y: number; s?: number; roof?: string; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="2" rx="40" ry="6" fill="var(--forest)" opacity="0.18" />
      <rect x="-30" y="-38" width="60" height="40" rx="3" fill="var(--wall)" />
      <path d="M-38 -36 L0 -70 L38 -36 Z" fill={roof} />
      <path d="M-38 -36 L0 -70 L38 -36" fill="none" stroke="var(--wood-dark)" strokeOpacity="0.25" strokeWidth="2" />
      <rect x="14" y="-66" width="8" height="16" fill="var(--wood)" />
      <rect x="-7" y="-20" width="14" height="22" rx="7" fill="var(--wood)" />
      <rect x="-24" y="-28" width="12" height="11" rx="2" fill="var(--window)" className={lit ? "anim-glow" : undefined} />
      <rect x="12" y="-28" width="12" height="11" rx="2" fill="var(--window)" className={lit ? "anim-glow" : undefined} />
    </g>
  );
}

export function Pine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-10" width="6" height="12" fill="var(--wood)" />
      <path d="M0 -70 L-20 -30 L-10 -30 L-24 -8 L24 -8 L10 -30 L20 -30 Z" fill="var(--tree)" />
    </g>
  );
}

export function RoundTree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-18" width="6" height="20" fill="var(--wood)" />
      <circle cx="0" cy="-34" r="20" fill="var(--tree)" />
      <circle cx="-9" cy="-40" r="9" fill="var(--hill-near)" opacity="0.5" />
    </g>
  );
}

export function Flower({ x, y, c = "var(--flower-a)", delay = 0 }: { x: number; y: number; c?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="anim-sway" style={{ animationDelay: `${delay}s` }}>
        <path d="M0 0 Q1 -8 0 -14" stroke="var(--forest)" strokeWidth="1.5" fill="none" />
        <circle cx="0" cy="-16" r="4" fill={c} />
        <circle cx="0" cy="-16" r="1.5" fill="var(--butter)" />
      </g>
    </g>
  );
}

export function Lantern({ x, y, on }: { x: number; y: number; on: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-1.5" y="-34" width="3" height="34" fill="var(--wood-dark)" />
      {on && <circle cx="0" cy="-38" r="14" fill="var(--glow)" opacity="0.35" className="anim-glow" />}
      <rect x="-5" y="-44" width="10" height="11" rx="2" fill={on ? "var(--glow)" : "var(--muted)"} stroke="var(--wood-dark)" />
    </g>
  );
}

export function Cloud({ y, s = 1, delay = 0, dur = 90 }: { y: number; s?: number; delay?: number; dur?: number }) {
  return (
    <g style={{ animation: `drift ${dur}s linear infinite`, animationDelay: `-${delay}s` }}>
      <g transform={`translate(0 ${y}) scale(${s})`} fill="var(--cloud)" opacity="0.9">
        <ellipse cx="0" cy="0" rx="50" ry="16" />
        <ellipse cx="-20" cy="-10" rx="22" ry="16" />
        <ellipse cx="14" cy="-14" rx="26" ry="20" />
      </g>
    </g>
  );
}

export function Butterfly({ x, y, delay = 0 }: { x: number; y: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="anim-flutter" style={{ animationDelay: `${delay}s` }}>
        <ellipse cx="-3" cy="0" rx="4" ry="3" fill="var(--rose)" />
        <ellipse cx="3" cy="0" rx="4" ry="3" fill="var(--butter)" />
      </g>
    </g>
  );
}

export function NightSky({ w, h }: { w: number; h: number }) {
  const stars = Array.from({ length: 40 }, (_, i) => ({
    x: (i * 137.5) % w,
    y: ((i * 61) % (h * 0.45)) + 10,
    r: (i % 3) * 0.6 + 0.8,
    d: (i % 7) * 0.4,
  }));
  return (
    <g>
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="var(--foreground)" className="anim-twinkle" style={{ animationDelay: `${s.d}s` }} />
      ))}
      <circle cx={w * 0.82} cy={h * 0.14} r="40" fill="var(--glow)" opacity="0.15" />
      <circle cx={w * 0.82} cy={h * 0.14} r="26" fill="var(--foreground)" />
      <circle cx={w * 0.82 + 10} cy={h * 0.14 - 6} r="22" fill="var(--sky)" />
    </g>
  );
}

export function Fireflies({ w, h }: { w: number; h: number }) {
  return (
    <g>
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={(i * 211) % w} cy={h * 0.6 + ((i * 47) % (h * 0.35))} r="2.5" fill="var(--glow)" className="anim-twinkle" style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
    </g>
  );
}
