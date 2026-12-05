import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import { placeOrder, resolveCart } from "@/server/orders";

const slug = "integration-checkout-ring";
let productId = "";
const createdOrders: string[] = [];

async function makeProduct(stock: number, priceCents = 50000) {
  const product = await prisma.product.create({
    data: {
      slug,
      name: "Checkout Test Ring",
      summary: "Fixture for checkout tests.",
      description: "A fixture product used to verify transactional checkout behaviour.",
      details: [],
      priceCents,
      category: "RINGS",
      material: "18k gold",
      stock,
      images: ["/images/products/aurelia-signet-ring.jpg"],
      status: "PUBLISHED",
    },
  });
  productId = product.id;
  return product;
}

const details = {
  customerName: "Test Buyer",
  customerEmail: "buyer@example.com",
  addressLine1: "1 Test Street",
  city: "London",
  country: "United Kingdom",
};

beforeAll(async () => {
  // Remove leftovers from an interrupted run before creating the fixture.
  await prisma.order.deleteMany({ where: { customerEmail: details.customerEmail } });
  await prisma.product.deleteMany({ where: { slug } });
  await makeProduct(3, 50000);
});

afterAll(async () => {
  for (const orderId of createdOrders) {
    await prisma.order.delete({ where: { id: orderId } }).catch(() => undefined);
  }
  await prisma.order.deleteMany({ where: { customerEmail: details.customerEmail } });
  await prisma.product.deleteMany({ where: { slug } });
  await prisma.$disconnect();
});

describe("resolveCart", () => {
  it("prices lines from the database, not the cookie", async () => {
    const result = await resolveCart([{ productId, quantity: 2 }]);
    expect(result.subtotalCents).toBe(100000);
    expect(result.count).toBe(2);
  });

  it("clamps quantity to available stock", async () => {
    const result = await resolveCart([{ productId, quantity: 10 }]);
    expect(result.lines[0]?.quantity).toBe(3);
  });

  it("ignores unknown products", async () => {
    const result = await resolveCart([{ productId: "does-not-exist", quantity: 1 }]);
    expect(result.lines).toHaveLength(0);
    expect(result.hasIssues).toBe(true);
  });
});

describe("placeOrder", () => {
  it("creates an order and decrements stock", async () => {
    const order = await placeOrder([{ productId, quantity: 1 }], details);
    createdOrders.push(order.id);

    expect(order.orderNumber).toMatch(/^BN-\d{4}-[A-Z0-9]{6}$/);
    expect(order.totalCents).toBe(50000);
    expect(order.status).toBe("PENDING");
    expect(order.items).toHaveLength(1);

    const product = await prisma.product.findUniqueOrThrow({ where: { id: productId } });
    expect(product.stock).toBe(2);
  });

  it("refuses to oversell", async () => {
    await expect(placeOrder([{ productId, quantity: 5 }], details)).rejects.toThrow(
      /only 2 of/i,
    );

    const product = await prisma.product.findUniqueOrThrow({ where: { id: productId } });
    expect(product.stock).toBe(2);
  });

  it("rejects an empty cart", async () => {
    await expect(placeOrder([], details)).rejects.toThrow(/empty/i);
  });

  it("attaches an order to a signed-in customer", async () => {
    const user = await prisma.user.findUniqueOrThrow({
      where: { email: "amara@example.com" },
    });
    const order = await placeOrder([{ productId, quantity: 1 }], details, user.id);
    createdOrders.push(order.id);

    expect(order.userId).toBe(user.id);
    const notification = await prisma.notification.findFirst({
      where: { userId: user.id, href: `/account/orders/${order.orderNumber}` },
    });
    expect(notification).not.toBeNull();
  });
});
