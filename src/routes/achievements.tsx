import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Lock, Award } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { ACHIEVEMENTS } from "@/data/achievements";
import { useGame } from "@/store/game";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Badges — Ready, Set, Rescue!" },
      { name: "description", content: "Seven collectible learning badges earned by completing real missions in Kindred Valley." },
      { property: "og:title", content: "Learning Badges" },
      { property: "og:description", content: "Collect all seven badges and become a Village Guardian." },
    ],
  }),
  component: Achievements,
});

function Achievements() {
  const { achievements, xp, reset, night } = useGame();
  return (
    <>
      <PageHeader eyebrow="Badges" title="Your Badge Collection">{achievements.length} of {ACHIEVEMENTS.length} earned · {xp} XP</PageHeader>
      <div className="relative z-10 mx-auto -mt-8 max-w-5xl px-4 pb-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => {
            const got = achievements.includes(a.id);
            return (
              <motion.li key={a.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className={`parchment p-6 text-center ${got ? "" : "opacity-75"}`}>
                <span className="mx-auto grid size-20 place-items-center rounded-full border-4 border-wood" style={{ background: got ? a.color : "var(--muted)" }}>
                  {got ? <Award className="size-10 text-wood-dark" /> : <Lock className="size-8 text-muted-foreground" />}
                </span>
                <h2 className="mt-3 text-xl font-bold">{a.title}</h2>
                <p className="mt-1 text-sm">{got ? a.description : a.hint}</p>
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">{got ? "Earned" : "Locked"}</p>
              </motion.li>
            );
          })}
        </ul>
        <div className="mt-12 text-center">
          <AlertDialog>
            <AlertDialogTrigger asChild><Button variant="ghost">Reset all progress</Button></AlertDialogTrigger>
            <AlertDialogContent className={`${night ? "night" : ""} bg-background text-foreground`}>
              <AlertDialogTitle>Reset your adventure?</AlertDialogTitle>
              <AlertDialogDescription>This erases badges, scores, your plan, checklist and journal on this device. It can't be undone.</AlertDialogDescription>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep my progress</AlertDialogCancel>
                <AlertDialogAction onClick={reset} className="bg-destructive text-destructive-foreground">Reset everything</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </>
  );
}
