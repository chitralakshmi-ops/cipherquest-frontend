import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthCard, Field, FormError, FormSuccess } from "@/components/auth-card";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset Password — CipherQuest" },
      { name: "description", content: "Request a password reset link for your CipherQuest account." },
      { property: "og:title", content: "Reset Password — CipherQuest" },
      { property: "og:description", content: "Request a password reset link for your CipherQuest account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setSuccess("If an account exists for that email, a reset link has been sent.");
  }

  return (
    <AuthCard title="Reset Password" description="We'll send a reset link to your email.">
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
        <FormError message={error} />
        <FormSuccess message={success} />
        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "Sending…" : "Reset Password"}
        </button>
      </form>
      <p className="mt-5 text-sm">
        <Link to="/login" className="text-primary hover:underline">
          Back to Login
        </Link>
      </p>
    </AuthCard>
  );
}