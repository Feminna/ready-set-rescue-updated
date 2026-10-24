import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChoiceButton } from "@/components/game/GameShell";
import { useGame } from "@/store/game";
import type { VillageLocation } from "@/data/locations";
import { GAMES } from "@/data/games";
import { STORIES, SPEAKERS } from "@/data/stories";

export function LocationDialog({ loc, onClose }: { loc: VillageLocation | null; onClose: () => void }) {
  const s = useGame();
  const [pick, setPick] = useState<number | null>(null);

  useEffect(() => {
    setPick(null);
    if (loc) s.visit(loc.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc?.id]);

  if (!loc) return null;
  const locked = loc.unlock && !loc.unlock.check(s);
  const chosen = pick !== null ? loc.talk.options[pick] : null;
  const npc = SPEAKERS[loc.talk.npc as keyof typeof SPEAKERS];

  const answer = (i: number) => {
    if (pick !== null) return;
    setPick(i);
    if (loc.talk.options[i].correct) s.completeTalk(loc.id);
  };

  const action = () => {
    const a = loc.action;
    if (locked) return <p className="flex items-center gap-2 text-sm font-semibold"><Lock className="size-4" /> {loc.unlock!.label}</p>;
    if (a.kind === "game") {
      const g = GAMES.find((x) => x.id === a.game)!;
      return <Button variant="sign" asChild><Link to="/games/$gameId" params={{ gameId: a.game }}>Play {g.title}</Link></Button>;
    }
    if (a.kind === "story") {
      return (
        <div className="flex flex-wrap gap-2">
          {STORIES.map((st) => <Button key={st.id} variant="sign" asChild><Link to="/stories/$storyId" params={{ storyId: st.id }}>Read “{st.title}”</Link></Button>)}
        </div>
      );
    }
    if (a.kind === "route") {
      const label = { "/academy": "Open the Safety Academy", "/guardian-challenge": "Take the Guardian Challenge", "/community": "Visit Community", "/toolkit": "Open the Toolkit" }[a.to];
      return <Button variant="sign" asChild><Link to={a.to}>{label}</Link></Button>;
    }
    return null;
  };

  return (
    <Dialog open={!!loc} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className={`${s.night ? "night" : ""} parchment max-h-[90vh] overflow-y-auto text-foreground sm:max-w-lg`}>
        <DialogTitle className="font-display text-2xl">{loc.title}</DialogTitle>
        <DialogDescription className="text-foreground/80">{loc.description}</DialogDescription>
        <div className="mt-2 flex gap-3 rounded-2xl bg-background/60 p-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full font-display font-bold text-wood-dark" style={{ background: npc?.color }} aria-hidden>{loc.talk.npc[0]}</span>
          <p><strong>{loc.talk.npc}:</strong> “{loc.talk.line}”</p>
        </div>
        <div>
          <p className="font-bold">{loc.talk.question}</p>
          <div className="mt-2 grid gap-2">
            {loc.talk.options.map((o, i) => (
              <ChoiceButton key={i} onClick={() => answer(i)} selected={pick === i} state={pick !== null ? (o.correct ? "right" : pick === i ? "wrong" : undefined) : undefined}>
                {o.text}
              </ChoiceButton>
            ))}
          </div>
          {chosen && (
            <div className="mt-2 text-sm" aria-live="polite">
              <p>{chosen.correct ? "✓ Well done! +15 XP (first time). " : "Not quite. "}{chosen.why}</p>
              {!chosen.correct && <Button variant="link" className="h-auto p-0" onClick={() => setPick(null)}>Try again</Button>}
            </div>
          )}
        </div>
        <div className="mt-2">{action()}</div>
      </DialogContent>
    </Dialog>
  );
}
