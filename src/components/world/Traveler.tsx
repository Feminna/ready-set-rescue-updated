interface Props {
  cape: string;
  backpack: string;
  walking?: boolean;
  facing?: 1 | -1;
  size?: number;
}

/** Original tiny traveler: round body, flowing cape, little backpack. Drawn around (0,0) = feet. */
export function TravelerGlyph({ cape, backpack, walking, facing = 1 }: Omit<Props, "size">) {
  return (
    <g transform={`scale(${facing},1)`}>
      <ellipse cx="0" cy="2" rx="14" ry="4" fill="currentColor" opacity="0.18" />
      <g className={walking ? "anim-bob" : "anim-bob"} style={{ animationDuration: walking ? "0.45s" : "2.4s" }}>
        {/* cape */}
        <path className="anim-cape" d="M-9 -30 Q-22 -12 -16 -2 L6 -4 Q2 -18 4 -30 Z" fill={cape} />
        {/* backpack */}
        <rect x="-15" y="-30" width="9" height="15" rx="3" fill={backpack} />
        <rect x="-14" y="-24" width="7" height="3" rx="1" fill="var(--butter)" opacity="0.8" />
        {/* body */}
        <rect x="-8" y="-31" width="16" height="22" rx="7" fill="var(--forest)" />
        {/* legs */}
        <rect x="-6" y="-11" width="4" height="10" rx="2" fill="var(--wood-dark)" />
        <rect x="2" y="-11" width="4" height="10" rx="2" fill="var(--wood-dark)" />
        {/* head */}
        <circle cx="0" cy="-41" r="12" fill="oklch(0.86 0.06 60)" />
        <path d="M-12 -44 Q-10 -56 0 -55 Q12 -55 12 -43 Q4 -49 -12 -44 Z" fill="var(--wood-dark)" />
        <circle cx="4" cy="-41" r="1.7" fill="var(--wood-dark)" />
        <circle cx="-3" cy="-41" r="1.7" fill="var(--wood-dark)" />
        <circle cx="7" cy="-37" r="2" fill="var(--rose)" opacity="0.7" />
        <path d="M-1 -36 Q1.5 -34 4 -36" stroke="var(--wood-dark)" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function Traveler({ size = 80, ...p }: Props) {
  return (
    <svg width={size} height={size} viewBox="-30 -62 60 68" role="img" aria-label="Your tiny traveler">
      <TravelerGlyph {...p} />
    </svg>
  );
}
