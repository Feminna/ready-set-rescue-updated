
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
});

function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin,
        },
      });

      if (error) throw error;

      setMessage(
        data.session
          ? "Account created! You're signed in."
          : "Check your email to confirm your account!"
      );
    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "Unable to create an account."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-20">
      <div className="parchment p-8">
        <h1 className="text-center text-3xl font-bold">
          Begin Your Adventure! 🌱
        </h1>

        <p className="mt-3 text-center">
          Create your Kindred Valley traveler account.
        </p>

        <form onSubmit={handleSignup} className="mt-8 space-y-4">
          <label className="block">
            Email address
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border p-3 text-foreground"
            />
          </label>

          <label className="block">
            Password
            <input
              type="password"
              minLength={8}
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border p-3 text-foreground"
            />
          </label>

          {message && (
            <p role="status" className="text-sm">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-primary p-3 font-bold text-primary-foreground disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Create My Passport →"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm">
          Already a traveler?{" "}
          <Link to="/login" className="underline">
            Sign in
          </Link>
        </p>

        <Link to="/" className="mt-3 block text-center text-sm underline">
          Explore as a guest
        </Link>
      </div>
    </main>
  );
}
