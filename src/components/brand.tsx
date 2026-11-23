import { Link, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 3.5h11l5 5V20.5H4z" />
      <path d="M15 3.5v5h5" />
      <circle cx="11" cy="13" r="3" />
      <path d="M13.2 15.2 16 18" />
    </svg>
  );
}

export function Wordmark({ to = "/" }: { to?: "/" | "/scan" }) {
  return (
    <Link to={to} className="flex items-center gap-2 text-primary">
      <LogoMark className="h-6 w-6" />
      <span className="font-serif text-lg font-semibold tracking-tight">CipherQuest</span>
    </Link>
  );
}

export function AuthTopBar() {
  const navigate = useNavigate();

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate({ to: "/login" });
  }

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Wordmark to="/scan" />
        <button
          type="button"
          onClick={handleLogout}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <Wordmark />
        <div className="flex gap-6">
          <Link to="/scan" className="hover:text-foreground">
            Start Investigation
          </Link>
          <Link to="/login" className="hover:text-foreground">
            Login
          </Link>
        </div>
        <p>© {new Date().getFullYear()} CipherQuest</p>
      </div>
    </footer>
  );
}
