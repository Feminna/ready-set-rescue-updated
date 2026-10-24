import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Compass, ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Traveler } from "@/components/world/Traveler";
import { useGame } from "@/store/game";

export const TOUR_STEPS = [
  { title: "Your little guide to Kindred Valley", label: "Welcome", to: "/", intro: "A whole village of ways to learn, play and care. Take this short tour, then explore at your own pace.", points: ["Discover twelve village locations, five mini-games and two branching stories.", "Turn what you learn into a family plan and small acts of kindness.", "Use Next and Back, or jump to any chapter below. Opening a page pauses this guide; Walkthrough in the header brings you back."], tip: "The walkthrough explains the app; it does not award XP or complete missions." },
  { title: "Make the traveler yours", label: "Your traveler", to: "/adventure", intro: "Your journey begins with a tiny traveler and a cape of your choosing.", points: ["Change your nickname, cape colour and backpack colour in Adventure.", "Your traveler appears in the village, your journal and your Guardian keepsake.", "Use the sun or moon button in the header to switch between daytime and cozy nighttime."], tip: "You can change your look anytime without losing progress." },
  { title: "Explore the village your way", label: "Adventure", to: "/adventure", intro: "Choose a guided journey or wander freely through twelve places.", points: ["Guided mode and the Next mission card help you choose where to go next.", "Free explore lets you move with arrow keys or WASD; phones have on-screen direction buttons.", "Open a place from the map or Places list. Read its introduction and follow its activity link."], tip: "The Places list is a useful alternative to moving around the map." },
  { title: "Learn by playing", label: "Five games", to: "/games", intro: "Each mission turns a preparedness idea into a decision you can practise.", points: ["Pack the Perfect Bag: choose emergency supplies. Flood Escape: plan a dry route to shelter.", "Find the Exit: interpret floor plans and choose exits and meeting points.", "Signal Rescue: recognise warnings and practise communication. Neighbor Needs: help residents fairly.", "Read the instructions, check the feedback, and retry to improve your best score."], tip: "Passing any three different mini-games unlocks the Guardian challenge." },
  { title: "See where your choices lead", label: "Stories", to: "/stories", intro: "Two branching stories explore how everyday choices affect a community.", points: ["Read each scene and choose what the traveler should do.", "Follow the consequences through to an ending.", "Replay and try another path; your discovered endings are remembered."], tip: "The stories are fictional opportunities to reflect and learn." },
  { title: "Build your safety knowledge", label: "Academy", to: "/academy", intro: "Visit the Academy for bite-sized lessons and knowledge checks.", points: ["Search for a topic and use the category filters to find a lesson.", "Read the practical actions and answer the lesson’s check question.", "Follow the linked resources for further learning from the listed organisations."], tip: "Your learned lessons appear in the Adventure Journal." },
  { title: "Take preparedness home", label: "Toolkit", to: "/toolkit", intro: "Create something useful beyond the game: a checklist and a family plan.", points: ["Tick household essentials and personal supplies in the emergency-kit checklist.", "Switch to Family Emergency Plan to record meeting points, contacts, responsibilities and accessibility or pet needs.", "Print the selected toolkit tab or download it as a text file."], tip: "These entries save in this browser. Use your own device for private family details." },
  { title: "Let kindness become action", label: "Community", to: "/community", intro: "Preparedness also means looking out for the people around you.", points: ["Explore inclusive planning, responsible volunteering and sharing verified information.", "Use Acts of Kindness as a personal reminder of small actions you can take.", "The Community Garden reflects your checked activities with flowers."], tip: "Checking an item is a personal record, not verified volunteering or service hours." },
  { title: "Keep a scrapbook of your journey", label: "Journal", to: "/journal", intro: "Your Adventure Journal gathers the things you discover along the way.", points: ["Review places visited, completed challenges, learned lessons and story endings.", "See your traveler, XP and earned badges together.", "Write a short reflection about what you learned or how you could help."], tip: "Save a reflection after an activity to connect the game with your own community." },
  { title: "Watch your progress grow", label: "Badges", to: "/achievements", intro: "Earn seven badges by taking part in the valley’s activities.", points: ["Open Badges to see each achievement and its requirements.", "XP rewards recognise new accomplishments; repeating the same reward does not farm extra XP.", "Reset everything is available here if you want a fresh start. It clears your saved game and toolkit data."], tip: "Badges celebrate learning in the app; they are not a measure of real-world emergency readiness." },
  { title: "Become a Village Guardian", label: "Guardian", to: "/guardian-challenge", intro: "Bring your learning together in the final ten-question challenge.", points: ["First pass any three different mini-games to unlock it.", "Answer every question and submit. Score at least 8 out of 10 to pass.", "Review the explanations, retry when needed, and print your personalised Guardian keepsake after passing."], tip: "The keepsake is a decorative game reward, not an official certificate." },
  { title: "Ready to begin?", label: "Good to know", to: "/about", intro: "Start small: meet your traveler, play one game, then try a story or make a family plan.", points: ["About explains the student project, its creator and its YRC theme.", "Progress is saved in this browser, not synced between devices. Clearing browser storage can remove it.", "Reopen Walkthrough from the header anytime. You can resume your chapter or restart the tour.", "This is an educational adventure, not a real-time emergency service."], tip: "Your next stop: Adventure. A little kindness can save a whole village." },
] as const;

const STORAGE_KEY = "ready-set-rescue-walkthrough-v1";
const TourContext = createContext<() => void>(() => {});
export function WalkthroughButton({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const open = useContext(TourContext);
  return <Button variant="parchment" size="sm" className={className} aria-label="Walkthrough" onClick={open}><Compass className="size-4" /><span className={compact ? "hidden sm:inline" : ""}>Walkthrough</span></Button>;
}

export function WalkthroughProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const [seen, setSeen] = useState(false);
  const { night, capeColor, backpackColor } = useGame();
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved) {
        setSeen(!!saved.seen);
        if (Number.isInteger(saved.step) && saved.step >= 0 && saved.step < TOUR_STEPS.length) setStep(saved.step);
      }
    } catch { /* The guide remains usable when browser storage is unavailable. */ }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ step, seen })); } catch { /* In-memory navigation still works. */ }
  }, [ready, step, seen]);
  const show = () => { opener.current = document.activeElement as HTMLElement; setSeen(true); setOpen(true); };
  const close = () => { setSeen(true); setOpen(false); };
  const current = TOUR_STEPS[step];
  return <TourContext.Provider value={show}>
    {children}
    {ready && !seen && !open && <aside aria-label="Welcome guide" className="no-print fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-md rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-soft">
      <p className="font-display text-lg font-bold">New to the valley?</p>
      <p className="mt-1 text-sm">Meet your guide and discover everything you can do here.</p>
      <div className="mt-3 flex flex-wrap gap-2"><Button variant="sign" size="sm" onClick={show}>Take the walkthrough</Button><Button variant="ghost" size="sm" onClick={() => setSeen(true)}>Maybe later</Button></div>
    </aside>}
    <Dialog open={open} onOpenChange={(value) => value ? show() : close()}>
      <DialogContent onCloseAutoFocus={(event) => { event.preventDefault(); if (opener.current?.isConnected) opener.current.focus(); else document.querySelector<HTMLButtonElement>('button[aria-label="Walkthrough"]')?.focus(); }} className={`${night ? "night" : ""} no-print max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-3xl bg-background p-5 text-foreground sm:p-8`}>
        <div className="flex items-center gap-3 pr-7"><Traveler cape={capeColor} backpack={backpackColor} size={60} /><div><p className="text-xs font-bold uppercase tracking-widest text-primary">The traveler’s field guide</p><p className="mt-1 text-sm text-muted-foreground" role="status">Chapter {step + 1} of {TOUR_STEPS.length} · {current.label}</p></div></div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true"><div className="h-full bg-primary" style={{ width: `${((step + 1) / TOUR_STEPS.length) * 100}%` }} /></div>
        <div aria-live="polite" aria-atomic="true">
          <DialogTitle className="font-display text-2xl leading-tight sm:text-3xl">{current.title}</DialogTitle>
          <DialogDescription className="mt-2 text-base">{current.intro}</DialogDescription>
          <ul className="mt-4 space-y-3">{current.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-relaxed"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" /><span>{point}</span></li>)}</ul>
          <p className="mt-4 rounded-xl bg-muted p-3 text-sm"><strong>Trail note: </strong>{current.tip}</p>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-border pt-4">
          <Button variant="parchment" size="sm" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowLeft />Back</Button>
          {step < TOUR_STEPS.length - 1 ? <Button variant="sign" size="sm" onClick={() => setStep(step + 1)}>Next<ArrowRight /></Button> : <Button variant="sign" size="sm" asChild><Link to="/adventure" onClick={close}>Begin adventure<ArrowRight /></Link></Button>}
          <Button variant="ghost" size="sm" asChild><Link to={current.to} onClick={close}><MapPin />Open {current.label === "Good to know" ? "About" : current.label === "Welcome" ? "Home" : current.label === "Your traveler" ? "Adventure" : current.label === "Five games" ? "Games" : current.label}</Link></Button>
          <Button variant="ghost" size="sm" onClick={close}>Save & close</Button>
        </div>
        <details className="rounded-xl border border-border p-3"><summary className="cursor-pointer text-sm font-bold">All chapters · jump to a feature</summary><nav aria-label="Walkthrough chapters" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">{TOUR_STEPS.map((item, index) => <button key={item.label} aria-current={step === index ? "step" : undefined} onClick={() => setStep(index)} className={`rounded-lg px-2 py-2 text-left text-xs font-semibold ${step === index ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-accent"}`}>{index + 1}. {item.label}</button>)}</nav></details>
        <button onClick={() => setStep(0)} className="w-fit text-xs font-semibold underline underline-offset-4">Restart walkthrough</button>
      </DialogContent>
    </Dialog>
  </TourContext.Provider>;
}
