import { describe, expect, it } from "vitest";
import {
  formatDate,
  formatPrice,
  fromCents,
  pluralize,
  slugify,
  toCents,
  truncate,
  initials,
} from "@/lib/utils";

describe("formatPrice", () => {
  it("omits decimals for whole amounts", () => {
    expect(formatPrice(245000)).toBe("$2,450");
  });

  it("keeps cents when present", () => {
    expect(formatPrice(245050)).toBe("$2,450.50");
  });

  it("handles zero", () => {
    expect(formatPrice(0)).toBe("$0");
  });
});

describe("slugify", () => {
  it("normalises punctuation and accents", () => {
    expect(slugify("Aurelia Signet Ring")).toBe("aurelia-signet-ring");
    expect(slugify("  Éclat — No. 2  ")).toBe("eclat-no-2");
  });

  it("trims leading and trailing hyphens", () => {
    expect(slugify("--gold--")).toBe("gold");
  });
});

describe("money helpers", () => {
  it("converts human input to cents", () => {
    expect(toCents("2,450.50")).toBe(245050);
    expect(toCents(19.99)).toBe(1999);
  });

  it("rejects nonsense without throwing", () => {
    expect(toCents("not a price")).toBe(0);
  });

  it("formats cents back to a decimal string", () => {
    expect(fromCents(245000)).toBe("2450.00");
  });
});

describe("misc", () => {
  it("truncates with an ellipsis", () => {
    expect(truncate("abcdef", 4)).toBe("abc…");
    expect(truncate("abc", 10)).toBe("abc");
  });

  it("builds initials", () => {
    expect(initials("Amara Osei")).toBe("AO");
    expect(initials("Mara")).toBe("M");
  });

  it("pluralises", () => {
    expect(pluralize(1, "piece")).toBe("1 piece");
    expect(pluralize(2, "piece")).toBe("2 pieces");
  });

  it("formats dates in a stable timezone", () => {
    expect(formatDate("2026-01-15T23:30:00.000Z")).toBe("15 Jan 2026");
  });
});
