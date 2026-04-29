# ReleasePilot

**Release and incident control center for safer software delivery.**

A portfolio-grade Next.js app that demonstrates production-style release planning: deterministic risk scoring, a deployment state machine (simulated), rollback workflow, audit-style timelines, template-generated status updates, and structured postmortems — **without** claiming to deploy real infrastructure in the public demo.

## Live demo

<!-- After deploying, set NEXT_PUBLIC_SITE_URL in Vercel and replace below. -->
**Live:** *(add your production URL here — e.g. from Vercel)*

## Screenshots

<!-- Add 3–6 images (see docs/screenshot-guide.md). Suggested: landing, dashboard, hero release detail, rollback state, status updates, case study. -->
| | |
|--|--|
| Landing | *`docs/screenshots/landing.png`* |
| Dashboard | *`docs/screenshots/dashboard.png`* |
| Release detail | *`docs/screenshots/release-detail.png`* |

## What it demonstrates

- Lead-level thinking: risk, verification, communication, recovery
- TypeScript domain model and pure transition functions
- Release readiness (checklists, approvals, rollback posture)
- Incident linkage and operational narrative (SEV levels, timelines)
- Honest separation of **real logic** vs **synthetic data / simulation**

## Demo flow (≈60–90s)

1. Open `/` → **Open dashboard**
2. **Run hero demo sequence** (ASTRYX Asset Assignment Fix)
3. Open the hero release → review risk and deployment timeline
4. **Start rollback** → **Complete rollback**
5. **Generate status update** → **Create / refresh postmortem**
6. Visit `/postmortems`, `/case-study`, optionally `/incidents`

Full narration: **`docs/demo-script.md`**.

## Features

| Area | Description |
|------|-------------|
| Risk scoring | Weighted 0–100 score with factors and recommended actions |
| Deployment engine | Deterministic state machine with audit events |
| Rollback | Explicit states through `rolling_back` → `rolled_back` |
| Incidents | Severity, service, timeline, release correlation |
| Status updates | Internal / customer / executive templates |
| Postmortems | Summary, impact, timeline, RC, action items |

## Real vs demo

| Real (in repo) | Demo / simulated |
|----------------|------------------|
| Risk scoring logic | No real deploys |
| Deployment state machine | No CI/CD or Git hooks |
| Audit event model | No monitoring APIs (Datadog/Sentry) |
| Status & postmortem templates | No database (optional `localStorage` session) |
| Unit tests for pure functions | No auth / billing |

## Architecture overview

- **Types:** `src/lib/releasepilot/types.ts`
- **Seed data:** `src/lib/releasepilot/seedData.ts`
- **Engines:** `riskScoring.ts`, `deploymentEngine.ts`, `statusUpdates.ts`, `postmortem.ts`, `auditLog.ts`
- **UI state:** `src/components/releasepilot/ReleasePilotProvider.tsx` (session + optional `localStorage`)
- **Optional links:** `src/lib/projectLinks.ts` (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GITHUB_REPO_URL`, `NEXT_PUBLIC_PORTFOLIO_URL`)

See **`docs/architecture.md`** for detail. Deployment: **`docs/deployment.md`**. Portfolio copy: **`docs/portfolio-copy.md`**.

## Routes

| Path | Purpose |
|------|---------|
| `/` | Landing |
| `/dashboard` | Command center, hero CTA, audit snapshot |
| `/releases` | Filterable release list |
| `/releases/[id]` | Risk, checklist, deployment controls, audit |
| `/incidents` | Incident response view |
| `/postmortems` | Structured postmortems |
| `/case-study` | Portfolio narrative |
| `/runbook` | Operating model |

## Tech stack

- Next.js (App Router), React 19, TypeScript
- Tailwind CSS 4
- Vitest for unit tests (pure functions)

## How to run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment (optional)

Copy `.env.example` to `.env.local` and set URLs only when you have real values.

## How to test / lint / build

```bash
npm run test
npm run lint
npm run build
```

## Future integrations

- GitHub Actions, Vercel deployment APIs
- Sentry / Datadog
- Slack / Teams
- Linear / Jira
- Postgres + feature flag providers

## Responsible demo note

ReleasePilot is intentionally scoped as a **credible operations UX** with **honest boundaries**. It does not connect to live deployment or monitoring systems unless you add those integrations. Synthetic data and a local simulator are features, not limitations — they keep the story truthful on a resume, in interviews, and on GitHub.

---

**Portfolio card**  
**Title:** ReleasePilot  
**Subtitle:** Release and incident control center for safer software delivery.
# releasepilot
