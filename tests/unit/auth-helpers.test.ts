import { describe, expect, it } from "vitest";
import { hashPassword, passwordIssues, verifyPassword } from "@/lib/password";
import { hashToken, randomToken, safeCompare } from "@/lib/tokens";

describe("password hashing", () => {
  it("produces a hash that verifies", async () => {
    const hash = await hashPassword("atelier2026");
    expect(hash).not.toContain("atelier2026");
    expect(await verifyPassword("atelier2026", hash)).toBe(true);
  });

  it("rejects a wrong password", async () => {
    const hash = await hashPassword("atelier2026");
    expect(await verifyPassword("atelier2027", hash)).toBe(false);
  });

  it("salts hashes so the same password differs", async () => {
    const [a, b] = await Promise.all([hashPassword("samepass1"), hashPassword("samepass1")]);
    expect(a).not.toBe(b);
  });
});

describe("password policy", () => {
  it("accepts a compliant password", () => {
    expect(passwordIssues("atelier2026")).toEqual([]);
  });

  it("reports every failure", () => {
    expect(passwordIssues("short")).toEqual([
      "Use at least 10 characters",
      "Include a number",
    ]);
  });
});

describe("tokens", () => {
  it("generates unique, url-safe tokens", () => {
    const a = randomToken();
    const b = randomToken();
    expect(a).not.toBe(b);
    expect(a).toMatch(/^[A-Za-z0-9_-]+$/);
  });

  it("hashes deterministically", () => {
    expect(hashToken("abc")).toBe(hashToken("abc"));
    expect(hashToken("abc")).not.toBe("abc");
  });

  it("compares safely", () => {
    expect(safeCompare("token", "token")).toBe(true);
    expect(safeCompare("token", "tokeN")).toBe(false);
    expect(safeCompare("short", "longer-value")).toBe(false);
  });
});
