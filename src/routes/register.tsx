import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard, Field } from "@/components/auth-card";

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
  return (
    <AuthCard title="Create Account" description="Set up your investigator profile.">
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <Field label="Name" type="text" placeholder="Maya Ellison" autoComplete="name" />
        <Field label="Email" type="email" placeholder="analyst@agency.org" autoComplete="email" />
        <Field label="Password" type="password" placeholder="••••••••" autoComplete="new-password" />
        <button type="submit" className="btn-primary w-full">
          Create Account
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
