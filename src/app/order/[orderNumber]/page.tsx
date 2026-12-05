import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, CreditCard, Lock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/surface";
import { buttonClass } from "@/components/ui/button";
import { ORDER_STATUS_META } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";
import { stripeConfigured } from "@/server/payments";
import { payOrderAction } from "@/server/actions/cart";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Order confirmation",
  path: "/order",
  noIndex: true,
});

type Params = Promise<{ orderNumber: string }>;

export default async function OrderConfirmationPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { orderNumber } = await params;
  const query = await searchParams;
  const emailParam = typeof query.email === "string" ? query.email.toLowerCase() : undefined;
  const placed = query.placed === "1";
  const cancelled = query.cancelled === "1";
  const paymentUnavailable = query.payment === "unavailable";

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true },
  });
  if (!order) notFound();

  const user = await getCurrentUser();
  const owner = user && (order.userId === user.id || user.role === "ADMIN");
  const emailMatch = emailParam && emailParam === order.customerEmail.toLowerCase();
  if (!owner && !emailMatch) notFound();

  const meta = ORDER_STATUS_META[order.status];
  const paid = Boolean(order.paidAt);
  const cardPaymentsEnabled = stripeConfigured();
  // Stripe sends the customer back before the webhook has necessarily arrived.
  // In that window, never invite a second payment.
  const paymentProcessing =
    cardPaymentsEnabled && query.paid === "1" && !paid && order.status !== "CANCELLED";
  const payable =
    !paid && !paymentProcessing && (order.status === "PENDING" || order.status === "CONFIRMED");

  return (
    <div className="container-page max-w-3xl py-12 lg:py-16">
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-success/25 bg-success/5 text-success">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <p className="eyebrow mt-5">
          {paid || paymentProcessing ? "Payment received" : placed ? "Order received" : "Order"}
        </p>
        <h1 className="mt-3 text-[2rem] leading-tight sm:text-[2.5rem]">
          Thank you, {order.customerName.split(" ")[0]}.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          {paid ? (
            <>
              Order <span className="text-ink">{order.orderNumber}</span> is paid and with the
              atelier. We will e-mail every update to {order.customerEmail}.
            </>
          ) : paymentProcessing ? (
            <>
              Order <span className="text-ink">{order.orderNumber}</span> is paid. We are confirming
              it with Stripe now — this can take a few seconds. Refresh this page in a moment if it
              still shows as pending; there is no need to pay again.
            </>
          ) : order.status === "CANCELLED" ? (
            <>
              Order <span className="text-ink">{order.orderNumber}</span> was cancelled. Nothing has
              been charged.
            </>
          ) : cardPaymentsEnabled ? (
            <>
              Order <span className="text-ink">{order.orderNumber}</span> is reserved. Complete the
              secure card payment below to confirm it — we will e-mail {order.customerEmail} as soon
              as it clears.
            </>
          ) : (
            <>
              Order <span className="text-ink">{order.orderNumber}</span> is with the atelier. We
              will confirm availability and send an invoice to {order.customerEmail}.
            </>
          )}
        </p>
        <div className="mt-4 flex justify-center gap-2">
          {meta ? <Badge tone={meta.tone}>{meta.label}</Badge> : null}
          {paid ? <Badge tone="success">Paid</Badge> : null}
        </div>
      </div>

      {paymentProcessing ? (
        <div className="mt-8 rounded-lg border border-line bg-surface px-5 py-4 text-sm leading-relaxed text-muted">
          <span className="font-medium text-ink">Confirming payment with Stripe.</span> You do not
          need to pay again. This page updates as soon as the payment is confirmed.
        </div>
      ) : null}

      {payable && cardPaymentsEnabled ? (
        <div className="mt-8 rounded-lg border border-gold/30 bg-gold-soft/40 px-5 py-5">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <CreditCard className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-ink">
                  {cancelled
                    ? "Payment was cancelled"
                    : paymentUnavailable
                      ? "We could not open the payment page"
                      : "Payment is still due"}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Pay {formatPrice(order.totalCents, order.currency)} securely by card. The order is
                  confirmed automatically once Stripe reports success.
                </p>
              </div>
            </div>
            <form action={payOrderAction} className="shrink-0">
              <input type="hidden" name="orderId" value={order.id} />
              <input type="hidden" name="orderNumber" value={order.orderNumber} />
              <input type="hidden" name="email" value={order.customerEmail} />
              <button type="submit" className={buttonClass("primary", "md")}>
                <Lock className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                Pay securely
              </button>
            </form>
          </div>
        </div>
      ) : null}

      <div className="mt-9 rounded-lg border border-line bg-surface shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <p className="text-sm font-medium text-ink">Placed {formatDate(order.createdAt)}</p>
            <p className="mt-0.5 text-xs text-muted">
              {order.items.length} {order.items.length === 1 ? "piece" : "pieces"}
            </p>
          </div>
          <p className="text-lg tabular-nums text-ink">{formatPrice(order.totalCents, order.currency)}</p>
        </div>

        <ul className="divide-y divide-line">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 px-5 py-3.5">
              <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded border border-line">
                {item.imageUrl ? (
                  <Image src={item.imageUrl} alt="" fill sizes="56px" className="object-cover" />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/shop/${item.slug}`} className="block truncate text-sm text-ink hover:text-gold">
                  {item.name}
                </Link>
                <p className="mt-0.5 text-xs text-muted">
                  {formatPrice(item.unitPriceCents, order.currency)} × {item.quantity}
                </p>
              </div>
              <p className="text-sm tabular-nums text-ink">
                {formatPrice(item.unitPriceCents * item.quantity, order.currency)}
              </p>
            </li>
          ))}
        </ul>

        <div className="border-t border-line px-5 py-4 text-sm">
          <div className="flex justify-between text-muted">
            <span>Delivery to</span>
            <span className="text-right text-ink">
              {order.addressLine1}, {order.city}
              {order.postalCode ? `, ${order.postalCode}` : ""}, {order.country}
            </span>
          </div>
          {paid && order.paidAt ? (
            <div className="mt-2 flex justify-between text-muted">
              <span>Paid</span>
              <span className="text-ink">
                {formatDate(order.paidAt)} · {formatPrice(order.totalCents, order.currency)}
              </span>
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
        {user ? (
          <Link href={`/account/orders/${order.orderNumber}`} className={buttonClass("primary", "md")}>
            Track this order
          </Link>
        ) : (
          <Link href="/sign-up" className={buttonClass("primary", "md")}>
            Create an account to track it
          </Link>
        )}
        <Link href="/shop" className={buttonClass("secondary", "md")}>
          Continue shopping
        </Link>
      </div>

      <p className="mt-6 text-center text-2xs leading-relaxed text-muted">
        Keep this page&apos;s address — it is how you can view the order without an account. Any
        questions:{" "}
        {BUSINESS.email ? (
          <a href={`mailto:${BUSINESS.email}`} className="text-ink underline decoration-line underline-offset-4">
            {BUSINESS.email}
          </a>
        ) : (
          <Link href="/contact" className="text-ink underline decoration-line underline-offset-4">
            the atelier
          </Link>
        )}
        .
      </p>
    </div>
  );
}
