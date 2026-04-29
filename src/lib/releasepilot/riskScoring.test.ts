import { describe, expect, it } from "vitest";
import { seedReleases } from "./seedData";
import { scoreReleaseRisk } from "./riskScoring";

describe("scoreReleaseRisk", () => {
  it("scores production migration release higher than low-risk staging", () => {
    const astryx = seedReleases.find((r) => r.id === "rel-astryx-asset-assignment-fix")!;
    const iwcd = seedReleases.find((r) => r.id === "rel-iwcd-co-pdf")!;
    const a = scoreReleaseRisk(astryx).score;
    const b = scoreReleaseRisk(iwcd).score;
    expect(a).toBeGreaterThan(b);
  });

  it("flags billing with partial rollback as high risk", () => {
    const billing = seedReleases.find((r) => r.id === "rel-billing-seat-sync")!;
    const r = scoreReleaseRisk(billing);
    expect(["high", "critical"]).toContain(r.level);
    expect(r.factors.some((f) => f.id === "rollback_partial")).toBe(true);
  });

  it("scores low-risk staging release as low", () => {
    const iwcd = seedReleases.find((r) => r.id === "rel-iwcd-co-pdf")!;
    const r = scoreReleaseRisk(iwcd);
    expect(r.level).toBe("low");
  });
});
