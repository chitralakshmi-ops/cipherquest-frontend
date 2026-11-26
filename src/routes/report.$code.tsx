import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { AuthTopBar, Wordmark } from "@/components/brand";
import { useAuth } from "@/hooks/use-auth";
import { ApiError, getPublicReport, type Report } from "@/lib/api";

export const Route = createFileRoute("/report/$code")({
  head: () => ({
    meta: [
      { title: "Investigation Report \u2014 CipherQuest" },
      {
        name: "description",
        content: "A full evidence-based CipherQuest investigation report with findings, timeline, and verdict.",
      },
      { property: "og:title", content: "Investigation Report \u2014 CipherQuest" },
      {
        property: "og:description",
        content: "A full evidence-based CipherQuest investigation report with findings, timeline, and verdict.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportPage,
});

const TONES = {
  high: "bg-risk-high-tint text-risk-high",
  medium: "bg-risk-medium-tint text-risk-medium",
  low: "bg-risk-low-tint text-risk-low",
};

const SEVERITIES = [
  { key: "High", label: "High Severity", tone: "high" },
  { key: "Medium", label: "Medium Severity", tone: "medium" },
  { key: "Low", label: "Low Severity", tone: "low" },
] as const;

// The redirect rows live inside URL Intelligence, as in the original report design.
const SECTION_ORDER = [
  { title: "URL Intelligence", modules: ["url", "redirect"] },
  { title: "Domain Intelligence", modules: ["domain"] },
  { title: "DNS Intelligence", modules: ["dns"] },
  { title: "TLS Intelligence", modules: ["tls"] },
  { title: "Threat Intelligence", modules: ["threat"] },
];

function formatGenerated(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Unknown";
  const text = d.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  });
  return `${text} UTC`;
}

function PublicTopBar() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex h-14 max-w-5xl items-center px-6">
        <Wordmark to="/" />
      </div>
    </header>
  );
}

function TopBar() {
  const { session, loading } = useAuth();
  if (loading) return <header className="h-14 border-b border-border bg-card" />;
  return session ? <AuthTopBar /> : <PublicTopBar />;
}

function StatusView({
  title,
  message,
  showHome,
}: {
  title: string;
  message: string;
  showHome?: boolean;
}) {
  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <main className="mx-auto max-w-[840px] px-6 py-14">
        <p className="label-eyebrow">Investigation Report</p>
        <h1 className="mt-3 text-2xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{message}</p>
        {showHome && (
          <p className="mt-5 text-sm">
            <Link to="/" className="text-primary hover:underline">
              Back to CipherQuest
            </Link>
          </p>
        )}
      </main>
    </div>
  );
}

function ReportPage() {
  const { code } = Route.useParams();
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setReport(null);
    setError(null);

    let cancelled = false;
    let hasReport = false;
    let timer: ReturnType<typeof setTimeout>;
    const startedAt = Date.now();

    async function load() {
      try {
        const r = await getPublicReport(code);
        if (cancelled) return;
        hasReport = true;
        setReport(r);
        setError(null);
        if (r.status === "running" && Date.now() - startedAt < 120000) {
          timer = setTimeout(load, 2000);
        }
      } catch (err) {
        if (cancelled) return;
        const notFound = err instanceof ApiError && err.status === 404;
        if (hasReport && !notFound && Date.now() - startedAt < 120000) {
          timer = setTimeout(load, 2000);
          return;
        }
        setError(err instanceof ApiError ? err.message : "Something went wrong loading this report.");
      }
    }

    load();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [code]);

  if (!report) {
    if (error) return <StatusView title="Report not found" message={error} showHome />;
    return <StatusView title="Loading report..." message="Retrieving the investigation record." />;
  }

  if (report.status === "running") {
    return (
      <StatusView
        title="Investigation in progress"
        message="Evidence is still being collected. This page will update automatically when the report is ready."
      />
    );
  }

  if (report.status === "failed") {
    return (
      <StatusView
        title="Investigation could not be completed"
        message="Something went wrong while collecting evidence for this address. Please start a new investigation."
        showHome
      />
    );
  }

  const level = report.risk_level;
  const riskTone = level
    ? TONES[level.toLowerCase() as keyof typeof TONES]
    : "bg-muted text-muted-foreground";
  const reportUrl = `${window.location.origin}/report/${report.investigation_code}`;

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <main className="mx-auto max-w-[840px] px-6 py-14">
        <header className="border-b border-border pb-6">
          <p className="label-eyebrow">Investigation Report</p>
          <h1 className="mt-3 break-all font-mono text-xl font-medium">{report.target_url}</h1>
          <div className="mt-4 flex flex-wrap gap-x-10 gap-y-2 text-sm text-muted-foreground">
            <span>
              Investigation ID{" "}
              <span className="font-mono text-foreground">{report.investigation_code}</span>
            </span>
            <span>
              Generated{" "}
              <span className="font-mono text-foreground">{formatGenerated(report.created_at)}</span>
            </span>
          </div>
        </header>

        <section className="card-surface mt-10 p-7">
          <p className="label-eyebrow">Risk Assessment</p>
          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            <div>
              <span className={`inline-block rounded-sm px-3 py-1 text-sm font-medium ${riskTone}`}>
                {level ? `${level} Risk` : "Unrated"}
              </span>
            </div>
            <div>
              <p className="font-mono text-2xl">
                {report.confidence != null ? `${Math.round(report.confidence)}%` : "-"}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">Confidence</p>
            </div>
            <div>
              <p className="font-mono text-2xl">{report.significant_indicators ?? "-"}</p>
              <p className="mt-1 text-sm text-muted-foreground">Significant Indicators Found</p>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl">Evidence Summary</h2>
          {SEVERITIES.map((sev) => {
            const items = report.evidence[sev.key] ?? [];
            return (
              <div key={sev.key} className="mt-8">
                <div className="flex items-center gap-3">
                  <span className={`rounded-sm px-2.5 py-1 text-xs font-medium ${TONES[sev.tone]}`}>
                    {sev.label}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {items.length} {items.length === 1 ? "finding" : "findings"}
                  </span>
                </div>
                {items.length > 0 ? (
                  <div className="mt-4 divide-y divide-border border-y border-border">
                    {items.map((f, i) => (
                      <div key={`${f.title}-${i}`} className="py-5">
                        <h3 className="text-base">{f.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                        <p className="mt-2 text-sm italic leading-relaxed text-muted-foreground">
                          Why it matters: {f.why_it_matters}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 border-y border-border py-5 text-sm text-muted-foreground">
                    No findings in this category.
                  </p>
                )}
              </div>
            );
          })}
        </section>

        <section className="mt-12">
          <h2 className="text-2xl">Analysis Timeline</h2>
          <ol className="mt-5 border-l border-border pl-6">
            {report.timeline.map((ev, i) => (
              <li key={i} className="relative pb-5 last:pb-0">
                <span className="absolute -left-[1.655rem] top-1.5 h-2 w-2 rounded-full border border-primary bg-background" />
                <p className="font-mono text-xs text-muted-foreground">{ev.time} UTC</p>
                <p className="mt-1 text-sm">{ev.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {SECTION_ORDER.map((section) => {
          const rows = section.modules.flatMap((m) => report.intelligence[m] ?? []);
          if (rows.length === 0) return null;
          return (
            <section key={section.title} className="mt-12">
              <h2 className="text-2xl">{section.title}</h2>
              <dl className="mt-5 divide-y divide-border border-y border-border">
                {rows.map((row, i) => (
                  <div key={`${row.key}-${i}`} className="grid gap-1 py-3.5 sm:grid-cols-[220px_1fr] sm:gap-6">
                    <dt className="text-sm text-muted-foreground">{row.key}</dt>
                    <dd className="break-all font-mono text-sm">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        })}

        <section className="mt-12">
          <h2 className="text-2xl">Investigation Conclusion</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            {report.conclusion ?? "No conclusion was recorded for this investigation."}
          </p>
        </section>

        <section className="card-surface mt-12 p-7">
          <p className="label-eyebrow">Shareable Report</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Investigation ID</p>
                <p className="font-mono text-sm">{report.investigation_code}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Report URL</p>
                <p className="break-all font-mono text-sm">{reportUrl}</p>
              </div>
            </div>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                navigator.clipboard?.writeText(reportUrl);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? <Check className="h-4 w-4" strokeWidth={1.5} /> : <Copy className="h-4 w-4" strokeWidth={1.5} />}
              {copied ? "Copied" : "Copy Link"}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}