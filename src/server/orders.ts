import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { formatPrice, orderNumber, truncate } from "@/lib/utils";
import type { CartLine } from "@/lib/cart";
import { SHIPPING_CENTS } from "@/lib/constants";
import { notifyAdmins, notifyUser } from "@/lib/mail";
import { recordAudit } from "@/lib/audit";

export type CartDetailLine = {
  productId: string;
  slug: string;
  name: string;
  image: string | null;
  unitPriceCents: number;
  currency: string;
  quantity: number;
  stock: number;
  lineTotalCents: number;
};

export async function resolveCart(lines: CartLine[]) {
  if (lines.length === 0) {
    return { lines: [] as CartDetailLine[], subtotalCents: 0, count: 0, hasIssues: false };
  }

  const products = await prisma.product.findMany({
    where: { id: { in: lines.map((line) => line.productId) } },
    select: {
      id: true,
      slug: true,
      name: true,
      images: true,
      priceCents: true,
      currency: true,
      stock: true,
      status: true,
    },
  });

  const resolved: CartDetailLine[] = [];
  for (const line of lines) {
    const product = products.find((entry) => entry.id === line.productId);
    if (!product || product.status !== "PUBLISHED") continue;
    const quantity = Math.min(line.quantity, Math.max(product.stock, 0));
    if (quantity <= 0) continue;
    resolved.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] ?? null,
      unitPriceCents: product.priceCents,
      currency: product.currency,
      quantity,
      stock: product.stock,
      lineTotalCents: product.priceCents * quantity,
    });
  }

  const subtotalCents = resolved.reduce((total, line) => total + line.lineTotalCents, 0);
  return {
    lines: resolved,
    subtotalCents,
    count: resolved.reduce((total, line) => total + line.quantity, 0),
    hasIssues: resolved.length !== lines.length,
  };
}

export type CheckoutDetails = {
  customerName: string;
  customerEmail: string;
  phone?: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  postalCode?: string;
  country: string;
  notes?: string;
};

class CheckoutError extends Error {
  field?: string;
  constructor(message: string, field?: string) {
    super(message);
    this.field = field;
  }
}

/**
 * Creates an order atomically: stock is decremented with a guarded update so
 * two concurrent checkouts can never oversell the last piece.
 */
export async function placeOrder(lines: CartLine[], details: CheckoutDetails, userId?: string) {
  if (lines.length === 0) throw new CheckoutError("Your bag is empty", "cart");

  const resolved = await resolveCart(lines);
  if (resolved.lines.length === 0) {
    throw new CheckoutError("The pieces in your bag are no longer available", "cart");
  }

  // `resolveCart` clamps quantities to what is in stock for display purposes.
  // At checkout the customer's requested quantity must be honoured or refused —
  // never quietly reduced.
  for (const line of resolved.lines) {
    const requested = lines.find((entry) => entry.productId === line.productId)?.quantity ?? line.quantity;
    if (requested > line.stock) {
      throw new CheckoutError(
        line.stock === 0
          ? `"${line.name}" is no longer available`
          : `Only ${line.stock} of "${line.name}" ${line.stock === 1 ? "is" : "are"} available`,
        "cart",
      );
    }
  }

  const subtotalCents = resolved.subtotalCents;
  const totalCents = subtotalCents + SHIPPING_CENTS;

  const order = await prisma.$transaction(async (tx) => {
    for (const line of resolved.lines) {
      const updated = await tx.product.updateMany({
        where: { id: line.productId, stock: { gte: line.quantity }, status: "PUBLISHED" },
        data: { stock: { decrement: line.quantity } },
      });
      if (updated.count === 0) {
        throw new CheckoutError(`"${line.name}" is no longer available in that quantity`, "cart");
      }
    }

    return tx.order.create({
      data: {
        orderNumber: orderNumber(),
        userId: userId ?? null,
        subtotalCents,
        shippingCents: SHIPPING_CENTS,
        totalCents,
        customerName: details.customerName,
        customerEmail: details.customerEmail,
        phone: details.phone || null,
        addressLine1: details.addressLine1,
        addressLine2: details.addressLine2 || null,
        city: details.city,
        postalCode: details.postalCode || null,
        country: details.country,
        notes: details.notes || null,
        items: {
          create: resolved.lines.map((line) => ({
            productId: line.productId,
            name: line.name,
            slug: line.slug,
            unitPriceCents: line.unitPriceCents,
            quantity: line.quantity,
            imageUrl: line.image,
          })),
        },
      },
      include: { items: true },
    });
  });

  const itemSummary = resolved.lines
    .map((line) => `${line.quantity} × ${line.name}`)
    .join(", ");

  await Promise.all([
    recordAudit({
      actorId: userId ?? null,
      actorEmail: details.customerEmail,
      action: "order.created",
      entityType: "Order",
      entityId: order.id,
      metadata: { orderNumber: order.orderNumber, totalCents },
    }),
    notifyAdmins({
      type: "ORDER",
      title: `New order ${order.orderNumber}`,
      body: `${truncate(itemSummary, 120)} — ${formatPrice(totalCents)}`,
      href: `/admin/orders/${order.id}`,
    }),
  ]);

  if (userId) {
    await notifyUser({
      userId,
      type: "ORDER",
      title: `Order ${order.orderNumber} received`,
      body: `Thank you — we are preparing ${truncate(itemSummary, 90)}. You can follow every step from your account.`,
      href: `/account/orders/${order.orderNumber}`,
    });
  }

  return order;
}

/** Marks an order paid exactly once. Called only from the verified Stripe webhook. */
export async function markOrderPaid(orderId: string, stripeSessionId?: string) {
  if (!orderId) return null;
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!order) return null;
  if (order.paidAt) return order;

  const paid = await prisma.order.update({
    where: { id: order.id },
    data: {
      paidAt: new Date(),
      ...(stripeSessionId ? { stripeSessionId } : {}),
      ...(order.status === "PENDING" ? { status: "CONFIRMED" } : {}),
    },
    include: { items: true },
  });

  await Promise.all([
    recordAudit({
      actorId: null,
      actorEmail: order.customerEmail,
      action: "order.paid",
      entityType: "Order",
      entityId: order.id,
      metadata: { orderNumber: order.orderNumber, totalCents: order.totalCents },
    }),
    notifyAdmins({
      type: "ORDER",
      title: `Payment received for ${order.orderNumber}`,
      body: `${formatPrice(order.totalCents, order.currency)} paid by card.`,
      href: `/admin/orders/${order.id}`,
    }),
  ]);

  if (order.userId) {
    await notifyUser({
      userId: order.userId,
      type: "ORDER",
      title: `Payment received for ${order.orderNumber}`,
      body: "Thank you — your piece is now with the atelier. We will keep you updated at every stage.",
      href: `/account/orders/${order.orderNumber}`,
    });
  }

  return paid;
}

/** Cancels an expired, unpaid checkout and returns its stock to inventory. */
export async function cancelUnpaidOrder(orderId: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!order || order.paidAt || order.status !== "PENDING") return null;

  const cancelled = await prisma.$transaction(async (tx) => {
    for (const item of order.items) {
      if (item.productId) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        });
      }
    }
    return tx.order.update({ where: { id: order.id }, data: { status: "CANCELLED" } });
  });

  await notifyAdmins({
    type: "ORDER",
    title: `Checkout expired for ${order.orderNumber}`,
    body: "The customer did not complete payment. Stock has been returned to inventory.",
    href: `/admin/orders/${order.id}`,
  });

  return cancelled;
}

export async function listUserOrders(userId: string, page = 1, pageSize = 6) {
  const [items, total] = await Promise.all([
    prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { items: true },
    }),
    prisma.order.count({ where: { userId } }),
  ]);
  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / pageSize)) };
}

export async function getUserOrder(userId: string, orderNumberValue: string) {
  return prisma.order.findFirst({
    where: { userId, orderNumber: orderNumberValue },
    include: { items: true },
  });
}

export async function getUserOrderById(userId: string, id: string) {
  return prisma.order.findFirst({ where: { userId, id }, include: { items: true } });
}

export async function listAllOrders(params: { status?: string; q?: string; page?: number }) {
  const pageSize = 12;
  const page = Math.max(1, params.page ?? 1);
  const where: Prisma.OrderWhereInput = {
    ...(params.status ? { status: params.status as Prisma.OrderWhereInput["status"] } : {}),
    ...(params.q
      ? {
          OR: [
            { orderNumber: { contains: params.q, mode: "insensitive" } },
            { customerEmail: { contains: params.q, mode: "insensitive" } },
            { customerName: { contains: params.q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: { items: true },
    }),
    prisma.order.count({ where }),
  ]);

  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / pageSize)) };
}

export async function getOrderForAdmin(id: string) {
  return prisma.order.findUnique({
    where: { id },
    include: { items: true, user: { select: { id: true, name: true, email: true } } },
  });
}

export async function updateOrderStatus(id: string, status: string, actor: { id: string; email: string }) {
  const order = await prisma.order.update({
    where: { id },
    data: { status: status as Prisma.OrderUpdateInput["status"] },
    include: { items: true },
  });

  await recordAudit({
    actorId: actor.id,
    actorEmail: actor.email,
    action: "order.status_updated",
    entityType: "Order",
    entityId: id,
    metadata: { status, orderNumber: order.orderNumber },
  });

  if (order.userId) {
    await notifyUser({
      userId: order.userId,
      type: "ORDER",
      title: `Order ${order.orderNumber} updated`,
      body: `Your order is now marked as ${status.replaceAll("_", " ").toLowerCase()}.`,
      href: `/account/orders/${order.orderNumber}`,
    });
  }

  return order;
}

export async function cancelOwnOrder(orderId: string, userId: string) {
  const order = await prisma.order.findFirst({ where: { id: orderId, userId } });
  if (!order) throw new Error("NOT_FOUND");
  if (order.status !== "PENDING") throw new Error("This order can no longer be cancelled online.");

  const cancelled = await prisma.$transaction(async (tx) => {
    for (const item of await tx.orderItem.findMany({ where: { orderId } })) {
      if (item.productId) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        });
      }
    }
    return tx.order.update({ where: { id: orderId }, data: { status: "CANCELLED" } });
  });

  await notifyAdmins({
    type: "ORDER",
    title: `Order ${order.orderNumber} cancelled by customer`,
    body: "Stock has been returned to inventory.",
    href: `/admin/orders/${orderId}`,
  });

  return cancelled;
}

export async function getOrderStats() {
  const [revenue, count, pending, recent] = await Promise.all([
    prisma.order.aggregate({
      where: { status: { not: "CANCELLED" } },
      _sum: { totalCents: true },
    }),
    prisma.order.count(),
    prisma.order.count({ where: { status: { in: ["PENDING", "CONFIRMED", "IN_ATELIER"] } } }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { items: true },
    }),
  ]);

  return {
    revenueCents: revenue._sum.totalCents ?? 0,
    orderCount: count,
    openOrders: pending,
    recentOrders: recent,
  };
}
