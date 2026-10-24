import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Panel } from "@/components/layout/PageHeader";
import { Input } from "@/components/ui/input";
import { useGame } from "@/store/game";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the Project — Ready, Set, Rescue!" },
      { name: "description", content: "A student project for the SSN Youth Red Cross October 2026 theme challenge: From Preparedness to Humanity." },
      { property: "og:title", content: "About Ready, Set, Rescue!" },
      { property: "og:description", content: "An interactive humanitarian preparedness adventure by Feminna G., SSN College of Engineering." },
    ],
  }),
  component: About,
});

function About() {
  const { digitalId, set } = useGame();
  const rows: [string, React.ReactNode][] = [
    ["Created for", "SSN Youth Red Cross — October 2026 Monthly Theme-Based Challenge"],
    ["Theme", "From Preparedness to Humanity – Building Resilient Communities"],
    ["College", "Sri Sivasubramaniya Nadar College of Engineering"],
    ["Department", "Computer Science and Engineering"],
    ["Student", "Feminna G."],
    ["Digital ID", <Input key="id" aria-label="Digital ID" placeholder="Enter your Digital ID" value={digitalId} maxLength={40} onChange={(e) => set({ digitalId: e.target.value })} className="max-w-xs bg-background/70" />],
  ];
  return (
    <>
      <PageHeader eyebrow="About" title="Ready, Set, Rescue!">An Interactive Humanitarian Preparedness Adventure</PageHeader>
      <div className="mx-auto -mt-8 max-w-3xl space-y-6 px-4 pb-16">
        <Panel>
          <dl className="divide-y divide-border">
            {rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-3 sm:grid-cols-[160px_1fr] sm:items-center">
                <dt className="text-sm font-bold uppercase tracking-wider text-muted-foreground">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <Panel>
          <h2 className="text-2xl font-bold">About this project</h2>
          <p className="mt-2">Kindred Valley turns preparedness into play: a cozy village where every game, story and lesson connects readiness with compassion — because resilient communities are built by people who look out for one another.</p>
          <p className="mt-3 text-sm text-muted-foreground">This is an independent student creation and is not officially endorsed by the Indian Red Cross Society, SSN, NDMA or any authority. It is for awareness and practice only — not real-time emergency management. All scenarios are fictional. Progress is stored only in your browser; no accounts or personal data are collected.</p>
        </Panel>
      </div>
    </>
  );
}
