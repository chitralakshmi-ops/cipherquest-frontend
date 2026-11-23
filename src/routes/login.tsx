import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthCard, Field, FormError } from "@/components/auth-card";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — CipherQuest" },
      { name: "description", content: "Sign in to CipherQuest to run evidence-based URL investigations." },
      { property: "og:title", content: "Login — CipherQuest" },
      { property: "og:description", content: "Sign in to CipherQuest to run evidence-based URL investigations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate({ to: "/scan" });
  }

  return (
    <AuthCard title="Login" description="Access your investigations.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Field
          label="Email"
          type="email"
          placeholder="analyst@agency.org"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          required
        />
        <Field
          label="Password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          required
        />
        <FormError message={error} />
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "Logging in…" : "Login"}
        </button>
      </form>
      <div className="mt-5 space-y-2 text-sm">
        <Link to="/forgot-password" className="text-primary hover:underline">
          Forgot Password?
        </Link>
        <p className="text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-primary hover:underline">
            Register
          </Link>
        </p>
      </div>
    </AuthCard>
  );
}