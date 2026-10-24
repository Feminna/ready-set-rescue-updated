import { WalkthroughProvider, WalkthroughButton } from "@/components/walkthrough/Walkthrough";
import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Leaf, Menu, Moon, Sun } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useGame } from "@/store/game";
import { ACHIEVEMENTS } from "@/data/achievements";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";

export const NAV = [
  { to: "/adventure", label: "Adventure" },
  { to: "/games", label: "Games" },
  { to: "/stories", label: "Stories" },
  { to: "/academy", label: "Academy" },
  { to: "/toolkit", label: "Toolkit" },
  { to: "/community", label: "Community" },
  { to: "/journal", label: "Journal" },
  { to: "/achievements", label: "Badges" },
  { to: "/guardian-challenge", label: "Guardian" },
  { to: "/about", label: "About" },
] as const;

function ProgressLeaves() {
  const xp = useGame((s) => s.xp);
  const earned = useGame((s) => s.achievements.length);
  return (
    <Link to="/achievements" className="hidden items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-xs font-bold sm:flex" aria-label={`${earned} of ${ACHIEVEMENTS.length} badges, ${xp} experience points`}>
      <span className="flex gap-0.5" aria-hidden>
        {ACHIEVEMENTS.map((a, i) => (
          <Leaf key={a.id} className={`size-3.5 ${i < earned ? "fill-primary text-primary" : "text-muted-foreground/50"}`} />
        ))}
      </span>
      <span>{xp} XP</span>
    </Link>
  );
}

function DayNight() {
  const night = useGame((s) => s.night);
  const set = useGame((s) => s.set);
  return (
    <button
      onClick={() => set({ night: !night })}
      className="grid size-10 place-items-center rounded-full bg-muted transition hover:bg-accent"
      aria-label={night ? "Switch to daytime" : "Switch to nighttime"}
      aria-pressed={night}
    >
      {night ? <Sun className="size-5 text-primary" /> : <Moon className="size-5" />}
    </button>
  );
}


function AuthButtons({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const { user, loading } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    setSigningOut(true);
    setError("");

    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      onNavigate?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Sign out failed."
      );
    } finally {
      setSigningOut(false);
    }
  }

  if (loading) {
    return <span className="text-sm">Checking session...</span>;
  }

  if (!user) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <Link
          to="/login"
          onClick={onNavigate}
          className="rounded-full border px-4 py-2 text-sm font-bold"
        >
          Sign In
        </Link>

        <Link
          to="/signup"
          onClick={onNavigate}
          className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
        >
          Join the Valley 🌱
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        to="/passport"
        onClick={onNavigate}
        className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
      >
        My Passport 🌷
      </Link>

      <button
        type="button"
        onClick={handleSignOut}
        disabled={signingOut}
        className="rounded-full border px-4 py-2 text-sm font-bold disabled:opacity-50"
      >
        {signingOut ? "Signing out..." : "Sign Out"}
      </button>

      {error && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const night = useGame((s) => s.night);
  const [open, setOpen] = useState(false);
  return (
    <WalkthroughProvider><div className={`${night ? "night" : ""} flex min-h-screen flex-col bg-background text-foreground transition-colors duration-700`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded focus:bg-card focus:p-2">Skip to content</a>
      <header className="no-print sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="wood-sign grid size-9 place-items-center rounded-lg text-sm" aria-hidden>RSR</span>
            <span className="hidden sm:inline">Ready, Set, Rescue!</span>
          </Link>
          
          <div className="mt-6 border-t pt-4 lg:hidden">
            <AuthButtons onNavigate={() => setOpen(false)} />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <WalkthroughButton compact />
            <ProgressLeaves />
            <div className="hidden md:block">
              <AuthButtons />
            </div>
            <DayNight />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button className="grid size-10 place-items-center rounded-full bg-muted transition hover:bg-accent" aria-label="Open menu">
                  <Menu className="size-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className={`${night ? "night" : ""} bg-background text-foreground`}>
                <SheetTitle className="font-display">Kindred Valley</SheetTitle>
                <nav aria-label="Mobile" className="mt-4 grid gap-1">
                  <Link to="/" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold hover:bg-muted">Home</Link>
                  {NAV.map((n) => (
                    <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold hover:bg-muted" activeProps={{ className: "bg-muted" }}>
                      {n.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-6 border-t pt-4 lg:hidden">
                    <AuthButtons onNavigate={() => setOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main id="main" className="flex-1">{children}</main>
      <footer className="no-print border-t border-border bg-muted/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-bold">Ready, Set, Rescue!</p>
            <p className="mt-1 text-sm text-muted-foreground">A Little Kindness Can Save a Whole Village.</p>
            <p className="mt-3 text-xs text-muted-foreground">A student project for the SSN Youth Red Cross October 2026 challenge. Not officially endorsed.</p>
          </div>
          <div className="text-sm">
            <p className="font-bold">Explore</p>
            <ul className="mt-2 grid grid-cols-2 gap-1">
              {NAV.map((n) => <li key={n.to}><Link to={n.to} className="text-muted-foreground hover:text-foreground">{n.label}</Link></li>)}
            </ul>
          </div>
          <div className="text-sm text-muted-foreground">
            <p className="font-bold text-foreground">For awareness and practice only</p>
            <p className="mt-2">This site is not a real-time emergency service. All scenarios are fictional. In India, call <strong className="text-foreground">112</strong> in an emergency and follow official alerts from <a className="underline" href="https://sachet.ndma.gov.in/" target="_blank" rel="noreferrer">SACHET</a> and <a className="underline" href="https://ndma.gov.in/" target="_blank" rel="noreferrer">NDMA</a>.</p>
          </div>
        </div>
      </footer>
    </div></WalkthroughProvider>
  );
}
