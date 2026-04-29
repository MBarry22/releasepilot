import { beforeEach, describe, expect, it } from "vitest";
import { createAuditEvent, resetAuditIdCounterForTests } from "./auditLog";

describe("createAuditEvent", () => {
  beforeEach(() => {
    resetAuditIdCounterForTests();
  });

  it("creates unique ids in sequence", () => {
    const a = createAuditEvent({
      type: "risk_calculated",
      severity: "info",
      actor: "system",
      message: "test a",
    });
    const b = createAuditEvent({
      type: "risk_calculated",
      severity: "info",
      actor: "system",
      message: "test b",
    });
    expect(a.id).not.toBe(b.id);
  });
});
