import type { ReactNode } from "react";
import { useGame } from "@/store/game";
import { Cloud, Flower, NightSky, Pine, RoundTree } from "@/components/world/Buildings";

/** Illustrated banner used at the top of every inner page. */
export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  const night = useGame((s) => s.night);
  return (
    <section className="relative overflow-hidden scene-sky">
      <svg viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
        {night && <NightSky w={1440} h={260} />}
        <Cloud y={60} s={0.7} delay={20} />
        <path d="M0 200 Q360 140 720 190 T1440 170 L1440 260 L0 260 Z" fill="var(--hill-far)" />
        <path d="M0 230 Q480 190 960 230 T1440 220 L1440 260 L0 260 Z" fill="var(--hill-mid)" />
        <Pine x={1200} y={200} s={0.8} />
        <Pine x={1250} y={205} s={0.6} />
        <RoundTree x={140} y={220} s={0.9} />
        {[60, 210, 330, 1100, 1330, 1400].map((x, i) => <Flower key={x} x={x} y={250} delay={i * 0.4} c={i % 2 ? "var(--flower-b)" : "var(--flower-a)"} />)}
      </svg>
      <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-12 text-center md:pt-16">
        <span className="wood-sign inline-block rounded-lg px-3 py-1 text-xs font-bold uppercase tracking-widest">{eyebrow}</span>
        <h1 className="mt-4 text-4xl font-bold md:text-6xl">{title}</h1>
        {children && <div className="mx-auto mt-3 max-w-2xl text-lg text-foreground/80">{children}</div>}
      </div>
    </section>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`parchment p-5 md:p-7 ${className}`}>{children}</div>;
}

export function SimLabel({ children = "Simulation — fictional scenario" }: { children?: ReactNode }) {
  return <span className="inline-block rounded-full border border-dashed border-primary px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-primary">{children}</span>;
}
