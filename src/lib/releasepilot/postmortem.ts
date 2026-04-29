import type { Incident, Postmortem, Release } from "./types";

/**
 * Deterministic postmortem structure from incident + optional release context.
 */
export function generatePostmortemFromIncident(
  incident: Incident,
  release: Release | undefined,
): Postmortem {
  const now = new Date().toISOString();
  const title = `${incident.severity}: ${incident.title}`;

  const summary = release
    ? `During rollout of ${release.name}, ${incident.trigger.toLowerCase()}`
    : `${incident.trigger}`;

  const impact =
    incident.severity === "SEV-2"
      ? "Elevated error rate on a critical customer path; duration bounded by rollback window."
      : "Service degradation with limited blast radius; mitigations applied per runbook.";

  const timeline = incident.timeline.map(
    (e) => `${new Date(e.timestamp).toISOString()}: ${e.message}`,
  );

  const rootCause =
    incident.id === "inc-asset-error-rate"
      ? "Incorrect join assumption under partial tenant backfill — code path assumed migrated rows for all tenants."
      : "Operational variance exceeded guardrails; contributing factors include queue pressure and retry behavior.";

  const contributingFactors =
    incident.id === "inc-asset-error-rate"
      ? [
          "Migration applied globally while tenant backfill was still in flight for select accounts.",
          "Integration tests used fully backfilled fixtures only.",
        ]
      : ["Transient capacity limits", "Insufficient alerting on secondary signals"];

  return {
    id: `pm-gen-${incident.id}`,
    incidentId: incident.id,
    releaseId: release?.id,
    title,
    summary,
    impact,
    timeline,
    rootCause,
    contributingFactors,
    detection: "Automated verification and on-call paging per ReleasePilot audit trail.",
    resolution: incident.resolution,
    whatWentWell: [
      "Rollback plan was documented and executable under pressure.",
      "Clear ownership and timeline capture in the control center.",
    ],
    whatCouldImprove: [
      "Tighter preflight gates for migration-adjacent releases.",
      "Broader synthetic coverage on partial data states.",
    ],
    actionItems: [
      {
        id: "ai-1",
        title: "Add preflight gate for tenant backfill completeness",
        owner: "Platform",
        dueDate: "2026-05-15",
        status: "open",
      },
      {
        id: "ai-2",
        title: "Expand integration tests with partial migration fixtures",
        owner: release?.product ?? "Engineering",
        dueDate: "2026-05-10",
        status: "open",
      },
    ],
    status: "draft",
    createdAt: now,
  };
}
