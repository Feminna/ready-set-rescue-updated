import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertTriangle, RotateCcw, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SPEAKERS, type Story, type StoryNode } from "@/data/stories";
import { useGame } from "@/store/game";
import { Cottage, Lantern, NightSky, Pine, RoundTree } from "@/components/world/Buildings";
import { SimLabel } from "@/components/layout/PageHeader";

function Scene({ scene }: { scene: StoryNode["scene"] }) {
  const dark = scene === "night";
  return (
    <svg viewBox="0 0 800 300" className="h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <rect width="800" height="300" fill={dark ? "oklch(0.26 0.05 265)" : "var(--sky)"} />
      {dark && <NightSky w={800} h={300} />}
      {scene === "rain" && Array.from({ length: 50 }, (_, i) => (
        <line key={i} x1={(i * 53) % 800} y1={(i * 37) % 200} x2={(i * 53) % 800 - 6} y2={(i * 37) % 200 + 18} stroke="var(--water)" strokeWidth="2" className="anim-twinkle" style={{ animationDelay: `${(i % 6) * 0.2}s` }} />
      ))}
      <path d="M0 220 Q200 180 400 215 T800 200 L800 300 L0 300 Z" fill={dark ? "oklch(0.38 0.04 175)" : "var(--hill-mid)"} />
      <Pine x={80} y={230} />
      <RoundTree x={700} y={230} s={1.1} />
      <Cottage x={scene === "square" ? 250 : 400} y={250} s={1.3} lit={dark || scene === "rain"} />
      {scene === "square" && <><Cottage x={520} y={245} s={1} roof="var(--roof-alt)" lit /><Lantern x={400} y={270} on /></>}
      {dark && <Lantern x={600} y={265} on />}
    </svg>
  );
}

export function StoryPlayer({ story }: { story: Story }) {
  const [nodeId, setNodeId] = useState(story.start);
  const [log, setLog] = useState<{ good: boolean; text: string }[]>([]);
  const complete = useGame((s) => s.completeStory);
  const node = story.nodes[nodeId];
  const sp = SPEAKERS[node.speaker];

  const go = (next: string) => {
    const n = story.nodes[next];
    if (n.feedback) setLog((l) => [...l, n.feedback!]);
    if (n.ending) complete(story.id, n.ending);
    setNodeId(next);
  };
  const restart = () => { setNodeId(story.start); setLog([]); };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="overflow-hidden rounded-3xl border-2 border-parchment-edge shadow-soft">
        <div className="aspect-[8/3] w-full"><Scene scene={node.scene} /></div>
        <AnimatePresence mode="wait">
          <motion.div key={nodeId} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-parchment p-5 md:p-7">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full font-display text-lg font-bold text-wood-dark" style={{ background: sp.color }} aria-hidden>{node.speaker[0]}</span>
              <div>
                <p className="font-display text-lg font-bold">{node.speaker}</p>
                {sp.trait && <p className="text-xs text-muted-foreground">{sp.trait}</p>}
              </div>
            </div>
            <p className="mt-3 text-lg leading-relaxed" aria-live="polite">{node.text}</p>
            {node.feedback && (
              <p className={`mt-3 flex gap-2 rounded-xl p-3 text-sm ${node.feedback.good ? "bg-success/15" : "bg-destructive/10"}`}>
                {node.feedback.good ? <CheckCircle2 className="size-4 shrink-0 text-success" /> : <AlertTriangle className="size-4 shrink-0 text-destructive" />}
                {node.feedback.text}
              </p>
            )}
            <div className="mt-5 grid gap-2">
              {node.choices?.map((c) => (
                <button key={c.next} onClick={() => go(c.next)} className="rounded-2xl border-2 border-border bg-card p-3 text-left font-semibold transition hover:-translate-y-0.5 hover:border-primary">
                  {c.text}
                </button>
              ))}
              {node.next && <Button variant="sign" className="w-fit" onClick={() => go(node.next!)}>Continue</Button>}
              {node.ending && (
                <div className="rounded-2xl bg-accent p-4">
                  <p className="font-display text-xl font-bold">Chapter complete!</p>
                  <p className="text-sm">Good choices made: {log.filter((l) => l.good).length} · Lessons from mistakes: {log.filter((l) => !l.good).length}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button variant="sign" onClick={restart}><RotateCcw /> Replay & try other choices</Button>
                    <Button variant="parchment" asChild><Link to="/stories"><BookOpen /> All stories</Link></Button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-3 text-center"><SimLabel>Fictional story for learning</SimLabel></p>
    </div>
  );
}
