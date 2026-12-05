import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Package } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getUserOrder } from "@/server/orders";
import { Badge, Card, CardBody, CardHeader } from "@/components/ui/surface";
import { Button } from "@/components/ui/button";
import { cancelOrderAction } from "@/server/actions/wishlist";
import { ORDER_STATUS_META } from "@/lib/constants";
import { formatDateTime, formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Order details" };

const timeline = ["PENDING", "CONFIRMED", "IN_ATELIER", "SHIPPED", "DELIVERED"] as const;

type Params = Promise<{ orderNumber: string }>;

export default async function OrderDetailPage({ params }: { params: Params }) {
  const user = await requireUser();
  const { orderNumber } = await params;
  const order = await getUserOrder(user.id, orderNumber);
  if (!order) notFound();

  const meta = ORDER_STATUS_META[order.status];
  const cancelled = order.status === "CANCELLED";
  const currentIndex = timeline.indexOf(order.status as (typeof timeline)[number]);

  return (
    <div className="space-y-6">
      <Link
        href="/account/orders"
        className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
        All orders
      </Link>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Order {order.orderNumber}</p>
          <h1 className="mt-2 text-[1.9rem] leading-tight">
            {formatPrice(order.totalCents, order.currency)}
          </h1>
          <p className="mt-1 text-sm text-muted">Placed {formatDateTime(order.createdAt)}</p>
        </div>
        {meta ? <Badge tone={meta.tone}>{meta.label}</Badge> : null}
      </header>

      {!cancelled ? (
        <div className="rounded-lg border border-line bg-surface px-5 py-6">
          <ol className="flex flex-wrap gap-y-4">
            {timeline.map((step, index) => {
              const reached = currentIndex >= index;
              const stepMeta = ORDER_STATUS_META[step];
              return (
                <li key={step} className="flex min-w-[7.5rem] flex-1 items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[0.6rem] ${
                      reached
                        ? "border-gold bg-gold text-white"
                        : "border-line bg-surface text-muted"
                    }`}
                  >
                    {reached ? <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" /> : index + 1}
                  </span>
                  <div>
                    <p className={`text-xs ${reached ? "text-ink" : "text-muted"}`}>
                      {stepMeta?.label}
                    </p>
                    <p className="mt-0.5 text-2xs leading-relaxed text-muted">
                      {stepMeta?.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      ) : (
        <div className="rounded-lg border border-danger/25 bg-danger/5 px-5 py-4 text-sm text-danger">
          This order was cancelled. If this was not you, contact the atelier.
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader title="Pieces" description={`${order.items.length} line items`} />
          <ul className="divide-y divide-line">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 px-5 py-3.5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-line bg-paper">
                  {item.imageUrl ? (
                    <Image src={item.imageUrl} alt="" fill sizes="56px" className="object-cover" />
                  ) : (
                    <span className="flex h-full items-center justify-center text-muted">
                      <Package className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/shop/${item.slug}`} className="block truncate text-sm text-ink hover:text-gold">
                    {item.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-muted">
                    {formatPrice(item.unitPriceCents, order.currency)} × {item.quantity}
                  </p>
                </div>
                <p className="shrink-0 text-sm tabular-nums text-ink">
                  {formatPrice(item.unitPriceCents * item.quantity, order.currency)}
                </p>
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-t border-line px-5 py-4 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPrice(order.subtotalCents, order.currency)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Insured delivery</span>
              <span>{order.shippingCents === 0 ? "Complimentary" : formatPrice(order.shippingCents, order.currency)}</span>
            </div>
            <div className="flex justify-between border-t border-line pt-2 font-medium text-ink">
              <span>Total</span>
              <span className="tabular-nums">{formatPrice(order.totalCents, order.currency)}</span>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Delivery" />
            <CardBody className="space-y-1 text-sm leading-relaxed text-muted">
              <p className="text-ink">{order.customerName}</p>
              <p>{order.addressLine1}</p>
              {order.addressLine2 ? <p>{order.addressLine2}</p> : null}
              <p>
                {order.city}
                {order.postalCode ? `, ${order.postalCode}` : ""}
              </p>
              <p>{order.country}</p>
              <p className="pt-2 text-xs">{order.customerEmail}</p>
              {order.phone ? <p className="text-xs">{order.phone}</p> : null}
            </CardBody>
          </Card>

          {order.notes ? (
            <Card>
              <CardHeader title="Your note" />
              <CardBody className="text-sm leading-relaxed text-muted">{order.notes}</CardBody>
            </Card>
          ) : null}

          <Card>
            <CardHeader title="Need something?" description="Care, sizing or a change of address." />
            <CardBody className="space-y-3">
              <Link href="/contact" className="block text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-gold">
                Contact the atelier
              </Link>
              {order.status === "PENDING" ? (
                <form action={cancelOrderAction}>
                  <input type="hidden" name="orderId" value={order.id} />
                  <input type="hidden" name="orderNumber" value={order.orderNumber} />
                  <Button type="submit" variant="ghost" size="sm" className="px-0 text-danger hover:bg-transparent hover:underline">
                    Cancel this order
                  </Button>
                </form>
              ) : null}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
