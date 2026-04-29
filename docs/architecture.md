# ReleasePilot architecture

## Data flow

1. **Seed data** (`seedData.ts`) defines releases and incidents for the portfolio narrative.
2. **Risk scoring** (`riskScoring.ts`) computes a deterministic score from release attributes and checklist/approval state.
3. **Deployment engine** (`deploymentEngine.ts`) transitions a `DeploymentRun` through a finite state machine; each transition may emit **audit events** (`auditLog.ts`).
4. **ReleasePilotProvider** holds session state: deployment runs per release, merged audit log, generated status updates and postmortems, optional persistence in `localStorage`.
5. **Presentation** reads from context and never claims to call real infrastructure.

## Domain types

Core entities live in `src/lib/releasepilot/types.ts`: `Release`, `DeploymentRun`, `Incident`, `AuditEvent`, `Postmortem`, `StatusUpdateBundle`, and related enums.

## Risk scoring

Inputs include environment, migrations, auth/billing surfaces, module count, rollback readiness (full / partial / none), incomplete checklist items, prior incident IDs, test coverage signal, blast radius, and approval state. Output: score 0–100, `RiskLevel`, weighted factors, and a recommended action string.

## Deployment state machine

States include `idle`, `queued`, `preflight`, `deploying`, `verifying`, `monitoring`, success and failure paths, `warning`, `rollback_recommended`, `rolling_back`, `rolled_back`, etc. Step progress uses `completedStepCount` aligned with ordered pipeline steps (queue → approvals → rollback check → tests → migration → deploy → health → error-rate monitor → complete).

The **hero release** (`rel-astryx-asset-assignment-fix`) transitions from monitoring to `warning` via `detect_error_spike`, then `recommend_rollback` links a known incident id for audit consistency.

## Audit log

`createAuditEvent` produces immutable event records with id, ISO timestamp, type, severity, actor, message, optional metadata, and optional `releaseId` / `incidentId`. The UI appends events on deployment transitions and user actions (risk recorded, status update generated, postmortem created).

## Incident / postmortem model

Incidents are seeded with timelines and optional `relatedReleaseId` and `postmortemId`. `generatePostmortemFromIncident` builds a structured document from incident fields plus optional release context. Generated postmortems are stored in provider state alongside seeded published postmortems.

## Future integrations

Persist audit events and runs in Postgres; ingest CI/CD webhooks; map verification steps to external health checks; route incidents to paging and chat; sync approvals from identity provider or ticketing.
