import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type GameId = "pack-bag" | "flood-escape" | "find-exit" | "signal-rescue" | "neighbor-needs";
export type StoryId = "rainy-evening" | "missing-lantern";

export interface GameResult {
  best: number;
  max: number;
  passed: boolean;
  plays: number;
}

export interface FamilyPlan {
  meetingPoint: string;
  contacts: string;
  communication: string;
  responsibilities: string;
  importantItems: string;
  accessibility: string;
  pets: string;
}

export interface GameState {
  nickname: string;
  capeColor: string;
  backpackColor: string;
  night: boolean;
  mode: "guided" | "free";
  visited: string[];
  games: Partial<Record<GameId, GameResult>>;
  stories: Partial<Record<StoryId, { completed: boolean; endings: string[] }>>;
  lessonsLearned: string[];
  locationTalks: string[];
  xp: number;
  rewarded: string[];
  achievements: string[];
  kit: Record<string, boolean>;
  kindness: Record<string, boolean>;
  plan: FamilyPlan;
  reflections: { date: string; text: string }[];
  guardian: { best: number; passed: boolean };
  digitalId: string;

  set: (p: Partial<GameState>) => void;
  visit: (id: string) => void;
  recordGame: (id: GameId, score: number, max: number, passThreshold: number) => boolean;
  completeStory: (id: StoryId, ending: string) => void;
  learnLesson: (id: string) => void;
  completeTalk: (id: string) => void;
  recordGuardian: (score: number, total: number) => boolean;
  addReflection: (text: string) => void;
  reset: () => void;
}

const emptyPlan: FamilyPlan = {
  meetingPoint: "",
  contacts: "",
  communication: "",
  responsibilities: "",
  importantItems: "",
  accessibility: "",
  pets: "",
};

const initial = {
  nickname: "Traveler",
  capeColor: "#E9AEB6",
  backpackColor: "#785B46",
  night: false,
  mode: "guided" as const,
  visited: [] as string[],
  games: {},
  stories: {},
  lessonsLearned: [] as string[],
  locationTalks: [] as string[],
  xp: 0,
  rewarded: [] as string[],
  achievements: [] as string[],
  kit: {},
  kindness: {},
  plan: emptyPlan,
  reflections: [],
  guardian: { best: 0, passed: false },
  digitalId: "",
};

/** Award XP once per reward key. Returns new xp + rewarded list. */
export function grantOnce(
  rewarded: string[],
  xp: number,
  key: string,
  amount: number,
): { xp: number; rewarded: string[] } {
  if (rewarded.includes(key)) return { xp, rewarded };
  return { xp: xp + amount, rewarded: [...rewarded, key] };
}

export const useGame = create<GameState>()(
  persist(
    (set, get) => ({
      ...initial,
      set: (p) => set(p),
      visit: (id) => {
        const s = get();
        if (s.visited.includes(id)) return;
        set({ visited: [...s.visited, id], ...grantOnce(s.rewarded, s.xp, `visit:${id}`, 5) });
      },
      recordGame: (id, score, max, threshold) => {
        const s = get();
        const prev = s.games[id];
        const passed = score >= threshold;
        const result: GameResult = {
          best: Math.max(prev?.best ?? 0, score),
          max,
          passed: (prev?.passed ?? false) || passed,
          plays: (prev?.plays ?? 0) + 1,
        };
        const reward = passed ? grantOnce(s.rewarded, s.xp, `game:${id}`, 50) : {};
        set({ games: { ...s.games, [id]: result }, ...reward });
        return passed;
      },
      completeStory: (id, ending) => {
        const s = get();
        const prev = s.stories[id];
        const endings = prev?.endings.includes(ending) ? prev.endings : [...(prev?.endings ?? []), ending];
        set({
          stories: { ...s.stories, [id]: { completed: true, endings } },
          ...grantOnce(s.rewarded, s.xp, `story:${id}`, 40),
        });
      },
      learnLesson: (id) => {
        const s = get();
        if (s.lessonsLearned.includes(id)) return;
        set({ lessonsLearned: [...s.lessonsLearned, id], ...grantOnce(s.rewarded, s.xp, `lesson:${id}`, 10) });
      },
      completeTalk: (id) => {
        const s = get();
        if (s.locationTalks.includes(id)) return;
        set({ locationTalks: [...s.locationTalks, id], ...grantOnce(s.rewarded, s.xp, `talk:${id}`, 15) });
      },
      recordGuardian: (score, total) => {
        const s = get();
        const passed = score >= Math.ceil(total * 0.75);
        set({
          guardian: { best: Math.max(s.guardian.best, score), passed: s.guardian.passed || passed },
          ...(passed ? grantOnce(s.rewarded, s.xp, "guardian", 100) : {}),
        });
        return passed;
      },
      addReflection: (text) =>
        set({ reflections: [{ date: new Date().toISOString(), text }, ...get().reflections].slice(0, 30) }),
      reset: () => set({ ...initial, plan: { ...emptyPlan } }),
    }),
    {
      name: "ready-set-rescue",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { set, visit, recordGame, completeStory, learnLesson, completeTalk, recordGuardian, addReflection, reset, ...rest } = s;
        return rest;
      },
    },
  ),
);
