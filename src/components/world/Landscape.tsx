import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useGame } from "@/store/game";
import { Butterfly, Cloud, Cottage, Fireflies, Flower, Lantern, NightSky, Pine, RoundTree } from "./Buildings";
import { TravelerGlyph } from "./Traveler";

const W = 1440;
const H = 800;

/** The big layered storybook landscape used on the homepage and as page banners. */
export function Landscape({ compact = false }: { compact?: boolean }) {
  const night = useGame((s) => s.night);
  const cape = useGame((s) => s.capeColor);
  const pack = useGame((s) => s.backpackColor);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const far = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 60]);
  const mid = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 30]);

  const flowers = Array.from({ length: 46 }, (_, i) => ({
    x: (i * 97) % W,
    y: 690 + ((i * 31) % 100),
    c: ["var(--flower-a)", "var(--flower-b)", "var(--flower-c)"][i % 3],
    d: (i % 5) * 0.5,
  }));

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className={compact ? "h-full w-full" : "absolute inset-0 h-full w-full"}
      role="img"
      aria-label={night ? "Kindred Valley at night under a moon and stars" : "Kindred Valley on a sunny day with hills, cottages and flowers"}
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--sky)" />
          <stop offset="1" stopColor="var(--sky-low)" />
        </linearGradient>
        <filter id="grain">
          <feTurbulence baseFrequency="0.9" numOctaves="2" seed="4" />
          <feColorMatrix values="0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0.06 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      {night ? <NightSky w={W} h={H} /> : <circle cx={W * 0.8} cy={130} r="56" fill="var(--butter)" opacity="0.9" />}
      <Cloud y={110} s={1.2} delay={10} />
      <Cloud y={190} s={0.8} delay={50} dur={120} />
      <Cloud y={70} s={0.6} delay={80} dur={140} />

      <motion.g style={{ y: far }}>
        <path d="M0 470 L180 300 L300 380 L460 240 L620 400 L780 280 L960 420 L1120 260 L1300 380 L1440 300 L1440 600 L0 600 Z" fill="var(--mountain)" />
        <path d="M440 262 L460 240 L482 262 L470 258 L460 266 Z M1100 280 L1120 260 L1142 282 L1128 276 Z" fill="var(--cloud)" opacity="0.8" />
      </motion.g>
      <motion.g style={{ y: mid }}>
        <path d="M0 520 Q240 420 520 500 T1040 480 T1440 470 L1440 800 L0 800 Z" fill="var(--hill-far)" />
        {[120, 180, 1240, 1300, 1360].map((x, i) => <Pine key={x} x={x} y={520 - (i % 2) * 10} s={0.8} />)}
        <Cottage x={880} y={520} s={0.8} lit={night} roof="var(--roof-alt)" />
        <Cottage x={980} y={530} s={0.7} lit={night} />
        <Cottage x={1080} y={515} s={0.75} lit={night} roof="var(--roof-alt)" />
      </motion.g>
      <path d="M0 610 Q360 520 720 600 T1440 580 L1440 800 L0 800 Z" fill="var(--hill-mid)" />
      <path d="M640 800 Q700 700 820 650 Q900 620 980 560" stroke="var(--path)" strokeWidth="38" fill="none" strokeLinecap="round" />
      <RoundTree x={300} y={640} s={1.3} />
      <RoundTree x={380} y={630} s={1} />
      <Cottage x={540} y={640} s={1.1} lit={night} />
      <Lantern x={720} y={680} on={night} />
      <Lantern x={940} y={600} on={night} />
      <path d="M0 700 Q480 640 960 700 T1440 690 L1440 800 L0 800 Z" fill="var(--hill-near)" />
      {flowers.map((f, i) => <Flower key={i} x={f.x} y={f.y} c={f.c} delay={f.d} />)}
      {!night && <><Butterfly x={420} y={600} /><Butterfly x={1000} y={640} delay={2} /></>}
      {!night && <path d="M200 150 q8 -8 16 0 q8 -8 16 0" stroke="var(--wood-dark)" strokeWidth="2" fill="none" className="anim-flutter" />}
      {night && <Fireflies w={W} h={H} />}
      <g transform="translate(760 720) scale(2.4)" style={{ color: "var(--wood-dark)" }}>
        <TravelerGlyph cape={cape} backpack={pack} />
      </g>
      <rect width={W} height={H} filter="url(#grain)" opacity="0.6" />
    </svg>
  );
}
