import { useEffect } from "react";
import { toast } from "sonner";
import { useGame } from "@/store/game";
import { ACHIEVEMENTS } from "@/data/achievements";

/** Rehydrates saved progress and unlocks achievements whenever their real conditions become true. */
export function AchievementWatcher() {
  useEffect(() => {
    useGame.persist.rehydrate();
    const evaluate = (s = useGame.getState()) => {
      const newly = ACHIEVEMENTS.filter((a) => !s.achievements.includes(a.id) && a.check(s));
      if (newly.length === 0) return;
      useGame.setState({ achievements: [...s.achievements, ...newly.map((a) => a.id)] });
      newly.forEach((a) => toast.success(`Badge unlocked: ${a.title}`, { description: a.description }));
    };
    const unsub = useGame.subscribe((s) => evaluate(s));
    const unsubH = useGame.persist.onFinishHydration(() => evaluate());
    return () => {
      unsub();
      unsubH();
    };
  }, []);
  return null;
}
