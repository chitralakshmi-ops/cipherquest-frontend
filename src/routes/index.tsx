import { createFileRoute, Link } from "@tanstack/react-router";
import {
  FileSearch,
  ScrollText,
  ShieldCheck,
  Link2,
  Globe,
  Network,
  Lock,
  Radar,
  ArrowRight,
} from "lucide-react";
import { LogoMark, SiteFooter } from "@/components/brand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CipherQuest — Every URL tells a story" },
      {
        name: "description",
        content:
          "CipherQuest is an evidence-based URL intelligence platform that produces explainable investigation reports.",
      },
      { property: "og:title", content: "CipherQuest — Every URL tells a story" },
      {
        property: "og:description",
        content:
          "CipherQuest is an evidence-based URL intelligence platform that produces explainable investigation reports.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const TRUST = [
  {
    icon: FileSearch,
    title: "Evidence-Based Analysis",
    body: "Every conclusion is traced to a recorded signal — registration records, certificates, DNS, and reputation sources.",
  },
  {
    icon: ScrollText,
    title: "Explainable Findings",
    body: "Each finding is written in plain language with a note on why the indicator matters in practice.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Methodology",
    body: "The full collection timeline is published with the report, so any reviewer can retrace the investigation.",
  },
];

const STEPS = ["Submit URL", "Analyze Signals", "Collect Evidence", "Generate Intelligence Report"];

const ANALYZE = [
  { icon: Link2, title: "URL Intelligence", body: "Structure, parameters, and redirect chains." },
  { icon: Globe, title: "Domain Intelligence", body: "Registrar, age, and ownership records." },
  { icon: Network, title: "DNS Intelligence", body: "A, MX, and nameserver configuration." },
  { icon: Lock, title: "TLS Intelligence", body: "Certificate issuer, validity, and coverage." },
  { icon: Radar, title: "Threat Intelligence", body: "Blocklist status and reputation sources." },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-2 text-primary">
            <LogoMark className="h-6 w-6" />
            <span className="font-serif text-lg font-semibold tracking-tight">CipherQuest</span>
          </div>
          <nav className="flex items-center gap-3 text-sm">
            <a href="#how-it-works" className="px-2 text-muted-foreground hover:text-foreground">
              How It Works
            </a>
            <Link to="/login" className="btn-outline">
              Login
            </Link>
            <Link to="/register" className="btn-primary">
              Register
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <p className="label-eyebrow">URL Intelligence Reports</p>
            <h1 className="mt-4 text-5xl leading-[1.08]">Every URL tells a story.</h1>
            <p className="mt-3 font-serif text-2xl text-muted-foreground">
              CipherQuest reveals the evidence behind it.
            </p>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              CipherQuest examines a link the way an investigator would: gathering registration
              records, certificate data, DNS configuration, and reputation signals into a single
              documented case file. Each finding is stated with its supporting evidence and the
              reasoning behind it, so you can judge the verdict rather than trust a score.
            </p>
            <Link to="/scan" className="btn-primary mt-8">
              Start Investigation
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="card-surface p-7">
            <div className="flex items-start justify-between border-b border-border pb-4">
              <div>
                <p className="label-eyebrow">Investigation Report</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">CQ-2026-08841</p>
              </div>
              <span className="rounded-sm bg-risk-high-tint px-2.5 py-1 text-xs font-medium text-risk-high">
                High Risk
              </span>
            </div>
            <div className="space-y-3 pt-5">
              <div className="h-2 w-4/5 rounded-full bg-muted" />
              <div className="h-2 w-full rounded-full bg-muted" />
              <div className="h-2 w-3/5 rounded-full bg-muted" />
            </div>
            <div className="mt-6 space-y-2 border-t border-border pt-5 font-mono text-xs text-muted-foreground">
              <p>domain_age ......... 6 days</p>
              <p>tls_issuer ......... Let&apos;s Encrypt R11</p>
              <p>blocklists ......... 2 of 9 flagged</p>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
            {TRUST.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <Icon className="h-6 w-6 text-primary" strokeWidth={1.4} />
                <h3 className="mt-4 text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-20">
          <p className="label-eyebrow">How It Works</p>
          <h2 className="mt-3 text-3xl">Four steps from link to case file.</h2>
          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-stretch">
            {STEPS.map((step, i) => (
              <div key={step} className="flex flex-1 items-center gap-4">
                <div className="card-surface flex-1 p-5">
                  <span className="font-mono text-xs text-muted-foreground">
                    0{i + 1}
                  </span>
                  <p className="mt-2 font-serif text-base font-semibold">{step}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden h-5 w-5 shrink-0 text-muted-foreground lg:block"
                    strokeWidth={1.3}
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <p className="label-eyebrow">What We Analyze</p>
            <h2 className="mt-3 text-3xl">Five evidence sources per investigation.</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {ANALYZE.map(({ icon: Icon, title, body }) => (
                <div key={title} className="border-t border-border pt-5">
                  <Icon className="h-5 w-5 text-primary" strokeWidth={1.4} />
                  <h3 className="mt-3 text-base">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-20">
          <p className="label-eyebrow">Report Preview</p>
          <h2 className="mt-3 text-3xl">An excerpt from a real investigation.</h2>
          <div className="card-surface mt-8 p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-5">
              <p className="font-mono text-sm">secure-billing-verify.account-review-portal.co</p>
              <p className="font-mono text-xs text-muted-foreground">Generated 12 Aug 2026</p>
            </div>

            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <div>
                <p className="label-eyebrow">Risk Summary</p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="rounded-sm bg-risk-high-tint px-2.5 py-1 text-xs font-medium text-risk-high">
                    High
                  </span>
                  <span className="font-mono text-sm text-muted-foreground">
                    confidence 92% · 7 indicators
                  </span>
                </div>
              </div>
              <div>
                <p className="label-eyebrow">Evidence Summary</p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  <li>Domain registered 6 days ago</li>
                  <li>WHOIS ownership redacted by privacy service</li>
                  <li>Credential form served on a look-alike subdomain</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <p className="label-eyebrow">Investigation Timeline</p>
              <ul className="mt-3 space-y-2 font-mono text-xs text-muted-foreground">
                <li>09:14:02 — URL submitted, normalized, redirect chain resolved</li>
                <li>09:14:05 — WHOIS record retrieved from registrar</li>
                <li>09:14:09 — TLS certificate fetched and validated</li>
                <li>09:14:13 — Reputation sources queried, report compiled</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
