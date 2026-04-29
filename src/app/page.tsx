import type { Metadata } from "next";
import Link from "next/link";
import { DemoNote } from "@/components/releasepilot/DemoNote";

export const metadata: Metadata = {
  title: "Home",
};

function MiniRiskPreview() {
  return (
    <div className="rp-card p-4">
      <p className="rp-section-label mb-3">Risk preview</p>
      <div className="flex items-end justify-between gap-2">
        <span className="font-mono text-2xl font-bold tabular-nums text-rp-text">
          58
        </span>
        <span className="rounded border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-200">
          Medium
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-rp-border-muted">
        <div className="h-full w-[58%] rounded-full bg-gradient-to-r from-amber-400 to-amber-500 shadow-[0_0_12px_rgba(251,191,36,0.35)]" />
      </div>
      <p className="mt-2 text-[11px] text-rp-muted">Seeded example — not live traffic</p>
    </div>
  );
}

function MiniPipelinePreview() {
  const steps = ["Q", "PF", "D", "V", "M"];
  return (
    <div className="rp-card p-4">
      <p className="rp-section-label mb-3">Deploy pipeline</p>
      <div className="flex items-center justify-between gap-1">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-[10px] font-bold ${
                i === 2
                  ? "border-cyan-400/80 bg-cyan-500/20 text-cyan-200 rp-pulse-ring"
                  : i < 2
                    ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                    : "border-rp-border bg-rp-bg-subtle text-rp-muted"
              }`}
            >
              {s}
            </div>
            {i < steps.length - 1 && (
              <div
                className={`mx-0.5 h-0.5 min-w-[8px] flex-1 rounded-full ${i < 2 ? "bg-emerald-500/35" : "bg-rp-border-muted"}`}
              />
            )}
          </div>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-rp-muted">Simulator states · illustrative</p>
    </div>
  );
}

function MiniAuditPreview() {
  return (
    <div className="rp-card p-4">
      <p className="rp-section-label mb-3">Audit trail</p>
      <ul className="space-y-2 text-[11px] text-rp-text-secondary">
        <li className="flex gap-2 border-l-2 border-cyan-500/40 pl-2">
          <span className="font-mono text-rp-muted">18:02</span>
          <span>Verification warning · error budget</span>
        </li>
        <li className="flex gap-2 border-l-2 border-rp-border pl-2 opacity-80">
          <span className="font-mono text-rp-muted">18:04</span>
          <span>Rollback recommended</span>
        </li>
      </ul>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-20 md:space-y-24">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400/90">
            Portfolio flagship
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-rp-text sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            ReleasePilot
          </h1>
          <p className="mt-4 max-w-xl text-lg font-medium text-rp-text-secondary">
            Release and incident control center for safer software delivery.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-rp-text-secondary">
            Plan releases, score deployment risk, simulate rollbacks, track
            incidents, and generate audit-ready release timelines.
          </p>
          <p className="mt-3 max-w-xl text-xs font-medium text-rp-muted">
            Public demo — synthetic data; does not deploy or alter real
            infrastructure.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/dashboard" className="rp-btn-primary px-6 py-3">
              Open dashboard
            </Link>
            <Link href="/case-study" className="rp-btn-secondary px-6 py-3">
              Read case study
            </Link>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          <MiniPipelinePreview />
          <MiniRiskPreview />
          <MiniAuditPreview />
        </div>
      </section>

      <DemoNote />

      <section className="grid gap-10 md:grid-cols-2 md:gap-14">
        <div className="rp-card p-6 md:p-8">
          <h2 className="text-lg font-semibold text-rp-text">Problem</h2>
          <p className="mt-4 leading-relaxed text-rp-text-secondary">
            Shipping software is not just code — it is risk, verification,
            communication, and recovery. ReleasePilot models the control layer
            teams use around production changes.
          </p>
        </div>
        <div className="rp-card p-6 md:p-8">
          <h2 className="text-lg font-semibold text-rp-text">How it works</h2>
          <ol className="mt-4 space-y-3 font-mono text-sm leading-relaxed text-cyan-200/90">
            <li className="flex gap-2">
              <span className="text-rp-muted">01</span>
              <span>Release → Risk score</span>
            </li>
            <li className="flex gap-2">
              <span className="text-rp-muted">02</span>
              <span>Preflight → Deploy → Verify</span>
            </li>
            <li className="flex gap-2">
              <span className="text-rp-muted">03</span>
              <span>Incident / Rollback → Postmortem</span>
            </li>
          </ol>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-rp-text">Capabilities</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {[
            "Release risk scoring",
            "Deployment simulation",
            "Rollback readiness",
            "Incident timeline",
            "Structured status updates",
            "Postmortem workflow",
            "Audit logs",
          ].map((f) => (
            <li
              key={f}
              className="flex items-center gap-3 rounded-xl border border-rp-border bg-rp-surface-elevated px-4 py-3.5 text-sm font-medium text-rp-text transition hover:border-cyan-500/25"
            >
              <span
                className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-xs text-emerald-400"
                aria-hidden
              >
                ✓
              </span>
              {f}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
