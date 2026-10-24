import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Traveler } from "@/components/world/Traveler";
import { Flower } from "@/components/world/Buildings";
import { useGame } from "@/store/game";
import { LOCATIONS } from "@/data/locations";
import { GAMES } from "@/data/games";
import { STORIES } from "@/data/stories";
import { LESSONS } from "@/data/academy";
import { ACHIEVEMENTS } from "@/data/achievements";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Adventure Journal — Ready, Set, Rescue!" },
      { name: "description", content: "Your scrapbook of places visited, missions completed, badges and reflections." },
      { property: "og:title", content: "Adventure Journal" },
      { property: "og:description", content: "A scrapbook of your journey through Kindred Valley." },
    ],
  }),
  component: Journal,
});

function Page({ title, children, tilt = 0 }: { title: string; children: React.ReactNode; tilt?: number }) {
  return (
    <section className="parchment relative p-5" style={{ transform: `rotate(${tilt}deg)` }}>
      <span className="absolute -top-3 left-6 h-6 w-16 rotate-[-4deg] rounded-sm bg-butter/80" aria-hidden />
      <svg className="absolute right-3 top-3" width="20" height="24" aria-hidden><Flower x={10} y={24} /></svg>
      <h2 className="font-display text-xl font-bold">{title}</h2>
      <div className="mt-2 text-sm">{children}</div>
    </section>
  );
}

function Journal() {
  const s = useGame();
  const [text, setText] = useState("");
  const empty = <p className="italic text-muted-foreground">Nothing yet — <Link to="/adventure" className="underline">go explore</Link>!</p>;
  return (
    <>
      <PageHeader eyebrow="Journal" title={`${s.nickname}'s Adventure Journal`} />
      <div className="mx-auto -mt-8 grid max-w-6xl gap-6 px-4 pb-16 md:grid-cols-2 lg:grid-cols-3">
        <Page title="About me" tilt={-0.6}>
          <div className="flex items-center gap-3"><Traveler cape={s.capeColor} backpack={s.backpackColor} size={70} /><div><p className="text-lg font-bold">{s.nickname}</p><p>{s.xp} XP · {s.achievements.length} badges</p></div></div>
        </Page>
        <Page title={`Places visited (${s.visited.length}/12)`} tilt={0.5}>
          {s.visited.length ? <ul className="flex flex-wrap gap-1.5">{LOCATIONS.filter((l) => s.visited.includes(l.id)).map((l) => <li key={l.id} className="rounded-full bg-muted px-2 py-0.5">{l.title}</li>)}</ul> : empty}
        </Page>
        <Page title="Challenges completed" tilt={-0.3}>
          {GAMES.some((g) => s.games[g.id]) ? <ul className="space-y-1">{GAMES.filter((g) => s.games[g.id]).map((g) => <li key={g.id}>{s.games[g.id]!.passed ? "✓" : "…"} {g.title} — best {s.games[g.id]!.best}/{s.games[g.id]!.max}</li>)}</ul> : empty}
        </Page>
        <Page title="Badges" tilt={0.4}>
          {s.achievements.length ? <ul className="flex flex-wrap gap-1.5">{ACHIEVEMENTS.filter((a) => s.achievements.includes(a.id)).map((a) => <li key={a.id} className="rounded-full px-2 py-0.5 font-bold text-wood-dark" style={{ background: a.color }}>{a.title}</li>)}</ul> : empty}
        </Page>
        <Page title="Safety knowledge discovered" tilt={-0.5}>
          {s.lessonsLearned.length ? <ul className="flex flex-wrap gap-1.5">{LESSONS.filter((l) => s.lessonsLearned.includes(l.id)).map((l) => <li key={l.id} className="rounded-full bg-muted px-2 py-0.5">{l.title}</li>)}</ul> : <p className="italic text-muted-foreground">Answer checks in the <Link to="/academy" className="underline">Academy</Link>.</p>}
        </Page>
        <Page title="Story chapters" tilt={0.3}>
          <ul className="space-y-1">{STORIES.map((st) => <li key={st.id}>{s.stories[st.id]?.completed ? "✓" : "○"} {st.title}{s.stories[st.id] && ` · ${s.stories[st.id]!.endings.length} ending(s)`}</li>)}</ul>
        </Page>
        <section className="parchment p-5 md:col-span-2 lg:col-span-3">
          <h2 className="font-display text-xl font-bold">Reflections</h2>
          <form className="mt-2 flex flex-col gap-2 sm:flex-row" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { s.addReflection(text.trim()); setText(""); } }}>
            <Textarea aria-label="Write a reflection" maxLength={280} placeholder="What did you learn today? How could you help your community?" value={text} onChange={(e) => setText(e.target.value)} className="bg-background/70" />
            <Button variant="sign" type="submit" disabled={!text.trim()}>Save note</Button>
          </form>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {s.reflections.map((r) => <li key={r.date} className="rounded-xl bg-background/60 p-3 text-sm"><p className="text-xs text-muted-foreground">{new Date(r.date).toLocaleDateString()}</p><p>{r.text}</p></li>)}
          </ul>
        </section>
      </div>
    </>
  );
}
