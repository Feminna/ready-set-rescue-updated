import { useState } from "react";
import { Phone, Radio, MessageSquareWarning } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChoiceButton, GameShell, type FeedbackItem } from "@/components/game/GameShell";
import { SimLabel } from "@/components/layout/PageHeader";

const MESSAGES = [
  { id: "a", from: "Unknown forward", text: "URGENT!!! Dam broken, whole city will drown in 10 min!!! Share to everyone!!!", credible: false, why: "No source, all caps, pressure to share — classic signs of a rumour." },
  { id: "b", from: "Kindred District Disaster Management Authority (fictional)", text: "Flood alert: Residents of low-lying wards should move to designated shelters by 9 pm. Updates on our official website.", credible: true, why: "Named official authority, calm specific instructions, and a way to verify." },
  { id: "c", from: "@weatherfan99", text: "My uncle says a cyclone is coming tomorrow, maybe? Stock up!", credible: false, why: "Personal hearsay is not a verified warning." },
];

export const ACTIONS = [
  { id: "verify", text: "Check the official website or SACHET app", good: true },
  { id: "family", text: "Tell family members the official instructions", good: true },
  { id: "charge", text: "Charge your phone and keep calls short", good: true },
  { id: "forward", text: "Forward every alert you receive to all groups", good: false },
  { id: "flood-lines", text: "Call emergency lines to ask about the weather", good: false },
  { id: "edit", text: "Add scary details to make people take it seriously", good: false },
];

export const CALL_DETAILS = [
  { id: "loc", text: "Exact location / landmark", good: true },
  { id: "what", text: "What happened", good: true },
  { id: "hurt", text: "How many people, any injuries", good: true },
  { id: "hazard", text: "Hazards nearby (water, wires, fire)", good: true },
  { id: "callback", text: "Your name and callback number", good: true },
  { id: "rumour", text: "A rumour you heard online", good: false },
  { id: "story", text: "Your whole day's backstory", good: false },
  { id: "color", text: "Your favourite colour", good: false },
];

/** Stage 2 & 3 scoring: correct picks minus wrong picks, floored at 0. */
export function scoreSelection(selected: string[], list: { id: string; good: boolean }[]) {
  const good = selected.filter((id) => list.find((x) => x.id === id)?.good).length;
  return Math.max(0, good - (selected.length - good));
}

function Picker({ list, sel, setSel }: { list: { id: string; text: string }[]; sel: string[]; setSel: (s: string[]) => void }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {list.map((a) => (
        <ChoiceButton key={a.id} selected={sel.includes(a.id)} onClick={() => setSel(sel.includes(a.id) ? sel.filter((x) => x !== a.id) : [...sel, a.id])}>
          {a.text}
        </ChoiceButton>
      ))}
    </div>
  );
}

function Play({ finish }: { finish: (s: number, m: number, f: FeedbackItem[]) => void }) {
  const [stage, setStage] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const [acts, setActs] = useState<string[]>([]);
  const [call, setCall] = useState<string[]>([]);

  const submit = () => {
    const m = MESSAGES.find((x) => x.id === msg)!;
    const s1 = m.credible ? 1 : 0;
    const s2 = scoreSelection(acts, ACTIONS);
    const s3 = scoreSelection(call, CALL_DETAILS);
    const fb: FeedbackItem[] = [
      { ok: m.credible, text: `Stage 1: ${m.credible ? "Correct!" : "Not quite."} ${m.credible ? m.why : `${m.why} The credible message was the one from the named district authority.`}` },
      ...ACTIONS.filter((a) => a.good !== acts.includes(a.id)).map((a) => ({ ok: false, text: a.good ? `Stage 2: You missed “${a.text}”.` : `Stage 2: “${a.text}” spreads confusion or blocks lines.` })),
      { ok: s2 === 3, text: `Stage 2 score: ${s2}/3 responsible actions.` },
      ...CALL_DETAILS.filter((a) => a.good !== call.includes(a.id)).map((a) => ({ ok: false, text: a.good ? `Stage 3: Responders need “${a.text}”.` : `Stage 3: “${a.text}” wastes precious call time.` })),
      { ok: s3 === 5, text: `Stage 3 score: ${s3}/5 essential call details.` },
    ];
    finish(s1 + s2 + s3, 9, fb);
  };

  return (
    <div className="parchment p-5 md:p-7">
      <ol className="mb-6 flex gap-2" aria-label="Stages">
        {["Verify", "Respond", "Call"].map((s, i) => (
          <li key={s} className={`flex-1 rounded-full py-1.5 text-center text-sm font-bold ${i <= stage ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{i + 1}. {s}</li>
        ))}
      </ol>
      {stage === 0 && (
        <section>
          <h3 className="flex items-center gap-2 text-xl font-bold"><MessageSquareWarning className="text-primary" /> Which warning is credible?</h3>
          <div className="mt-4 grid gap-3">
            {MESSAGES.map((m) => (
              <ChoiceButton key={m.id} selected={msg === m.id} onClick={() => setMsg(m.id)}>
                <SimLabel>Fictional message</SimLabel>
                <span className="mt-1 block text-xs uppercase text-muted-foreground">{m.from}</span>
                <span className="mt-1 block font-normal">{m.text}</span>
              </ChoiceButton>
            ))}
          </div>
          <Button variant="sign" className="mt-5" disabled={!msg} onClick={() => setStage(1)}>Next</Button>
        </section>
      )}
      {stage === 1 && (
        <section>
          <h3 className="flex items-center gap-2 text-xl font-bold"><Radio className="text-primary" /> Choose all responsible actions</h3>
          <div className="mt-4"><Picker list={ACTIONS} sel={acts} setSel={setActs} /></div>
          <Button variant="sign" className="mt-5" disabled={!acts.length} onClick={() => setStage(2)}>Next</Button>
        </section>
      )}
      {stage === 2 && (
        <section>
          <h3 className="flex items-center gap-2 text-xl font-bold"><Phone className="text-primary" /> Practise an emergency call</h3>
          <p className="mt-1 text-sm"><SimLabel>Practice only — do not call</SimLabel> A tree has fallen on a power line outside your house and a neighbour has a cut arm. Which details do you give the operator?</p>
          <div className="mt-4"><Picker list={CALL_DETAILS} sel={call} setSel={setCall} /></div>
          <Button variant="sign" className="mt-5" disabled={!call.length} onClick={submit}>Finish call</Button>
        </section>
      )}
    </div>
  );
}

export default function SignalRescue() {
  return (
    <GameShell id="signal-rescue" title="Signal Rescue" objective="Verify a warning, communicate responsibly, and practise a clear emergency call."
      instructions={["Stage 1: pick the credible official warning.", "Stage 2: select every responsible action (wrong picks cost points).", "Stage 3: choose the details an emergency operator needs."]}
      pass={0.75}>
      {({ finish }) => <Play finish={finish} />}
    </GameShell>
  );
}
