"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { createAuditEvent } from "@/lib/releasepilot/auditLog";
import {
  createIdleRun,
  HERO_DEMO_ACTION_SEQUENCE,
  transitionDeployment,
  type DeploymentAction,
} from "@/lib/releasepilot/deploymentEngine";
import { generatePostmortemFromIncident } from "@/lib/releasepilot/postmortem";
import { scoreReleaseRisk } from "@/lib/releasepilot/riskScoring";
import {
  HERO_RELEASE_ID,
  seedIncidents,
  seedPostmortems,
  seedReleases,
} from "@/lib/releasepilot/seedData";
import { generateStatusUpdate } from "@/lib/releasepilot/statusUpdates";
import type {
  AuditEvent,
  DeploymentRun,
  Incident,
  Postmortem,
  Release,
  StatusUpdateBundle,
} from "@/lib/releasepilot/types";

const STORAGE_KEY = "releasepilot.session.v1";

interface ReleasePilotState {
  selectedReleaseId: string | null;
  deploymentRuns: Record<string, DeploymentRun>;
  auditEvents: AuditEvent[];
  incidents: Incident[];
  statusUpdates: StatusUpdateBundle[];
  postmortems: Postmortem[];
}

interface ReleasePilotContextValue extends ReleasePilotState {
  releases: Release[];
  selectRelease: (id: string | null) => void;
  getRelease: (id: string) => Release | undefined;
  getRun: (releaseId: string) => DeploymentRun;
  dispatchDeployment: (releaseId: string, action: DeploymentAction) => void;
  runHeroDemoSequence: (releaseId: string) => void;
  recordRiskScoreAudit: (releaseId: string) => void;
  generateStatusForRelease: (releaseId: string) => void;
  generatePostmortemForIncident: (incidentId: string) => void;
  resetSession: () => void;
}

const ReleasePilotContext = createContext<ReleasePilotContextValue | null>(
  null,
);

function loadPersisted(): Partial<ReleasePilotState> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<ReleasePilotState>;
  } catch {
    return null;
  }
}

function persist(state: ReleasePilotState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

const initialRuns: Record<string, DeploymentRun> = Object.fromEntries(
  seedReleases.map((r) => [r.id, createIdleRun(r.id)]),
);

/** Fixed id/timestamp so SSR and first client render match (hydration-safe). */
const DEFAULT_AUDIT_EVENTS: AuditEvent[] = [
  {
    id: "audit-seed-init",
    timestamp: "2026-04-29T12:00:00.000Z",
    type: "release_selected",
    severity: "info",
    actor: "system",
    message: "ReleasePilot session initialized with seeded portfolio data.",
  },
];

function getDefaultState(): ReleasePilotState {
  return {
    selectedReleaseId: HERO_RELEASE_ID,
    deploymentRuns: { ...initialRuns },
    auditEvents: [...DEFAULT_AUDIT_EVENTS],
    incidents: [...seedIncidents],
    statusUpdates: [],
    postmortems: [...seedPostmortems],
  };
}

export function ReleasePilotProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  /** Same on server and client first paint — localStorage applied after mount. */
  const [state, setState] = useState<ReleasePilotState>(getDefaultState);

  useEffect(() => {
    const persisted = loadPersisted();
    if (!persisted) return;
    queueMicrotask(() => {
      setState((prev) => ({
        selectedReleaseId:
          persisted.selectedReleaseId ?? prev.selectedReleaseId,
        deploymentRuns: persisted.deploymentRuns ?? prev.deploymentRuns,
        auditEvents: persisted.auditEvents ?? prev.auditEvents,
        incidents: persisted.incidents ?? prev.incidents,
        statusUpdates: persisted.statusUpdates ?? prev.statusUpdates,
        postmortems: persisted.postmortems ?? prev.postmortems,
      }));
    });
  }, []);

  const setAndPersist = useCallback((next: ReleasePilotState) => {
    setState(next);
    persist(next);
  }, []);

  const selectRelease = useCallback((id: string | null) => {
    setState((s) => {
      const next = { ...s, selectedReleaseId: id };
      const ev = createAuditEvent({
        type: "release_selected",
        severity: "info",
        actor: "operator",
        message: id
          ? `Opened release context for ${id}.`
          : "Cleared release selection.",
        releaseId: id ?? undefined,
      });
      const auditEvents = [...s.auditEvents, ev];
      const full = { ...next, auditEvents };
      persist(full);
      return full;
    });
  }, []);

  const getRelease = useCallback(
    (id: string) => seedReleases.find((r) => r.id === id),
    [],
  );

  const getRun = useCallback(
    (releaseId: string) =>
      state.deploymentRuns[releaseId] ?? createIdleRun(releaseId),
    [state.deploymentRuns],
  );

  const dispatchDeployment = useCallback(
    (releaseId: string, action: DeploymentAction) => {
      const release = getRelease(releaseId);
      if (!release) return;
      setState((s) => {
        const run = s.deploymentRuns[releaseId] ?? createIdleRun(releaseId);
        const { run: newRun, auditEvents: newEvents } = transitionDeployment(
          release,
          run,
          action,
        );
        const deploymentRuns = { ...s.deploymentRuns, [releaseId]: newRun };
        const auditEvents = [...s.auditEvents, ...newEvents];
        const full = { ...s, deploymentRuns, auditEvents };
        persist(full);
        return full;
      });
    },
    [getRelease],
  );

  const runHeroDemoSequence = useCallback(
    (releaseId: string) => {
      const release = getRelease(releaseId);
      if (!release) return;
      setState((s) => {
        const deploymentRuns = { ...s.deploymentRuns };
        let auditEvents = [...s.auditEvents];
        let run = createIdleRun(releaseId);
        for (const action of HERO_DEMO_ACTION_SEQUENCE) {
          const res = transitionDeployment(release, run, action);
          run = res.run;
          auditEvents = [...auditEvents, ...res.auditEvents];
        }
        deploymentRuns[releaseId] = run;
        const full = { ...s, deploymentRuns, auditEvents };
        persist(full);
        return full;
      });
    },
    [getRelease],
  );

  const recordRiskScoreAudit = useCallback((releaseId: string) => {
    const release = seedReleases.find((r) => r.id === releaseId);
    if (!release) return;
    const risk = scoreReleaseRisk(release);
    setState((s) => {
      const ev = createAuditEvent({
        type: "risk_calculated",
        severity: "info",
        actor: "system",
        message: `Risk score ${risk.score} (${risk.level}): ${risk.recommendedAction}`,
        metadata: { score: risk.score, level: risk.level },
        releaseId,
      });
      const auditEvents = [...s.auditEvents, ev];
      const full = { ...s, auditEvents };
      persist(full);
      return full;
    });
  }, []);

  const generateStatusForRelease = useCallback((releaseId: string) => {
    setState((s) => {
      const release = seedReleases.find((r) => r.id === releaseId);
      if (!release) return s;
      const incident = s.incidents.find(
        (i) =>
          i.relatedReleaseId === releaseId && i.id === "inc-asset-error-rate",
      );
      const bundle = generateStatusUpdate(release, incident, {
        rollbackInitiatedAt: new Date().toISOString(),
      });
      const ev = createAuditEvent({
        type: "status_update_generated",
        severity: "info",
        actor: "operator",
        message: "Structured status update generated from templates.",
        releaseId,
        incidentId: incident?.id,
      });
      const statusUpdates = [
        ...s.statusUpdates.filter((u) => u.releaseId !== releaseId),
        bundle,
      ];
      const auditEvents = [...s.auditEvents, ev];
      const full = { ...s, statusUpdates, auditEvents };
      persist(full);
      return full;
    });
  }, []);

  const generatePostmortemForIncident = useCallback((incidentId: string) => {
    setState((s) => {
      const incident = s.incidents.find((i) => i.id === incidentId);
      if (!incident) return s;
      const release = incident.relatedReleaseId
        ? seedReleases.find((r) => r.id === incident.relatedReleaseId)
        : undefined;
      const pm = generatePostmortemFromIncident(incident, release);
      const ev = createAuditEvent({
        type: "postmortem_created",
        severity: "info",
        actor: "operator",
        message: `Postmortem draft created for ${incident.title}.`,
        incidentId,
        releaseId: release?.id,
      });
      const postmortems = [...s.postmortems.filter((p) => p.incidentId !== incidentId), pm];
      const auditEvents = [...s.auditEvents, ev];
      const full = { ...s, postmortems, auditEvents };
      persist(full);
      return full;
    });
  }, []);

  const resetSession = useCallback(() => {
    setAndPersist(getDefaultState());
  }, [setAndPersist]);

  const value = useMemo<ReleasePilotContextValue>(
    () => ({
      ...state,
      releases: seedReleases,
      selectRelease,
      getRelease,
      getRun,
      dispatchDeployment,
      runHeroDemoSequence,
      recordRiskScoreAudit,
      generateStatusForRelease,
      generatePostmortemForIncident,
      resetSession,
    }),
    [
      state,
      selectRelease,
      getRelease,
      getRun,
      dispatchDeployment,
      runHeroDemoSequence,
      recordRiskScoreAudit,
      generateStatusForRelease,
      generatePostmortemForIncident,
      resetSession,
    ],
  );

  return (
    <ReleasePilotContext.Provider value={value}>
      {children}
    </ReleasePilotContext.Provider>
  );
}

export function useReleasePilot(): ReleasePilotContextValue {
  const ctx = useContext(ReleasePilotContext);
  if (!ctx) {
    throw new Error("useReleasePilot must be used within ReleasePilotProvider");
  }
  return ctx;
}
