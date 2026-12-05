import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import { getProductBySlug, listPublishedProducts } from "@/server/products";

const slug = "integration-test-ring";

beforeAll(async () => {
  await prisma.product.create({
    data: {
      slug,
      name: "Integration Test Ring",
      summary: "A fixture used by the integration tests.",
      description: "A fixture product. It is unpublished so it must never appear in the storefront.",
      details: ["Test metal"],
      priceCents: 123400,
      category: "RINGS",
      material: "18k gold",
      stock: 1,
      images: [],
      status: "DRAFT",
    },
  });
});

afterAll(async () => {
  await prisma.product.deleteMany({ where: { slug } });
  await prisma.$disconnect();
});

describe("listPublishedProducts", () => {
  it("returns paginated published products", async () => {
    const result = await listPublishedProducts({ page: 1, pageSize: 3 });
    expect(result.items.length).toBeLessThanOrEqual(3);
    expect(result.total).toBeGreaterThanOrEqual(8);
    expect(result.totalPages).toBeGreaterThanOrEqual(3);
    expect(result.items.every((item) => item.slug !== slug)).toBe(true);
  });

  it("filters by category", async () => {
    const result = await listPublishedProducts({ category: "RINGS", page: 1 });
    expect(result.total).toBeGreaterThan(0);
    expect(result.items.every((item) => item.category === "RINGS")).toBe(true);
  });

  it("searches names, summaries and materials", async () => {
    const result = await listPublishedProducts({ q: "pearl", page: 1 });
    expect(result.total).toBeGreaterThan(0);
    expect(
      result.items.some(
        (item) => /pearl/i.test(item.name) || /pearl/i.test(item.summary),
      ),
    ).toBe(true);
  });

  it("does not leak unpublished products through search", async () => {
    const result = await listPublishedProducts({ q: "Integration Test", page: 1 });
    expect(result.total).toBe(0);
  });

  it("sorts by price ascending", async () => {
    const result = await listPublishedProducts({ sort: "price-asc", page: 1, pageSize: 20 });
    const prices = result.items.map((item) => item.priceCents);
    expect([...prices].sort((a, b) => a - b)).toEqual(prices);
  });

  it("filters by price range", async () => {
    const result = await listPublishedProducts({ min: 100000, max: 150000, page: 1, pageSize: 20 });
    expect(result.items.every((item) => item.priceCents >= 100000 && item.priceCents <= 150000)).toBe(
      true,
    );
  });

  it("handles pages beyond the end", async () => {
    const result = await listPublishedProducts({ page: 99, pageSize: 9 });
    expect(result.items).toHaveLength(0);
    expect(result.total).toBeGreaterThan(0);
  });
});

describe("getProductBySlug", () => {
  it("finds a published product", async () => {
    const product = await getProductBySlug("aurelia-signet-ring");
    expect(product?.name).toBe("Aurelia Signet Ring");
  });

  it("hides drafts", async () => {
    expect(await getProductBySlug(slug)).toBeNull();
  });
});
