import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard, Field } from "@/components/auth-card";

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
  return (
    <AuthCard title="Login" description="Access your investigations.">
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <Field label="Email" type="email" placeholder="analyst@agency.org" autoComplete="email" />
        <Field label="Password" type="password" placeholder="••••••••" autoComplete="current-password" />
        <button type="submit" className="btn-primary w-full">
          Login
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
