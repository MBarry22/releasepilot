import type { RiskLevel } from "@/lib/releasepilot/types";

const levelColor: Record<RiskLevel, string> = {
  low: "bg-emerald-400",
  medium: "bg-amber-400",
  high: "bg-orange-400",
  critical: "bg-red-500",
};

export function RiskMeter({
  score,
  level,
}: {
  score: number;
  level: RiskLevel;
}) {
  const pct = Math.min(100, Math.max(0, score));
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-rp-text-secondary">Risk score</span>
        <span className="tabular-nums font-semibold text-rp-text">
          {score}
          <span className="ml-1 text-xs font-normal text-rp-muted">/ 100</span>
        </span>
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-full bg-rp-border-muted ring-1 ring-rp-border/80"
        role="meter"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Risk score ${score} out of 100`}
      >
        <div
          className={`rp-meter-fill h-full rounded-full ${levelColor[level]} shadow-[0_0_12px_-2px_currentColor]`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
