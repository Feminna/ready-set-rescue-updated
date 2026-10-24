import type { GameState } from "@/store/game";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  hint: string;
  color: string;
  check: (s: GameState) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-steps",
    title: "First Steps",
    description: "You visited your first place in Kindred Valley.",
    hint: "Visit any location in the village.",
    color: "var(--sage)",
    check: (s) => s.visited.length >= 1,
  },
  {
    id: "prepared-traveler",
    title: "Prepared Traveler",
    description: "You packed a complete emergency bag.",
    hint: "Pass Pack the Perfect Bag.",
    color: "var(--butter)",
    check: (s) => !!s.games["pack-bag"]?.passed,
  },
  {
    id: "storm-scholar",
    title: "Storm Scholar",
    description: "You found a safe flood route and read the flood and cyclone lessons.",
    hint: "Pass Flood Escape and study the Floods and Cyclones lessons in the Academy.",
    color: "var(--water)",
    check: (s) =>
      !!s.games["flood-escape"]?.passed && s.lessonsLearned.includes("floods") && s.lessonsLearned.includes("cyclones"),
  },
  {
    id: "safety-detective",
    title: "Safety Detective",
    description: "You spotted safer exits in every house scenario.",
    hint: "Pass Find the Exit.",
    color: "var(--peach)",
    check: (s) => !!s.games["find-exit"]?.passed,
  },
  {
    id: "signal-keeper",
    title: "Signal Keeper",
    description: "You verified a warning and practised a clear emergency call.",
    hint: "Pass Signal Rescue.",
    color: "var(--glow)",
    check: (s) => !!s.games["signal-rescue"]?.passed,
  },
  {
    id: "kind-neighbor",
    title: "Kind Neighbor",
    description: "You helped neighbors fairly and completed three acts of kindness.",
    hint: "Pass Neighbor Needs and tick three Acts of Kindness on the Community page.",
    color: "var(--rose)",
    check: (s) => !!s.games["neighbor-needs"]?.passed && Object.values(s.kindness).filter(Boolean).length >= 3,
  },
  {
    id: "village-guardian",
    title: "Village Guardian",
    description: "You passed the final Guardian Challenge.",
    hint: "Pass the Guardian Challenge in the Town Square.",
    color: "var(--forest)",
    check: (s) => s.guardian.passed,
  },
];
