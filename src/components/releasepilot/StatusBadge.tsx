import type { DeploymentState, IncidentStatus, ReleaseStatus } from "@/lib/releasepilot/types";

const deploymentStyles: Record<DeploymentState, string> = {
  idle:
    "border-slate-500/30 bg-slate-500/15 text-slate-300 [box-shadow:0_0_0_1px_rgba(148,163,184,0.08)]",
  queued:
    "border-cyan-500/35 bg-cyan-500/10 text-cyan-200 [box-shadow:0_0_0_1px_rgba(34,211,238,0.12)]",
  preflight:
    "border-cyan-500/35 bg-cyan-500/10 text-cyan-200 [box-shadow:0_0_0_1px_rgba(34,211,238,0.12)]",
  deploying:
    "border-amber-500/35 bg-amber-500/10 text-amber-200 [box-shadow:0_0_0_1px_rgba(251,191,36,0.12)]",
  verifying:
    "border-amber-500/35 bg-amber-500/10 text-amber-200 [box-shadow:0_0_0_1px_rgba(251,191,36,0.12)]",
  monitoring:
    "border-emerald-500/35 bg-emerald-500/10 text-emerald-200 [box-shadow:0_0_0_1px_rgba(52,211,153,0.12)]",
  completed:
    "border-emerald-500/35 bg-emerald-500/10 text-emerald-200 [box-shadow:0_0_0_1px_rgba(52,211,153,0.12)]",
  warning:
    "border-amber-500/45 bg-amber-500/15 text-amber-100 [box-shadow:0_0_12px_-4px_rgba(251,191,36,0.35)]",
  incident:
    "border-red-500/40 bg-red-500/15 text-red-200 [box-shadow:0_0_12px_-4px_rgba(248,113,113,0.35)]",
  rollback_recommended:
    "border-orange-500/40 bg-orange-500/12 text-orange-200 [box-shadow:0_0_0_1px_rgba(251,146,60,0.2)]",
  rolling_back:
    "border-orange-500/45 bg-orange-500/15 text-orange-100 [box-shadow:0_0_16px_-6px_rgba(251,146,60,0.4)]",
  rolled_back:
    "border-indigo-500/35 bg-indigo-500/12 text-indigo-200 [box-shadow:0_0_0_1px_rgba(129,140,248,0.15)]",
  failed:
    "border-red-500/40 bg-red-500/15 text-red-200 [box-shadow:0_0_0_1px_rgba(248,113,113,0.15)]",
  cancelled:
    "border-slate-500/30 bg-slate-500/10 text-slate-400 [box-shadow:0_0_0_1px_rgba(148,163,184,0.08)]",
};

const releaseStyles: Record<ReleaseStatus, string> = {
  draft: "border-slate-500/30 bg-slate-500/10 text-slate-300",
  scheduled: "border-cyan-500/30 bg-cyan-500/10 text-cyan-200",
  ready: "border-emerald-500/35 bg-emerald-500/10 text-emerald-200",
  needs_approval: "border-amber-500/35 bg-amber-500/10 text-amber-200",
  blocked: "border-red-500/40 bg-red-500/12 text-red-200",
  deploying: "border-amber-500/35 bg-amber-500/10 text-amber-200",
  completed: "border-emerald-500/35 bg-emerald-500/10 text-emerald-200",
  rolled_back: "border-indigo-500/35 bg-indigo-500/12 text-indigo-200",
  failed: "border-red-500/40 bg-red-500/12 text-red-200",
};

const incidentStyles: Record<IncidentStatus, string> = {
  open: "border-red-500/40 bg-red-500/12 text-red-200",
  investigating: "border-amber-500/35 bg-amber-500/10 text-amber-200",
  monitoring: "border-cyan-500/35 bg-cyan-500/10 text-cyan-200",
  resolved: "border-emerald-500/35 bg-emerald-500/10 text-emerald-200",
  closed: "border-slate-500/30 bg-slate-500/10 text-slate-400",
};

function formatLabel(s: string): string {
  return s.replace(/_/g, " ");
}

export function DeploymentStateBadge({ state }: { state: DeploymentState }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${deploymentStyles[state]}`}
    >
      {formatLabel(state)}
    </span>
  );
}

export function ReleaseStatusBadge({ status }: { status: ReleaseStatus }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${releaseStyles[status]}`}
    >
      {formatLabel(status)}
    </span>
  );
}

export function IncidentStatusBadge({ status }: { status: IncidentStatus }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${incidentStyles[status]}`}
    >
      {formatLabel(status)}
    </span>
  );
}
