import Link from "next/link";
import type { Postmortem } from "@/lib/releasepilot/types";

export function PostmortemCard({ pm }: { pm: Postmortem }) {
  return (
    <article className="rp-card overflow-hidden">
      <div className="border-b border-rp-border bg-rp-bg-subtle/50 px-6 py-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold leading-snug text-rp-text">
            {pm.title}
          </h3>
          <span className="rounded-full border border-rp-border bg-rp-surface-elevated px-3 py-0.5 text-xs font-medium capitalize text-rp-text-secondary">
            {pm.status}
          </span>
        </div>
      </div>
      <div className="space-y-6 px-6 py-5">
        <p className="text-sm leading-relaxed text-rp-text-secondary">
          {pm.summary}
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-rp-border-muted bg-rp-bg-subtle/30 p-4">
            <h4 className="rp-section-label">Impact</h4>
            <p className="mt-2 text-sm leading-relaxed text-rp-text">
              {pm.impact}
            </p>
          </div>
          <div className="rounded-lg border border-rp-border-muted bg-rp-bg-subtle/30 p-4">
            <h4 className="rp-section-label">Root cause</h4>
            <p className="mt-2 text-sm leading-relaxed text-rp-text">
              {pm.rootCause}
            </p>
          </div>
        </div>
        <div>
          <h4 className="rp-section-label">Timeline</h4>
          <ul className="mt-3 space-y-2 border-l-2 border-rp-border pl-4">
            {pm.timeline.map((line, i) => (
              <li
                key={i}
                className="text-sm leading-relaxed text-rp-text-secondary"
              >
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="rp-section-label">Action items</h4>
          <ul className="mt-3 space-y-3">
            {pm.actionItems.map((a) => (
              <li
                key={a.id}
                className="flex flex-col gap-1 rounded-lg border border-rp-border-muted bg-rp-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm font-medium text-rp-text">
                  {a.title}
                </span>
                <span className="text-xs text-rp-muted">
                  {a.owner} · due {a.dueDate} ·{" "}
                  <span
                    className={
                      a.status === "done"
                        ? "text-emerald-400"
                        : "text-amber-400/90"
                    }
                  >
                    {a.status}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-4 border-t border-rp-border-muted pt-4 text-sm">
          <Link
            href="/incidents"
            className="font-semibold text-cyan-300/90 hover:text-cyan-200"
          >
            Incidents →
          </Link>
          {pm.releaseId && (
            <Link
              href={`/releases/${pm.releaseId}`}
              className="font-semibold text-indigo-300/90 hover:text-indigo-200"
            >
              Release →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
