import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { Compass, Footprints, Check } from "lucide-react";
import { VillageMap } from "@/components/world/VillageMap";
import { LocationDialog } from "@/components/world/LocationDialog";
import { Traveler } from "@/components/world/Traveler";
import { Panel } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGame } from "@/store/game";
import { GUIDED_ORDER, LOCATIONS, type VillageLocation } from "@/data/locations";

export const Route = createFileRoute("/adventure")({
  head: () => ({
    meta: [
      { title: "Explore Kindred Valley — Ready, Set, Rescue!" },
      { name: "description", content: "Walk through an illustrated village and discover twelve places to learn emergency preparedness." },
      { property: "og:title", content: "Explore Kindred Valley" },
      { property: "og:description", content: "An explorable storybook village full of preparedness missions." },
    ],
  }),
  component: Adventure,
});

const CAPES = ["#E9AEB6", "#F2BFA5", "#F5DA97", "#A9C9A4", "#7FB3D5", "#466E55"];
const PACKS = ["#785B46", "#465778", "#F2C77E", "#405E56", "#C7E8F4"];

function Swatches({ label, value, options, onPick }: { label: string; value: string; options: string[]; onPick: (c: string) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-bold">{label}</legend>
      <div className="mt-1.5 flex flex-wrap gap-2">
        {options.map((c) => (
          <button key={c} onClick={() => onPick(c)} aria-label={`${label} ${c}`} aria-pressed={value === c}
            className={`size-8 rounded-full border-2 ${value === c ? "border-foreground ring-2 ring-primary" : "border-border"}`} style={{ background: c }} />
        ))}
      </div>
    </fieldset>
  );
}

function Adventure() {
  const s = useGame();
  const [open, setOpen] = useState<VillageLocation | null>(null);
  const onOpen = useCallback((l: VillageLocation) => setOpen(l), []);
  const nextId = GUIDED_ORDER.find((id) => !LOCATIONS.find((l) => l.id === id)!.isComplete(s));
  const next = LOCATIONS.find((l) => l.id === nextId);
  const done = LOCATIONS.filter((l) => l.isComplete(s)).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-primary">Kindred Valley</p>
          <h1 className="text-3xl font-bold md:text-4xl">Welcome, {s.nickname}!</h1>
        </div>
        <div className="flex rounded-full bg-muted p-1" role="radiogroup" aria-label="Exploration mode">
          {(["guided", "free"] as const).map((m) => (
            <button key={m} role="radio" aria-checked={s.mode === m} onClick={() => s.set({ mode: m })}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ${s.mode === m ? "bg-primary text-primary-foreground" : ""}`}>
              {m === "guided" ? <Compass className="size-4" /> : <Footprints className="size-4" />}
              {m === "guided" ? "Guided" : "Free explore"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <VillageMap onOpen={onOpen} />
          <p className="mt-2 text-xs text-muted-foreground">The village grows brighter as you learn — flowers, banners and lanterns are just for fun and don't measure real-world readiness.</p>
        </div>
        <aside className="space-y-4">
          {next ? (
            <Panel className="!p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">Next mission</p>
              <p className="mt-1 font-display text-xl font-bold">{next.title}</p>
              <p className="mt-1 text-sm">{next.description}</p>
              <Button variant="sign" className="mt-3 w-full" onClick={() => setOpen(next)}>Go there</Button>
            </Panel>
          ) : (
            <Panel className="!p-5"><p className="font-display text-xl font-bold">Every place is complete!</p><p className="text-sm">You're a true guardian of Kindred Valley.</p></Panel>
          )}
          <Panel className="!p-5">
            <div className="flex items-center gap-3">
              <Traveler cape={s.capeColor} backpack={s.backpackColor} size={72} />
              <div className="flex-1">
                <label htmlFor="nick" className="text-sm font-bold">Nickname</label>
                <Input id="nick" maxLength={20} value={s.nickname} onChange={(e) => s.set({ nickname: e.target.value || "Traveler" })} />
              </div>
            </div>
            <div className="mt-3 space-y-3">
              <Swatches label="Cape" value={s.capeColor} options={CAPES} onPick={(c) => s.set({ capeColor: c })} />
              <Swatches label="Backpack" value={s.backpackColor} options={PACKS} onPick={(c) => s.set({ backpackColor: c })} />
            </div>
          </Panel>
          <Panel className="!p-5">
            <h2 className="text-lg font-bold">Places ({done}/12)</h2>
            <ul className="mt-2 grid gap-1">
              {LOCATIONS.map((l, i) => (
                <li key={l.id}>
                  <button onClick={() => setOpen(l)} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-accent">
                    <span className={`grid size-6 place-items-center rounded-full text-xs font-bold ${l.isComplete(s) ? "bg-success text-success-foreground" : "bg-muted"}`}>{l.isComplete(s) ? <Check className="size-3" /> : i + 1}</span>
                    {l.title}
                  </button>
                </li>
              ))}
            </ul>
          </Panel>
        </aside>
      </div>
      <LocationDialog loc={open} onClose={() => setOpen(null)} />
    </div>
  );
}
