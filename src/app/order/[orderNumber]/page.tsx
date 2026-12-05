import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/surface";
import { buttonClass } from "@/components/ui/button";
import { ORDER_STATUS_META } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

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

  return (
    <div className="container-page max-w-3xl py-12 lg:py-16">
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-success/25 bg-success/5 text-success">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <p className="eyebrow mt-5">{placed ? "Order received" : "Order"}</p>
        <h1 className="mt-3 text-[2rem] leading-tight sm:text-[2.5rem]">
          Thank you, {order.customerName.split(" ")[0]}.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Order <span className="text-ink">{order.orderNumber}</span> is with the atelier. A
          confirmation and a secure payment link will arrive at {order.customerEmail} within one
          working day.
        </p>
        <div className="mt-4 flex justify-center">
          {meta ? <Badge tone={meta.tone}>{meta.label}</Badge> : null}
        </div>
      </div>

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
        questions: atelier@benaiah.example.
      </p>
    </div>
  );
}
