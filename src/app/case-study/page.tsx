import Link from "next/link";
import { DemoNote } from "@/components/releasepilot/DemoNote";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-10 border-b border-rp-border pb-2 text-lg font-semibold text-rp-text first:mt-0">
      {children}
    </h2>
  );
}

export default function CaseStudyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6 leading-relaxed text-rp-text-secondary">
      <header className="space-y-3 border-b border-rp-border pb-8">
        <p className="rp-section-label">Portfolio</p>
        <h1 className="text-3xl font-bold tracking-tight text-rp-text md:text-4xl">
          Case study: ReleasePilot
        </h1>
        <p className="text-lg font-medium text-rp-text-secondary">
          Release and incident control center for safer software delivery.
        </p>
      </header>

      <DemoNote />

      <section className="rp-card p-6">
        <h2 className="text-lg font-semibold text-rp-text">Architecture flow</h2>
        <pre className="mt-4 overflow-x-auto rounded-lg border border-rp-border-muted bg-rp-bg-subtle p-4 font-mono text-[11px] leading-relaxed text-cyan-200/90 sm:text-xs">
          {`Release ──► Risk score ──► Preflight ──► Deploy
   │                                    │
   └──────────── Verify ◄────────────────┘
                │
         Monitor / incident path
                │
    Status updates ◄──► Postmortem`}
        </pre>
      </section>

      <section>
        <SectionTitle>Overview</SectionTitle>
        <p className="mt-4">
          ReleasePilot is a portfolio-grade demonstration of the{" "}
          <strong className="text-rp-text">control layer</strong> around shipping
          software: risk scoring, checklists, simulated deployment state
          machines, rollback readiness, incident linkage, structured
          communications, and postmortems.
        </p>
      </section>

      <section>
        <SectionTitle>Problem</SectionTitle>
        <p className="mt-4">
          Hiring managers and senior peers need evidence that a developer
          understands what happens <em>after</em> code merges: production risk,
          verification, operational communication, and recovery — not only
          feature delivery.
        </p>
      </section>

      <section>
        <SectionTitle>Why this is not CRUD</SectionTitle>
        <p className="mt-4">
          The product is built around{" "}
          <strong className="text-rp-text">state machines</strong>,{" "}
          <strong className="text-rp-text">deterministic simulation</strong>,
          and <strong className="text-rp-text">scoring logic</strong>. Lists and
          forms exist only as operational surfaces, not as the core value
          proposition.
        </p>
      </section>

      <section>
        <SectionTitle>Solution</SectionTitle>
        <p className="mt-4">
          A single command center ties releases to deployment runs, audit
          timelines, incident records, template-generated status updates, and
          postmortem structure — with honest labeling of what is simulated.
        </p>
      </section>

      <section>
        <SectionTitle>Release risk scoring</SectionTitle>
        <p className="mt-4">
          Weighted factors (environment, migrations, auth/billing surfaces,
          module count, rollback readiness, checklist gaps, history, coverage,
          blast radius) produce a 0–100 score with recommended actions. The
          logic is real; the inputs are seeded.
        </p>
      </section>

      <section>
        <SectionTitle>Deployment state machine</SectionTitle>
        <p className="mt-4">
          Transitions are pure functions: queue → preflight → deploy steps →
          verify → monitor → (optional) warning and rollback path. The hero
          scenario exercises rollback recommendation and incident creation in
          audit logs.
        </p>
      </section>

      <section>
        <SectionTitle>Incident and rollback workflow</SectionTitle>
        <p className="mt-4">
          Incidents reference releases; rollback actions emit audit events;
          postmortems reuse the same domain model for credible operational
          narratives.
        </p>
      </section>

      <section>
        <SectionTitle>Auditability</SectionTitle>
        <p className="mt-4">
          Every meaningful transition can append structured audit events with
          actor, severity, and linkage to release or incident identifiers —
          suited to a future persistent store.
        </p>
      </section>

      <section className="rp-card overflow-hidden p-0">
        <div className="border-b border-rp-border bg-rp-bg-subtle/50 px-6 py-3">
          <h3 className="text-sm font-semibold text-rp-text">Real vs demo</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="border-b border-rp-border text-[11px] font-semibold uppercase tracking-wider text-rp-muted">
              <tr>
                <th className="px-6 py-3">Real in repo</th>
                <th className="px-6 py-3">Demo / simulated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rp-border-muted text-rp-text-secondary">
              <tr>
                <td className="px-6 py-4">Domain model, risk engine, state machine</td>
                <td className="px-6 py-4">No live deploys or CI/CD hooks</td>
              </tr>
              <tr>
                <td className="px-6 py-4">Audit helpers, templates, tests</td>
                <td className="px-6 py-4">No monitoring APIs or database</td>
              </tr>
              <tr>
                <td className="px-6 py-4">Session UX</td>
                <td className="px-6 py-4">Optional localStorage only</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <SectionTitle>Future integrations</SectionTitle>
        <ul className="mt-4 list-inside list-disc space-y-2 marker:text-cyan-500/80">
          <li>GitHub Actions and deployment hooks</li>
          <li>Vercel deployment status</li>
          <li>Sentry / Datadog signals</li>
          <li>Slack / Teams alerting</li>
          <li>Linear / Jira change tickets</li>
          <li>Postgres persistence and feature flag providers</li>
        </ul>
      </section>

      <section>
        <SectionTitle>What this demonstrates</SectionTitle>
        <p className="mt-4">
          Lead-level thinking about safe delivery: risk, verification,
          rollback, communication under pressure, and learning from incidents —
          expressed as a cohesive product UX.
        </p>
      </section>

      <p className="pt-4">
        <Link
          href="/dashboard"
          className="rp-btn-primary inline-flex px-6 py-3"
        >
          Open the dashboard
        </Link>
      </p>
    </article>
  );
}
