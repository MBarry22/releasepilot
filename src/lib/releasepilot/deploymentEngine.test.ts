import { describe, expect, it } from "vitest";
import {
  createIdleRun,
  HERO_DEMO_ACTION_SEQUENCE,
  transitionDeployment,
} from "./deploymentEngine";
import { HERO_RELEASE_ID, seedReleases } from "./seedData";

describe("transitionDeployment", () => {
  it("reaches rollback_recommended for hero release via demo sequence", () => {
    const release = seedReleases.find((r) => r.id === HERO_RELEASE_ID)!;
    let run = createIdleRun(release.id);
    for (const action of HERO_DEMO_ACTION_SEQUENCE) {
      const { run: next } = transitionDeployment(release, run, action);
      run = next;
    }
    expect(run.state).toBe("rollback_recommended");
    expect(run.incidentId).toBe("inc-asset-error-rate");
  });

  it("emits rollback audit types when completing rollback", () => {
    const release = seedReleases.find((r) => r.id === HERO_RELEASE_ID)!;
    let run = createIdleRun(release.id);
    const all: { type: string }[] = [];
    for (const action of HERO_DEMO_ACTION_SEQUENCE) {
      const { run: next, auditEvents } = transitionDeployment(
        release,
        run,
        action,
      );
      run = next;
      all.push(...auditEvents.map((e) => ({ type: e.type })));
    }
    const r1 = transitionDeployment(release, run, "start_rollback");
    all.push(...r1.auditEvents.map((e) => ({ type: e.type })));
    run = r1.run;
    const r2 = transitionDeployment(release, run, "complete_rollback");
    all.push(...r2.auditEvents.map((e) => ({ type: e.type })));

    expect(all.some((e) => e.type === "rollback_started")).toBe(true);
    expect(all.some((e) => e.type === "rollback_completed")).toBe(true);
  });
});
