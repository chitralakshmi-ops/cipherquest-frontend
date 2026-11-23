import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { AuthTopBar } from "@/components/brand";
import { RequireAuth } from "@/components/require-auth";

export const Route = createFileRoute("/report")({
  head: () => ({
    meta: [
      { title: "Investigation Report — CipherQuest" },
      {
        name: "description",
        content: "A full evidence-based CipherQuest investigation report with findings, timeline, and verdict.",
      },
      { property: "og:title", content: "Investigation Report — CipherQuest" },
      {
        property: "og:description",
        content: "A full evidence-based CipherQuest investigation report with findings, timeline, and verdict.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <RequireAuth>
      <ReportPage />
    </RequireAuth>
  ),
});
const INVESTIGATION_ID = "CQ-2026-08841";
const TARGET_URL = "https://secure-billing-verify.account-review-portal.co/login?ref=inv-8841";
const REPORT_URL = `https://cipherquest.app/r/${INVESTIGATION_ID}`;

const FINDINGS = [
  {
    severity: "High Severity",
    tone: "high" as const,
    items: [
      {
        title: "Domain registered 6 days ago",
        body: "account-review-portal.co was created on 6 August 2026 through a registrar with bulk-registration patterns.",
        why: "Recently registered domains are frequently used in phishing campaigns, often within days of going live.",
      },
      {
        title: "Credential form on a look-alike subdomain",
        body: "The /login path serves a password form whose branding imitates a payment provider unrelated to the registered owner.",
        why: "Brand imitation combined with credential capture is the defining pattern of account-takeover phishing.",
      },
      {
        title: "Listed on 2 of 9 reputation sources",
        body: "Two independent feeds flagged the host as suspicious within the last 48 hours.",
        why: "Early multi-source agreement indicates the campaign is already active against other targets.",
      },
    ],
  },
  {
    severity: "Medium Severity",
    tone: "medium" as const,
    items: [
      {
        title: "WHOIS ownership redacted",
        body: "Registrant name, organization, and contact details are hidden behind a privacy service.",
        why: "Privacy protection is legitimate on its own, but it removes accountability when paired with other risk signals.",
      },
      {
        title: "Two-hop redirect chain before landing",
        body: "The submitted link passes through a shortener and a tracking host before reaching the final page.",
        why: "Redirect layering is commonly used to evade link scanners and obscure the true destination.",
      },
    ],
  },
  {
    severity: "Low Severity",
    tone: "low" as const,
    items: [
      {
        title: "Short-lived TLS certificate",
        body: "A 90-day certificate issued by Let's Encrypt R11 four days ago covers the host.",
        why: "Free short-lived certificates are ordinary on the modern web, but offer no identity verification.",
      },
      {
        title: "No MX records configured",
        body: "The domain cannot receive email despite presenting an account-support experience.",
        why: "A support-branded site with no mail capability suggests infrastructure built for a single short campaign.",
      },
    ],
  },
];

const TIMELINE = [
  ["09:14:02", "URL submitted and normalized; redirect chain resolved to final host."],
  ["09:14:05", "WHOIS record retrieved from registrar; creation date and privacy status recorded."],
  ["09:14:07", "DNS zone queried for A, MX, and NS records."],
  ["09:14:09", "TLS certificate fetched, chain validated, SAN entries enumerated."],
  ["09:14:11", "Page content sampled; credential form and brand assets identified."],
  ["09:14:13", "Nine reputation sources queried; two positive matches recorded."],
  ["09:14:15", "Evidence set closed and intelligence report compiled."],
];

const SECTIONS: { title: string; rows: [string, string][] }[] = [
  {
    title: "URL Intelligence",
    rows: [
      ["Full URL", TARGET_URL],
      ["Host", "secure-billing-verify.account-review-portal.co"],
      ["Path", "/login"],
      ["Query parameters", "ref=inv-8841"],
      ["Redirect chain", "bit.ly/3xQm2 → tr.clickmetric.io → final host"],
    ],
  },
  {
    title: "Domain Intelligence",
    rows: [
      ["Registered domain", "account-review-portal.co"],
      ["Registrar", "NameSilo, LLC"],
      ["Creation date", "2026-08-06"],
      ["Domain age", "6 days"],
      ["WHOIS privacy", "Enabled (PrivacyGuardian)"],
    ],
  },
  {
    title: "DNS Intelligence",
    rows: [
      ["A records", "185.199.14.72, 185.199.14.98"],
      ["MX records", "none"],
      ["Nameservers", "ns1.cloud-dns-hub.net, ns2.cloud-dns-hub.net"],
      ["TTL", "300s"],
    ],
  },
  {
    title: "TLS Intelligence",
    rows: [
      ["Issuer", "Let's Encrypt R11"],
      ["Valid from", "2026-08-08"],
      ["Valid to", "2026-11-06"],
      ["SAN entries", "account-review-portal.co, *.account-review-portal.co"],
      ["Chain status", "Valid"],
    ],
  },
  {
    title: "Threat Intelligence",
    rows: [
      ["Blocklist status", "Listed (2 of 9 sources)"],
      ["Reputation sources", "PhishTank: flagged · URLhaus: flagged · 7 others: clean"],
      ["Known associations", "Shares nameservers with 41 domains registered the same week"],
      ["First seen", "2026-08-10"],
    ],
  },
];

const TONES = {
  high: "bg-risk-high-tint text-risk-high",
  medium: "bg-risk-medium-tint text-risk-medium",
  low: "bg-risk-low-tint text-risk-low",
};

function ReportPage() {
  const [copied, setCopied] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <AuthTopBar />
      <main className="mx-auto max-w-[840px] px-6 py-14">
        <header className="border-b border-border pb-6">
          <p className="label-eyebrow">Investigation Report</p>
          <h1 className="mt-3 break-all font-mono text-xl font-medium">{TARGET_URL}</h1>
          <div className="mt-4 flex flex-wrap gap-x-10 gap-y-2 text-sm text-muted-foreground">
            <span>
              Investigation ID <span className="font-mono text-foreground">{INVESTIGATION_ID}</span>
            </span>
            <span>
              Generated <span className="font-mono text-foreground">12 Aug 2026, 09:14 UTC</span>
            </span>
          </div>
        </header>

        <section className="card-surface mt-10 p-7">
          <p className="label-eyebrow">Risk Assessment</p>
          <div className="mt-5 grid gap-6 sm:grid-cols-3">
            <div>
              <span className={`inline-block rounded-sm px-3 py-1 text-sm font-medium ${TONES.high}`}>
                High Risk
              </span>
            </div>
            <div>
              <p className="font-mono text-2xl">92%</p>
              <p className="mt-1 text-sm text-muted-foreground">Confidence</p>
            </div>
            <div>
              <p className="font-mono text-2xl">7</p>
              <p className="mt-1 text-sm text-muted-foreground">Significant Indicators Found</p>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl">Evidence Summary</h2>
          {FINDINGS.map((group) => (
            <div key={group.severity} className="mt-8">
              <div className="flex items-center gap-3">
                <span className={`rounded-sm px-2.5 py-1 text-xs font-medium ${TONES[group.tone]}`}>
                  {group.severity}
                </span>
                <span className="text-xs text-muted-foreground">{group.items.length} findings</span>
              </div>
              <div className="mt-4 divide-y divide-border border-y border-border">
                {group.items.map((f) => (
                  <div key={f.title} className="py-5">
                    <h3 className="text-base">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                    <p className="mt-2 text-sm italic leading-relaxed text-muted-foreground">
                      Why it matters: {f.why}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="text-2xl">Analysis Timeline</h2>
          <ol className="mt-5 border-l border-border pl-6">
            {TIMELINE.map(([time, event]) => (
              <li key={time} className="relative pb-5 last:pb-0">
                <span className="absolute -left-[1.655rem] top-1.5 h-2 w-2 rounded-full border border-primary bg-background" />
                <p className="font-mono text-xs text-muted-foreground">{time} UTC</p>
                <p className="mt-1 text-sm">{event}</p>
              </li>
            ))}
          </ol>
        </section>

        {SECTIONS.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className="text-2xl">{section.title}</h2>
            <dl className="mt-5 divide-y divide-border border-y border-border">
              {section.rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[220px_1fr] sm:gap-6">
                  <dt className="text-sm text-muted-foreground">{k}</dt>
                  <dd className="break-all font-mono text-sm">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        <section className="mt-12">
          <h2 className="text-2xl">Investigation Conclusion</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
            This link should not be trusted. The page asks visitors to enter account credentials on a
            domain that was registered less than a week ago, hides its owner behind a privacy service,
            and reaches its destination only after passing through two intermediate redirects. The
            certificate is valid but proves nothing about who operates the site, and the domain cannot
            even receive email — a strong sign the infrastructure was assembled for a short campaign
            rather than a real business. Two independent reputation sources have already flagged the
            host. Taken together, the evidence supports a high-risk verdict: treat any message
            containing this link as a phishing attempt, avoid entering credentials, and report it to
            your security team.
          </p>
        </section>

        <section className="card-surface mt-12 p-7">
          <p className="label-eyebrow">Shareable Report</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Investigation ID</p>
                <p className="font-mono text-sm">{INVESTIGATION_ID}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Report URL</p>
                <p className="break-all font-mono text-sm">{REPORT_URL}</p>
              </div>
            </div>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                navigator.clipboard?.writeText(REPORT_URL);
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
