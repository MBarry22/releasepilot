import type { DeploymentRun } from "@/lib/releasepilot/types";
import { DeploymentStateBadge } from "./StatusBadge";
import { DeploymentStateStrip } from "./DeploymentStateStrip";

export function DeploymentTimeline({ run }: { run: DeploymentRun }) {
  const rollbackActive =
    run.state === "rollback_recommended" ||
    run.state === "rolling_back" ||
    run.state === "rolled_back";

  return (
    <div className="space-y-6">
      <div className="rp-card p-4 sm:p-5">
        <p className="rp-section-label mb-4">Pipeline overview</p>
        <DeploymentStateStrip state={run.state} />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
        <span className="text-sm font-medium text-rp-text-secondary">
          Current state
        </span>
        <DeploymentStateBadge state={run.state} />
        {run.errorRateElevated && (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-200">
            <span
              className="relative flex h-2 w-2"
              aria-hidden
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
            </span>
            Error rate elevated (simulated)
          </span>
        )}
        {rollbackActive && (
          <span className="rounded-md border border-orange-500/35 bg-orange-500/10 px-2.5 py-1 text-xs font-medium text-orange-200">
            Rollback path active
          </span>
        )}
      </div>

      <div>
        <p className="rp-section-label mb-4">Step detail</p>
        <ol className="relative ms-1 space-y-0 border-l border-rp-border pl-6">
          {run.steps.map((step, index) => {
            const isPassed = step.status === "passed";
            const isRunning = step.status === "running";
            return (
              <li
                key={step.id}
                className="rp-timeline-row relative pb-7 last:pb-0"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <span
                  className={[
                    "absolute -left-[25px] top-1 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 text-[11px] font-bold transition-all duration-300",
                    isPassed
                      ? "border-emerald-500/70 bg-emerald-500/20 text-emerald-300"
                      : isRunning
                        ? "border-cyan-400 rp-pulse-ring bg-cyan-500/25 text-cyan-200"
                        : "border-rp-border bg-rp-bg text-rp-muted",
                  ].join(" ")}
                  aria-hidden
                >
                  {isPassed ? "✓" : isRunning ? "›" : "○"}
                </span>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-sm font-medium text-rp-text">
                    {step.label}
                  </span>
                  <span
                    className={[
                      "rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide",
                      isPassed
                        ? "bg-emerald-500/15 text-emerald-300/90"
                        : isRunning
                          ? "bg-cyan-500/15 text-cyan-200"
                          : "bg-rp-border-muted text-rp-muted",
                    ].join(" ")}
                  >
                    {step.status}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
