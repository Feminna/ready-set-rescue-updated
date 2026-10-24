import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check } from "lucide-react";
import { useGame, type GameState } from "@/store/game";
import { LOCATIONS, type VillageLocation } from "@/data/locations";
import { Butterfly, Cottage, Fireflies, Flower, Lantern, NightSky, Pine, RoundTree } from "./Buildings";
import { TravelerGlyph } from "./Traveler";

export const MAP_W = 1000;
export const MAP_H = 700;
const SPEED = 220; // units per second
const NEAR = 60;

function LocationArt({ loc, s }: { loc: VillageLocation; s: GameState }) {
  const { x, y } = loc;
  const lit = s.night;
  switch (loc.building) {
    case "cottage":
      return <Cottage x={x} y={y} s={1} lit={lit} roof={loc.id === "healing-house" ? "var(--roof-alt)" : "var(--roof)"} />;
    case "station":
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x="-40" y="-44" width="80" height="46" rx="4" fill="var(--wall)" />
          <rect x="-44" y="-52" width="88" height="12" rx="3" fill="var(--destructive)" />
          <rect x="-6" y="-48" width="12" height="4" fill="var(--wall)" /><rect x="-2" y="-52" width="4" height="12" fill="var(--wall)" />
          <rect x="-16" y="-26" width="32" height="28" rx="3" fill="var(--wood)" />
        </g>
      );
    case "tower": {
      const on = !!s.games["signal-rescue"]?.passed;
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M-18 0 L-6 -100 L6 -100 L18 0 Z" fill="var(--wood)" />
          <path d="M-14 -30 L14 -30 M-10 -60 L10 -60" stroke="var(--wood-dark)" strokeWidth="3" />
          <rect x="-12" y="-114" width="24" height="16" rx="3" fill={on ? "var(--glow)" : "var(--muted)"} stroke="var(--wood-dark)" />
          {on && <circle cx="0" cy="-106" r="26" fill="var(--glow)" opacity="0.4" className="anim-glow" />}
        </g>
      );
    }
    case "tent":
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M-46 0 L-22 -40 L2 0 Z" fill="var(--sage)" /><path d="M-10 0 L18 -46 L46 0 Z" fill="var(--butter)" />
          <path d="M18 -46 L18 0" stroke="var(--wood-dark)" strokeWidth="2" />
        </g>
      );
    case "library":
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x="-44" y="-50" width="88" height="52" rx="3" fill="var(--wall)" />
          <path d="M-52 -48 L0 -78 L52 -48 Z" fill={loc.id === "safety-academy" ? "var(--forest)" : "var(--wood)"} />
          {[-30, -10, 10, 30].map((cx) => <rect key={cx} x={cx - 3} y="-44" width="6" height="44" fill="var(--parchment-edge)" />)}
          <rect x="-8" y="-22" width="16" height="24" rx="8" fill="var(--wood-dark)" />
        </g>
      );
    case "garden": {
      const n = 4 + Object.values(s.kindness).filter(Boolean).length * 2;
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x="-50" y="-26" width="100" height="30" rx="8" fill="var(--wood)" opacity="0.5" />
          {Array.from({ length: Math.min(n, 18) }, (_, i) => <Flower key={i} x={-44 + (i % 9) * 11} y={-6 - Math.floor(i / 9) * 12} c={i % 2 ? "var(--flower-b)" : "var(--flower-a)"} delay={i * 0.2} />)}
        </g>
      );
    }
    case "square": {
      const done = s.guardian.passed;
      return (
        <g transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="-6" rx="60" ry="20" fill="var(--path)" />
          <circle cx="0" cy="-12" r="12" fill="var(--water)" stroke="var(--wall)" strokeWidth="4" />
          {done && (
            <g>
              <path d="M-60 -60 Q0 -40 60 -60" stroke="var(--wood-dark)" fill="none" />
              {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-54 + i * 13} ${-56 + Math.sin(i / 2.6) * 6} l5 10 l5 -10 Z`} fill={["var(--rose)", "var(--butter)", "var(--sage)"][i % 3]} />)}
              <rect x="40" y="-40" width="4" height="40" fill="var(--wood-dark)" /><path d="M44 -40 L66 -34 L44 -28 Z" fill="var(--rose)" />
            </g>
          )}
        </g>
      );
    }
    case "trees":
      return <g>{[[-30, 10], [0, -6], [28, 8], [-12, 24], [16, 26]].map(([dx, dy], i) => <Pine key={i} x={x + dx} y={y + dy} s={0.9} />)}</g>;
    case "bridge":
      return (
        <g transform={`translate(${x} ${y})`}>
          <path d="M-50 0 Q0 -30 50 0" stroke="var(--wood)" strokeWidth="14" fill="none" />
          <path d="M-50 -10 Q0 -40 50 -10" stroke="var(--wood-dark)" strokeWidth="3" fill="none" />
        </g>
      );
    case "cloud":
      return (
        <g transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="-40" rx="46" ry="18" fill="var(--mountain)" /><ellipse cx="-18" cy="-52" rx="22" ry="16" fill="var(--mountain)" />
          {[-24, -8, 8, 24].map((dx, i) => <line key={dx} x1={dx} y1="-22" x2={dx - 6} y2="-4" stroke="var(--water)" strokeWidth="3" className="anim-twinkle" style={{ animationDelay: `${i * 0.3}s` }} />)}
        </g>
      );
  }
}

interface Props {
  onOpen: (loc: VillageLocation) => void;
}

export function VillageMap({ onOpen }: Props) {
  const s = useGame();
  const [pos, setPos] = useState({ x: 500, y: 640 });
  const [facing, setFacing] = useState<1 | -1>(1);
  const [walking, setWalking] = useState(false);
  const [dur, setDur] = useState(0);
  const keys = useRef(new Set<string>());
  const posRef = useRef(pos);
  posRef.current = pos;

  const nearest = LOCATIONS.map((l) => ({ l, d: Math.hypot(l.x - pos.x, l.y - pos.y) })).sort((a, b) => a.d - b.d)[0];
  const near = nearest.d < NEAR ? nearest.l : null;

  const travelTo = useCallback((loc: VillageLocation) => {
    const p = posRef.current;
    const dist = Math.hypot(loc.x - p.x, loc.y + 20 - p.y);
    const t = Math.min(1.6, dist / 400 + 0.2);
    setFacing(loc.x >= p.x ? 1 : -1);
    setDur(t);
    setWalking(true);
    setPos({ x: loc.x, y: loc.y + 20 });
    window.setTimeout(() => { setWalking(false); onOpen(loc); }, t * 1000);
  }, [onOpen]);

  // Free exploration: keyboard movement with requestAnimationFrame
  useEffect(() => {
    if (s.mode !== "free") return;
    const map: Record<string, [number, number]> = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] };
    const typing = (e: KeyboardEvent) => (e.target as HTMLElement)?.closest("input,textarea,[role=dialog]");
    const down = (e: KeyboardEvent) => {
      if (typing(e)) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (map[k]) { keys.current.add(k); e.preventDefault(); }
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key);
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let dx = 0, dy = 0;
      keys.current.forEach((k) => { dx += map[k][0]; dy += map[k][1]; });
      if (dx || dy) {
        const len = Math.hypot(dx, dy);
        setDur(0);
        setWalking(true);
        if (dx) setFacing(dx > 0 ? 1 : -1);
        setPos((p) => ({
          x: Math.max(30, Math.min(MAP_W - 30, p.x + (dx / len) * SPEED * dt)),
          y: Math.max(60, Math.min(MAP_H - 10, p.y + (dy / len) * SPEED * dt)),
        }));
      } else setWalking(false);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); keys.current.clear(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.mode]);

  // Enter key activates the nearby location in free mode
  useEffect(() => {
    if (s.mode !== "free" || !near) return;
    const h = (e: KeyboardEvent) => {
      if ((e.key === "Enter" || e.key === "e") && !(e.target as HTMLElement)?.closest("button,input,textarea,a,[role=dialog]")) onOpen(near);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [s.mode, near, onOpen]);

  const hold = (k: string) => ({
    onPointerDown: (e: React.PointerEvent) => { e.preventDefault(); keys.current.add(k); },
    onPointerUp: () => keys.current.delete(k),
    onPointerLeave: () => keys.current.delete(k),
    onPointerCancel: () => keys.current.delete(k),
  });

  const passedGames = Object.values(s.games).filter((g) => g?.passed).length;
  const flowerCount = 8 + passedGames * 8 + s.achievements.length * 2;
  const lanternsOn = s.night || Object.values(s.stories).some((st) => st?.completed);

  return (
    <div className="relative">
      <div className="relative aspect-[10/7] w-full overflow-hidden rounded-3xl border-4 border-wood shadow-soft">
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="absolute inset-0 h-full w-full" aria-hidden>
          <rect width={MAP_W} height={MAP_H} fill="var(--hill-mid)" />
          <rect width={MAP_W} height="120" fill="var(--sky)" />
          {s.night && <NightSky w={MAP_W} h={120} />}
          <path d="M0 120 L120 60 L240 110 L380 40 L520 110 L660 50 L800 100 L920 40 L1000 90 L1000 140 L0 140 Z" fill="var(--mountain)" />
          <path d="M0 140 Q250 100 500 140 T1000 130 L1000 180 L0 180 Z" fill="var(--hill-far)" />
          <path d="M0 160 Q500 130 1000 160 L1000 700 L0 700 Z" fill="var(--hill-mid)" />
          {/* river */}
          <path d="M1000 260 Q860 320 800 380 T640 560 T560 700" stroke="var(--water)" strokeWidth="46" fill="none" strokeLinecap="round" />
          <path d="M1000 260 Q860 320 800 380 T640 560 T560 700" stroke="var(--cloud)" strokeOpacity="0.4" strokeWidth="4" strokeDasharray="10 24" fill="none" />
          {/* paths */}
          <path d="M500 690 L510 560 Q420 520 340 520 Q240 480 170 430 M510 560 Q600 560 640 560 Q700 500 760 470 Q840 440 900 420 M510 560 Q520 470 520 400 Q500 300 470 230 M520 400 Q600 340 660 290 Q740 240 820 210 M470 230 Q380 260 300 300 Q200 260 110 200" stroke="var(--path)" strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {/* scattered trees */}
          {[[60, 320], [40, 520], [230, 620], [390, 360], [600, 200], [740, 620], [960, 600], [880, 300], [250, 180], [960, 520]].map(([x, y], i) => i % 2 ? <RoundTree key={i} x={x} y={y} s={0.9} /> : <Pine key={i} x={x} y={y} s={0.8} />)}
          {/* living flowers grow with progress */}
          {Array.from({ length: Math.min(flowerCount, 70) }, (_, i) => (
            <Flower key={i} x={(i * 137) % 980 + 10} y={200 + ((i * 89) % 480)} c={["var(--flower-a)", "var(--flower-b)", "var(--flower-c)"][i % 3]} delay={(i % 6) * 0.3} />
          ))}
          {[[420, 600], [600, 470], [300, 440], [740, 330]].map(([x, y], i) => <Lantern key={i} x={x} y={y} on={lanternsOn} />)}
          {/* banners unlock with achievements */}
          {s.achievements.length >= 2 && [[200, 380], [820, 520]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}><rect x="-2" y="-50" width="4" height="50" fill="var(--wood-dark)" /><path d="M2 -50 L30 -44 L2 -36 Z" fill={i ? "var(--rose)" : "var(--butter)"} className="anim-sway" /></g>
          ))}
          {s.achievements.length >= 4 && (
            <g transform="translate(400 660)"><rect x="-2" y="-30" width="4" height="30" fill="var(--wood-dark)" /><rect x="-40" y="-52" width="80" height="24" rx="4" fill="var(--wood)" /><text x="0" y="-36" textAnchor="middle" fontSize="11" fill="var(--wood-foreground)" fontWeight="700">{s.achievements.length} BADGES</text></g>
          )}
          {LOCATIONS.map((l) => <LocationArt key={l.id} loc={l} s={s} />)}
          {!s.night && <><Butterfly x={300} y={260} /><Butterfly x={700} y={420} delay={3} /></>}
          {s.night && <Fireflies w={MAP_W} h={MAP_H} />}
        </svg>

        {/* Location markers */}
        {LOCATIONS.map((l) => {
          const done = l.isComplete(s);
          const visited = s.visited.includes(l.id);
          return (
            <button
              key={l.id}
              onClick={() => (s.mode === "guided" ? travelTo(l) : onOpen(l))}
              className="group absolute z-10 -translate-x-1/2 -translate-y-full"
              style={{ left: `${(l.x / MAP_W) * 100}%`, top: `${((l.y - 50) / MAP_H) * 100}%` }}
              aria-label={`${l.title}${done ? ", completed" : visited ? ", visited" : ""}`}
            >
              <span className={`grid size-8 place-items-center rounded-full border-2 border-wood-dark text-xs font-bold shadow-soft transition group-hover:scale-110 group-focus-visible:scale-110 sm:size-9 ${done ? "bg-success text-success-foreground" : visited ? "bg-butter text-wood-dark" : "bg-card text-foreground"}`}>
                {done ? <Check className="size-4" /> : LOCATIONS.indexOf(l) + 1}
              </span>
              <span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 mb-1 hidden w-max max-w-44 -translate-x-1/2 rounded-lg wood-sign px-2 py-1 text-xs font-bold group-hover:block group-focus-visible:block">
                {l.title}
              </span>
            </button>
          );
        })}

        {/* Traveler */}
        <motion.div
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          animate={{ left: `${(pos.x / MAP_W) * 100}%`, top: `${(pos.y / MAP_H) * 100}%` }}
          transition={{ duration: dur, ease: "easeInOut" }}
          initial={false}
          style={{ width: "6%", color: "var(--wood-dark)" }}
        >
          <svg viewBox="-30 -62 60 68" className="w-full overflow-visible" aria-label={`${s.nickname} the traveler`}>
            <TravelerGlyph cape={s.capeColor} backpack={s.backpackColor} walking={walking} facing={facing} />
          </svg>
        </motion.div>
      </div>

      {s.mode === "free" && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="grid grid-cols-3 gap-1" aria-label="Movement controls">
            <span />
            <button {...hold("ArrowUp")} aria-label="Move up" className="grid size-12 touch-none place-items-center rounded-xl wood-sign"><ArrowUp /></button>
            <span />
            <button {...hold("ArrowLeft")} aria-label="Move left" className="grid size-12 touch-none place-items-center rounded-xl wood-sign"><ArrowLeft /></button>
            <button {...hold("ArrowDown")} aria-label="Move down" className="grid size-12 touch-none place-items-center rounded-xl wood-sign"><ArrowDown /></button>
            <button {...hold("ArrowRight")} aria-label="Move right" className="grid size-12 touch-none place-items-center rounded-xl wood-sign"><ArrowRight /></button>
          </div>
          <div aria-live="polite" className="flex-1 text-right">
            {near ? (
              <button onClick={() => onOpen(near)} className="rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground shadow-soft">Enter {near.title} ↵</button>
            ) : (
              <p className="text-sm text-muted-foreground">Use arrow keys / WASD or the pad. Walk up to a place to enter.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
