import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, RotateCcw, Map as MapIcon, XCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGame, type GameId } from "@/store/game";
import { Panel, SimLabel } from "@/components/layout/PageHeader";

export interface FeedbackItem {
  ok: boolean;
  text: string;
}

export interface GameApi {
  finish: (score: number, max: number, feedback: FeedbackItem[]) => void;
}

interface Props {
  id: GameId;
  title: string;
  objective: string;
  instructions: string[];
  /** fraction of max needed to pass, e.g. 0.8 */
  pass: number;
  children: (api: GameApi) => ReactNode;
}

type Phase = "intro" | "play" | "result";

/** Shared mini-game engine: instructions → play → evaluation → explanation → retry / reward. */
export function GameShell({ id, title, objective, instructions, pass, children }: Props) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [round, setRound] = useState(0);
  const [result, setResult] = useState<{ score: number; max: number; passed: boolean; feedback: FeedbackItem[]; firstPass: boolean } | null>(null);
  const record = useGame((s) => s.recordGame);
  const prev = useGame((s) => s.games[id]);

  const api: GameApi = {
    finish: (score, max, feedback) => {
      const alreadyPassed = !!useGame.getState().games[id]?.passed;
      const passed = record(id, score, max, Math.ceil(max * pass));
      setResult({ score, max, passed, feedback, firstPass: passed && !alreadyPassed });
      setPhase("result");
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <AnimatePresence mode="wait">
        {phase === "intro" && (
          <motion.div key="intro" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <Panel className="mx-auto max-w-2xl">
              <SimLabel />
              <h2 className="mt-3 text-3xl font-bold">{title}</h2>
              <p className="mt-2 text-lg"><strong>Objective:</strong> {objective}</p>
              <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-foreground/85">
                {instructions.map((i) => <li key={i}>{i}</li>)}
              </ol>
              {prev && <p className="mt-4 text-sm text-muted-foreground">Best score: {prev.best}/{prev.max} · Played {prev.plays}× {prev.passed && "· Completed ✓"}</p>}
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="sign" size="lg" onClick={() => setPhase("play")}>Start</Button>
                <Button variant="ghost" asChild><Link to="/adventure"><MapIcon /> Back to village</Link></Button>
              </div>
            </Panel>
          </motion.div>
        )}
        {phase === "play" && (
          <motion.div key={`play-${round}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-2xl font-bold">{title}</h2>
              <SimLabel />
            </div>
            {children(api)}
          </motion.div>
        )}
        {phase === "result" && result && (
          <motion.div key="result" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
            <Panel className="mx-auto max-w-2xl text-center">
              <motion.div initial={{ rotate: -10, scale: 0.6 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring" }} className="mx-auto grid size-20 place-items-center rounded-full bg-accent">
                {result.passed ? <Sparkles className="size-10 text-primary" /> : <RotateCcw className="size-9 text-muted-foreground" />}
              </motion.div>
              <h2 className="mt-4 text-3xl font-bold">{result.passed ? "Mission complete!" : "Almost there"}</h2>
              <p className="mt-1 text-lg">Score: <strong>{result.score}</strong> / {result.max}</p>
              {result.firstPass && <p className="mt-1 font-bold text-success">+50 XP · The village grows brighter!</p>}
              {result.passed && !result.firstPass && <p className="mt-1 text-sm text-muted-foreground">Already completed — reward was earned before.</p>}
              {!result.passed && <p className="mt-1 text-sm text-muted-foreground">You need {Math.ceil(result.max * pass)} to complete this mission.</p>}
              <ul className="mt-6 space-y-2 text-left">
                {result.feedback.map((f, i) => (
                  <li key={i} className="flex gap-2 rounded-xl bg-background/60 p-3 text-sm">
                    {f.ok ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" /> : <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />}
                    <span>{f.text}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button variant="sign" onClick={() => { setRound((r) => r + 1); setPhase("play"); }}><RotateCcw /> Play again</Button>
                <Button variant="parchment" asChild><Link to="/adventure"><MapIcon /> Return to village</Link></Button>
                <Button variant="ghost" asChild><Link to="/games">All games</Link></Button>
              </div>
            </Panel>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Small reusable option button for choice-based rounds. */
export function ChoiceButton({ selected, onClick, children, state }: { selected?: boolean; onClick: () => void; children: ReactNode; state?: "right" | "wrong" }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={selected}
      className={`w-full rounded-2xl border-2 p-4 text-left font-semibold transition hover:-translate-y-0.5 ${
        state === "right" ? "border-success bg-success/15" : state === "wrong" ? "border-destructive bg-destructive/10" : selected ? "border-primary bg-accent" : "border-border bg-card"
      }`}
    >
      {children}
    </button>
  );
}
