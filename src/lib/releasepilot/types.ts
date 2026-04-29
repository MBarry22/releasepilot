/** Domain types for ReleasePilot — release control, deployment simulation, incidents, audit. */

export type Environment = "production" | "staging" | "development";

export type ReleaseStatus =
  | "draft"
  | "scheduled"
  | "ready"
  | "needs_approval"
  | "blocked"
  | "deploying"
  | "completed"
  | "rolled_back"
  | "failed";

export type RiskLevel = "low" | "medium" | "high" | "critical";

export interface RiskFactor {
  id: string;
  label: string;
  weight: number;
  description?: string;
}

export interface ReleaseModule {
  id: string;
  name: string;
}

export interface ReleaseChecklistItem {
  id: string;
  label: string;
  required: boolean;
  completed: boolean;
}

export interface Approval {
  id: string;
  role: string;
  name: string;
  approved: boolean;
  approvedAt?: string;
}

export interface FeatureFlag {
  id: string;
  name: string;
  enabled: boolean;
  description?: string;
}

export type RollbackReadiness = "full" | "partial" | "none";

export interface RollbackPlan {
  id: string;
  summary: string;
  steps: string[];
  verified: boolean;
  readiness: RollbackReadiness;
}

export interface VerificationCheck {
  id: string;
  name: string;
  status: "pending" | "pass" | "warn" | "fail";
  detail?: string;
}

export interface Release {
  id: string;
  name: string;
  product: string;
  environment: Environment;
  riskLevel: RiskLevel;
  /** Display risk; computed score may refine this */
  riskScoreHint?: number;
  modules: ReleaseModule[];
  containsMigration: boolean;
  rollbackReady: boolean;
  rollbackPlan: RollbackPlan;
  status: ReleaseStatus;
  purpose: string;
  checklist: ReleaseChecklistItem[];
  approvals: Approval[];
  featureFlags: FeatureFlag[];
  verificationChecks: VerificationCheck[];
  /** Seeded: prior incident on this product increases perceived risk */
  priorIncidentIds: string[];
  /** Seeded narrative for scoring */
  testCoverage: "low" | "medium" | "high";
  blastRadius: "low" | "medium" | "high";
  /** Auth/session surface */
  touchesAuth: boolean;
  /** Billing/payment surface */
  touchesBilling: boolean;
}

export type DeploymentState =
  | "idle"
  | "queued"
  | "preflight"
  | "deploying"
  | "verifying"
  | "monitoring"
  | "completed"
  | "warning"
  | "incident"
  | "rollback_recommended"
  | "rolling_back"
  | "rolled_back"
  | "failed"
  | "cancelled";

export interface DeploymentStep {
  id: string;
  order: number;
  label: string;
  status: "pending" | "running" | "passed" | "failed" | "skipped";
}

export interface DeploymentRun {
  id: string;
  releaseId: string;
  state: DeploymentState;
  steps: DeploymentStep[];
  /** Number of pipeline steps completed (deterministic ordering) */
  completedStepCount?: number;
  startedAt?: string;
  updatedAt?: string;
  completedAt?: string;
  /** Hero scenario: error rate spike during monitoring */
  errorRateElevated?: boolean;
  /** Linked incident when simulation creates one */
  incidentId?: string;
}

export type AuditEventType =
  | "release_selected"
  | "risk_calculated"
  | "checklist_updated"
  | "approval_recorded"
  | "deployment_queued"
  | "preflight_passed"
  | "preflight_failed"
  | "deployment_started"
  | "deployment_step"
  | "verification_warning"
  | "incident_created"
  | "rollback_recommended"
  | "rollback_started"
  | "rollback_completed"
  | "deployment_completed"
  | "status_update_generated"
  | "postmortem_created"
  | "deployment_cancelled";

export type AuditSeverity = "info" | "low" | "medium" | "high" | "critical";

export interface AuditEvent {
  id: string;
  timestamp: string;
  type: AuditEventType;
  severity: AuditSeverity;
  actor: string;
  message: string;
  metadata?: Record<string, string | number | boolean | undefined>;
  releaseId?: string;
  incidentId?: string;
}

export type IncidentSeverity = "SEV-1" | "SEV-2" | "SEV-3" | "SEV-4";

export type IncidentStatus =
  | "open"
  | "investigating"
  | "monitoring"
  | "resolved"
  | "closed";

export interface IncidentTimelineEntry {
  id: string;
  timestamp: string;
  message: string;
}

export interface Incident {
  id: string;
  title: string;
  severity: IncidentSeverity;
  service: string;
  status: IncidentStatus;
  trigger: string;
  resolution: string;
  owner: string;
  relatedReleaseId?: string;
  postmortemId?: string;
  timeline: IncidentTimelineEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface RiskScoreResult {
  score: number;
  level: RiskLevel;
  factors: RiskFactor[];
  recommendedAction: string;
}

export interface StatusUpdateBundle {
  id: string;
  releaseId: string;
  incidentId?: string;
  generatedAt: string;
  internal: string;
  customerFacing: string;
  executive: string;
}

export interface PostmortemActionItem {
  id: string;
  title: string;
  owner: string;
  dueDate: string;
  status: "open" | "done";
}

export interface Postmortem {
  id: string;
  incidentId: string;
  releaseId?: string;
  title: string;
  summary: string;
  impact: string;
  timeline: string[];
  rootCause: string;
  contributingFactors: string[];
  detection: string;
  resolution: string;
  whatWentWell: string[];
  whatCouldImprove: string[];
  actionItems: PostmortemActionItem[];
  status: "draft" | "published";
  createdAt: string;
}
