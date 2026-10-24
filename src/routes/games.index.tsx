import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { GAMES } from "@/data/games";
import { useGame } from "@/store/game";

export const Route = createFileRoute("/games/")({
  head: () => ({
    meta: [
      { title: "Mini-Games — Ready, Set, Rescue!" },
      { name: "description", content: "Five playable preparedness games: pack a go-bag, escape a flood, find the exit, signal for rescue and help neighbors." },
      { property: "og:title", content: "Preparedness Mini-Games" },
      { property: "og:description", content: "Play five replayable emergency-preparedness games." },
    ],
  }),
  component: Games,
});

function Games() {
  const games = useGame((s) => s.games);
  return (
    <>
      <PageHeader eyebrow="Play & Learn" title="Village Mini-Games">Five little missions. Each one teaches a real skill.</PageHeader>
      <div className="mx-auto -mt-8 grid max-w-6xl gap-5 px-4 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {GAMES.map((g, i) => {
          const r = games[g.id];
          return (
            <Link key={g.id} to="/games/$gameId" params={{ gameId: g.id }} className="parchment group relative block overflow-hidden p-6 transition hover:-translate-y-1">
              <span className="absolute -right-6 -top-6 size-24 rounded-full opacity-60" style={{ background: g.color }} aria-hidden />
              <p className="relative text-xs font-bold uppercase tracking-widest text-muted-foreground">Game {String.fromCharCode(65 + i)} · {g.location}</p>
              <h2 className="relative mt-2 text-2xl font-bold">{g.title}</h2>
              <p className="relative mt-2 text-sm">{g.blurb}</p>
              <div className="relative mt-4 flex items-center justify-between text-sm">
                <span className="rounded-full bg-muted px-2.5 py-1 font-bold">{g.skill}</span>
                {r?.passed ? <span className="flex items-center gap-1 font-bold text-success"><CheckCircle2 className="size-4" /> Best {r.best}/{r.max}</span> : r ? <span className="text-muted-foreground">Best {r.best}/{r.max}</span> : <span className="font-bold text-primary">Play →</span>}
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
