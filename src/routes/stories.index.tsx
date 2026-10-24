import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { STORIES, SPEAKERS } from "@/data/stories";
import { useGame } from "@/store/game";

export const Route = createFileRoute("/stories/")({
  head: () => ({
    meta: [
      { title: "Storybook Chapters — Ready, Set, Rescue!" },
      { name: "description", content: "Branching stories where your choices help Mira and friends stay safe during floods and power outages." },
      { property: "og:title", content: "Interactive Storybook" },
      { property: "og:description", content: "Choose-your-path preparedness stories from Kindred Valley." },
    ],
  }),
  component: Stories,
});

function Stories() {
  const progress = useGame((s) => s.stories);
  return (
    <>
      <PageHeader eyebrow="Memory Library" title="Stories of Kindred Valley">Every choice matters. Replay to discover other paths.</PageHeader>
      <div className="relative z-10 mx-auto -mt-8 max-w-5xl px-4 pb-16">
        <div className="grid gap-5 md:grid-cols-2">
          {STORIES.map((st, i) => (
            <Link key={st.id} to="/stories/$storyId" params={{ storyId: st.id }} className="parchment block p-6 transition hover:-translate-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Chapter {i + 1}</p>
              <h2 className="mt-1 text-3xl font-bold">{st.title}</h2>
              <p className="mt-2">{st.blurb}</p>
              <p className="mt-4 text-sm font-bold">{progress[st.id]?.completed ? <span className="flex items-center gap-1 text-success"><CheckCircle2 className="size-4" /> Completed · {progress[st.id]!.endings.length} ending(s) found</span> : <span className="text-primary">Begin reading →</span>}</p>
            </Link>
          ))}
        </div>
        <h2 className="mt-12 text-2xl font-bold">Meet the villagers</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {(["Mira", "Theo", "Asha", "Pip", "Elder Rowan"] as const).map((n) => (
            <li key={n} className="parchment flex items-center gap-3 !rounded-2xl p-4">
              <span className="grid size-10 place-items-center rounded-full font-display font-bold text-wood-dark" style={{ background: SPEAKERS[n].color }} aria-hidden>{n[0]}</span>
              <div><p className="font-bold">{n}</p><p className="text-xs text-muted-foreground">{SPEAKERS[n].trait}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
