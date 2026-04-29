"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { AuditTimeline } from "@/components/releasepilot/AuditTimeline";
import { ChecklistPanel } from "@/components/releasepilot/ChecklistPanel";
import { DeploymentControls } from "@/components/releasepilot/DeploymentControls";
import { DeploymentTimeline } from "@/components/releasepilot/DeploymentTimeline";
import { DemoNote } from "@/components/releasepilot/DemoNote";
import { useReleasePilot } from "@/components/releasepilot/ReleasePilotProvider";
import { RiskBadge } from "@/components/releasepilot/RiskBadge";
import { RiskMeter } from "@/components/releasepilot/RiskMeter";
import { StatusUpdatePanel } from "@/components/releasepilot/StatusUpdatePanel";
import { ReleaseStatusBadge } from "@/components/releasepilot/StatusBadge";
import { HERO_RELEASE_ID } from "@/lib/releasepilot/seedData";
import { scoreReleaseRisk } from "@/lib/releasepilot/riskScoring";
import { DetailHint } from "@/components/releasepilot/DetailHint";
import { IncidentCard } from "@/components/releasepilot/IncidentCard";

export default function ReleaseDetailPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const {
    getRelease,
    getRun,
    dispatchDeployment,
    auditEvents,
    statusUpdates,
    incidents,
    recordRiskScoreAudit,
    generateStatusForRelease,
    generatePostmortemForIncident,
    runHeroDemoSequence,
  } = useReleasePilot();

  const release = getRelease(id);
  const run = getRun(id);
  const risk = release ? scoreReleaseRisk(release) : null;
  const relatedIncidents = incidents.filter((i) => i.relatedReleaseId === id);
  const bundle = statusUpdates.find((u) => u.releaseId === id);

  if (!release || !risk) {
    return (
      <div className="rp-card max-w-lg p-8">
        <h1 className="text-xl font-bold text-rp-text">Release not found</h1>
        <p className="mt-2 text-sm text-rp-text-secondary">
          Check the URL or return to the release list.
        </p>
        <Link href="/releases" className="mt-6 inline-block rp-btn-primary">
          Back to releases
        </Link>
      </div>
    );
  }

  const showPostmortem =
    run.state === "rolled_back" ||
    relatedIncidents.some((i) => i.id === "inc-asset-error-rate");

  const rollbackEmphasis =
    run.state === "warning" ||
    run.state === "rollback_recommended" ||
    run.state === "rolling_back" ||
    run.state === "rolled_back";

  return (
    <div className="space-y-8 md:space-y-10">
      <div className="flex flex-col gap-6 border-b border-rp-border pb-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <nav className="text-[11px] font-medium text-rp-muted">
            <Link href="/releases" className="hover:text-cyan-300">
              Releases
            </Link>
            <span className="mx-2 text-rp-border">/</span>
            <span className="font-mono text-rp-text-secondary">{release.id}</span>
          </nav>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-cyan-400/90">
            {release.product}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-rp-text md:text-4xl">
            {release.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-rp-text-secondary">
            {release.purpose}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-3 sm:flex-row sm:items-center">
          <ReleaseStatusBadge status={release.status} />
          {release.id === HERO_RELEASE_ID && (
            <span className="rounded border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-200">
              Hero demo
            </span>
          )}
        </div>
      </div>

      <DemoNote />

      {rollbackEmphasis && (
        <div
          className="rounded-xl border border-orange-500/35 bg-gradient-to-r from-orange-500/10 to-red-950/20 px-5 py-4 text-sm text-orange-100/95 shadow-[0_0_40px_-16px_rgba(251,146,60,0.4)]"
          role="status"
        >
          <p className="font-semibold text-orange-100">Rollback path</p>
          <p className="mt-1 text-orange-200/80">
            {run.state === "rolled_back"
              ? "Rollback completed — previous stable revision is restored in the simulator. Generate a status update and postmortem to close the narrative."
              : run.state === "rollback_recommended"
                ? "Verification crossed thresholds — rollback is the recommended next action (simulated). Use Start rollback, then Complete rollback; nothing hits real infrastructure."
                : run.state === "rolling_back"
                  ? "Rollback in progress — click Complete rollback to finish restoring the prior revision (simulated)."
                  : "Verification signaled elevated error rate. Use deployment controls to move into rollback, then communications below."}
          </p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rp-card p-6 lg:col-span-2">
          <h2 className="rp-section-label">Risk assessment</h2>
          <div className="mt-3">
            <DetailHint label="What this is">
              A weighted score from release attributes (blast radius, migrations,
              auth/billing touchpoints). Higher means more review before deploy.
            </DetailHint>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <RiskBadge level={risk.level} />
            <button
              type="button"
              onClick={() => recordRiskScoreAudit(release.id)}
              className="text-sm font-semibold text-cyan-300/90 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-rp-bg"
            >
              Record score in audit log
            </button>
          </div>
          <div className="mt-6">
            <RiskMeter score={risk.score} level={risk.level} />
          </div>
          <p className="mt-5 rounded-lg border border-rp-border-muted bg-rp-bg-subtle/50 px-4 py-3 text-sm leading-relaxed text-rp-text-secondary">
            {risk.recommendedAction}
          </p>
          <ul className="mt-5 border-t border-rp-border-muted pt-5">
            {risk.factors.map((f) => (
              <li
                key={f.id}
                className="flex flex-col gap-0.5 border-b border-rp-border-muted/60 py-2.5 text-sm text-rp-text-secondary last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-2"
              >
                <span className="min-w-0">{f.label}</span>
                <span className="shrink-0 font-mono tabular-nums text-rp-muted">
                  +{f.weight}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rp-card p-6">
          <h2 className="rp-section-label">Context</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between gap-3 border-b border-rp-border-muted pb-3">
              <dt className="text-rp-muted">Environment</dt>
              <dd className="font-medium capitalize text-rp-text">
                {release.environment}
              </dd>
            </div>
            <div className="flex justify-between gap-3 border-b border-rp-border-muted pb-3">
              <dt className="text-rp-muted">Migration</dt>
              <dd className="font-medium text-rp-text">
                {release.containsMigration ? "Yes" : "No"}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-rp-muted">Rollback</dt>
              <dd className="font-medium capitalize text-rp-text">
                {release.rollbackPlan.readiness}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rp-card p-6">
          <h2 className="text-base font-semibold text-rp-text">Checklist</h2>
          <div className="mt-3">
            <DetailHint label="Required checks">
              Gates that must be green before you can queue this release in the
              simulator.
            </DetailHint>
          </div>
          <div className="mt-5">
            <ChecklistPanel items={release.checklist} />
          </div>
        </div>
        <div className="rp-card p-6">
          <h2 className="text-base font-semibold text-rp-text">Approvals</h2>
          <ul className="mt-5 space-y-3">
            {release.approvals.map((a) => (
              <li
                key={a.id}
                className="flex justify-between gap-3 border-b border-rp-border-muted pb-3 text-sm last:border-0 last:pb-0"
              >
                <span className="text-rp-text">
                  {a.name}{" "}
                  <span className="text-rp-muted">({a.role})</span>
                </span>
                <span
                  className={
                    a.approved
                      ? "font-semibold text-emerald-400"
                      : "font-semibold text-amber-400/90"
                  }
                >
                  {a.approved ? "Approved" : "Pending"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rp-card p-6">
        <h2 className="text-base font-semibold text-rp-text">Affected modules</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {release.modules.map((m) => (
            <li
              key={m.id}
              className="rounded-lg border border-rp-border bg-rp-bg-subtle px-3 py-1.5 text-sm font-medium text-rp-text"
            >
              {m.name}
            </li>
          ))}
        </ul>
      </section>

      <section className="rp-card p-6">
        <h2 className="text-base font-semibold text-rp-text">Rollback plan</h2>
        <p className="mt-3 text-sm leading-relaxed text-rp-text-secondary">
          {release.rollbackPlan.summary}
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-rp-text-secondary">
          {release.rollbackPlan.steps.map((s, i) => (
            <li key={i} className="pl-1">
              {s}
            </li>
          ))}
        </ol>
      </section>

      <section
        className={`rounded-2xl border p-6 md:p-8 ${
          rollbackEmphasis
            ? "border-orange-500/25 bg-rp-bg-subtle/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]"
            : "border-rp-border bg-rp-surface-elevated"
        }`}
      >
        <h2 className="text-lg font-semibold text-rp-text">Deployment simulation</h2>
        <div className="mt-2 max-w-3xl space-y-2 text-sm leading-relaxed text-rp-text-secondary">
          <p>
            Deterministic state machine — advances only when you click. Nothing
            provisions or deploys in the real world.
          </p>
          <DetailHint label="Current state">
            The timeline below reflects this run. After a rollback completes,
            use status updates and postmortem to document what happened.
          </DetailHint>
        </div>
        <div className="mt-6">
          <DeploymentControls
            release={release}
            run={run}
            onAction={(a) => dispatchDeployment(release.id, a)}
            onRunHeroDemo={
              release.id === HERO_RELEASE_ID
                ? () => runHeroDemoSequence(release.id)
                : undefined
            }
          />
        </div>
        <div className="mt-8 border-t border-rp-border-muted pt-8">
          <DeploymentTimeline run={run} />
        </div>
      </section>

      <section className="rp-card p-6">
        <h2 className="text-base font-semibold text-rp-text">Verification checks</h2>
        <div className="mt-3">
          <DetailHint label="Synthetic signals">
            Mock pass / warn / fail used to drive the story (e.g. error-rate
            spike). Not connected to live monitoring.
          </DetailHint>
        </div>
        <ul className="mt-4 divide-y divide-rp-border-muted">
          {release.verificationChecks.map((v) => (
            <li
              key={v.id}
              className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm first:pt-0 last:pb-0"
            >
              <span className="text-rp-text">{v.name}</span>
              <span
                className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${
                  v.status === "pass"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : v.status === "warn"
                      ? "bg-amber-500/15 text-amber-200"
                      : v.status === "fail"
                        ? "bg-red-500/15 text-red-300"
                        : "bg-rp-border-muted text-rp-muted"
                }`}
              >
                {v.status}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {relatedIncidents.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-base font-semibold text-rp-text">Related incidents</h2>
          {relatedIncidents.map((i) => (
            <IncidentCard key={i.id} incident={i} />
          ))}
        </section>
      )}

      <section className="rp-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-rp-text">Status updates</h2>
            <p className="mt-2 text-xs text-rp-muted">
              Template-generated — internal, customer-facing, and executive
              variants from current release context.
            </p>
          </div>
          <button
            type="button"
            onClick={() => generateStatusForRelease(release.id)}
            className="rp-btn-primary w-full shrink-0 sm:w-auto"
          >
            Generate status update
          </button>
        </div>
        <div className="mt-3">
          <DetailHint label="What this does">
            Fills three comms drafts you can copy — useful after rollback or
            during an incident.
          </DetailHint>
        </div>
        <div className="mt-6">
          <StatusUpdatePanel bundle={bundle} />
        </div>
      </section>

      {showPostmortem && (
        <section className="rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-indigo-500/[0.06] to-rp-surface-elevated p-6 md:p-8">
          <h2 className="text-lg font-semibold text-rp-text">Postmortem</h2>
          <div className="mt-2 max-w-2xl space-y-2 text-sm text-rp-text-secondary">
            <p>
              After rollback or a linked incident, generate a structured
              postmortem draft from templates.
            </p>
            <DetailHint label="What this does">
              Builds sections (summary, impact, timeline, RC, actions) from seeded
              incident data — a starting point for a real review doc.
            </DetailHint>
          </div>
          <button
            type="button"
            onClick={() => generatePostmortemForIncident("inc-asset-error-rate")}
            className="rp-btn-accent mt-5 w-full min-[480px]:w-auto"
          >
            Create / refresh postmortem (SEV-2)
          </button>
          <p className="mt-4 text-sm text-rp-text-secondary">
            Consolidated view:{" "}
            <Link
              href="/postmortems"
              className="font-semibold text-indigo-300 hover:text-indigo-200"
            >
              /postmortems
            </Link>
          </p>
        </section>
      )}

      <section className="rp-card p-6">
        <h2 className="text-base font-semibold text-rp-text">
          Audit trail (this session)
        </h2>
        <div className="mt-4">
          <AuditTimeline
            events={auditEvents.filter((e) => e.releaseId === release.id)}
            limit={20}
          />
        </div>
      </section>
    </div>
  );
}
