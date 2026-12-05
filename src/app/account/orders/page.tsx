import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Package } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { listUserOrders } from "@/server/orders";
import { Badge, EmptyState } from "@/components/ui/surface";
import { Pagination } from "@/components/ui/pagination";
import { buttonClass } from "@/components/ui/button";
import { ORDER_STATUS_META } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Orders" };

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const result = await listUserOrders(user.id, page);

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Orders</p>
        <h1 className="mt-3 text-[1.9rem] leading-tight">Your pieces</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Every order, from the first confirmation to the day it was delivered.
        </p>
      </header>

      {result.items.length === 0 ? (
        <EmptyState
          icon={<Package className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />}
          title="No orders yet"
          description="When you place an order it will appear here with its progress and care notes."
          action={
            <Link href="/shop" className={buttonClass("primary", "sm")}>
              Browse the collection
            </Link>
          }
        />
      ) : (
        <>
          <ul className="space-y-3">
            {result.items.map((order) => {
              const meta = ORDER_STATUS_META[order.status];
              return (
                <li key={order.id}>
                  <Link
                    href={`/account/orders/${order.orderNumber}`}
                    className="block rounded-lg border border-line bg-surface shadow-card transition-colors hover:border-ink/20"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
                      <div>
                        <p className="text-sm font-medium text-ink">{order.orderNumber}</p>
                        <p className="mt-0.5 text-xs text-muted">
                          {formatDate(order.createdAt)} ·{" "}
                          {order.items.reduce((total, item) => total + item.quantity, 0)}{" "}
                          {order.items.reduce((total, item) => total + item.quantity, 0) === 1
                            ? "piece"
                            : "pieces"}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {meta ? <Badge tone={meta.tone}>{meta.label}</Badge> : null}
                        <span className="text-sm tabular-nums text-ink">
                          {formatPrice(order.totalCents, order.currency)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 px-5 py-3">
                      <div className="flex -space-x-2">
                        {order.items.slice(0, 3).map((item) => (
                          <div
                            key={item.id}
                            className="relative h-10 w-10 overflow-hidden rounded-md border border-line bg-paper"
                          >
                            {item.imageUrl ? (
                              <Image src={item.imageUrl} alt="" fill sizes="40px" className="object-cover" />
                            ) : null}
                          </div>
                        ))}
                      </div>
                      <p className="truncate text-xs text-muted">
                        {order.items.map((item) => item.name).join(", ")}
                      </p>
                      <span className="ml-auto shrink-0 text-xs text-ink">View →</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Pagination page={result.page} totalPages={result.totalPages} basePath="/account/orders" />
        </>
      )}
    </div>
  );
}
