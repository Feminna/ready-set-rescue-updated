import {
  createFileRoute,
  Link,
  useNavigate,
} from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/passport")({
  component: PassportPage,
});

function PassportPage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setSigningOut(true);
    setError("");

    const { error } = await supabase.auth.signOut();

    if (error) {
      setError(error.message);
      setSigningOut(false);
      return;
    }

    // Account-specific game progress will be cleared
    // by the synchronization layer in the next phase.
    await navigate({ to: "/" });
  }

  if (loading) {
    return (
      <main className="py-24 text-center">
        Checking your traveler passport...
      </main>
    );
  }

  if (!user) {
    return (
      <main className="mx-auto max-w-lg px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">
          Your Adventure Awaits! 🌷
        </h1>
        <p className="mt-4">
          Sign in to access your traveler passport.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-block rounded-xl bg-primary px-6 py-3 text-primary-foreground"
        >
          Sign In
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <div className="parchment space-y-6 p-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest">
            Kindred Valley
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            My Traveler Passport 🌷
          </h1>

          <p className="mt-3">
            Every little act of kindness matters.
          </p>
        </div>

        <section className="rounded-xl border p-5">
          <h2 className="text-xl font-bold">
            Traveler Identity
          </h2>

          <p className="mt-3 break-words">
            <strong>Email:</strong> {user.email}
          </p>

          <p className="mt-2">
            <strong>Account:</strong> Active
          </p>
        </section>

        <section className="rounded-xl border p-5">
          <h2 className="text-xl font-bold">
            Adventure Progress
          </h2>

          <p className="mt-2 text-sm">
            Cloud progress synchronization is coming
            in the next implementation step.
          </p>
        </section>

        {error && (
          <p role="alert" className="text-red-600">
            {error}
          </p>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/adventure"
            className="rounded-xl bg-primary px-5 py-3 text-primary-foreground"
          >
            Continue Adventure
          </Link>

          <button
            onClick={handleLogout}
            disabled={signingOut}
            className="rounded-xl border px-5 py-3 disabled:opacity-50"
          >
            {signingOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      </div>
    </main>
  );
}
