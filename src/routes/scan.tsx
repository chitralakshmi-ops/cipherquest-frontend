
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AuthTopBar } from "@/components/brand";
import { RequireAuth } from "@/components/require-auth";
import { ApiError, createInvestigation, getInvestigation, type TimelineEvent } from "@/lib/api";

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

// Real progress: the backend records a timeline event as each analysis step finishes.
// These are the event counts at which each of the first three steps is finished.
// The last step finishes when the backend marks the investigation complete.
const STEP_EVENT_THRESHOLDS = [2, 4, 5];

type Phase = "idle" | "running" | "complete" | "failed";

function stepsDone(eventCount: number, phase: Phase) {
  if (phase === "complete") return STEPS.length;
  return STEP_EVENT_THRESHOLDS.filter((t) => eventCount >= t).length;
}

function ScanPage() {
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [code, setCode] = useState<string | null>(null);
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting || phase === "running") return;

    setError(null);
    setEvents([]);
    setCode(null);
    setSubmitting(true);

    try {
      const created = await createInvestigation(url.trim());
      setCode(created.investigation_code);
      setPhase("running");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        navigate({ to: "/login" });
        return;
      }
      setError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
      setPhase("idle");
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    if (!code || phase !== "running") return;

    const investigationCode = code;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const startedAt = Date.now();

    async function poll() {
      try {
        const inv = await getInvestigation(investigationCode);
        if (cancelled) return;
        setEvents(inv.timeline);
        if (inv.status === "complete") {
          setPhase("complete");
          return;
        }
        if (inv.status === "failed") {
          setError("The investigation could not be completed. Please try again.");
          setPhase("failed");
          return;
        }
      } catch (err) {
        if (cancelled) return;
        if (err instanceof ApiError && err.status === 401) {
          navigate({ to: "/login" });
          return;
        }
        // Other errors may be temporary, so keep polling until the time limit.
      }

      if (Date.now() - startedAt > 120000) {
        setError("The investigation is taking longer than expected. Please try again.");
        setPhase("failed");
        return;
      }
      timer = setTimeout(poll, 1500);
    }

    timer = setTimeout(poll, 800);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [code, phase, navigate]);

  const done = stepsDone(events.length, phase);
  const complete = phase === "complete";
  const showProgress = phase === "running" || phase === "complete";

  return (
    <div className="min-h-screen bg-background">
      <AuthTopBar />
      <main className="mx-auto max-w-[640px] px-6 py-16">
        <h1 className="text-3xl">Start Investigation</h1>
        <p className="mt-2 text-muted-foreground">Enter a URL to begin analysis.</p>

        <form className="mt-8 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/path"
            className="field-input font-mono text-sm sm:flex-1"
            required
          />
          <button
            type="submit"
            className="btn-primary whitespace-nowrap"
            disabled={submitting || phase === "running"}
          >
            Start Investigation
          </button>
        </form>

        {error && <p className="mt-3 text-sm text-destructive">{error}</p>}

        {showProgress && (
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
                  Evidence collected across six analysis modules. The report is ready for review.
                </p>
                {code && (
                  <p className="mt-2 font-mono text-xs text-muted-foreground">
                    Investigation ID: {code}
                  </p>
                )}
                {code && (
                  <Link to="/report/$code" params={{ code }} className="btn-primary mt-4">
                    View Report
                  </Link>
                )}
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