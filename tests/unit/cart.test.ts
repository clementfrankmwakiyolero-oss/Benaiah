import { describe, expect, it } from "vitest";
import { cartCount, mergeCartLines, type CartLine } from "@/lib/cart";

describe("mergeCartLines", () => {
  it("adds a new line", () => {
    expect(mergeCartLines([], "p1", 1)).toEqual([{ productId: "p1", quantity: 1 }]);
  });

  it("increments an existing line", () => {
    const result = mergeCartLines([{ productId: "p1", quantity: 1 }], "p1", 2);
    expect(result).toEqual([{ productId: "p1", quantity: 3 }]);
  });

  it("caps quantity at ten", () => {
    const result = mergeCartLines([{ productId: "p1", quantity: 9 }], "p1", 5);
    expect(result[0]?.quantity).toBe(10);
  });

  it("removes a line when the delta cancels it out", () => {
    const result = mergeCartLines([{ productId: "p1", quantity: 2 }], "p1", -2);
    expect(result).toEqual([]);
  });

  it("does not add a line with a non-positive quantity", () => {
    expect(mergeCartLines([], "p1", 0)).toEqual([]);
    expect(mergeCartLines([], "p1", -3)).toEqual([]);
  });

  it("never exceeds twenty lines", () => {
    let lines: CartLine[] = [];
    for (let index = 0; index < 30; index += 1) {
      lines = mergeCartLines(lines, `p${index}`, 1);
    }
    expect(lines).toHaveLength(20);
  });
});

describe("cartCount", () => {
  it("sums quantities", () => {
    expect(
      cartCount([
        { productId: "a", quantity: 2 },
        { productId: "b", quantity: 3 },
      ]),
    ).toBe(5);
  });

  it("is zero for an empty cart", () => {
    expect(cartCount([])).toBe(0);
  });
});
