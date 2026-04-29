# Portfolio copy

## A. Portfolio card

**Title:** ReleasePilot  

**Subtitle:** Release and incident control center for safer software delivery.

**Short description:**  
Production release and incident control center for planning deployments, scoring release risk, simulating rollbacks, and generating audit-ready release timelines.

**Bullets**

- Release risk scoring and deployment checklists
- Simulated deployment and rollback state machine
- Incident timeline, status updates, and postmortem workflow

**Tags:** Next.js · TypeScript · DevOps · Incident Management · System Reliability

**Buttons:** View Live Demo · Read Case Study  

*(Point “View Live Demo” at your deployed URL once `NEXT_PUBLIC_SITE_URL` / hosting is live.)*

---

## B. Short case study copy

**Problem**  
Teams need a shared control layer for production changes: clarity on risk, verification, when to roll back, and how to communicate — not just a ticket or a green build.

**Solution**  
ReleasePilot is a dark, command-center UI that models releases, scores risk from structured attributes, runs a deterministic deployment state machine (simulated), links incidents, generates template-based status updates, and produces audit-style timelines and postmortem drafts.

**Why this is not CRUD**  
The core is **behavioral logic**: weighted risk scoring, pure transition functions for deployment states, and narrative generators — not simple create/read/update/delete over rows. The UI exists to make that logic legible to operators and stakeholders.

**Core architecture**  
Next.js App Router, TypeScript domain types, pure engines (`riskScoring`, `deploymentEngine`, `auditLog`, status/postmortem templates), React context for session state with optional `localStorage` persistence.

**Real vs demo**  
**Real in repo:** scoring rules, state machine, audit model, templates, tests.  
**Demo:** no real deploys, no CI/CD or observability APIs, no database — synthetic releases/incidents.

**What it demonstrates**  
Lead-level ownership of release safety: how I structure domain logic, keep demo boundaries honest, and ship a cohesive product narrative for interviews and portfolio.

---

## C. LinkedIn launch post

**Professional version**  
I shipped **ReleasePilot**, a release and incident control center built with Next.js and TypeScript. It models deployment risk, a deterministic deployment simulator, rollback workflow, incident linkage, and template-driven status updates and postmortems. The public build uses synthetic data and does not touch real infrastructure — the scoring and state machine are real, extensible logic. Case study and live demo are linked from the repository.

**Builder-focused version**  
I wanted a portfolio piece that reflects how I actually think about production: risk, verification, rollback, communication, and learning loops — not just features shipped. ReleasePilot is that control layer in miniature: honest demo boundaries, real TypeScript engines, and a UI that reads like an operations console. If shipping safely matters to your team, you’ll recognize the story.

---

## D. Interview talking points

**What is ReleasePilot?**  
A portfolio-grade web app that demonstrates the operational layer around releases: risk scoring, simulated deployment pipeline, rollback path, incidents, status comms, and postmortems.

**Why did you build it?**  
To show how I structure production-minded domain logic and UX — not only feature delivery — and to give interviewers a concrete artifact for “how do you think about incidents and rollbacks?”

**Why is it not CRUD?**  
The interesting parts are deterministic rules and state transitions (risk weights, deployment machine, audit events), not generic CRUD screens.

**What is real vs simulated?**  
Real: TypeScript engines, scoring, transitions, templates, tests. Simulated: infrastructure, monitoring feeds, CI/CD hooks, database persistence.

**How does risk scoring work?**  
Weighted factors derived from release metadata (e.g. migrations, blast radius, auth/billing surfaces) summed into a 0–100 score with levels and a recommended action.

**How does the deployment state machine work?**  
Explicit states (queue, preflight, deploy, verify, monitor, warning, rollback recommended, rolling back, rolled back, etc.) with pure handlers and audit events on each transition.

**How does rollback work?**  
User-driven steps: recommend rollback → start rollback → complete rollback, with timeline and audit trail — all local/simulated.

**What would real integrations look like?**  
Deploy webhooks (GitHub Actions, Vercel), health checks and error budgets from Datadog/Sentry, paging (PagerDuty/Slack), and durable storage for audit and incidents.

**What does this demonstrate about you as a lead developer?**  
Systems thinking, honest scoping, strong TypeScript modeling, UX that matches operator mental models, and clear communication of technical tradeoffs and demo boundaries.
