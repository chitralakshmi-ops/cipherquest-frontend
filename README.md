# CipherQuest

**Every URL tells a story. CipherQuest reveals the evidence behind it.**

CipherQuest is an evidence-based URL intelligence platform. You submit a suspicious link, and it produces an explainable investigation report: what was checked, what was found, why each finding matters, and how the verdict was reached. It favours investigation over verdicts, and evidence over black-box scoring.

**Live demo:** https://pixel-perfect-red-gamma.vercel.app

> The backend runs on a free hosting tier, so the first scan after a quiet period can take 30 to 60 seconds while it wakes up.

## What it does

- **Scan a URL** and watch the investigation progress in real time. Each step reflects work the backend has actually completed.
- **Read a structured report** with a risk level, a confidence figure, findings grouped by severity, an analysis timeline, and detailed URL, domain, DNS, TLS and threat intelligence.
- **Understand every finding.** Each one includes a plain-language "Why it matters" note.
- **Share a report** through a link that opens without logging in.
- **Create an account** with email and password, including email confirmation and password reset.

## Pages

| Route | Purpose |
|---|---|
| `/` | Landing page: what CipherQuest is, how it works, what it analyses |
| `/login` `/register` `/forgot-password` | Authentication |
| `/scan` | Start an investigation and follow its progress (login required) |
| `/report/:code` | The investigation report (public, so shared links work) |

## Tech stack

- **React 19** with **TanStack Start** and **TanStack Router** (file-based routing, server rendering)
- **Vite**, **TypeScript**
- **Tailwind CSS v4** with shadcn/ui-style components
- **Supabase Auth** for accounts and sessions
- Deployed on **Vercel**

The analysis engine lives in a separate repository: [cipherquest-backend](https://github.com/chitralakshmi-ops/cipherquest-backend).

## How it fits together

1. The user logs in through Supabase Auth.
2. The Scan page sends the URL to the backend with the user's access token.
3. The backend starts the investigation and returns an investigation code immediately.
4. The page polls the backend and advances its steps as timeline events are recorded.
5. When the investigation completes, the report page loads the full result from a public endpoint, so the same link works for anyone who has it.

## Run it locally

You need Node.js 22 or newer, plus a Supabase project and a running copy of the backend.

```bash
git clone https://github.com/chitralakshmi-ops/cipherquest-frontend.git
cd cipherquest-frontend
npm install
cp .env.example .env     # then fill in the three values below
npm run dev
```

The dev server runs at `http://localhost:8080`.

### Environment variables

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase **publishable** (anon) key. Never use a service role key here. |
| `VITE_API_BASE_URL` | Address of the backend API, with no trailing slash (for local work, `http://localhost:8000`) |

`VITE_` variables are compiled into the site at build time, so never put a secret in one.

## Project structure

```
src/
  routes/        One file per page (index, login, register, forgot-password, scan, report.$code)
  components/    Shared UI (top bars, auth card, route guard)
  hooks/         use-auth: tracks the logged-in session
  lib/           supabase.ts (client) and api.ts (backend calls)
```

## Deployment

The site is deployed on Vercel from the `main` branch.

- Install command override: `npm install`
- Environment variable `NITRO_PRESET=vercel`, so the build targets Vercel
- The three `VITE_` variables above, set in the project settings

In Supabase, the site address must be listed under **Authentication → URL Configuration**, and the backend must allow the site's origin in its CORS settings.

## Known limitations

- Only one reputation source (Google Safe Browsing) is checked, and the report says so.
- Page content is not analysed. CipherQuest looks at the URL, domain, DNS, certificate and redirects.
- Report links are public to anyone who has the link, by design.
- Supabase's built-in email sending has a low hourly limit.

## Attribution

Reputation findings come from Google Safe Browsing. Advisory provided by Google.
