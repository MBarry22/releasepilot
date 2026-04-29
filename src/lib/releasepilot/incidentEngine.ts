import type { Incident, IncidentStatus } from "./types";

export function withIncidentStatus(
  incident: Incident,
  status: IncidentStatus,
): Incident {
  return {
    ...incident,
    status,
    updatedAt: new Date().toISOString(),
  };
}
