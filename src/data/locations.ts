import type { GameId, GameState, StoryId } from "@/store/game";

export interface TalkActivity {
  npc: string;
  line: string;
  question: string;
  options: { text: string; correct: boolean; why: string }[];
}

export type LocationAction =
  | { kind: "game"; game: GameId }
  | { kind: "story"; story: StoryId }
  | { kind: "route"; to: "/academy" | "/guardian-challenge" | "/community" | "/toolkit" }
  | { kind: "talk" };

export interface VillageLocation {
  id: string;
  title: string;
  description: string;
  x: number;
  y: number;
  building: "cottage" | "station" | "tower" | "tent" | "library" | "garden" | "square" | "trees" | "bridge" | "cloud";
  action: LocationAction;
  talk: TalkActivity;
  isComplete: (s: GameState) => boolean;
  unlock?: { check: (s: GameState) => boolean; label: string };
}

const gameDone = (g: GameId) => (s: GameState) => !!s.games[g]?.passed;

export const LOCATIONS: VillageLocation[] = [
  {
    id: "supply-cottage",
    title: "Supply Cottage",
    description: "Theo keeps the village's emergency supplies neatly sorted here.",
    x: 170, y: 430, building: "cottage",
    action: { kind: "game", game: "pack-bag" },
    talk: {
      npc: "Theo",
      line: "A go-bag is a small promise to your future self. Pack it before you need it!",
      question: "How much drinking water is a sensible starting point per person per day?",
      options: [
        { text: "About one glass", correct: false, why: "Far too little — people need water to drink and for basic hygiene." },
        { text: "Around 3–4 litres", correct: true, why: "A common guideline is roughly 3–4 litres per person per day for drinking and basic needs." },
        { text: "No need, taps always work", correct: false, why: "Water supply can be disrupted during floods, storms and outages." },
      ],
    },
    isComplete: gameDone("pack-bag"),
  },
  {
    id: "rescue-station",
    title: "Rescue Station",
    description: "Asha trains volunteers to make calm, safe choices.",
    x: 340, y: 520, building: "station",
    action: { kind: "talk" },
    talk: {
      npc: "Asha",
      line: "Real helpers keep themselves safe first. A hurt helper can't help anyone.",
      question: "You see someone stuck in fast-moving floodwater. What should you do?",
      options: [
        { text: "Jump in and swim to them", correct: false, why: "Untrained rescues in moving water often create a second victim." },
        { text: "Call emergency services and guide them from a safe spot", correct: true, why: "Alert trained responders, keep sight of the person, and stay out of the water." },
        { text: "Film it for social media", correct: false, why: "Recording wastes precious time. Call for help instead." },
      ],
    },
    isComplete: (s) => s.locationTalks.includes("rescue-station"),
  },
  {
    id: "healing-house",
    title: "Healing House",
    description: "A cozy cottage where villagers learn first-aid awareness.",
    x: 520, y: 400, building: "cottage",
    action: { kind: "talk" },
    talk: {
      npc: "Elder Rowan",
      line: "First aid begins with noticing, staying calm, and calling for trained help.",
      question: "For a minor burn, what is a safe first step?",
      options: [
        { text: "Cool it under clean running water for several minutes", correct: true, why: "Cool running water is widely recommended for minor burns. Seek medical help for serious burns." },
        { text: "Put butter or toothpaste on it", correct: false, why: "These can trap heat and raise infection risk." },
        { text: "Pop any blisters", correct: false, why: "Blisters protect the skin underneath — leave them intact." },
      ],
    },
    isComplete: (s) => s.locationTalks.includes("healing-house"),
  },
  {
    id: "storm-valley",
    title: "Storm Valley",
    description: "Wind and rain sweep this low valley. Learn about floods and cyclones.",
    x: 820, y: 210, building: "cloud",
    action: { kind: "route", to: "/academy" },
    talk: {
      npc: "Mira",
      line: "When a cyclone warning comes, I tie down loose things and charge my phone early.",
      question: "During a cyclone, the wind suddenly goes calm. What does that probably mean?",
      options: [
        { text: "The storm is over — go outside", correct: false, why: "It may be the eye of the storm. Strong winds can return from the other side." },
        { text: "Stay sheltered until officials say it's safe", correct: true, why: "The calm can be the eye passing. Wait for official all-clear." },
      ],
    },
    isComplete: (s) => s.lessonsLearned.includes("floods") && s.lessonsLearned.includes("cyclones"),
  },
  {
    id: "ember-forest",
    title: "Ember Forest",
    description: "Tall pines where the village practises fire safety and escape plans.",
    x: 110, y: 200, building: "trees",
    action: { kind: "game", game: "find-exit" },
    talk: {
      npc: "Pip",
      line: "*Pip sniffs the air* Smoke means move low and move out!",
      question: "Smoke is filling a hallway. How should you move?",
      options: [
        { text: "Stand tall and run", correct: false, why: "Smoke rises; the cleaner air is near the floor." },
        { text: "Stay low and head for your planned exit", correct: true, why: "Crawling low helps you breathe cleaner air while you get out." },
      ],
    },
    isComplete: gameDone("find-exit"),
  },
  {
    id: "river-crossing",
    title: "River Crossing",
    description: "A small bridge over the river. Floodwater here is never a shortcut.",
    x: 640, y: 560, building: "bridge",
    action: { kind: "game", game: "flood-escape" },
    talk: {
      npc: "Theo",
      line: "Even shallow moving water can knock you off your feet.",
      question: "A road ahead is covered by water. What do you do?",
      options: [
        { text: "Drive or walk through slowly", correct: false, why: "Water depth and current are hard to judge, and roads may be washed away." },
        { text: "Turn around and find another route", correct: true, why: "Turn around, don't drown — always choose a route that avoids floodwater." },
      ],
    },
    isComplete: gameDone("flood-escape"),
  },
  {
    id: "signal-tower",
    title: "Signal Tower",
    description: "The tower that shares verified alerts with the whole valley.",
    x: 900, y: 420, building: "tower",
    action: { kind: "game", game: "signal-rescue" },
    talk: {
      npc: "Asha",
      line: "Before sharing a warning, ask: who sent it, and can I verify it?",
      question: "Which source is best for disaster warnings?",
      options: [
        { text: "A forwarded message with no source", correct: false, why: "Unverified forwards spread rumours and panic." },
        { text: "Official government or disaster management channels", correct: true, why: "Official channels such as NDMA and state authorities issue verified alerts." },
      ],
    },
    isComplete: gameDone("signal-rescue"),
  },
  {
    id: "safety-academy",
    title: "Safety Academy",
    description: "The village schoolhouse full of lessons and quick quizzes.",
    x: 470, y: 230, building: "library",
    action: { kind: "route", to: "/academy" },
    talk: {
      npc: "Elder Rowan",
      line: "Learning in calm days makes us steady on stormy ones.",
      question: "When is the best time to make a family emergency plan?",
      options: [
        { text: "Before any emergency happens", correct: true, why: "Planning ahead means everyone knows what to do." },
        { text: "Once the warning arrives", correct: false, why: "There may be very little time once a warning is issued." },
      ],
    },
    isComplete: (s) => s.lessonsLearned.length >= 5,
  },
  {
    id: "community-garden",
    title: "Community Garden",
    description: "Neighbors grow food together — and look out for one another.",
    x: 300, y: 300, building: "garden",
    action: { kind: "game", game: "neighbor-needs" },
    talk: {
      npc: "Asha",
      line: "Checking on a neighbour can be as simple as a phone call.",
      question: "Who might need extra help during an emergency?",
      options: [
        { text: "Only people who ask loudly", correct: false, why: "Many people who need help may not be able to ask." },
        { text: "Older adults, people with disabilities, families with infants, and pet owners", correct: true, why: "Inclusive preparedness means thinking about everyone's needs." },
      ],
    },
    isComplete: gameDone("neighbor-needs"),
  },
  {
    id: "relief-camp",
    title: "Relief Camp",
    description: "Tents where supplies are shared fairly with everyone who needs them.",
    x: 760, y: 470, building: "tent",
    action: { kind: "talk" },
    talk: {
      npc: "Theo",
      line: "Fair doesn't always mean the same. It means meeting real needs, without discrimination.",
      question: "Supplies are limited. How should a relief camp share them?",
      options: [
        { text: "First come, first served, no exceptions", correct: false, why: "People who can't move quickly would miss out." },
        { text: "Based on need, without discrimination, and with dignity", correct: true, why: "This reflects the humanitarian principles of humanity and impartiality." },
        { text: "Give extra to friends", correct: false, why: "Favouritism breaks trust and leaves others without help." },
      ],
    },
    isComplete: (s) => s.locationTalks.includes("relief-camp"),
  },
  {
    id: "memory-library",
    title: "Memory Library",
    description: "Elder Rowan's library of village stories.",
    x: 660, y: 290, building: "library",
    action: { kind: "story", story: "rainy-evening" },
    talk: {
      npc: "Elder Rowan",
      line: "Every story here is a lesson someone learned the hard way, so you don't have to.",
      question: "Why do stories help us prepare?",
      options: [
        { text: "They let us practise decisions safely", correct: true, why: "Imagining situations helps us remember what to do." },
        { text: "They replace real planning", correct: false, why: "Stories inspire us — but we still need a real plan and kit." },
      ],
    },
    isComplete: (s) => !!s.stories["rainy-evening"]?.completed && !!s.stories["missing-lantern"]?.completed,
  },
  {
    id: "town-square",
    title: "Town Square",
    description: "The heart of the valley, where Guardians are celebrated.",
    x: 510, y: 560, building: "square",
    action: { kind: "route", to: "/guardian-challenge" },
    talk: {
      npc: "Mira",
      line: "Finish the village's games, then take the Guardian Challenge!",
      question: "What makes a community resilient?",
      options: [
        { text: "Everyone preparing and helping each other", correct: true, why: "Resilience is a shared responsibility." },
        { text: "Only the government preparing", correct: false, why: "Authorities matter, but households and neighbours play a big part too." },
      ],
    },
    isComplete: (s) => s.guardian.passed,
    unlock: {
      check: (s) => Object.values(s.games).filter((g) => g?.passed).length >= 3,
      label: "Pass any 3 mini-games to open the Guardian Challenge.",
    },
  },
];

/** Suggested guided order */
export const GUIDED_ORDER = [
  "supply-cottage",
  "community-garden",
  "ember-forest",
  "safety-academy",
  "healing-house",
  "rescue-station",
  "river-crossing",
  "memory-library",
  "relief-camp",
  "signal-tower",
  "storm-valley",
  "town-square",
];
