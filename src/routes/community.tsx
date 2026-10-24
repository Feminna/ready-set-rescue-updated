import { createFileRoute } from "@tanstack/react-router";
import { HandHeart, Users, Megaphone, Accessibility, Phone, Heart, Sprout } from "lucide-react";
import { PageHeader, Panel } from "@/components/layout/PageHeader";
import { Checkbox } from "@/components/ui/checkbox";
import { useGame } from "@/store/game";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community & Kindness — Ready, Set, Rescue!" },
      { name: "description", content: "Learn about inclusive preparedness, responsible volunteering and humanitarian empathy, with an Acts of Kindness checklist." },
      { property: "og:title", content: "Community & Kindness" },
      { property: "og:description", content: "Preparedness is a shared responsibility." },
    ],
  }),
  component: Community,
});

const TOPICS = [
  { icon: Users, t: "Community preparedness", d: "Neighbourhoods that plan together — shared meeting points, phone trees, knowing who needs help — respond faster." },
  { icon: HandHeart, t: "Responsible volunteering", d: "Join recognised groups like the Youth Red Cross. Trained, coordinated volunteers help without adding risk." },
  { icon: Accessibility, t: "Inclusion", d: "Plan for older people, people with disabilities, children, pregnant women and those who don't speak the local language." },
  { icon: Phone, t: "Checking on neighbours safely", d: "Call or message first. Visit only when it's safe, and never enter danger zones." },
  { icon: Megaphone, t: "Sharing verified information", d: "Pass on only official alerts. Correct rumours kindly." },
  { icon: Heart, t: "Humanitarian empathy", d: "Help based on need alone, with dignity — the heart of humanity and impartiality." },
  { icon: Sprout, t: "Collective responsibility", d: "Resilience isn't one hero. It's many small, prepared, caring people." },
];

export const KINDNESS = [
  "Share the family emergency plan with everyone at home",
  "Ask an older neighbour if they have a go-bag",
  "Save official alert channels on a family member's phone",
  "Teach a younger child the emergency number 112",
  "Correct a rumour by sharing an official source",
  "Learn sign language basics for 'help' and 'safe'",
  "Help pack a kit for a pet",
  "Find out about a Red Cross first-aid course near you",
];

function Community() {
  const { kindness, set } = useGame();
  const n = Object.values(kindness).filter(Boolean).length;
  return (
    <>
      <PageHeader eyebrow="Community" title="From Preparedness to Humanity">A resilient village is a kind village.</PageHeader>
      <div className="relative z-10 mx-auto -mt-8 grid max-w-6xl gap-6 px-4 pb-16 lg:grid-cols-[1fr_380px]">
        <div className="grid gap-4 sm:grid-cols-2">
          {TOPICS.map((x) => (
            <Panel key={x.t} className="!p-5">
              <x.icon className="size-7 text-primary" />
              <h2 className="mt-2 text-xl font-bold">{x.t}</h2>
              <p className="mt-1 text-sm">{x.d}</p>
            </Panel>
          ))}
        </div>
        <Panel className="h-fit lg:sticky lg:top-20">
          <h2 className="text-2xl font-bold">Acts of Kindness</h2>
          <p className="text-sm text-muted-foreground">{n} of {KINDNESS.length} done · flowers bloom in the Community Garden</p>
          <ul className="mt-3 space-y-1">
            {KINDNESS.map((k) => (
              <li key={k}>
                <label className="flex cursor-pointer items-start gap-2 rounded-xl p-2 hover:bg-background/60">
                  <Checkbox checked={!!kindness[k]} onCheckedChange={(c) => set({ kindness: { ...kindness, [k]: !!c } })} className="mt-0.5" />
                  <span>{k}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className="mt-3 rounded-xl bg-background/60 p-3 text-xs">This checklist is a personal reminder. Ticking items here doesn't count as verified real-world volunteering.</p>
        </Panel>
      </div>
    </>
  );
}
