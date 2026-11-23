import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AuthTopBar } from "@/components/brand";
import { RequireAuth } from "@/components/require-auth";

export const Route = createFileRoute("/scan")({
  head: () => ({
    meta: [
      { title: "Start Investigation — CipherQuest" },
      { name: "description", content: "Submit a URL and watch CipherQuest collect evidence step by step." },
      { property: "og:title", content: "Start Investigation — CipherQuest" },
      { property: "og:description", content: "Submit a URL and watch CipherQuest collect evidence step by step." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <RequireAuth>
      <ScanPage />
    </RequireAuth>
  ),
});

const STEPS = ["Collecting Evidence", "Analyzing Domain", "Verifying Certificate", "Building Report"];

function ScanPage() {
  const [url, setUrl] = useState("https://secure-billing-verify.account-review-portal.co/login");
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (!started || done >= STEPS.length) return;
    const t = setTimeout(() => setDone((d) => d + 1), 1400);
    return () => clearTimeout(t);
  }, [started, done]);

  const complete = started && done >= STEPS.length;

  return (
    <div className="min-h-screen bg-background">
      <AuthTopBar />
      <main className="mx-auto max-w-[640px] px-6 py-16">
        <h1 className="text-3xl">Start Investigation</h1>
        <p className="mt-2 text-muted-foreground">Enter a URL to begin analysis.</p>

        <form
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(0);
            setStarted(true);
          }}
        >
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/path"
            className="field-input font-mono text-sm sm:flex-1"
          />
          <button type="submit" className="btn-primary whitespace-nowrap">
            Start Investigation
          </button>
        </form>

        {started && (
          <section className="card-surface mt-10 p-7">
            <p className="label-eyebrow">Investigation Progress</p>
            <p className="mt-2 truncate font-mono text-sm text-muted-foreground">{url}</p>

            <ol className="mt-6 space-y-0">
              {STEPS.map((step, i) => {
                const state = i < done ? "complete" : i === done ? "active" : "pending";
                return (
                  <li key={step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <StepIcon state={state} />
                      {i < STEPS.length - 1 && (
                        <span
                          className={`w-px flex-1 ${i < done ? "bg-primary/40" : "bg-border"}`}
                        />
                      )}
                    </div>
                    <div className="pb-7">
                      <p
                        className={`text-sm font-medium ${
                          state === "pending" ? "text-muted-foreground" : "text-foreground"
                        }`}
                      >
                        {step}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {state === "complete"
                          ? "Completed"
                          : state === "active"
                            ? "In progress…"
                            : "Queued"}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {complete && (
              <div className="border-t border-border pt-6">
                <h2 className="text-lg">Investigation Complete</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Evidence collected across 5 intelligence sources. The report is ready for review.
                </p>
                <Link to="/report" className="btn-primary mt-4">
                  View Report
                </Link>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

function StepIcon({ state }: { state: "pending" | "active" | "complete" }) {
  if (state === "complete") {
    return (
      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-primary text-primary">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="m5 12.5 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }
  if (state === "active") {
    return (
      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-primary">
        <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
      </span>
    );
  }
  return <span className="h-6 w-6 rounded-full border border-border" />;
}