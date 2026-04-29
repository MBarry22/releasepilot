import type { DeploymentState } from "@/lib/releasepilot/types";

const PHASES: { label: string; match: DeploymentState[] }[] = [
  { label: "Queued", match: ["queued"] },
  { label: "Preflight", match: ["preflight"] },
  { label: "Deploying", match: ["deploying"] },
  { label: "Verifying", match: ["verifying"] },
  { label: "Monitoring", match: ["monitoring", "completed"] },
  { label: "Spike", match: ["warning", "incident"] },
  { label: "Rollback rec.", match: ["rollback_recommended"] },
  { label: "Rolling back", match: ["rolling_back"] },
  { label: "Restored", match: ["rolled_back"] },
];

function phaseIndex(state: DeploymentState): number {
  if (state === "idle" || state === "failed" || state === "cancelled") return -1;
  if (state === "completed") return PHASES.length;
  const i = PHASES.findIndex((p) => p.match.includes(state));
  return i >= 0 ? i : -1;
}

function PhaseRow({
  phase,
  phaseIndex,
  active,
  allComplete,
  isTerminalFail,
}: {
  phase: (typeof PHASES)[0];
  phaseIndex: number;
  active: number;
  allComplete: boolean;
  isTerminalFail: boolean;
}) {
  const done = allComplete || active > phaseIndex;
  const current = !allComplete && active === phaseIndex;

  return (
    <li
      className={[
        "flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors",
        current
          ? "border-cyan-500/45 bg-cyan-500/10 text-cyan-100"
          : done
            ? "border-emerald-500/25 bg-emerald-500/5 text-rp-text-secondary"
            : "border-rp-border-muted bg-rp-bg-subtle/50 text-rp-muted",
        isTerminalFail && !done && !current ? "opacity-45" : "",
      ].join(" ")}
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-[11px] font-bold"
        aria-hidden
      >
        {done ? "✓" : current ? "●" : "○"}
      </span>
      <span className="min-w-0 font-medium leading-snug">{phase.label}</span>
      {current && (
        <span className="ml-auto shrink-0 text-[10px] font-semibold uppercase tracking-wide text-cyan-300/90">
          Active
        </span>
      )}
    </li>
  );
}

export function DeploymentStateStrip({ state }: { state: DeploymentState }) {
  const active = phaseIndex(state);
  const isTerminalFail = state === "failed" || state === "cancelled";
  const allComplete = active >= PHASES.length;

  return (
    <>
      {/* Mobile / tablet: vertical list — no horizontal scroll */}
      <div className="lg:hidden">
        <p className="mb-3 text-[11px] leading-snug text-rp-muted">
          Pipeline phases (simulator). Current phase highlighted.
        </p>
        <ol className="space-y-2" aria-label="Deployment pipeline phases">
          {PHASES.map((phase, i) => (
            <PhaseRow
              key={phase.label}
              phase={phase}
              phaseIndex={i}
              active={active}
              allComplete={allComplete}
              isTerminalFail={isTerminalFail}
            />
          ))}
        </ol>
      </div>

      {/* Desktop: horizontal strip */}
      <div className="hidden lg:block">
        <div className="overflow-x-auto pb-2">
          <div
            className="flex min-w-[720px] items-center gap-0"
            role="list"
            aria-label="Deployment pipeline phases"
          >
            {PHASES.map((phase, i) => {
              const done = allComplete || active > i;
              const current = !allComplete && active === i;

              return (
                <div key={phase.label} className="flex flex-1 items-center">
                  <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                    <div
                      className={[
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold transition-all duration-300",
                        done
                          ? "border-emerald-500/60 bg-emerald-500/20 text-emerald-300"
                          : current
                            ? "border-cyan-400 rp-pulse-ring bg-cyan-500/20 text-cyan-200"
                            : "border-rp-border-muted bg-rp-bg-subtle text-rp-muted",
                        isTerminalFail && !done && !current
                          ? "opacity-40"
                          : "",
                      ].join(" ")}
                      role="presentation"
                    >
                      {done ? "✓" : current ? "●" : i + 1}
                    </div>
                    <span
                      className={[
                        "max-w-[72px] text-center text-[10px] font-medium uppercase leading-tight tracking-wide",
                        current
                          ? "text-cyan-200"
                          : done
                            ? "text-emerald-300/90"
                            : "text-rp-muted",
                      ].join(" ")}
                    >
                      {phase.label}
                    </span>
                  </div>
                  {i < PHASES.length - 1 && (
                    <div
                      className={[
                        "mx-0.5 h-0.5 min-w-[12px] flex-1 rounded-full transition-colors duration-300",
                        active > i ? "bg-emerald-500/40" : "bg-rp-border-muted",
                      ].join(" ")}
                      aria-hidden
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
