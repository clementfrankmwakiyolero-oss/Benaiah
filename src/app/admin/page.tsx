import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowUpRight, Package, Sparkles, Users } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { getAdminStats } from "@/server/stats";
import { Badge, Card, CardBody, CardHeader, SectionHeading } from "@/components/ui/surface";
import { buttonClass } from "@/components/ui/button";
import { ORDER_STATUS_META } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Overview" };

export default async function AdminOverviewPage() {
  await requireAdmin();
  const stats = await getAdminStats();

  const cards = [
    {
      label: `Revenue · ${stats.periodDays}d`,
      value: formatPrice(stats.revenueCents),
      note: `${stats.orderCount} orders`,
      icon: ArrowUpRight,
    },
    {
      label: "Open orders",
      value: stats.recentOrders.filter((order) =>
        ["PENDING", "CONFIRMED", "IN_ATELIER"].includes(order.status),
      ).length,
      note: "Awaiting action",
      icon: Package,
    },
    {
      label: "Bespoke enquiries",
      value: stats.openCommissions,
      note: "New or in review",
      icon: Sparkles,
    },
    {
      label: "Customers",
      value: stats.customerCount,
      note: `${stats.newCustomers} new this month`,
      icon: Users,
    },
  ];

  return (
    <div className="space-y-7">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Overview</p>
          <h1 className="mt-2.5 text-[1.8rem] leading-tight">The atelier at a glance</h1>
          <p className="mt-1.5 text-sm text-muted">
            Last {stats.periodDays} days · {stats.publishedProducts} published pieces
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/products/new" className={buttonClass("primary", "sm")}>
            Add product
          </Link>
          <Link href="/admin/orders" className={buttonClass("secondary", "sm")}>
            Orders
          </Link>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key metrics">
        {cards.map((card) => (
          <div key={card.label} className="rounded-lg border border-line bg-surface p-4 shadow-card">
            <div className="flex items-center justify-between">
              <span className="text-2xs uppercase tracking-label text-muted">{card.label}</span>
              <card.icon className="h-4 w-4 text-muted" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <p className="mt-2.5 font-display text-2xl tabular-nums text-ink">{card.value}</p>
            <p className="mt-0.5 text-xs text-muted">{card.note}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader
            title="Recent orders"
            description="Newest first, including guest orders."
            action={
              <Link href="/admin/orders" className="text-xs text-ink underline decoration-line underline-offset-4">
                All orders
              </Link>
            }
          />
          {stats.recentOrders.length === 0 ? (
            <CardBody className="text-sm text-muted">No orders yet.</CardBody>
          ) : (
            <div className="overflow-x-auto">
              <table className="table-base min-w-[36rem]">
                <thead>
                  <tr>
                    <th scope="col">Order</th>
                    <th scope="col">Customer</th>
                    <th scope="col">Items</th>
                    <th scope="col">Total</th>
                    <th scope="col">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order) => {
                    const meta = ORDER_STATUS_META[order.status];
                    return (
                      <tr key={order.id}>
                        <td>
                          <Link href={`/admin/orders/${order.id}`} className="text-ink hover:text-gold">
                            {order.orderNumber}
                          </Link>
                          <span className="mt-0.5 block text-2xs text-muted">
                            {formatDate(order.createdAt)}
                          </span>
                        </td>
                        <td className="text-muted">{order.customerName}</td>
                        <td className="text-muted">{order.items.length}</td>
                        <td className="tabular-nums text-ink">{formatPrice(order.totalCents)}</td>
                        <td>
                          {meta ? <Badge tone={meta.tone}>{meta.label}</Badge> : null}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Low stock" description="Two or fewer remaining." />
            <CardBody className="space-y-2.5">
              {stats.lowStock.length === 0 ? (
                <p className="text-sm text-muted">Everything is comfortably in stock.</p>
              ) : (
                stats.lowStock.map((product) => (
                  <div key={product.id} className="flex items-center justify-between gap-3">
                    <Link href={`/admin/products/${product.id}`} className="truncate text-[0.8125rem] text-ink hover:text-gold">
                      {product.name}
                    </Link>
                    <span className="flex shrink-0 items-center gap-1.5 text-xs text-danger">
                      <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                      {product.stock}
                    </span>
                  </div>
                ))
              )}
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Best sellers" description="By units across all orders." />
            <CardBody className="space-y-2.5">
              {stats.topProducts.length === 0 ? (
                <p className="text-sm text-muted">No sales recorded yet.</p>
              ) : (
                stats.topProducts.map((product) => (
                  <div key={product.name} className="flex items-center justify-between gap-3">
                    <span className="truncate text-[0.8125rem] text-ink">{product.name}</span>
                    <span className="shrink-0 text-xs tabular-nums text-muted">
                      {product._sum.quantity ?? 0} sold
                    </span>
                  </div>
                ))
              )}
            </CardBody>
          </Card>
        </div>
      </div>

      <SectionHeading
        title="Everything in one place"
        description="Products, orders, commissions and customers are all manageable from the sidebar."
      />
    </div>
  );
}
