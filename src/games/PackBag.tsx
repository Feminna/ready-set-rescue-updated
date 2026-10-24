import { useState } from "react";
import {
  Banknote, BatteryFull, Cross, Droplets, FileText, Flashlight, Gamepad2, Library, Megaphone, Package, PawPrint, Pill, Plug, Shirt, Sofa, Sparkles, Tv, Wine, Backpack, type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GameShell, type FeedbackItem } from "@/components/game/GameShell";
import { Panel } from "@/components/layout/PageHeader";

export interface KitItem {
  id: string;
  name: string;
  icon: LucideIcon;
  essential: boolean;
  why: string;
}

export const KIT_ITEMS: KitItem[] = [
  { id: "water", name: "Drinking water", icon: Droplets, essential: true, why: "Water is the most important supply — taps may stop working." },
  { id: "meds", name: "Essential medicines", icon: Pill, essential: true, why: "Regular medicines can be hard to get after a disaster." },
  { id: "torch", name: "Flashlight", icon: Flashlight, essential: true, why: "Power often fails. A torch is safer than candles." },
  { id: "batteries", name: "Spare batteries", icon: BatteryFull, essential: true, why: "Keeps your torch and radio running." },
  { id: "firstaid", name: "First-aid kit", icon: Cross, essential: true, why: "For small cuts and injuries until help arrives." },
  { id: "docs", name: "ID & document copies", icon: FileText, essential: true, why: "Waterproofed copies help with identity, insurance and aid." },
  { id: "food", name: "Shelf-stable food", icon: Package, essential: true, why: "Ready-to-eat food that won't spoil for a few days." },
  { id: "charger", name: "Power bank & charger", icon: Plug, essential: true, why: "Stay reachable and receive official alerts." },
  { id: "whistle", name: "Whistle", icon: Megaphone, essential: true, why: "Signal for help without shouting yourself hoarse." },
  { id: "clothes", name: "Change of clothes", icon: Shirt, essential: true, why: "Dry clothes keep you warm and healthy." },
  { id: "cash", name: "Some cash", icon: Banknote, essential: true, why: "Card machines and ATMs may not work." },
  { id: "pet", name: "Pet food & leash", icon: PawPrint, essential: true, why: "The family dog is coming too — plan for its needs." },
  { id: "console", name: "Game console", icon: Gamepad2, essential: false, why: "Heavy and needs power. Not an essential." },
  { id: "tv", name: "Television", icon: Tv, essential: false, why: "Far too heavy; valuables can be replaced, people can't." },
  { id: "perfume", name: "Perfume bottles", icon: Sparkles, essential: false, why: "Takes space from things that keep you safe." },
  { id: "vase", name: "Glass vase", icon: Wine, essential: false, why: "Fragile and useless in an emergency." },
  { id: "books", name: "Stack of textbooks", icon: Library, essential: false, why: "Heavy. Save your back for the walk to safety." },
  { id: "cushion", name: "Sofa cushion", icon: Sofa, essential: false, why: "Bulky; a change of clothes is more useful." },
];

export const BAG_CAPACITY = 14;

/** Scoring: +1 per essential packed, −1 per non-essential, floored at 0. */
export function scoreBag(selected: string[]) {
  const essentials = KIT_ITEMS.filter((i) => i.essential);
  const good = selected.filter((id) => KIT_ITEMS.find((i) => i.id === id)?.essential).length;
  const bad = selected.length - good;
  return { score: Math.max(0, good - bad), max: essentials.length };
}

function Board({ onSubmit }: { onSubmit: (sel: string[]) => void }) {
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (id: string) =>
    setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length >= BAG_CAPACITY ? s : [...s, id]));
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div>
        <Panel className="mb-4 !p-4 text-sm">
          <strong>Scenario:</strong> A flood warning advises your family (two adults, a grandparent who takes daily medicine, and a dog) to move to the hill shelter within the hour.
        </Panel>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {KIT_ITEMS.map((it) => {
            const on = sel.includes(it.id);
            const Icon = it.icon;
            return (
              <li key={it.id}>
                <button
                  onClick={() => toggle(it.id)}
                  aria-pressed={on}
                  className={`flex h-full w-full flex-col items-center gap-2 rounded-2xl border-2 p-4 text-center font-semibold transition hover:-translate-y-0.5 ${on ? "border-primary bg-accent" : "border-border bg-card"}`}
                >
                  <span className={`grid size-12 place-items-center rounded-full ${on ? "bg-primary text-primary-foreground" : "bg-muted"}`}><Icon className="size-6" /></span>
                  <span className="text-sm">{it.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <aside className="parchment sticky top-20 h-fit p-5">
        <div className="flex items-center gap-2"><Backpack className="size-6 text-primary" /><h3 className="text-xl font-bold">Your bag</h3></div>
        <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">{sel.length} / {BAG_CAPACITY} slots used</p>
        <div className="mt-3 grid grid-cols-7 gap-1.5">
          {Array.from({ length: BAG_CAPACITY }, (_, i) => {
            const it = KIT_ITEMS.find((k) => k.id === sel[i]);
            const Icon = it?.icon;
            return <span key={i} className="grid aspect-square place-items-center rounded-lg border border-dashed border-parchment-edge bg-background/50">{Icon && <Icon className="size-4 text-primary" />}</span>;
          })}
        </div>
        <Button variant="sign" className="mt-5 w-full" disabled={sel.length === 0} onClick={() => onSubmit(sel)}>Check my bag</Button>
        <Button variant="ghost" className="mt-2 w-full" onClick={() => setSel([])} disabled={!sel.length}>Empty bag</Button>
      </aside>
    </div>
  );
}

export default function PackBag() {
  return (
    <GameShell
      id="pack-bag"
      title="Pack the Perfect Bag"
      objective="Pack an emergency go-bag with the essentials your family needs."
      instructions={["Read the scenario.", "Tap items to add or remove them from your bag (14 slots).", "Press “Check my bag” to see what you got right and what's missing."]}
      pass={0.8}
    >
      {({ finish }) => (
        <Board
          onSubmit={(sel) => {
            const { score, max } = scoreBag(sel);
            const fb: FeedbackItem[] = [];
            KIT_ITEMS.forEach((it) => {
              const packed = sel.includes(it.id);
              if (it.essential && packed) fb.push({ ok: true, text: `${it.name}: ${it.why}` });
              if (it.essential && !packed) fb.push({ ok: false, text: `Missing ${it.name.toLowerCase()} — ${it.why}` });
              if (!it.essential && packed) fb.push({ ok: false, text: `${it.name}: ${it.why}` });
            });
            fb.sort((a, b) => Number(a.ok) - Number(b.ok));
            finish(score, max, fb);
          }}
        />
      )}
    </GameShell>
  );
}
