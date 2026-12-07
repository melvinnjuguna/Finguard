import { describe, it, expect } from "vitest";
import { loginUser } from "../authService";

describe("authService - loginUser()", () => {
  it("1. treats HTTTP 404 as a valid safe user with no alert metadata", async () => {
    const result = await loginUser("safe@finguard.io");

    expect(result.success).toBe(true);
    expect(result.user.email).toBe("safe@finguard.io");
    expect(result.meta).toBeUndefined();
  });

  it("2. filters out resolved and pre-login breaches, keeping only actionable alerts", async () => {
    const result = await loginUser("breached@finguard.io");

    expect(result.success).toBe(true);
    expect(result.meta?.suggestCardFreeze).toBe(true);
    expect(result.meta?.alerts).toHaveLength(1);
    expect(
      result.meta?.alerts[0]).toEqual({
        incidentName: "MetroMart POS Skim",
        domain: "metromart.co.ke",
        incidentDate: "2026-11-20",
        detectedDate: "2026-11-22T14:00:00Z",
      });
  });
  it("3. omits suggestCardFreeze when HTTP 200 returns records that all get filtered out", async () => {
    const result = await loginUser("oldbreach@finguard.io");

    expect(result.success).toBe(true);
    expect(result.meta).toBeUndefined();
  });

  it("4. guards against malformed null arrays without throwing a runtime crash", async () => {
    const result = await loginUser("malformed@finguard.io");

    expect(result.success).toBe(true);
    expect(result.meta).toBeUndefined();
  });

  it("5. fails open without blocking login when upstream API returns HTTP 500", async () => {
    const result = await loginUser("downapi@finguard.io");

    expect(result.success).toBe(true);
    expect(result.meta?.checkUnavailable).toBe(true);
  });
});
