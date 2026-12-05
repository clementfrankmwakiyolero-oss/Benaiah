import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getOrderForAdmin } from "@/server/orders";
import { updateOrderStatusAction } from "@/server/actions/admin";
import { Badge, Card, CardBody, CardHeader } from "@/components/ui/surface";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/field";
import { ORDER_STATUSES, ORDER_STATUS_META } from "@/lib/constants";
import { formatDateTime, formatPrice } from "@/lib/utils";

export const metadata: Metadata = { title: "Order" };

type Params = Promise<{ id: string }>;

export default async function AdminOrderDetailPage({ params }: { params: Params }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const order = await getOrderForAdmin(id);
  if (!order) notFound();

  const meta = ORDER_STATUS_META[order.status];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Link href="/admin/orders" className="text-xs text-muted transition-colors hover:text-ink">
            ← Orders
          </Link>
          <h1 className="mt-2 text-[1.8rem] leading-tight">{order.orderNumber}</h1>
          <p className="mt-1.5 text-sm text-muted">
            Placed {formatDateTime(order.createdAt)} · {order.items.length} line items
          </p>
        </div>
        <div className="flex items-center gap-3">
          {meta ? <Badge tone={meta.tone}>{meta.label}</Badge> : null}
          <p className="font-display text-2xl tabular-nums">{formatPrice(order.totalCents)}</p>
        </div>
      </header>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader title="Items" />
          <ul className="divide-y divide-line">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center gap-3 px-5 py-3">
                <div className="relative h-12 w-11 shrink-0 overflow-hidden rounded border border-line bg-paper">
                  {item.imageUrl ? (
                    <Image src={item.imageUrl} alt="" fill sizes="44px" className="object-cover" />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <Link href={`/shop/${item.slug}`} className="block truncate text-[0.8125rem] text-ink hover:text-gold">
                    {item.name}
                  </Link>
                  <p className="text-2xs text-muted">
                    {formatPrice(item.unitPriceCents)} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm tabular-nums text-ink">
                  {formatPrice(item.unitPriceCents * item.quantity)}
                </p>
              </li>
            ))}
          </ul>
          <div className="space-y-1.5 border-t border-line px-5 py-3.5 text-sm">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPrice(order.subtotalCents)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Delivery</span>
              <span>{order.shippingCents === 0 ? "Complimentary" : formatPrice(order.shippingCents)}</span>
            </div>
            <div className="flex justify-between border-t border-line pt-1.5 font-medium text-ink">
              <span>Total</span>
              <span className="tabular-nums">{formatPrice(order.totalCents)}</span>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader title="Update status" description="The customer is notified automatically." />
            <CardBody>
              <form action={updateOrderStatusAction} className="space-y-3">
                <input type="hidden" name="id" value={order.id} />
                <label htmlFor="status" className="text-xs text-muted">
                  Order status
                </label>
                <Select id="status" name="status" defaultValue={order.status}>
                  {ORDER_STATUSES.map((value) => (
                    <option key={value} value={value}>
                      {ORDER_STATUS_META[value]?.label ?? value}
                    </option>
                  ))}
                </Select>
                <Button type="submit" size="sm" className="w-full">
                  Save status
                </Button>
                <p className="text-2xs leading-relaxed text-muted">
                  Updated by {admin.name}. Every change is written to the audit log.
                </p>
              </form>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Customer" />
            <CardBody className="space-y-1 text-sm leading-relaxed text-muted">
              <p className="text-ink">{order.customerName}</p>
              <p>{order.customerEmail}</p>
              {order.phone ? <p>{order.phone}</p> : null}
              <p className="pt-2">{order.addressLine1}</p>
              {order.addressLine2 ? <p>{order.addressLine2}</p> : null}
              <p>
                {order.city}
                {order.postalCode ? `, ${order.postalCode}` : ""}
              </p>
              <p>{order.country}</p>
              {order.user ? (
                <Link
                  href={`/admin/users?q=${encodeURIComponent(order.user.email)}`}
                  className="mt-3 inline-block text-xs text-ink underline decoration-line underline-offset-4"
                >
                  View customer account
                </Link>
              ) : (
                <p className="mt-3 text-xs">Guest checkout</p>
              )}
            </CardBody>
          </Card>

          {order.notes ? (
            <Card>
              <CardHeader title="Customer note" />
              <CardBody className="text-sm leading-relaxed text-muted">{order.notes}</CardBody>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}
