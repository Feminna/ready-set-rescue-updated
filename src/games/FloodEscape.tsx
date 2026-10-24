import { useState } from "react";
import { Home, Mountain, TreePine, Waves, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GameShell, type FeedbackItem } from "@/components/game/GameShell";
import { FLOOD_MAPS, adjacent, find, shortestSafe, validateRoute, type Pos, type Tile } from "./floodLogic";

const TILE_STYLE: Record<Tile, string> = {
  G: "bg-hill-mid",
  R: "bg-path",
  F: "bg-water",
  X: "bg-hill-near",
  H: "bg-peach",
  S: "bg-butter",
};
const TILE_LABEL: Record<Tile, string> = { G: "grass", R: "road", F: "flooded", X: "blocked", H: "your home", S: "safe shelter" };

function MapRound({ index, onDone }: { index: number; onDone: (path: Pos[]) => void }) {
  const map = FLOOD_MAPS[index];
  const start = find(map.grid, "H");
  const [path, setPath] = useState<Pos[]>([start]);
  const last = path[path.length - 1];
  const inPath = (r: number, c: number) => path.findIndex((p) => p[0] === r && p[1] === c);

  const click = (r: number, c: number) => {
    const t = map.grid[r][c];
    const idx = inPath(r, c);
    if (idx >= 0) return setPath(path.slice(0, idx + 1)); // rewind
    if (t === "X" || !adjacent(last, [r, c])) return;
    setPath([...path, [r, c]]);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
      <div>
        <p className="mb-3 font-semibold">Map {index + 1} of {FLOOD_MAPS.length}: {map.name}</p>
        <div role="grid" aria-label="Flood map" className="grid gap-1 rounded-2xl bg-wood p-2" style={{ gridTemplateColumns: `repeat(${map.grid[0].length}, minmax(0,1fr))` }}>
          {map.grid.map((row, r) =>
            row.map((t, c) => {
              const step = inPath(r, c);
              const next = step < 0 && t !== "X" && adjacent(last, [r, c]);
              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => click(r, c)}
                  aria-label={`Row ${r + 1} column ${c + 1}, ${TILE_LABEL[t]}${step >= 0 ? `, step ${step + 1}` : ""}${next ? ", can move here" : ""}`}
                  className={`relative grid aspect-square place-items-center rounded-lg ${TILE_STYLE[t]} ${next ? "ring-2 ring-primary ring-offset-1 ring-offset-wood" : ""}`}
                >
                  {t === "F" && <Waves className="size-5 text-background/80 anim-bob" />}
                  {t === "X" && <TreePine className="size-6 text-forest" />}
                  {t === "H" && <Home className="size-6 text-wood-dark" />}
                  {t === "S" && <Mountain className="size-6 text-wood-dark" />}
                  {step >= 0 && t !== "H" && (
                    <span className="absolute grid size-7 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{step}</span>
                  )}
                </button>
              );
            }),
          )}
        </div>
      </div>
      <aside className="parchment h-fit p-5 text-sm">
        <h3 className="text-lg font-bold">Plan the route</h3>
        <p className="mt-1 text-muted-foreground">Tap neighbouring tiles from your home to the hill shelter. Tap an earlier step to rewind.</p>
        <ul className="mt-3 space-y-1">
          <li className="flex items-center gap-2"><span className="size-4 rounded bg-path" /> Road</li>
          <li className="flex items-center gap-2"><span className="size-4 rounded bg-hill-mid" /> Grass</li>
          <li className="flex items-center gap-2"><span className="size-4 rounded bg-water" /> Floodwater</li>
          <li className="flex items-center gap-2"><span className="size-4 rounded bg-hill-near" /> Trees (blocked)</li>
        </ul>
        <p className="mt-3" aria-live="polite">Steps: {path.length - 1}</p>
        <div className="mt-4 grid gap-2">
          <Button variant="sign" onClick={() => onDone(path)} disabled={path.length < 2}>Submit route</Button>
          <Button variant="ghost" onClick={() => setPath(path.length > 1 ? path.slice(0, -1) : path)}><Undo2 /> Undo step</Button>
        </div>
      </aside>
    </div>
  );
}

function Play({ finish }: { finish: (s: number, m: number, f: FeedbackItem[]) => void }) {
  const [i, setI] = useState(0);
  const [fb, setFb] = useState<FeedbackItem[]>([]);
  const [score, setScore] = useState(0);

  const done = (path: Pos[]) => {
    const map = FLOOD_MAPS[i];
    const v = validateRoute(map.grid, path);
    const best = shortestSafe(map.grid);
    let item: FeedbackItem;
    if (v.safe) item = { ok: true, text: `${map.name}: Safe route! You avoided all floodwater in ${path.length - 1} steps${path.length === best ? " — the shortest safe way." : ` (shortest safe route is ${best - 1}).`}` };
    else if (v.floodSteps > 0) item = { ok: false, text: `${map.name}: Your route crossed ${v.floodSteps} flooded tile(s). Even shallow moving water can sweep you off your feet — find a dry route.` };
    else item = { ok: false, text: `${map.name}: The route didn't reach the shelter. Keep going until you reach the hill.` };
    const nextScore = score + (v.safe ? 1 : 0);
    const nextFb = [...fb, item];
    if (i + 1 < FLOOD_MAPS.length) {
      setScore(nextScore);
      setFb(nextFb);
      setI(i + 1);
    } else finish(nextScore, FLOOD_MAPS.length, nextFb);
  };

  return <MapRound key={i} index={i} onDone={done} />;
}

export default function FloodEscape() {
  return (
    <GameShell
      id="flood-escape"
      title="Flood Escape"
      objective="Guide your family from home to the hill shelter without entering floodwater."
      instructions={["Tap tiles next to your current position to build a route.", "Trees block the way; floodwater is never safe.", "Complete both maps safely to finish the mission."]}
      pass={1}
    >
      {({ finish }) => <Play finish={finish} />}
    </GameShell>
  );
}
