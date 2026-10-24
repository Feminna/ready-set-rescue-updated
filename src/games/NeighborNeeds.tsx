import { useState } from "react";
import { Accessibility, Baby, Dog, Ear, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChoiceButton, GameShell, type FeedbackItem } from "@/components/game/GameShell";

interface Round {
  name: string;
  icon: LucideIcon;
  situation: string;
  options: { text: string; points: 0 | 1 | 2; why: string }[];
}

export const NEIGHBOR_ROUNDS: Round[] = [
  {
    name: "Mrs. Kamala, 78", icon: Accessibility,
    situation: "She uses a wheelchair and lives on the ground floor. Officials have asked her street to move to the shelter.",
    options: [
      { text: "Ask what help she wants, and arrange accessible transport through the volunteer desk", points: 2, why: "Respecting her choices and arranging accessible transport is safe and dignified." },
      { text: "Lift her out of the chair and carry her yourself", points: 0, why: "Untrained lifting can injure both of you. Ask first and get proper help." },
      { text: "Tell her to wait until the water arrives", points: 0, why: "Delaying evacuation puts her at serious risk." },
    ],
  },
  {
    name: "The Ravi family", icon: Baby,
    situation: "A young family with a newborn arrives at the relief camp. Supplies are limited and there's a queue.",
    options: [
      { text: "Make them wait at the very end like everyone else", points: 1, why: "Queues are fair, but people with urgent needs like infants may need priority." },
      { text: "Guide them to the priority desk for infant supplies, explaining to others why", points: 2, why: "Impartiality means helping according to need, with transparency." },
      { text: "Give them everything in the store", points: 0, why: "That leaves nothing for others in need. Fair means proportionate." },
    ],
  },
  {
    name: "Mr. Joseph and his dog Biscuit", icon: Dog,
    situation: "He refuses to evacuate because he won't leave his dog behind.",
    options: [
      { text: "Leave him — it's his choice", points: 0, why: "Many people stay behind for pets. Help find a solution instead." },
      { text: "Find out if the shelter accepts pets or has a pet area, and help with a leash and food", points: 2, why: "Including pets in plans helps owners evacuate safely." },
      { text: "Secretly take the dog away so he'll leave", points: 0, why: "This breaks trust and dignity." },
    ],
  },
  {
    name: "Lina", icon: Ear,
    situation: "Lina is Deaf and missed the loudspeaker announcement about evacuation.",
    options: [
      { text: "Shout the announcement louder", points: 0, why: "That doesn't help someone who is Deaf." },
      { text: "Share the official alert in writing or via text, and check she understands", points: 2, why: "Accessible formats make sure everyone gets warnings." },
      { text: "Wave and point at the hill", points: 1, why: "Well-meant, but unclear. Written official information is better." },
    ],
  },
];

function Play({ finish }: { finish: (s: number, m: number, f: FeedbackItem[]) => void }) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [acc, setAcc] = useState<{ score: number; fb: FeedbackItem[] }>({ score: 0, fb: [] });
  const r = NEIGHBOR_ROUNDS[i];
  const Icon = r.icon;

  const next = () => {
    if (pick === null) return;
    const o = r.options[pick];
    const score = acc.score + o.points;
    const fb = [...acc.fb, { ok: o.points === 2, text: `${r.name}: ${o.why}` }];
    if (i + 1 < NEIGHBOR_ROUNDS.length) {
      setAcc({ score, fb }); setI(i + 1); setPick(null); setRevealed(false);
    } else finish(score, NEIGHBOR_ROUNDS.length * 2, fb);
  };

  return (
    <div className="parchment p-5 md:p-7">
      <p className="text-sm font-bold text-muted-foreground">Neighbor {i + 1} of {NEIGHBOR_ROUNDS.length}</p>
      <div className="mt-3 flex items-start gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-full bg-rose"><Icon className="size-8 text-wood-dark" /></span>
        <div><h3 className="text-2xl font-bold">{r.name}</h3><p className="mt-1">{r.situation}</p></div>
      </div>
      <div className="mt-5 grid gap-3">
        {r.options.map((o, idx) => (
          <ChoiceButton key={idx} selected={pick === idx} onClick={() => !revealed && setPick(idx)}
            state={revealed ? (o.points === 2 ? "right" : pick === idx ? "wrong" : undefined) : undefined}>
            {o.text}
            {revealed && (pick === idx || o.points === 2) && <span className="mt-1 block text-sm font-normal">{o.why}</span>}
          </ChoiceButton>
        ))}
      </div>
      <div className="mt-5">
        {!revealed ? <Button variant="sign" disabled={pick === null} onClick={() => setRevealed(true)}>Help</Button>
          : <Button variant="sign" onClick={next}>{i + 1 < NEIGHBOR_ROUNDS.length ? "Next neighbor" : "See results"}</Button>}
      </div>
    </div>
  );
}

export default function NeighborNeeds() {
  return (
    <GameShell id="neighbor-needs" title="Neighbor Needs" objective="Help four neighbors in safe, fair and compassionate ways."
      instructions={["Read each neighbor's situation.", "Choose how to help, then see why it works (or doesn't).", "Score 6 of 8 to complete the mission."]}
      pass={0.75}>
      {({ finish }) => <Play finish={finish} />}
    </GameShell>
  );
}
