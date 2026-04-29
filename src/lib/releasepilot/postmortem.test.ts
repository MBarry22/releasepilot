import { describe, expect, it } from "vitest";
import { seedIncidents, seedReleases } from "./seedData";
import { generatePostmortemFromIncident } from "./postmortem";

describe("generatePostmortemFromIncident", () => {
  it("includes action items", () => {
    const incident = seedIncidents.find((i) => i.id === "inc-asset-error-rate")!;
    const release = seedReleases.find((r) => r.id === incident.relatedReleaseId);
    const pm = generatePostmortemFromIncident(incident, release);
    expect(pm.actionItems.length).toBeGreaterThanOrEqual(2);
    expect(pm.rootCause.length).toBeGreaterThan(10);
  });
});
