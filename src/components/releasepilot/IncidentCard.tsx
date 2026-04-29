import Link from "next/link";
import type { Incident, IncidentSeverity } from "@/lib/releasepilot/types";
import { IncidentStatusBadge } from "./StatusBadge";

const severityStyle: Record<IncidentSeverity, string> = {
  "SEV-1":
    "border-red-500/50 bg-red-500/15 text-red-100 shadow-[0_0_16px_-6px_rgba(239,68,68,0.45)]",
  "SEV-2": "border-orange-500/45 bg-orange-500/12 text-orange-100",
  "SEV-3": "border-amber-500/40 bg-amber-500/10 text-amber-200",
  "SEV-4": "border-slate-500/35 bg-slate-500/10 text-slate-300",
};

export function IncidentCard({ incident }: { incident: Incident }) {
  return (
    <div className="rp-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${severityStyle[incident.severity]}`}
            >
              {incident.severity}
            </span>
            <IncidentStatusBadge status={incident.status} />
          </div>
          <h3 className="mt-2 text-lg font-semibold leading-snug text-rp-text">
            {incident.title}
          </h3>
        </div>
      </div>
      <p className="mt-3 text-sm">
        <span className="font-medium text-rp-text-secondary">Service</span>{" "}
        <span className="text-rp-text">{incident.service}</span>
      </p>
      <p className="mt-2 text-sm leading-relaxed text-rp-text-secondary">
        {incident.trigger}
      </p>
      <div className="mt-4 flex flex-wrap gap-4 border-t border-rp-border-muted pt-4 text-sm">
        {incident.relatedReleaseId && (
          <Link
            href={`/releases/${incident.relatedReleaseId}`}
            className="font-semibold text-cyan-300/90 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-rp-bg"
          >
            Related release →
          </Link>
        )}
        {incident.postmortemId && (
          <Link
            href="/postmortems"
            className="font-semibold text-indigo-300/90 hover:text-indigo-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-rp-bg"
          >
            Postmortem →
          </Link>
        )}
      </div>
    </div>
  );
}
