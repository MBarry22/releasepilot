import { formatUtcForDisplay } from "@/lib/releasepilot/formatTime";
import type { AuditEvent } from "@/lib/releasepilot/types";

const severityDot: Record<AuditEvent["severity"], string> = {
  info: "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.45)]",
  low: "bg-slate-400",
  medium: "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.35)]",
  high: "bg-orange-400",
  critical: "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.45)]",
};

export function AuditTimeline({
  events,
  limit = 12,
}: {
  events: AuditEvent[];
  limit?: number;
}) {
  const list = [...events].reverse().slice(0, limit);

  return (
    <ul className="space-y-0 divide-y divide-rp-border-muted">
      {list.map((e, index) => (
        <li
          key={e.id}
          className="rp-timeline-row flex gap-3 py-3.5 first:pt-0 last:pb-0"
          style={{ animationDelay: `${index * 25}ms` }}
        >
          <span
            className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${severityDot[e.severity]}`}
            aria-hidden
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm leading-snug text-rp-text">{e.message}</p>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-rp-muted">
              <time dateTime={e.timestamp}>
                {formatUtcForDisplay(e.timestamp)}
              </time>
              <span aria-hidden>·</span>
              <span>{e.actor}</span>
              <span aria-hidden>·</span>
              <span className="font-mono text-rp-text-secondary">{e.type}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
