import type { ReleaseChecklistItem } from "@/lib/releasepilot/types";

export function ChecklistPanel({
  items,
}: {
  items: ReleaseChecklistItem[];
}) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-start gap-3 rounded-lg border border-rp-border-muted bg-rp-bg-subtle/80 px-3 py-2.5 transition hover:border-rp-border"
        >
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
              item.completed
                ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-300"
                : "border-rp-border bg-rp-surface text-transparent"
            }`}
            aria-hidden
          >
            ✓
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-rp-text">
              {item.label}
              {item.required && (
                <span className="ml-2 text-[10px] font-normal uppercase tracking-wide text-amber-400/90">
                  Required
                </span>
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
