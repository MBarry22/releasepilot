import type { StatusUpdateBundle } from "@/lib/releasepilot/types";

export function StatusUpdatePanel({
  bundle,
}: {
  bundle: StatusUpdateBundle | undefined;
}) {
  if (!bundle) {
    return (
      <p className="rounded-lg border border-dashed border-rp-border bg-rp-bg-subtle/50 px-4 py-6 text-center text-sm text-rp-muted">
        No status update generated yet. Use &quot;Generate status update&quot;
        after an incident or deployment event.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <p className="rp-section-label">Template-generated updates</p>
      <div className="grid gap-4 lg:grid-cols-3">
        {(
          [
            ["Internal", bundle.internal],
            ["Customer-facing", bundle.customerFacing],
            ["Executive", bundle.executive],
          ] as const
        ).map(([title, text]) => (
          <div
            key={title}
            className="flex flex-col rounded-xl border border-rp-border bg-rp-bg-subtle/40 p-4 ring-1 ring-white/[0.03]"
          >
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rp-muted">
              {title}
            </h4>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-rp-text-secondary">
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
