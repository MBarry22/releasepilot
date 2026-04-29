# Deployment (Vercel)

## Prerequisites

- Node.js 20+ (matches typical Vercel environments).
- Repository pushed to GitHub, GitLab, or Bitbucket.

## Import project

1. Open [Vercel](https://vercel.com) → **Add New** → **Project**.
2. Import the repository; framework preset **Next.js** (auto-detected).
3. Root directory: repository root (default).
4. **Build command:** `npm run build`  
5. **Output:** Next.js default (no custom output directory).
6. **Install command:** `npm install` (default).

## Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Recommended for production | Absolute site URL for Open Graph / `metadataBase` (e.g. `https://releasepilot.example.com`). Omit trailing slash. |
| `NEXT_PUBLIC_GITHUB_REPO_URL` | Optional | If set, **GitHub** appears in the header. |
| `NEXT_PUBLIC_PORTFOLIO_URL` | Optional | If set, **Portfolio** appears in the header. |

See **`.env.example`**. Do not set URLs you do not own; leave variables empty until values are real.

There is **no** server-side secret required for the public demo.

## Commands (local / CI)

| Task | Command |
|------|---------|
| Dev server | `npm run dev` |
| Unit tests | `npm run test` |
| Lint | `npm run lint` |
| Production build | `npm run build` |

## Post-deploy smoke test

1. Open `/` — landing loads; demo disclosure visible.
2. Open `/dashboard`.
3. Click **Run hero demo sequence** — completes without errors.
4. Open **ASTRYX Asset Assignment Fix** (`/releases/rel-astryx-asset-assignment-fix`).
5. **Start rollback** → **Complete rollback** (if not already past that state).
6. **Generate status update** — three variants appear.
7. **Create / refresh postmortem** — content appears; link to `/postmortems` works.
8. Open `/incidents` — seeded incidents visible.
9. Open `/postmortems` — list/detail usable.
10. Open `/case-study` — architecture and “real vs demo” accurate.
11. Resize to mobile (or device toolbar) and open the hero release detail — no horizontal overflow; deployment controls and timeline usable.

## Metadata / social preview check

- With `NEXT_PUBLIC_SITE_URL` set, share the production URL in [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) or Twitter/X card validators to refresh cache after first deploy.
- Confirm title: **ReleasePilot — Release & Incident Control Center** (or page title · ReleasePilot).
- Confirm description matches `src/lib/siteMetadata.ts` (`SITE_DESCRIPTION`).

## Common issues

| Symptom | Likely cause |
|---------|----------------|
| Wrong OG URL | `NEXT_PUBLIC_SITE_URL` missing, wrong protocol, or trailing slash inconsistency. Use full `https://` URL. |
| Stale preview | CDN cache; use debugger “scrape again” after redeploy. |
| State feels “stuck” | Session persisted in `localStorage`; clear site data for the origin to reset the demo. |
| Build fails on types | Run `npm run build` locally before pushing. |

## Demo boundary (production)

- The deployed app is a **portfolio demonstration**: deterministic simulator, synthetic incidents, optional browser session persistence only.
- Do **not** market it as connected to live CI/CD, production deploy APIs, or real monitoring unless you implement those integrations.
