import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Printer, RotateCcw, Shield } from "lucide-react";
import { PageHeader, Panel } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { ChoiceButton } from "@/components/game/GameShell";
import { Traveler } from "@/components/world/Traveler";
import { GUARDIAN_QUESTIONS } from "@/data/guardian";
import { useGame } from "@/store/game";

export const Route = createFileRoute("/guardian-challenge")({
  head: () => ({
    meta: [
      { title: "Guardian Challenge — Ready, Set, Rescue!" },
      { name: "description", content: "The final ten-question preparedness challenge. Pass to become a Village Guardian." },
      { property: "og:title", content: "The Guardian Challenge" },
      { property: "og:description", content: "Test everything you learned in Kindred Valley." },
    ],
  }),
  component: Guardian,
});

const PASS = Math.ceil(GUARDIAN_QUESTIONS.length * 0.75);

function Guardian() {
  const s = useGame();
  const unlocked = Object.values(s.games).filter((g) => g?.passed).length >= 3;
  const [answers, setAnswers] = useState<(number | null)[]>(() => GUARDIAN_QUESTIONS.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const score = answers.filter((a, i) => a === GUARDIAN_QUESTIONS[i].answer).length;

  const submit = () => { s.recordGuardian(score, GUARDIAN_QUESTIONS.length); setSubmitted(true); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const retry = () => { setAnswers(GUARDIAN_QUESTIONS.map(() => null)); setSubmitted(false); };

  return (
    <>
      <div className="no-print"><PageHeader eyebrow="Town Square" title="The Guardian Challenge">{GUARDIAN_QUESTIONS.length} questions · score {PASS} to become a Village Guardian.</PageHeader></div>
      <div className="relative z-10 mx-auto -mt-8 max-w-3xl px-4 pb-16 print:mt-0">
        {!unlocked && !s.guardian.passed ? (
          <Panel className="text-center">
            <Shield className="mx-auto size-12 text-primary" />
            <h2 className="mt-2 text-2xl font-bold">The square is still being decorated</h2>
            <p className="mt-1">Pass any 3 mini-games to open the challenge ({Object.values(s.games).filter((g) => g?.passed).length}/3 done).</p>
            <Button variant="sign" className="mt-4" asChild><Link to="/games">Go to games</Link></Button>
          </Panel>
        ) : (
          <>
            {(submitted || s.guardian.passed) && (
              <div className="mb-6">
                {submitted && (
                  <Panel className="no-print mb-6 text-center">
                    <h2 className="text-3xl font-bold">{score >= PASS ? "You are a Village Guardian!" : "So close!"}</h2>
                    <p className="mt-1 text-lg">Score {score}/{GUARDIAN_QUESTIONS.length}</p>
                    <Button variant="sign" className="mt-3" onClick={retry}><RotateCcw /> Try again</Button>
                  </Panel>
                )}
                {s.guardian.passed && (
                  <div className="rounded-3xl border-8 border-double border-wood bg-parchment p-8 text-center shadow-soft">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">Kindred Valley celebrates</p>
                    <div className="mx-auto mt-3 w-fit"><Traveler cape={s.capeColor} backpack={s.backpackColor} size={90} /></div>
                    <p className="font-display text-4xl font-bold">{s.nickname}</p>
                    <p className="mt-1 font-display text-xl italic">Village Guardian</p>
                    <p className="mx-auto mt-3 max-w-md text-sm">for completing the Guardian Challenge in Ready, Set, Rescue! (best score {s.guardian.best}/{GUARDIAN_QUESTIONS.length}).</p>
                    <p className="mt-4 text-xs text-muted-foreground">A decorative keepsake from a student learning game — not an official certificate.</p>
                    <Button variant="parchment" className="no-print mt-4" onClick={() => window.print()}><Printer /> Print keepsake card</Button>
                  </div>
                )}
              </div>
            )}
            <ol className="no-print space-y-5">
              {GUARDIAN_QUESTIONS.map((q, qi) => (
                <li key={q.id}>
                  <Panel className="!p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">{qi + 1}. {q.topic}</p>
                    <p className="mt-1 text-lg font-bold">{q.question}</p>
                    <div className="mt-3 grid gap-2">
                      {q.options.map((o, oi) => (
                        <ChoiceButton key={oi} selected={answers[qi] === oi} onClick={() => !submitted && setAnswers(answers.map((a, i) => (i === qi ? oi : a)))}
                          state={submitted ? (oi === q.answer ? "right" : answers[qi] === oi ? "wrong" : undefined) : undefined}>{o}</ChoiceButton>
                      ))}
                    </div>
                    {submitted && <p className="mt-2 text-sm">{q.explanation}</p>}
                  </Panel>
                </li>
              ))}
            </ol>
            {!submitted && <Button variant="sign" size="lg" className="no-print mt-6 w-full" disabled={answers.some((a) => a === null)} onClick={submit}>Submit answers ({answers.filter((a) => a !== null).length}/{GUARDIAN_QUESTIONS.length})</Button>}
          </>
        )}
      </div>
    </>
  );
}
