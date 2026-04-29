import type { AuditEvent, AuditEventType, AuditSeverity } from "./types";

let idCounter = 0;

function nextId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now()}-${idCounter}`;
}

export function resetAuditIdCounterForTests(): void {
  idCounter = 0;
}

export function createAuditEvent(input: {
  type: AuditEventType;
  severity: AuditSeverity;
  actor: string;
  message: string;
  metadata?: Record<string, string | number | boolean | undefined>;
  releaseId?: string;
  incidentId?: string;
  timestamp?: string;
}): AuditEvent {
  return {
    id: nextId("audit"),
    timestamp: input.timestamp ?? new Date().toISOString(),
    type: input.type,
    severity: input.severity,
    actor: input.actor,
    message: input.message,
    metadata: input.metadata,
    releaseId: input.releaseId,
    incidentId: input.incidentId,
  };
}
