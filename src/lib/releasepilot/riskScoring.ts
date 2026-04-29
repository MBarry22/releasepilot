import type { Release, RiskFactor, RiskLevel, RiskScoreResult } from "./types";

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function levelFromScore(score: number): RiskLevel {
  if (score >= 85) return "critical";
  if (score >= 65) return "high";
  if (score >= 40) return "medium";
  return "low";
}

/**
 * Deterministic risk scoring from release attributes and checklist state.
 */
export function scoreReleaseRisk(release: Release): RiskScoreResult {
  const factors: RiskFactor[] = [];
  let raw = 10;

  if (release.environment === "production") {
    raw += 18;
    factors.push({
      id: "prod",
      label: "Production deployment",
      weight: 18,
    });
  } else if (release.environment === "staging") {
    raw += 6;
    factors.push({
      id: "staging",
      label: "Staging deployment",
      weight: 6,
    });
  }

  if (release.containsMigration) {
    raw += 16;
    factors.push({
      id: "migration",
      label: "Database migration included",
      weight: 16,
    });
  }

  if (release.touchesAuth) {
    raw += 18;
    factors.push({
      id: "auth",
      label: "Auth/session surface affected",
      weight: 18,
    });
  }

  if (release.touchesBilling) {
    raw += 20;
    factors.push({
      id: "billing",
      label: "Billing/subscription logic affected",
      weight: 20,
    });
  }

  const moduleCount = release.modules.length;
  const moduleBoost = Math.min(15, moduleCount * 3);
  raw += moduleBoost;
  if (moduleCount >= 3) {
    factors.push({
      id: "modules",
      label: `Multiple modules affected (${moduleCount})`,
      weight: moduleBoost,
    });
  }

  if (!release.rollbackReady || release.rollbackPlan.readiness === "none") {
    raw += 22;
    factors.push({
      id: "rollback_missing",
      label: "Rollback not fully ready",
      weight: 22,
    });
  } else if (release.rollbackPlan.readiness === "partial") {
    raw += 14;
    factors.push({
      id: "rollback_partial",
      label: "Rollback only partially verified",
      weight: 14,
    });
  }

  const incompleteRequired = release.checklist.filter(
    (c) => c.required && !c.completed,
  ).length;
  if (incompleteRequired > 0) {
    const w = incompleteRequired * 8;
    raw += w;
    factors.push({
      id: "checklist",
      label: `Unresolved checklist items (${incompleteRequired})`,
      weight: w,
    });
  }

  if (release.priorIncidentIds.length > 0) {
    raw += 10;
    factors.push({
      id: "history",
      label: "Previous incident history on related surface",
      weight: 10,
    });
  }

  if (release.testCoverage === "low") {
    raw += 12;
    factors.push({
      id: "coverage",
      label: "Low test coverage signal",
      weight: 12,
    });
  } else if (release.testCoverage === "medium") {
    raw += 5;
    factors.push({
      id: "coverage_med",
      label: "Medium test coverage signal",
      weight: 5,
    });
  }

  if (release.blastRadius === "high") {
    raw += 12;
    factors.push({
      id: "blast",
      label: "High blast radius",
      weight: 12,
    });
  } else if (release.blastRadius === "medium") {
    raw += 6;
    factors.push({
      id: "blast_med",
      label: "Medium blast radius",
      weight: 6,
    });
  }

  const pendingApprovals = release.approvals.filter((a) => !a.approved).length;
  if (
    release.status === "needs_approval" ||
    pendingApprovals > 0
  ) {
    raw += 6;
    factors.push({
      id: "approval",
      label: "Pending or missing approvals",
      weight: 6,
    });
  }

  const score = clamp(Math.round(raw), 0, 100);
  const level = levelFromScore(score);

  let recommendedAction =
    "Proceed with standard preflight and monitoring per runbook.";
  if (level === "critical") {
    recommendedAction =
      "Halt deploy: resolve blockers, complete rollback verification, and obtain explicit approvals.";
  } else if (level === "high") {
    recommendedAction =
      "Require approval and complete rollback verification before deploy.";
  } else if (level === "medium") {
    recommendedAction =
      "Complete checklist, confirm rollback readiness, and use extended monitoring.";
  }

  return {
    score,
    level,
    factors,
    recommendedAction,
  };
}
