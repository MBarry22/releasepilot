"use client";

import Link from "next/link";
import { AuditTimeline } from "@/components/releasepilot/AuditTimeline";
import { DemoNote } from "@/components/releasepilot/DemoNote";
import { IncidentCard } from "@/components/releasepilot/IncidentCard";
import { useReleasePilot } from "@/components/releasepilot/ReleasePilotProvider";
import { ReleaseCard } from "@/components/releasepilot/ReleaseCard";
import { DeploymentStateBadge } from "@/components/releasepilot/StatusBadge";
import { HERO_RELEASE_ID } from "@/lib/releasepilot/seedData";
import { scoreReleaseRisk } from "@/lib/releasepilot/riskScoring";

export default function DashboardPage() {
  const {
    releases,
    auditEvents,
    incidents,
    getRun,
    runHeroDemoSequence,
    recordRiskScoreAudit,
  } = useReleasePilot();

  const hero = releases.find((r) => r.id === HERO_RELEASE_ID)!;
  const ready = releases.filter((r) => r.status === "ready").length;
  const highRisk = releases.filter(
    (r) =>
      scoreReleaseRisk(r).level === "high" ||
      scoreReleaseRisk(r).level === "critical",
  ).length;
  const activeIncidents = incidents.filter(
    (i) => i.status !== "resolved" && i.status !== "closed",
  );
  const heroRun = getRun(HERO_RELEASE_ID);

  return (
    <div className="space-y-10 md:space-y-12">
      <header className="flex flex-col gap-2 border-b border-rp-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="rp-section-label">Operations</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-rp-text md:text-4xl">
            Command center
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-rp-text-secondary md:text-base">
            Live posture for releases, risk, incidents, and audit — start with
            the hero demo, then drill into the ASTRYX release.
          </p>
        </div>
        <Link
          href={`/releases/${HERO_RELEASE_ID}`}
          className="rp-btn-secondary mt-4 shrink-0 self-start md:mt-0"
        >
          Open hero release →
        </Link>
      </header>

      <DemoNote />

      <section className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/[0.08] via-rp-surface-elevated to-rp-bg-subtle p-6 shadow-[0_0_60px_-24px_rgba(99,102,241,0.35)] md:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative">
          <p className="rp-section-label text-indigo-300/90">Guided demo</p>
          <h2 className="mt-2 text-xl font-semibold text-rp-text">
            Hero path: ASTRYX Asset Assignment Fix
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-rp-text-secondary">
            Runs verification → simulated error spike → rollback recommendation
            and incident linkage. Then open the release to execute rollback and
            generate communications.
          </p>
          <ol className="mt-5 max-w-2xl list-decimal space-y-1.5 pl-5 text-[13px] leading-relaxed text-rp-text-secondary">
            <li>Open dashboard (you are here).</li>
            <li>
              Click <strong className="text-rp-text">Run hero demo sequence</strong>.
            </li>
            <li>
              Open <strong className="text-rp-text">ASTRYX Asset Assignment Fix</strong>.
            </li>
            <li>Review risk score and factor breakdown.</li>
            <li>
              In deployment simulation, confirm timeline shows rollback recommended
              (after the scripted path).
            </li>
            <li>
              <strong className="text-rp-text">Start rollback</strong> →{" "}
              <strong className="text-rp-text">Complete rollback</strong>.
            </li>
            <li>
              <strong className="text-rp-text">Generate status update</strong> — three
              templates.
            </li>
            <li>
              <strong className="text-rp-text">Create / refresh postmortem</strong> (SEV-2).
            </li>
            <li>
              Open <strong className="text-rp-text">/postmortems</strong> and{" "}
              <strong className="text-rp-text">/case-study</strong>.
            </li>
            <li>Optional: <strong className="text-rp-text">/incidents</strong> for the incident narrative.</li>
          </ol>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                recordRiskScoreAudit(HERO_RELEASE_ID);
                runHeroDemoSequence(HERO_RELEASE_ID);
              }}
              className="rp-btn-accent"
            >
              Run hero demo sequence
            </button>
            <Link href={`/releases/${HERO_RELEASE_ID}`} className="rp-btn-secondary">
              Open release detail
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-rp-border-muted pt-6">
            <span className="text-xs font-medium uppercase tracking-wider text-rp-muted">
              Simulation state
            </span>
            <DeploymentStateBadge state={heroRun.state} />
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Releases ready" value={ready} accent="cyan" />
        <StatCard label="High / critical risk" value={highRisk} accent="amber" />
        <StatCard
          label="Active incidents"
          value={activeIncidents.length}
          hint="excludes resolved"
          accent="rose"
        />
        <StatCard
          label="Rollback plans"
          value={releases.filter((r) => r.rollbackPlan.readiness !== "none").length}
          hint="non-null readiness"
          accent="emerald"
        />
        <StatCard
          label="Hero checklist"
          value={`${hero.checklist.filter((c) => c.required && c.completed).length}/${hero.checklist.filter((c) => c.required).length}`}
          hint="required items"
          accent="slate"
        />
        <StatCard label="Deploy state" value={heroRun.state} isText accent="indigo" />
      </section>

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <section className="lg:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-rp-text">
              Priority release
            </h2>
            <span className="font-mono text-[10px] text-rp-muted">
              {HERO_RELEASE_ID}
            </span>
          </div>
          <ReleaseCard release={hero} />
        </section>
        <section className="lg:col-span-5">
          <h2 className="mb-4 text-base font-semibold text-rp-text">
            Active incidents
          </h2>
          <div className="space-y-4">
            {activeIncidents.length === 0 ? (
              <div className="rp-card px-5 py-8 text-center text-sm text-rp-muted">
                No active incidents — systems nominal.
              </div>
            ) : (
              activeIncidents.map((i) => <IncidentCard key={i.id} incident={i} />)
            )}
          </div>
        </section>
      </div>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-base font-semibold text-rp-text">
            Recent audit events
          </h2>
          <span className="text-[11px] text-rp-muted">Newest first · session</span>
        </div>
        <div className="rp-card p-5 md:p-6">
          <AuditTimeline events={auditEvents} limit={10} />
        </div>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  hint,
  isText,
  accent = "cyan",
}: {
  label: string;
  value: number | string;
  hint?: string;
  isText?: boolean;
  accent?: "cyan" | "amber" | "rose" | "emerald" | "slate" | "indigo";
}) {
  const bar: Record<typeof accent, string> = {
    cyan: "from-cyan-400/80 to-cyan-600/40",
    amber: "from-amber-400/80 to-amber-600/40",
    rose: "from-rose-400/80 to-rose-600/40",
    emerald: "from-emerald-400/80 to-emerald-600/40",
    slate: "from-slate-400/50 to-slate-600/30",
    indigo: "from-indigo-400/80 to-indigo-600/40",
  };
  return (
    <div className="rp-card group relative overflow-hidden p-4 transition hover:border-cyan-500/20">
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r opacity-80 ${bar[accent]}`}
      />
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-rp-muted">
        {label}
      </p>
      <p
        className={`mt-2 font-semibold text-rp-text ${isText ? "font-mono text-sm capitalize" : "text-2xl tabular-nums tracking-tight"}`}
      >
        {value}
      </p>
      {hint && <p className="mt-1.5 text-[11px] text-rp-muted">{hint}</p>}
    </div>
  );
}
