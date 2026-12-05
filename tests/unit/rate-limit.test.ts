import { beforeEach, describe, expect, it } from "vitest";
import { rateLimit, resetRateLimits } from "@/lib/rate-limit";

describe("rateLimit", () => {
  beforeEach(() => resetRateLimits());

  it("allows requests within the limit", () => {
    expect(rateLimit("a", { limit: 2, windowMs: 60_000 }).success).toBe(true);
    expect(rateLimit("a", { limit: 2, windowMs: 60_000 }).success).toBe(true);
  });

  it("blocks the request after the limit", () => {
    rateLimit("b", { limit: 1, windowMs: 60_000 });
    const result = rateLimit("b", { limit: 1, windowMs: 60_000 });
    expect(result.success).toBe(false);
    expect(result.remaining).toBe(0);
    expect(result.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("tracks keys independently", () => {
    rateLimit("c", { limit: 1, windowMs: 60_000 });
    expect(rateLimit("d", { limit: 1, windowMs: 60_000 }).success).toBe(true);
  });

  it("resets after the window elapses", async () => {
    rateLimit("e", { limit: 1, windowMs: 10 });
    await new Promise((resolve) => setTimeout(resolve, 25));
    expect(rateLimit("e", { limit: 1, windowMs: 10 }).success).toBe(true);
  });
});
