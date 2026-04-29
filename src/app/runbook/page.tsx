import Link from "next/link";
import { DemoNote } from "@/components/releasepilot/DemoNote";

export default function RunbookPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <header className="border-b border-rp-border pb-8">
        <p className="rp-section-label">Playbook</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-rp-text md:text-4xl">
          Operating model
        </h1>
        <p className="mt-3 text-rp-text-secondary">
          How teams use a release control center — a portfolio reference, not
          live org policy.
        </p>
      </header>

      <DemoNote />

      <section className="rp-card p-6 md:p-8">
        <h2 className="text-base font-semibold text-rp-text">Before deploy</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-rp-text-secondary marker:text-cyan-500/80">
          <li>Confirm risk score and factors; resolve checklist blockers.</li>
          <li>Verify rollback plan readiness (full vs partial).</li>
          <li>Record approvals required for production.</li>
        </ol>
      </section>

      <section className="rp-card p-6 md:p-8">
        <h2 className="text-base font-semibold text-rp-text">During deploy</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-rp-text-secondary marker:text-cyan-500/80">
          <li>Queue → preflight → step through pipeline in simulation.</li>
          <li>Watch verification and monitoring phases for regression signals.</li>
        </ol>
      </section>

      <section className="rp-card border-orange-500/20 bg-gradient-to-br from-orange-500/[0.06] to-rp-surface-elevated p-6 md:p-8">
        <h2 className="text-base font-semibold text-rp-text">
          If something goes wrong
        </h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-rp-text-secondary marker:text-orange-400/80">
          <li>Record elevated error rate or health warnings.</li>
          <li>Recommend rollback when signals exceed policy.</li>
          <li>Execute rollback; capture audit timeline.</li>
          <li>
            Generate structured status updates for internal and external
            audiences.
          </li>
          <li>Open or refresh postmortem with action items and owners.</li>
        </ol>
      </section>

      <p className="text-sm text-rp-muted">
        See also the{" "}
        <Link
          href="/case-study"
          className="font-semibold text-cyan-300/90 hover:text-cyan-200"
        >
          case study
        </Link>{" "}
        for architecture and honesty boundaries.
      </p>
    </div>
  );
}
