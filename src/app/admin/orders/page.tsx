import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listAllOrders } from "@/server/orders";
import { Badge, EmptyState } from "@/components/ui/surface";
import { Pagination } from "@/components/ui/pagination";
import { ORDER_STATUSES, ORDER_STATUS_META } from "@/lib/constants";
import { formatDateTime, formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Orders" };

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const status = typeof params.status === "string" ? params.status : undefined;
  const q = typeof params.q === "string" ? params.q : undefined;
  const result = await listAllOrders({ status, q, page });

  const linkFor = (value?: string) => {
    const search = new URLSearchParams();
    if (q) search.set("q", q);
    if (value) search.set("status", value);
    const query = search.toString();
    return query ? `/admin/orders?${query}` : "/admin/orders";
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Fulfilment</p>
        <h1 className="mt-2.5 text-[1.8rem] leading-tight">Orders</h1>
        <p className="mt-1.5 text-sm text-muted">{result.total} orders, newest first</p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
          <Link
            href={linkFor()}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1 text-xs transition-colors",
              !status ? "border-ink bg-ink text-paper" : "border-line text-muted hover:border-ink/30 hover:text-ink",
            )}
          >
            All
          </Link>
          {ORDER_STATUSES.map((value) => (
            <Link
              key={value}
              href={linkFor(value)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1 text-xs transition-colors",
                status === value
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-muted hover:border-ink/30 hover:text-ink",
              )}
            >
              {ORDER_STATUS_META[value]?.label ?? value}
            </Link>
          ))}
        </div>

        <form action="/admin/orders" method="get" className="flex items-center gap-2">
          {status ? <input type="hidden" name="status" value={status} /> : null}
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Order no. or customer"
            aria-label="Search orders"
            className="h-9 w-52 rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted/70 focus:border-gold focus:outline-none"
          />
          <button type="submit" className="h-9 rounded-md border border-line px-3 text-xs text-ink hover:border-ink/30">
            Search
          </button>
        </form>
      </div>

      {result.items.length === 0 ? (
        <EmptyState title="No orders found" description="Try a different status or search term." />
      ) : (
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <div className="overflow-x-auto">
            <table className="table-base min-w-[44rem]">
              <thead>
                <tr className="[&>th]:px-4 [&>th]:pt-3.5">
                  <th scope="col">Order</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Items</th>
                  <th scope="col">Total</th>
                  <th scope="col">Placed</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody className="[&>tr>td]:px-4">
                {result.items.map((order) => {
                  const meta = ORDER_STATUS_META[order.status];
                  return (
                    <tr key={order.id}>
                      <td>
                        <Link href={`/admin/orders/${order.id}`} className="text-ink hover:text-gold">
                          {order.orderNumber}
                        </Link>
                      </td>
                      <td>
                        <span className="block text-ink">{order.customerName}</span>
                        <span className="text-2xs text-muted">{order.customerEmail}</span>
                      </td>
                      <td className="text-muted">{order.items.length}</td>
                      <td className="tabular-nums text-ink">{formatPrice(order.totalCents)}</td>
                      <td className="whitespace-nowrap text-xs text-muted">{formatDateTime(order.createdAt)}</td>
                      <td>{meta ? <Badge tone={meta.tone}>{meta.label}</Badge> : null}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Pagination page={result.page} totalPages={result.totalPages} basePath="/admin/orders" searchParams={{ status, q }} />
    </div>
  );
}
