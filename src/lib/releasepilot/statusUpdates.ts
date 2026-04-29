import type { Incident, Release, StatusUpdateBundle } from "./types";

function minutesBetween(startIso: string, endIso: string): number {
  const a = new Date(startIso).getTime();
  const b = new Date(endIso).getTime();
  return Math.max(0, Math.round((b - a) / 60000));
}

/**
 * Template-generated structured status updates (no AI).
 */
export function generateStatusUpdate(
  release: Release,
  incident: Incident | undefined,
  opts?: { rollbackInitiatedAt?: string },
): StatusUpdateBundle {
  const now = new Date().toISOString();
  const id = `su-${release.id}-${now}`;

  if (incident) {
    const mins =
      opts?.rollbackInitiatedAt && incident.timeline[0]
        ? minutesBetween(incident.timeline[0].timestamp, opts.rollbackInitiatedAt)
        : 12;

    const internal = `${incident.severity} detected during verification for ${incident.service}. Error rates increased after release ${release.id}. Rollback is recommended and rollback plan is available.`;

    const customerFacing = `We are investigating elevated errors affecting ${release.modules
      .slice(0, 2)
      .map((m) => m.name.toLowerCase())
      .join(" and ")} workflows. Existing data remains intact. We are applying a rollback and monitoring recovery.`;

    const executive = `A release verification check detected elevated errors. The team initiated rollback within ${mins} minutes. No data loss detected.`;

    return {
      id,
      releaseId: release.id,
      incidentId: incident.id,
      generatedAt: now,
      internal,
      customerFacing,
      executive,
    };
  }

  return {
    id,
    releaseId: release.id,
    generatedAt: now,
    internal: `Release ${release.name} (${release.id}) cleared verification for ${release.environment}. Monitoring continues per runbook.`,
    customerFacing: `We completed a software update to ${release.product}. If you notice anything unexpected, contact support with reference ${release.id}.`,
    executive: `Release ${release.id} completed verification with no blocking signals. Communications and monitoring per standard process.`,
  };
}
