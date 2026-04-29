import Link from "next/link";
import { scoreReleaseRisk } from "@/lib/releasepilot/riskScoring";
import type { Release } from "@/lib/releasepilot/types";
import { ReleaseStatusBadge } from "./StatusBadge";
import { RiskBadge } from "./RiskBadge";
import { RiskMeter } from "./RiskMeter";

export function ReleaseCard({ release }: { release: Release }) {
  const risk = scoreReleaseRisk(release);
  const checklistDone = release.checklist.filter((c) => c.completed).length;
  const checklistTotal = release.checklist.length;

  return (
    <Link
      href={`/releases/${release.id}`}
      className="group rp-card-interactive block p-5 transition duration-300 hover:shadow-[0_0_32px_-12px_rgba(34,211,238,0.25)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-rp-muted">
            {release.product}
          </p>
          <h3 className="mt-1.5 font-semibold leading-snug text-rp-text group-hover:text-cyan-200">
            {release.name}
          </h3>
        </div>
        <ReleaseStatusBadge status={release.status} />
      </div>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-rp-text-secondary">
        {release.purpose}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-rp-text-secondary">
        <span className="rounded-md border border-rp-border bg-rp-bg-subtle px-2 py-1 font-medium capitalize text-rp-text">
          {release.environment}
        </span>
        <RiskBadge level={risk.level} />
        <span className="rounded-md border border-rp-border-muted px-2 py-1">
          Checklist {checklistDone}/{checklistTotal}
        </span>
        <span className="rounded-md border border-rp-border-muted px-2 py-1">
          Rollback:{" "}
          {release.rollbackPlan.readiness === "full"
            ? "ready"
            : release.rollbackPlan.readiness}
        </span>
      </div>
      <div className="mt-5 border-t border-rp-border-muted pt-4">
        <RiskMeter score={risk.score} level={risk.level} />
      </div>
    </Link>
  );
}
