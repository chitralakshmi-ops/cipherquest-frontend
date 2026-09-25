import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard, Field } from "@/components/auth-card";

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
  return (
    <AuthCard title="Reset Password" description="We'll send a reset link to your email.">
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <Field label="Email" type="email" placeholder="analyst@agency.org" autoComplete="email" />
        <button type="submit" className="btn-primary w-full">
          Reset Password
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
