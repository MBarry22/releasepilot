import Link from "next/link";
import { scoreReleaseRisk } from "@/lib/releasepilot/riskScoring";
import type { Release } from "@/lib/releasepilot/types";
import { ReleaseStatusBadge } from "./StatusBadge";
import { RiskBadge } from "./RiskBadge";

export function ReleaseTable({ releases }: { releases: Release[] }) {
  return (
    <>
      <div className="hidden md:block">
        <div className="overflow-hidden rounded-xl border border-rp-border bg-rp-surface-elevated shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-rp-border bg-rp-bg-subtle text-[11px] font-semibold uppercase tracking-wider text-rp-muted">
              <tr>
                <th className="px-4 py-3.5">Release</th>
                <th className="px-4 py-3.5">Env</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Risk</th>
                <th className="px-4 py-3.5">Score</th>
                <th className="px-4 py-3.5">Modules</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rp-border-muted">
              {releases.map((r) => {
                const risk = scoreReleaseRisk(r);
                return (
                  <tr
                    key={r.id}
                    className="transition-colors hover:bg-rp-surface-highlight/60"
                  >
                    <td className="px-4 py-3.5 align-top">
                      <div className="font-medium text-rp-text">{r.name}</div>
                      <div className="text-xs text-rp-muted">{r.product}</div>
                    </td>
                    <td className="px-4 py-3.5 align-top capitalize text-rp-text-secondary">
                      {r.environment}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <ReleaseStatusBadge status={r.status} />
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <RiskBadge level={risk.level} />
                    </td>
                    <td className="px-4 py-3.5 align-top tabular-nums font-mono text-rp-text">
                      {risk.score}
                    </td>
                    <td className="max-w-[200px] px-4 py-3.5 align-top text-rp-text-secondary">
                      {r.modules.map((m) => m.name).join(", ")}
                    </td>
                    <td className="px-4 py-3.5 text-right align-top">
                      <Link
                        href={`/releases/${r.id}`}
                        className="font-semibold text-cyan-300/90 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-rp-bg"
                      >
                        Open →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <ul className="space-y-3 md:hidden">
        {releases.map((r) => {
          const risk = scoreReleaseRisk(r);
          const checklistDone = r.checklist.filter((c) => c.completed).length;
          const checklistTotal = r.checklist.length;
          return (
            <li key={r.id}>
              <Link
                href={`/releases/${r.id}`}
                className="rp-card-interactive block p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-rp-muted">
                      {r.product}
                    </p>
                    <p className="font-semibold text-rp-text">{r.name}</p>
                  </div>
                  <ReleaseStatusBadge status={r.status} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded border border-rp-border px-2 py-0.5 text-xs capitalize text-rp-text-secondary">
                    {r.environment}
                  </span>
                  <RiskBadge level={risk.level} />
                  <span className="rounded border border-rp-border-muted px-2 py-0.5 font-mono text-xs text-rp-text-secondary">
                    {risk.score}
                  </span>
                </div>
                <p className="mt-2 text-xs text-rp-muted">
                  Checklist {checklistDone}/{checklistTotal} · Rollback:{" "}
                  {r.rollbackPlan.readiness}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
