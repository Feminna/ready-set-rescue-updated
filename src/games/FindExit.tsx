import { useState } from "react";
import { Flame, DoorOpen, MapPin, CloudFog, Ban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GameShell, type FeedbackItem } from "@/components/game/GameShell";

interface Option { id: string; label: string; x: number; y: number; safe: boolean; why: string }
interface Scenario {
  title: string;
  story: string;
  rooms: { x: number; y: number; w: number; h: number; name: string }[];
  hazards: { x: number; y: number; kind: "fire" | "smoke" | "blocked" }[];
  you: { x: number; y: number };
  exits: Option[];
  meeting: Option[];
}

export const EXIT_SCENARIOS: Scenario[] = [
  {
    title: "Kitchen fire at night",
    story: "The smoke alarm wakes you. Smoke is coming from the kitchen. You're in the bedroom.",
    rooms: [
      { x: 2, y: 2, w: 46, h: 46, name: "Kitchen" },
      { x: 52, y: 2, w: 46, h: 46, name: "Bedroom" },
      { x: 2, y: 52, w: 46, h: 46, name: "Living room" },
      { x: 52, y: 52, w: 46, h: 46, name: "Hall" },
    ],
    hazards: [{ x: 25, y: 25, kind: "fire" }, { x: 25, y: 75, kind: "smoke" }],
    you: { x: 75, y: 25 },
    exits: [
      { id: "front", label: "Front door via living room", x: 2, y: 75, safe: false, why: "This passes through the smoke-filled living room next to the fire." },
      { id: "back", label: "Back door via hall", x: 98, y: 75, safe: true, why: "The hall route moves away from the fire and smoke. Stay low as you go." },
      { id: "kitchen", label: "Kitchen side door", x: 25, y: 2, safe: false, why: "Never move toward the fire." },
    ],
    meeting: [
      { id: "tree", label: "The big neem tree across the street", x: 85, y: 110, safe: true, why: "A fixed spot away from the house lets everyone be counted." },
      { id: "car", label: "Inside the car in the garage", x: 15, y: 110, safe: false, why: "Garages attached to homes can fill with smoke or catch fire." },
    ],
  },
  {
    title: "Earthquake damage at school",
    story: "After the shaking stops, the teacher says to evacuate. The main corridor has fallen ceiling panels.",
    rooms: [
      { x: 2, y: 2, w: 96, h: 30, name: "Main corridor" },
      { x: 2, y: 36, w: 46, h: 62, name: "Classroom" },
      { x: 52, y: 36, w: 46, h: 62, name: "Library" },
    ],
    hazards: [{ x: 50, y: 17, kind: "blocked" }],
    you: { x: 25, y: 67 },
    exits: [
      { id: "corridor", label: "Main corridor to front gate", x: 98, y: 17, safe: false, why: "Debris blocks the corridor and more could fall." },
      { id: "side", label: "Classroom side exit to the field", x: 2, y: 80, safe: true, why: "A clear exit away from damaged areas, used calmly in a line." },
      { id: "lift", label: "Lift in the library", x: 75, y: 98, safe: false, why: "Never use lifts after an earthquake — power and cables may be damaged." },
    ],
    meeting: [
      { id: "field", label: "Open playground, away from buildings", x: 20, y: 110, safe: true, why: "Open space protects from falling glass, walls and wires." },
      { id: "wall", label: "Next to the tall boundary wall", x: 80, y: 110, safe: false, why: "Walls can collapse during aftershocks." },
    ],
  },
];

const HazardIcon = { fire: Flame, smoke: CloudFog, blocked: Ban };

function Plan({ sc, onDone }: { sc: Scenario; onDone: (exit: Option, meet: Option) => void }) {
  const [exit, setExit] = useState<Option | null>(null);
  const [meet, setMeet] = useState<Option | null>(null);
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <div className="relative mx-auto aspect-[100/118] w-full max-w-lg">
        <svg viewBox="0 0 100 118" className="absolute inset-0 h-full w-full" aria-hidden>
          <rect x="0" y="0" width="100" height="100" fill="var(--wood)" rx="2" />
          {sc.rooms.map((r) => (
            <g key={r.name}>
              <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="var(--parchment)" rx="1.5" />
              <text x={r.x + 2} y={r.y + 6} fontSize="4" fill="var(--muted-foreground)" fontWeight="700">{r.name}</text>
            </g>
          ))}
          <rect x="0" y="104" width="100" height="14" fill="var(--hill-mid)" rx="2" />
        </svg>
        {sc.hazards.map((h, i) => {
          const I = HazardIcon[h.kind];
          return <span key={i} className="absolute -translate-x-1/2 -translate-y-1/2 text-destructive" style={{ left: `${h.x}%`, top: `${(h.y / 118) * 100}%` }} aria-label={h.kind}><I className="size-8 anim-bob" /></span>;
        })}
        <span className="absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground" style={{ left: `${sc.you.x}%`, top: `${(sc.you.y / 118) * 100}%` }}>You</span>
        {sc.exits.map((o) => (
          <button key={o.id} onClick={() => setExit(o)} aria-pressed={exit?.id === o.id} aria-label={`Exit: ${o.label}`}
            className={`absolute grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 ${exit?.id === o.id ? "border-primary bg-accent" : "border-wood-dark bg-card"}`}
            style={{ left: `${o.x}%`, top: `${(o.y / 118) * 100}%` }}>
            <DoorOpen className="size-5" />
          </button>
        ))}
        {sc.meeting.map((o) => (
          <button key={o.id} onClick={() => setMeet(o)} aria-pressed={meet?.id === o.id} aria-label={`Meeting point: ${o.label}`}
            className={`absolute grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 ${meet?.id === o.id ? "border-primary bg-accent" : "border-wood-dark bg-card"}`}
            style={{ left: `${o.x}%`, top: `${(o.y / 118) * 100}%` }}>
            <MapPin className="size-5" />
          </button>
        ))}
      </div>
      <aside className="parchment h-fit space-y-4 p-5 text-sm">
        <div><h3 className="text-lg font-bold">{sc.title}</h3><p className="mt-1">{sc.story}</p></div>
        <fieldset>
          <legend className="font-bold">1. Choose an exit</legend>
          <div className="mt-2 grid gap-2">
            {sc.exits.map((o) => <label key={o.id} className="flex cursor-pointer gap-2"><input type="radio" name="exit" checked={exit?.id === o.id} onChange={() => setExit(o)} />{o.label}</label>)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-bold">2. Choose a meeting point</legend>
          <div className="mt-2 grid gap-2">
            {sc.meeting.map((o) => <label key={o.id} className="flex cursor-pointer gap-2"><input type="radio" name="meet" checked={meet?.id === o.id} onChange={() => setMeet(o)} />{o.label}</label>)}
          </div>
        </fieldset>
        <Button variant="sign" className="w-full" disabled={!exit || !meet} onClick={() => exit && meet && onDone(exit, meet)}>Confirm plan</Button>
      </aside>
    </div>
  );
}

function Play({ finish }: { finish: (s: number, m: number, f: FeedbackItem[]) => void }) {
  const [i, setI] = useState(0);
  const [acc, setAcc] = useState<{ score: number; fb: FeedbackItem[] }>({ score: 0, fb: [] });
  const done = (exit: Option, meet: Option) => {
    const score = acc.score + Number(exit.safe) + Number(meet.safe);
    const fb = [...acc.fb, { ok: exit.safe, text: `${EXIT_SCENARIOS[i].title} — exit: ${exit.why}` }, { ok: meet.safe, text: `Meeting point: ${meet.why}` }];
    if (i + 1 < EXIT_SCENARIOS.length) { setAcc({ score, fb }); setI(i + 1); }
    else finish(score, EXIT_SCENARIOS.length * 2, fb);
  };
  return <Plan key={i} sc={EXIT_SCENARIOS[i]} onDone={done} />;
}

export default function FindExit() {
  return (
    <GameShell id="find-exit" title="Find the Exit" objective="Pick the safest way out and a safe meeting point in each building."
      instructions={["Study the floor plan — notice fire, smoke and blocked areas.", "Tap a door (or use the list) to choose an exit.", "Pick a meeting point outside, then confirm."]}
      pass={0.75}>
      {({ finish }) => <Play finish={finish} />}
    </GameShell>
  );
}
