import { describe, expect, it } from "vitest";
import { seedIncidents, seedReleases } from "./seedData";
import { generateStatusUpdate } from "./statusUpdates";

describe("generateStatusUpdate", () => {
  it("includes incident severity and release id in internal update", () => {
    const release = seedReleases.find((r) => r.id === "rel-astryx-asset-assignment-fix")!;
    const incident = seedIncidents.find((i) => i.id === "inc-asset-error-rate")!;
    const bundle = generateStatusUpdate(release, incident);
    expect(bundle.internal).toContain("SEV-2");
    expect(bundle.internal).toContain(release.id);
    expect(bundle.customerFacing.length).toBeGreaterThan(20);
    expect(bundle.executive).toMatch(/minutes/i);
  });
});
