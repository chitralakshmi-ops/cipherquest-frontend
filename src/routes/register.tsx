import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthCard, Field, FormError, FormSuccess } from "@/components/auth-card";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register — CipherQuest" },
      { name: "description", content: "Create a CipherQuest account to generate URL intelligence reports." },
      { property: "og:title", content: "Register — CipherQuest" },
      { property: "og:description", content: "Create a CipherQuest account to generate URL intelligence reports." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess("Account created. Check your email to confirm before logging in.");
  }

  return (
    <AuthCard title="Create Account" description="Set up your investigator profile.">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Field
          label="Name"
          type="text"
          placeholder="Maya Ellison"
          autoComplete="name"
          value={name}
          onChange={setName}
          required
        />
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
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
          required
        />
        <FormError message={error} />
        <FormSuccess message={success} />
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "Creating account…" : "Create Account"}
        </button>
      </form>
      <p className="mt-5 text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="text-primary hover:underline">
          Login
        </Link>
      </p>
    </AuthCard>
  );
}