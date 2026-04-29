"use client";

import { useMemo, useState } from "react";
import { ReleaseTable } from "@/components/releasepilot/ReleaseTable";
import { DemoNote } from "@/components/releasepilot/DemoNote";
import { useReleasePilot } from "@/components/releasepilot/ReleasePilotProvider";
import { RiskBadge } from "@/components/releasepilot/RiskBadge";
import { scoreReleaseRisk } from "@/lib/releasepilot/riskScoring";
import type { Environment, ReleaseStatus, RiskLevel } from "@/lib/releasepilot/types";

export default function ReleasesPage() {
  const { releases } = useReleasePilot();
  const [env, setEnv] = useState<Environment | "all">("all");
  const [risk, setRisk] = useState<RiskLevel | "all">("all");
  const [status, setStatus] = useState<ReleaseStatus | "all">("all");

  const filtered = useMemo(() => {
    return releases.filter((r) => {
      if (env !== "all" && r.environment !== env) return false;
      if (status !== "all" && r.status !== status) return false;
      if (risk !== "all" && scoreReleaseRisk(r).level !== risk) return false;
      return true;
    });
  }, [releases, env, risk, status]);

  return (
    <div className="space-y-8 md:space-y-10">
      <header className="border-b border-rp-border pb-8">
        <p className="rp-section-label">Catalog</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-rp-text md:text-4xl">
          Releases
        </h1>
        <p className="mt-3 max-w-2xl text-rp-text-secondary">
          Portfolio-aligned train with computed risk, readiness, and rollback
          posture. Table on desktop; cards on narrow viewports.
        </p>
      </header>

      <DemoNote />

      <div className="flex flex-wrap gap-4 md:gap-6">
        <FilterSelect
          label="Environment"
          value={env}
          onChange={setEnv}
          options={[
            ["all", "All"],
            ["production", "Production"],
            ["staging", "Staging"],
          ]}
        />
        <FilterSelect
          label="Risk level"
          value={risk}
          onChange={setRisk}
          options={[
            ["all", "All"],
            ["low", "Low"],
            ["medium", "Medium"],
            ["high", "High"],
            ["critical", "Critical"],
          ]}
        />
        <FilterSelect
          label="Status"
          value={status}
          onChange={setStatus}
          options={[
            ["all", "All"],
            ["ready", "Ready"],
            ["scheduled", "Scheduled"],
            ["needs_approval", "Needs approval"],
            ["blocked", "Blocked"],
            ["completed", "Completed"],
          ]}
        />
      </div>

      <ReleaseTable releases={filtered} />

      <div className="rp-card flex flex-wrap items-center gap-3 px-4 py-3 text-sm text-rp-text-secondary">
        <span className="text-rp-muted">Risk scale:</span>
        <RiskBadge level="low" />
        <RiskBadge level="medium" />
        <RiskBadge level="high" />
        <RiskBadge level="critical" />
      </div>
    </div>
  );
}

function FilterSelect<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: [T, string][];
}) {
  return (
    <label className="flex min-w-[140px] flex-col gap-1.5 text-sm">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-rp-muted">
        {label}
      </span>
      <select
        className="rounded-lg border border-rp-border bg-rp-surface-elevated px-3 py-2.5 text-sm text-rp-text shadow-inner focus:border-cyan-500/50 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}
