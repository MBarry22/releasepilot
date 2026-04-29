import type { RiskLevel } from "@/lib/releasepilot/types";

const styles: Record<RiskLevel, string> = {
  low: "border-emerald-500/35 bg-emerald-500/10 text-emerald-200",
  medium: "border-amber-500/35 bg-amber-500/10 text-amber-200",
  high: "border-orange-500/40 bg-orange-500/12 text-orange-200",
  critical: "border-red-500/45 bg-red-500/15 text-red-200",
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${styles[level]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" aria-hidden />
      {level}
    </span>
  );
}
