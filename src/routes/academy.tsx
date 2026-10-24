import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, Search } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ChoiceButton } from "@/components/game/GameShell";
import { LESSONS, type Lesson } from "@/data/academy";
import { useGame } from "@/store/game";

export const Route = createFileRoute("/academy")({
  head: () => ({
    meta: [
      { title: "Safety Academy — Ready, Set, Rescue!" },
      { name: "description", content: "Short lessons on floods, cyclones, fire, earthquakes, heatwaves, lightning, communication and first aid." },
      { property: "og:title", content: "Safety Academy" },
      { property: "og:description", content: "A searchable library of preparedness lessons with quick knowledge checks." },
    ],
  }),
  component: Academy,
});

function Check({ l }: { l: Lesson }) {
  const [pick, setPick] = useState<number | null>(null);
  const learn = useGame((s) => s.learnLesson);
  const choose = (i: number) => { setPick(i); if (i === l.check.answer) learn(l.id); };
  return (
    <div className="mt-4 rounded-2xl bg-background/60 p-4">
      <p className="font-bold">Check your knowledge: {l.check.question}</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {l.check.options.map((o, i) => (
          <ChoiceButton key={o} onClick={() => choose(i)} selected={pick === i} state={pick !== null ? (i === l.check.answer ? "right" : pick === i ? "wrong" : undefined) : undefined}>{o}</ChoiceButton>
        ))}
      </div>
      {pick !== null && <p className="mt-2 text-sm" aria-live="polite">{pick === l.check.answer ? "✓ Correct! " : "Not quite — try the other option. "}{l.check.why}</p>}
    </div>
  );
}

function Academy() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const learned = useGame((s) => s.lessonsLearned);
  const cats = ["All", ...new Set(LESSONS.map((l) => l.category))];
  const list = useMemo(() => LESSONS.filter((l) => (cat === "All" || l.category === cat) && (l.title + l.summary + l.actions.join(" ")).toLowerCase().includes(q.toLowerCase())), [q, cat]);

  return (
    <>
      <PageHeader eyebrow="Safety Academy" title="The Village Library of Lessons">Learn in calm days. Answer each check to mark a lesson learned ({learned.length}/{LESSONS.length}).</PageHeader>
      <div className="relative z-10 mx-auto -mt-8 max-w-4xl px-4 pb-16">
        <div className="parchment p-4">
          <div className="relative"><Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" /><Input aria-label="Search lessons" placeholder="Search lessons…" className="pl-9" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="mt-3 flex flex-wrap gap-2">
            {cats.map((c) => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`rounded-full px-3 py-1 text-sm font-bold ${cat === c ? "bg-primary text-primary-foreground" : "bg-muted"}`}>{c}</button>)}
          </div>
        </div>
        <Accordion type="single" collapsible className="mt-6 space-y-3">
          {list.map((l) => (
            <AccordionItem key={l.id} value={l.id} className="parchment !rounded-2xl border-b-2 px-5">
              <AccordionTrigger className="text-left hover:no-underline">
                <span className="flex items-center gap-3">
                  {learned.includes(l.id) && <CheckCircle2 className="size-5 text-success" aria-label="Learned" />}
                  <span><span className="block font-display text-xl font-bold">{l.title}</span><span className="text-xs text-muted-foreground">{l.category}</span></span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-base">
                <p>{l.summary}</p>
                <div className="mt-3 grid gap-4 md:grid-cols-2">
                  <div><h3 className="font-bold text-success">Prepare</h3><ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{l.actions.map((a) => <li key={a}>{a}</li>)}</ul></div>
                  <div><h3 className="font-bold text-destructive">Common mistakes</h3><ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{l.mistakes.map((a) => <li key={a}>{a}</li>)}</ul></div>
                </div>
                <Check l={l} />
                {l.resource && <a href={l.resource.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary underline">{l.resource.label} <ExternalLink className="size-3" /></a>}
              </AccordionContent>
            </AccordionItem>
          ))}
          {list.length === 0 && <p className="text-center text-muted-foreground">No lessons match your search.</p>}
        </Accordion>
      </div>
    </>
  );
}
