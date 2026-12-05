import { prisma } from "@/lib/prisma";

export async function getAdminStats() {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

  const [
    revenue,
    orderCount,
    customerCount,
    newCustomers,
    openCommissions,
    publishedProducts,
    lowStock,
    recentOrders,
    topProducts,
  ] = await Promise.all([
    prisma.order.aggregate({
      where: { status: { not: "CANCELLED" }, createdAt: { gte: since } },
      _sum: { totalCents: true },
    }),
    prisma.order.count({ where: { createdAt: { gte: since } } }),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.user.count({ where: { createdAt: { gte: since } } }),
    prisma.commission.count({ where: { status: { in: ["NEW", "IN_REVIEW"] } } }),
    prisma.product.count({ where: { status: "PUBLISHED" } }),
    prisma.product.findMany({
      where: { status: "PUBLISHED", stock: { lte: 2 } },
      orderBy: { stock: "asc" },
      take: 5,
      select: { id: true, name: true, stock: true, slug: true },
    }),
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
      include: { items: true },
    }),
    prisma.orderItem.groupBy({
      by: ["name"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    }),
  ]);

  return {
    revenueCents: revenue._sum.totalCents ?? 0,
    orderCount,
    customerCount,
    newCustomers,
    openCommissions,
    publishedProducts,
    lowStock,
    recentOrders,
    topProducts,
    periodDays: 30,
  };
}
