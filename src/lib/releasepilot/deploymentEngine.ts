import { createAuditEvent } from "./auditLog";
import { HERO_RELEASE_ID } from "./seedData";
import type { AuditEvent, DeploymentRun, Release } from "./types";

const STEP_DEFS = [
  { id: "s1", order: 1, label: "Queue release" },
  { id: "s2", order: 2, label: "Verify approvals" },
  { id: "s3", order: 3, label: "Check rollback plan" },
  { id: "s4", order: 4, label: "Run tests" },
  { id: "s5", order: 5, label: "Apply migration (if applicable)" },
  { id: "s6", order: 6, label: "Deploy build" },
  { id: "s7", order: 7, label: "Verify health checks" },
  { id: "s8", order: 8, label: "Monitor error rate" },
  { id: "s9", order: 9, label: "Complete or escalate" },
];

export type DeploymentAction =
  | "queue"
  | "start_preflight"
  | "preflight_pass"
  | "start_deploy"
  | "advance_step"
  | "detect_error_spike"
  | "recommend_rollback"
  | "start_rollback"
  | "complete_rollback"
  | "complete_success"
  | "cancel";

export interface DeploymentTransitionResult {
  run: DeploymentRun;
  auditEvents: AuditEvent[];
}

function initialSteps() {
  return STEP_DEFS.map((d) => ({
    id: d.id,
    order: d.order,
    label: d.label,
    status: "pending" as const,
  }));
}

export function createIdleRun(releaseId: string): DeploymentRun {
  return {
    id: `run-${releaseId}`,
    releaseId,
    state: "idle",
    steps: initialSteps(),
    completedStepCount: 0,
  };
}

function syncStepsFromProgress(run: DeploymentRun): DeploymentRun {
  const count = run.completedStepCount ?? 0;
  const steps = run.steps.map((s, i) => {
    if (i < count) return { ...s, status: "passed" as const };
    if (i === count && ["deploying", "verifying", "monitoring"].includes(run.state)) {
      return { ...s, status: "running" as const };
    }
    return { ...s, status: "pending" as const };
  });
  return { ...run, steps };
}

export function canQueueDeployment(release: Release): {
  ok: boolean;
  reason?: string;
} {
  if (release.status === "blocked") {
    return { ok: false, reason: "Release is blocked pending required reviews." };
  }
  if (release.status === "needs_approval") {
    return { ok: false, reason: "Release needs approval before deployment." };
  }
  const incomplete = release.checklist.filter((c) => c.required && !c.completed);
  if (incomplete.length > 0) {
    return {
      ok: false,
      reason: `Complete required checklist items (${incomplete.length} remaining).`,
    };
  }
  const pending = release.approvals.filter((a) => !a.approved);
  if (pending.length > 0 && release.environment === "production") {
    return { ok: false, reason: "All required approvals must be recorded." };
  }
  return { ok: true };
}

/** Alias for UI — same gate as queue action */
export const canDeployRelease = canQueueDeployment;

function isHeroRelease(releaseId: string): boolean {
  return releaseId === HERO_RELEASE_ID;
}

/**
 * Deterministic state machine: same release + action + current run yields consistent transitions.
 */
export function transitionDeployment(
  release: Release,
  run: DeploymentRun,
  action: DeploymentAction,
): DeploymentTransitionResult {
  const auditEvents: AuditEvent[] = [];
  const now = new Date().toISOString();
  let next: DeploymentRun = {
    ...run,
    steps: run.steps.map((s) => ({ ...s })),
    completedStepCount: run.completedStepCount ?? 0,
    updatedAt: now,
  };

  const push = (
    type: AuditEvent["type"],
    severity: AuditEvent["severity"],
    message: string,
    metadata?: Record<string, string | number | boolean | undefined>,
  ) => {
    auditEvents.push(
      createAuditEvent({
        type,
        severity,
        actor: "operator",
        message,
        metadata,
        releaseId: release.id,
        timestamp: now,
      }),
    );
  };

  if (action === "queue") {
    const gate = canQueueDeployment(release);
    if (!gate.ok) {
      push("preflight_failed", "medium", gate.reason ?? "Cannot queue deployment.");
      return { run: { ...next, state: "failed" }, auditEvents };
    }
    next.state = "queued";
    next.startedAt = now;
    push("deployment_queued", "info", `Release queued for ${release.environment}.`);
    return { run: next, auditEvents };
  }

  if (action === "start_preflight") {
    if (next.state !== "queued") {
      return { run: next, auditEvents };
    }
    next.state = "preflight";
    push("deployment_started", "info", "Preflight started.");
    return { run: next, auditEvents };
  }

  if (action === "preflight_pass") {
    if (next.state !== "preflight") {
      return { run: next, auditEvents };
    }
    next.state = "deploying";
    next.completedStepCount = 0;
    next = syncStepsFromProgress(next);
    push("preflight_passed", "low", "Preflight checks passed.");
    return { run: next, auditEvents };
  }

  if (action === "start_deploy") {
    if (next.state !== "deploying") {
      return { run: next, auditEvents };
    }
    next = syncStepsFromProgress(next);
    const idx = next.completedStepCount ?? 0;
    if (idx < next.steps.length) {
      push("deployment_step", "info", `Running: ${next.steps[idx].label}`, {
        step: next.steps[idx].id,
      });
    }
    return { run: next, auditEvents };
  }

  if (action === "advance_step") {
    if (next.state === "monitoring" && isHeroRelease(release.id)) {
      return { run: next, auditEvents };
    }

    if (
      next.state !== "deploying" &&
      next.state !== "verifying" &&
      !(next.state === "monitoring" && !isHeroRelease(release.id))
    ) {
      return { run: next, auditEvents };
    }

    const count = next.completedStepCount ?? 0;
    if (count >= STEP_DEFS.length) {
      return { run: next, auditEvents };
    }

    const justFinished = next.steps[count];
    next.completedStepCount = count + 1;
    push("deployment_step", "info", `Completed: ${justFinished.label}`, {
      step: justFinished.id,
    });

    const newCount = next.completedStepCount;

    if (newCount <= 5) {
      next.state = "deploying";
    } else if (newCount === 6) {
      next.state = "verifying";
      push("deployment_step", "info", "Verification: health and synthetic checks.");
    } else if (newCount === 7) {
      next.state = "monitoring";
      push("deployment_step", "info", "Monitoring live error rate and SLO burn.");
    } else if (newCount >= 8 && !isHeroRelease(release.id)) {
      next.state = "completed";
      next.completedAt = now;
      next.steps = next.steps.map((s) => ({ ...s, status: "passed" as const }));
      push("deployment_completed", "low", "Deployment completed successfully.");
    }

    next = syncStepsFromProgress(next);
    return { run: next, auditEvents };
  }

  if (action === "detect_error_spike") {
    if (next.state !== "monitoring") {
      return { run: next, auditEvents };
    }
    if (!isHeroRelease(release.id)) {
      return { run: next, auditEvents };
    }
    next.errorRateElevated = true;
    next.state = "warning";
    push(
      "verification_warning",
      "high",
      "Verification: error rate elevated vs baseline on critical path.",
    );
    return { run: next, auditEvents };
  }

  if (action === "recommend_rollback") {
    if (next.state !== "warning") {
      return { run: next, auditEvents };
    }
    next.state = "rollback_recommended";
    const incId = "inc-asset-error-rate";
    next.incidentId = incId;
    push("rollback_recommended", "high", "Rollback recommended based on verification signals.");
    const incEv = createAuditEvent({
      type: "incident_created",
      severity: "high",
      actor: "system",
      message: "Incident recorded: elevated error rate after release.",
      releaseId: release.id,
      incidentId: incId,
      timestamp: now,
    });
    auditEvents.push(incEv);
    return { run: next, auditEvents };
  }

  if (action === "start_rollback") {
    if (next.state !== "rollback_recommended") {
      return { run: next, auditEvents };
    }
    next.state = "rolling_back";
    push("rollback_started", "high", "Rollback execution started.");
    return { run: next, auditEvents };
  }

  if (action === "complete_rollback") {
    if (next.state !== "rolling_back") {
      return { run: next, auditEvents };
    }
    next.state = "rolled_back";
    next.completedAt = now;
    push("rollback_completed", "medium", "Rollback completed; previous stable version restored.");
    return { run: next, auditEvents };
  }

  if (action === "complete_success") {
    if (next.state !== "monitoring" && next.state !== "verifying") {
      return { run: next, auditEvents };
    }
    next.state = "completed";
    next.completedAt = now;
    next.steps = next.steps.map((s) => ({ ...s, status: "passed" as const }));
    push("deployment_completed", "low", "Deployment completed successfully.");
    return { run: next, auditEvents };
  }

  if (action === "cancel") {
    next.state = "cancelled";
    push("deployment_cancelled", "medium", "Deployment cancelled by operator.");
    return { run: next, auditEvents };
  }

  return { run: next, auditEvents };
}

/** Programmatic sequence for hero demo up to rollback recommendation (UI can step through). */
export const HERO_DEMO_ACTION_SEQUENCE: DeploymentAction[] = [
  "queue",
  "start_preflight",
  "preflight_pass",
  "start_deploy",
  "advance_step",
  "advance_step",
  "advance_step",
  "advance_step",
  "advance_step",
  "advance_step",
  "advance_step",
  "detect_error_spike",
  "recommend_rollback",
];
