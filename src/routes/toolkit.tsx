import { createFileRoute } from "@tanstack/react-router";
import { Printer, Download } from "lucide-react";
import { PageHeader, Panel } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGame, type FamilyPlan } from "@/store/game";

export const Route = createFileRoute("/toolkit")({
  head: () => ({
    meta: [
      { title: "Emergency Toolkit — Ready, Set, Rescue!" },
      { name: "description", content: "A printable emergency kit checklist and a family emergency plan saved only on your device." },
      { property: "og:title", content: "Emergency Toolkit" },
      { property: "og:description", content: "Build your kit checklist and family emergency plan." },
    ],
  }),
  component: Toolkit,
});

export const KIT_GROUPS: { name: string; items: string[] }[] = [
  { name: "Household essentials", items: ["Drinking water (3–4 L per person per day, for 3 days)", "Ready-to-eat food", "Flashlight", "Spare batteries", "Battery or wind-up radio", "First-aid kit", "Whistle", "Power bank", "Some cash", "Copies of ID & documents in a waterproof bag"] },
  { name: "Personal supplies", items: ["Essential medicines (1 week)", "Glasses / hearing aids / mobility aids", "Change of clothes", "Hygiene items & sanitary supplies", "Baby supplies if needed", "Pet food, leash & records", "Emergency contact card"] },
];

const PLAN_FIELDS: { key: keyof FamilyPlan; label: string; hint: string }[] = [
  { key: "meetingPoint", label: "Meeting point", hint: "e.g. The temple gate on Main Road; backup: school playground" },
  { key: "contacts", label: "Emergency contact notes", hint: "Who to call; an out-of-town contact everyone can message" },
  { key: "communication", label: "Communication plan", hint: "How we'll reach each other if phones are busy" },
  { key: "responsibilities", label: "Household responsibilities", hint: "Who grabs the go-bag, who helps grandparents, who switches off the mains" },
  { key: "importantItems", label: "Important items", hint: "Medicines, documents, chargers" },
  { key: "accessibility", label: "Accessibility considerations", hint: "Mobility, hearing, vision or medical needs" },
  { key: "pets", label: "Pet considerations", hint: "Carrier, food, pet-friendly shelters" },
];

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  const a = document.createElement("a");
  a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
}

function Toolkit() {
  const { kit, plan, set } = useGame();
  const all = KIT_GROUPS.flatMap((g) => g.items);
  const done = all.filter((i) => kit[i]).length;

  return (
    <>
      <div className="no-print"><PageHeader eyebrow="Practical Toolkit" title="Get Ready at Home">Everything stays on this device. Nothing is sent anywhere.</PageHeader></div>
      <div className="relative z-10 mx-auto -mt-8 max-w-4xl px-4 pb-16 print:mt-0">
        <Tabs defaultValue="kit">
          <TabsList className="no-print mb-4 h-auto w-full bg-muted p-1">
            <TabsTrigger value="kit" className="flex-1 py-2 font-bold">Emergency Kit Checklist</TabsTrigger>
            <TabsTrigger value="plan" className="flex-1 py-2 font-bold">Family Emergency Plan</TabsTrigger>
          </TabsList>
          <TabsContent value="kit">
            <Panel>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold">My emergency kit</h2>
                <div className="no-print flex gap-2">
                  <Button variant="parchment" size="sm" onClick={() => window.print()}><Printer /> Print</Button>
                  <Button variant="parchment" size="sm" onClick={() => download("emergency-kit.txt", KIT_GROUPS.map((g) => `${g.name}\n${g.items.map((i) => `[${kit[i] ? "x" : " "}] ${i}`).join("\n")}`).join("\n\n"))}><Download /> Download</Button>
                </div>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={done} aria-valuemax={all.length} aria-label="Kit progress">
                <div className="h-full bg-primary transition-all" style={{ width: `${(done / all.length) * 100}%` }} />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{done} of {all.length} ready</p>
              {KIT_GROUPS.map((g) => (
                <fieldset key={g.name} className="mt-5">
                  <legend className="font-display text-lg font-bold">{g.name}</legend>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {g.items.map((i) => (
                      <li key={i}>
                        <label className="flex cursor-pointer items-start gap-2 rounded-xl p-2 hover:bg-background/60">
                          <Checkbox checked={!!kit[i]} onCheckedChange={(c) => set({ kit: { ...kit, [i]: !!c } })} className="mt-0.5" />
                          <span className={kit[i] ? "line-through opacity-70" : ""}>{i}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </fieldset>
              ))}
              <Button variant="ghost" size="sm" className="no-print mt-4" onClick={() => set({ kit: {} })}>Clear checklist</Button>
            </Panel>
          </TabsContent>
          <TabsContent value="plan">
            <Panel>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold">Our family emergency plan</h2>
                <div className="no-print flex gap-2">
                  <Button variant="parchment" size="sm" onClick={() => window.print()}><Printer /> Print</Button>
                  <Button variant="parchment" size="sm" onClick={() => download("family-plan.txt", PLAN_FIELDS.map((f) => `${f.label}:\n${plan[f.key] || "-"}`).join("\n\n"))}><Download /> Download</Button>
                </div>
              </div>
              <p className="no-print mt-1 text-sm text-muted-foreground">Saved automatically on this device only.</p>
              <div className="mt-4 grid gap-4">
                {PLAN_FIELDS.map((f) => (
                  <div key={f.key}>
                    <label htmlFor={f.key} className="font-bold">{f.label}</label>
                    <Textarea id={f.key} placeholder={f.hint} value={plan[f.key]} maxLength={600} onChange={(e) => set({ plan: { ...plan, [f.key]: e.target.value } })} className="mt-1 bg-background/70" />
                  </div>
                ))}
              </div>
            </Panel>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
