
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const { error } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (error) throw error;

      await navigate({ to: "/" });
    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "Unable to sign in."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-20">
      <div className="parchment p-8">
        <h1 className="text-center text-3xl font-bold">
          Welcome Back, Traveler! 🌷
        </h1>

        <p className="mt-3 text-center">
          Your adventure is waiting in Kindred Valley.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-4">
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
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border p-3 text-foreground"
            />
          </label>

          {message && (
            <p role="alert" className="text-sm text-red-600">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-primary p-3 font-bold text-primary-foreground disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Continue Adventure →"}
          </button>
        </form>

        <div className="mt-5 space-y-3 text-center text-sm">
          <p>
            New to the valley?{" "}
            <Link to="/signup" className="underline">
              Create an account
            </Link>
          </p>

          <Link to="/" className="block underline">
            Continue as a guest
          </Link>
        </div>
      </div>
    </main>
  );
}
