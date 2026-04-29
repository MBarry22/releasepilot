"use client";

import { IncidentCard } from "@/components/releasepilot/IncidentCard";
import { DemoNote } from "@/components/releasepilot/DemoNote";
import { useReleasePilot } from "@/components/releasepilot/ReleasePilotProvider";
import { IncidentStatusBadge } from "@/components/releasepilot/StatusBadge";
import { formatUtcForDisplay } from "@/lib/releasepilot/formatTime";
import type { IncidentSeverity } from "@/lib/releasepilot/types";

const sevChip: Record<IncidentSeverity, string> = {
  "SEV-1": "border-red-500/40 bg-red-500/10 text-red-200",
  "SEV-2": "border-orange-500/35 bg-orange-500/10 text-orange-200",
  "SEV-3": "border-amber-500/35 bg-amber-500/10 text-amber-200",
  "SEV-4": "border-slate-500/30 bg-slate-500/10 text-slate-300",
};

export default function IncidentsPage() {
  const { incidents, generateStatusForRelease } = useReleasePilot();

  const open = incidents.filter(
    (i) => i.status !== "resolved" && i.status !== "closed",
  );
  const resolved = incidents.filter(
    (i) => i.status === "resolved" || i.status === "closed",
  );

  return (
    <div className="space-y-10 md:space-y-12">
      <header className="border-b border-rp-border pb-8">
        <p className="rp-section-label">Response</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-rp-text md:text-4xl">
          Incident center
        </h1>
        <p className="mt-3 max-w-2xl text-rp-text-secondary">
          Severity, affected service, timelines, and release correlation —
          structured for operations, not a generic ticket list.
        </p>
      </header>

      <DemoNote />

      <section>
        <h2 className="text-base font-semibold text-rp-text">
          Active / monitoring
        </h2>
        <div className="mt-5 space-y-8">
          {open.length === 0 ? (
            <div className="rp-card px-6 py-10 text-center text-sm text-rp-muted">
              No active incidents — all clear.
            </div>
          ) : (
            open.map((i) => (
              <div key={i.id} className="space-y-4">
                <IncidentCard incident={i} />
                <div className="rp-card p-4">
                  <p className="rp-section-label mb-3">Timeline</p>
                  <ul className="space-y-3 border-l-2 border-cyan-500/25 pl-4">
                    {i.timeline.map((t) => (
                      <li
                        key={t.id}
                        className="rp-timeline-row text-sm text-rp-text-secondary"
                      >
                        <time
                          className="font-mono text-[11px] text-rp-muted"
                          dateTime={t.timestamp}
                        >
                          {formatUtcForDisplay(t.timestamp)}
                        </time>
                        <p className="mt-1 text-rp-text">{t.message}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                {i.relatedReleaseId && (
                  <button
                    type="button"
                    onClick={() => generateStatusForRelease(i.relatedReleaseId!)}
                    className="rp-btn-secondary text-sm"
                  >
                    Generate status update (linked release)
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </section>

      <section>
        <h2 className="text-base font-semibold text-rp-text">Resolved</h2>
        <div className="mt-5 space-y-8">
          {resolved.map((i) => (
            <div key={i.id} className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <IncidentStatusBadge status={i.status} />
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${sevChip[i.severity]}`}
                >
                  {i.severity}
                </span>
              </div>
              <IncidentCard incident={i} />
              <div className="rp-card px-5 py-4 text-sm">
                <p className="text-rp-text-secondary">
                  <span className="font-semibold text-rp-text">Owner:</span>{" "}
                  {i.owner}
                </p>
                <p className="mt-2 text-rp-text-secondary">
                  <span className="font-semibold text-rp-text">Resolution:</span>{" "}
                  {i.resolution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
