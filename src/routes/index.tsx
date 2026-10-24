import { WalkthroughButton } from "@/components/walkthrough/Walkthrough";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Backpack, BookOpen, Gamepad2, HeartHandshake, Map as MapIcon, ShieldCheck } from "lucide-react";
import { Landscape } from "@/components/world/Landscape";
import { Button } from "@/components/ui/button";
import { GAMES } from "@/data/games";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ready, Set, Rescue! — A Little Kindness Can Save a Whole Village" },
      { name: "description", content: "Explore Kindred Valley, play preparedness games and learn how compassion builds resilient communities." },
      { property: "og:title", content: "Ready, Set, Rescue!" },
      { property: "og:description", content: "An interactive storybook adventure about disaster preparedness and humanity." },
    ],
  }),
  component: Home,
});

const JOURNEY = [
  { icon: MapIcon, title: "Explore", text: "Wander twelve places in a cozy village." },
  { icon: Gamepad2, title: "Play", text: "Five missions that teach real skills." },
  { icon: BookOpen, title: "Read", text: "Branching stories where choices matter." },
  { icon: HeartHandshake, title: "Help", text: "Learn to support neighbors fairly." },
];

function Home() {
  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden">
        <Landscape />
        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-16 text-center md:pt-24">
          <p className="wood-sign rounded-lg px-3 py-1 text-xs font-bold uppercase tracking-[0.2em]">
            Welcome to Kindred Valley
          </p>
          <h1 className="mt-5 text-5xl font-extrabold leading-none sm:text-7xl md:text-8xl">
            READY, SET, RESCUE!
          </h1>
          <p className="mt-4 font-display text-xl italic md:text-2xl">A Little Kindness Can Save a Whole Village.</p>
          <p className="mt-3 max-w-xl text-foreground/85">Explore a little village, learn essential preparedness skills, and discover how compassion makes communities stronger.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button variant="sign" size="lg" asChild><Link to="/adventure">Begin Adventure</Link></Button>
            <WalkthroughButton className="h-11 px-6 text-base" />
            <Button variant="ghost" size="lg" asChild><a href="#why">Why Preparedness Matters</a></Button>
          </div>
        </div>
      </section>

      <section id="why" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold">Why preparedness matters</h2>
          <p className="mt-3 text-lg text-foreground/80">Disasters don't wait. Families with a kit, a plan and caring neighbors recover faster — and kindness spreads safety further than any one person can.</p>
        </div>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((j, i) => (
            <motion.li key={j.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="parchment p-6 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-accent"><j.icon className="size-7 text-primary" /></span>
              <p className="mt-3 text-xs font-bold text-muted-foreground">Step {i + 1}</p>
              <h3 className="text-2xl font-bold">{j.title}</h3>
              <p className="mt-1 text-sm">{j.text}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      <section className="bg-muted/60 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-bold">Missions waiting in the village</h2>
            <Button variant="link" asChild><Link to="/games">See all games →</Link></Button>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {GAMES.map((g) => (
              <Link key={g.id} to="/games/$gameId" params={{ gameId: g.id }} className="parchment block p-5 transition hover:-translate-y-1">
                <span className="block h-2 w-12 rounded-full" style={{ background: g.color }} />
                <h3 className="mt-3 text-lg font-bold leading-tight">{g.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{g.location}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-20 md:grid-cols-3">
        {[
          { icon: Backpack, t: "Build a real kit", d: "Use the printable checklist in the Toolkit." },
          { icon: ShieldCheck, t: "Earn seven badges", d: "Every badge comes from real progress you make." },
          { icon: HeartHandshake, t: "Practise kindness", d: "Small acts that make a whole village stronger." },
        ].map((b) => (
          <div key={b.t} className="flex gap-4">
            <b.icon className="size-8 shrink-0 text-primary" />
            <div><h3 className="text-xl font-bold">{b.t}</h3><p className="text-sm text-foreground/80">{b.d}</p></div>
          </div>
        ))}
      </section>

      <section className="px-4 pb-20">
        <div className="wood-sign mx-auto max-w-4xl rounded-3xl p-10 text-center">
          <h2 className="text-4xl font-bold">The valley is waiting, traveler.</h2>
          <p className="mt-2 opacity-90">Your progress saves on this device — no sign-up needed.</p>
          <Button variant="leaf" size="lg" className="mt-6" asChild><Link to="/adventure">Enter Kindred Valley</Link></Button>
        </div>
      </section>
    </>
  );
}
