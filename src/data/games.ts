import type { GameId } from "@/store/game";

export interface GameMeta {
  id: GameId;
  title: string;
  location: string;
  blurb: string;
  skill: string;
  color: string;
}

export const GAMES: GameMeta[] = [
  { id: "pack-bag", title: "Pack the Perfect Bag", location: "Supply Cottage", blurb: "Fill a go-bag with real essentials for a family and their dog.", skill: "Emergency kits", color: "var(--butter)" },
  { id: "flood-escape", title: "Flood Escape", location: "River Crossing", blurb: "Plan a dry route to the hill shelter across two flooded maps.", skill: "Flood safety", color: "var(--water)" },
  { id: "find-exit", title: "Find the Exit", location: "Ember Forest", blurb: "Read floor plans, avoid hazards and choose safe meeting points.", skill: "Evacuation", color: "var(--peach)" },
  { id: "signal-rescue", title: "Signal Rescue", location: "Signal Tower", blurb: "Spot the real warning and practise a clear emergency call.", skill: "Communication", color: "var(--glow)" },
  { id: "neighbor-needs", title: "Neighbor Needs", location: "Community Garden", blurb: "Help residents with different needs safely and fairly.", skill: "Humanity", color: "var(--rose)" },
];
