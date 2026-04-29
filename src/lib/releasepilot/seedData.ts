import type { Incident, Postmortem, Release } from "./types";

export const HERO_RELEASE_ID = "rel-astryx-asset-assignment-fix";

export const seedReleases: Release[] = [
  {
    id: HERO_RELEASE_ID,
    name: "ASTRYX Asset Assignment Fix",
    product: "ASTRYX",
    environment: "production",
    riskLevel: "medium",
    modules: [
      { id: "m1", name: "Inventory" },
      { id: "m2", name: "Asset Assignment" },
      { id: "m3", name: "User Directory" },
    ],
    containsMigration: true,
    rollbackReady: true,
    rollbackPlan: {
      id: "rb-astryx-1",
      summary: "Revert application deploy to previous stable tag; migration includes backward-compatible column defaults.",
      steps: [
        "Confirm read replica lag < 2s",
        "Redeploy tag v2.14.3-stable",
        "Run rollback migration script 2025-04-asset-assign-down.sql",
        "Verify asset assignment API returns expected assignments for sample tenants",
      ],
      verified: true,
      readiness: "full",
    },
    status: "ready",
    purpose:
      "Fixes asset assignment mismatch where assigned_to IDs exist but UI does not show assets as assigned.",
    checklist: [
      {
        id: "c1",
        label: "DB migration reviewed with platform",
        required: true,
        completed: true,
      },
      {
        id: "c2",
        label: "Canary metrics baseline captured",
        required: true,
        completed: true,
      },
      {
        id: "c3",
        label: "Rollback script dry-run on staging",
        required: true,
        completed: true,
      },
    ],
    approvals: [
      {
        id: "a1",
        role: "Engineering Lead",
        name: "Alex Rivera",
        approved: true,
        approvedAt: "2026-04-28T14:00:00.000Z",
      },
      {
        id: "a2",
        role: "SRE",
        name: "Jordan Kim",
        approved: true,
        approvedAt: "2026-04-28T14:15:00.000Z",
      },
    ],
    featureFlags: [
      {
        id: "ff1",
        name: "asset_assignment_v2",
        enabled: true,
        description: "Routes assignment reads through corrected join path",
      },
    ],
    verificationChecks: [
      { id: "v1", name: "API health", status: "pass" },
      { id: "v2", name: "Assignment consistency sample", status: "pass" },
      { id: "v3", name: "Error rate vs baseline", status: "pending" },
    ],
    priorIncidentIds: [],
    testCoverage: "medium",
    blastRadius: "medium",
    touchesAuth: false,
    touchesBilling: false,
  },
  {
    id: "rel-iwcd-co-pdf",
    name: "IWCD CMS Change Order PDF Update",
    product: "IWCD CMS",
    environment: "staging",
    riskLevel: "low",
    modules: [
      { id: "m1", name: "Change Orders" },
      { id: "m2", name: "PDF Generation" },
      { id: "m3", name: "Project Details" },
    ],
    containsMigration: false,
    rollbackReady: true,
    rollbackPlan: {
      id: "rb-iwcd-1",
      summary: "Redeploy previous PDF renderer service; no schema changes.",
      steps: ["Redeploy prior build", "Clear PDF cache bucket prefix /co-draft/"],
      verified: true,
      readiness: "full",
    },
    status: "scheduled",
    purpose:
      "Improves change order quotation PDF formatting and line item summaries.",
    checklist: [
      {
        id: "c1",
        label: "Design sign-off on PDF layout",
        required: true,
        completed: true,
      },
      {
        id: "c2",
        label: "Large CO fixture tests",
        required: true,
        completed: true,
      },
    ],
    approvals: [
      {
        id: "a1",
        role: "Product",
        name: "Sam Okonkwo",
        approved: true,
        approvedAt: "2026-04-27T09:00:00.000Z",
      },
    ],
    featureFlags: [],
    verificationChecks: [
      { id: "v1", name: "PDF render smoke", status: "pass" },
    ],
    priorIncidentIds: ["inc-pdf-timeout"],
    testCoverage: "high",
    blastRadius: "low",
    touchesAuth: false,
    touchesBilling: false,
  },
  {
    id: "rel-vaultlens-eval-polish",
    name: "VaultLens Evaluation Dashboard Polish",
    product: "VaultLens",
    environment: "production",
    riskLevel: "low",
    modules: [
      { id: "m1", name: "Evaluation" },
      { id: "m2", name: "Audit" },
      { id: "m3", name: "Citations" },
    ],
    containsMigration: false,
    rollbackReady: true,
    rollbackPlan: {
      id: "rb-vl-1",
      summary: "Frontend-only; revert static asset bundle.",
      steps: ["Rollback CDN bundle to prior hash"],
      verified: true,
      readiness: "full",
    },
    status: "ready",
    purpose:
      "Improves trust dashboard metrics and case explanations.",
    checklist: [
      {
        id: "c1",
        label: "Accessibility review",
        required: true,
        completed: true,
      },
      {
        id: "c2",
        label: "Copy review with legal",
        required: true,
        completed: true,
      },
    ],
    approvals: [
      {
        id: "a1",
        role: "Engineering",
        name: "Priya Shah",
        approved: true,
        approvedAt: "2026-04-28T10:00:00.000Z",
      },
    ],
    featureFlags: [],
    verificationChecks: [{ id: "v1", name: "Dashboard load", status: "pass" }],
    priorIncidentIds: [],
    testCoverage: "high",
    blastRadius: "low",
    touchesAuth: false,
    touchesBilling: false,
  },
  {
    id: "rel-flowwright-demo-routes",
    name: "Flowwright Controlled Target Routes",
    product: "Flowwright 2.0",
    environment: "production",
    riskLevel: "medium",
    modules: [
      { id: "m1", name: "Demo Sites" },
      { id: "m2", name: "Plan Generator" },
      { id: "m3", name: "Browser Preview" },
    ],
    containsMigration: false,
    rollbackReady: true,
    rollbackPlan: {
      id: "rb-fw-1",
      summary: "Revert routing config and demo host map.",
      steps: ["Restore config map fw-demo-targets prior revision"],
      verified: true,
      readiness: "full",
    },
    status: "completed",
    purpose: "Replaces demo:// URLs with controlled internal demo target pages.",
    checklist: [
      {
        id: "c1",
        label: "Preview sandbox sign-off",
        required: true,
        completed: true,
      },
    ],
    approvals: [
      {
        id: "a1",
        role: "Platform",
        name: "Chris Vega",
        approved: true,
        approvedAt: "2026-04-25T16:00:00.000Z",
      },
    ],
    featureFlags: [
      {
        id: "ff1",
        name: "controlled_demo_routes",
        enabled: true,
      },
    ],
    verificationChecks: [
      { id: "v1", name: "Preview iframe origin", status: "pass" },
    ],
    priorIncidentIds: [],
    testCoverage: "medium",
    blastRadius: "medium",
    touchesAuth: false,
    touchesBilling: false,
  },
  {
    id: "rel-billing-seat-sync",
    name: "Billing Seat Sync Patch",
    product: "SaaS Billing",
    environment: "production",
    riskLevel: "high",
    modules: [
      { id: "m1", name: "Stripe Sync" },
      { id: "m2", name: "Subscription Seats" },
      { id: "m3", name: "Webhooks" },
    ],
    containsMigration: true,
    rollbackReady: true,
    rollbackPlan: {
      id: "rb-bill-1",
      summary: "Partial: revert app + run compensating seat reconciliation; migration rollback reviewed but not fully rehearsed in prod.",
      steps: [
        "Freeze seat mutation webhooks",
        "Redeploy prior billing worker",
        "Replay webhooks from checkpoint",
      ],
      verified: false,
      readiness: "partial",
    },
    status: "needs_approval",
    purpose:
      "Changes how subscription user counts sync between Stripe and internal records.",
    checklist: [
      {
        id: "c1",
        label: "Finance sign-off",
        required: true,
        completed: false,
      },
      {
        id: "c2",
        label: "Rollback rehearsal in staging",
        required: true,
        completed: false,
      },
      {
        id: "c3",
        label: "Webhook replay runbook reviewed",
        required: true,
        completed: true,
      },
    ],
    approvals: [
      {
        id: "a1",
        role: "Engineering Lead",
        name: "Taylor Ng",
        approved: false,
      },
    ],
    featureFlags: [],
    verificationChecks: [],
    priorIncidentIds: ["inc-stripe-webhook-delay"],
    testCoverage: "medium",
    blastRadius: "high",
    touchesAuth: false,
    touchesBilling: true,
  },
  {
    id: "rel-auth-session-timeout",
    name: "Authentication Session Timeout Update",
    product: "Internal Systems",
    environment: "production",
    riskLevel: "high",
    modules: [
      { id: "m1", name: "Auth" },
      { id: "m2", name: "Sessions" },
      { id: "m3", name: "Roles" },
    ],
    containsMigration: false,
    rollbackReady: true,
    rollbackPlan: {
      id: "rb-auth-1",
      summary: "Revert policy config; session store TTL adjusted.",
      steps: ["Restore prior auth policy revision", "Invalidate active sessions if required"],
      verified: true,
      readiness: "full",
    },
    status: "blocked",
    purpose:
      "Changes session timeout rules and requires additional review.",
    checklist: [
      {
        id: "c1",
        label: "Security review complete",
        required: true,
        completed: false,
      },
      {
        id: "c2",
        label: "Break-glass access verified",
        required: true,
        completed: false,
      },
    ],
    approvals: [],
    featureFlags: [],
    verificationChecks: [],
    priorIncidentIds: [],
    testCoverage: "low",
    blastRadius: "high",
    touchesAuth: true,
    touchesBilling: false,
  },
];

export const seedIncidents: Incident[] = [
  {
    id: "inc-asset-error-rate",
    title: "Elevated Error Rate After Asset Release",
    severity: "SEV-2",
    service: "ASTRYX Inventory",
    status: "resolved",
    trigger:
      "Verification detected elevated 500s after release.",
    resolution: "Rollback to previous stable version.",
    owner: "Jordan Kim",
    relatedReleaseId: HERO_RELEASE_ID,
    postmortemId: "pm-asset-error-rate",
    timeline: [
      {
        id: "t1",
        timestamp: "2026-04-28T18:02:00.000Z",
        message: "Verification: error rate 3.2x baseline on assignment API",
      },
      {
        id: "t2",
        timestamp: "2026-04-28T18:04:00.000Z",
        message: "Rollback recommended; on-call paged",
      },
      {
        id: "t3",
        timestamp: "2026-04-28T18:12:00.000Z",
        message: "Rollback complete; error rate normalized",
      },
    ],
    createdAt: "2026-04-28T18:00:00.000Z",
    updatedAt: "2026-04-28T18:15:00.000Z",
  },
  {
    id: "inc-stripe-webhook-delay",
    title: "Delayed Stripe Webhook Processing",
    severity: "SEV-3",
    service: "Billing Worker",
    status: "monitoring",
    trigger: "Webhook queue latency exceeded SLO.",
    resolution: "Worker restart and retry replay from DLQ checkpoint.",
    owner: "Taylor Ng",
    relatedReleaseId: "rel-billing-seat-sync",
    timeline: [
      {
        id: "t1",
        timestamp: "2026-04-29T08:10:00.000Z",
        message: "Queue depth alert; p95 latency 45s",
      },
      {
        id: "t2",
        timestamp: "2026-04-29T08:22:00.000Z",
        message: "Worker pool restarted; replay started",
      },
    ],
    createdAt: "2026-04-29T08:05:00.000Z",
    updatedAt: "2026-04-29T08:30:00.000Z",
  },
  {
    id: "inc-pdf-timeout",
    title: "PDF Generation Timeout",
    severity: "SEV-3",
    service: "IWCD CMS PDF Generator",
    status: "resolved",
    trigger: "Large change order PDFs timing out at 60s cap.",
    resolution: "Render timeout increased and line item batching added.",
    owner: "Sam Okonkwo",
    relatedReleaseId: "rel-iwcd-co-pdf",
    timeline: [
      {
        id: "t1",
        timestamp: "2026-04-26T11:00:00.000Z",
        message: "Customer report: CO PDF fails for 400+ line items",
      },
      {
        id: "t2",
        timestamp: "2026-04-26T11:45:00.000Z",
        message: "Hotfix: batching + 120s cap in staging",
      },
    ],
    createdAt: "2026-04-26T10:55:00.000Z",
    updatedAt: "2026-04-26T12:00:00.000Z",
  },
];

export const seedPostmortems: Postmortem[] = [
  {
    id: "pm-asset-error-rate",
    incidentId: "inc-asset-error-rate",
    releaseId: HERO_RELEASE_ID,
    title: "SEV-2: Elevated errors after ASTRYX asset assignment release",
    summary:
      "Post-deploy verification detected a sharp increase in 500 responses on the asset assignment path shortly after production rollout.",
    impact:
      "Elevated error rate for assignment reads for ~10 minutes; rollback completed before customer data corruption risk.",
    timeline: [
      "T+0: Deploy completed; canary healthy",
      "T+4m: Error rate breach vs rolling baseline",
      "T+6m: Rollback recommended in ReleasePilot",
      "T+12m: Rollback complete; metrics green",
    ],
    rootCause:
      "Incorrect join assumption under partial tenant backfill — code path assumed migrated rows for all tenants.",
    contributingFactors: [
      "Migration applied globally while tenant backfill was still in flight for two enterprise accounts.",
      "Integration tests used fully backfilled fixtures only.",
    ],
    detection: "Automated verification check comparing 5xx rate to baseline.",
    resolution:
      "Redeployed previous stable version and completed rollback migration script.",
    whatWentWell: [
      "Rollback plan was rehearsed; execution under 15 minutes.",
      "Clear audit trail in ReleasePilot for decision timing.",
    ],
    whatCouldImprove: [
      "Gate deploy on tenant backfill completeness for migration-tagged releases.",
      "Expand test matrix with partial-backfill fixtures.",
    ],
    actionItems: [
      {
        id: "ai1",
        title: "Add tenant backfill completeness gate to preflight",
        owner: "Platform",
        dueDate: "2026-05-15",
        status: "open",
      },
      {
        id: "ai2",
        title: "Extend integration tests with partial migration fixtures",
        owner: "ASTRYX team",
        dueDate: "2026-05-10",
        status: "open",
      },
    ],
    status: "published",
    createdAt: "2026-04-28T19:00:00.000Z",
  },
];

export function getReleaseById(id: string): Release | undefined {
  return seedReleases.find((r) => r.id === id);
}

export function getIncidentById(id: string): Incident | undefined {
  return seedIncidents.find((i) => i.id === id);
}
