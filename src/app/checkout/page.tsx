import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { readCart } from "@/lib/cart";
import { resolveCart } from "@/server/orders";
import { getCurrentUser } from "@/lib/auth";
import { stripeConfigured } from "@/server/payments";
import { CheckoutForm } from "@/components/forms/checkout-form";
import { formatPrice } from "@/lib/utils";
import { SHIPPING_CENTS } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Checkout",
  description: "Complete your order with Benaiah.",
  path: "/checkout",
  noIndex: true,
});

export default async function CheckoutPage() {
  const [lines, user] = await Promise.all([readCart(), getCurrentUser()]);
  const cart = await resolveCart(lines);
  if (cart.lines.length === 0) redirect("/cart");

  const total = cart.subtotalCents + SHIPPING_CENTS;
  const cardPaymentsEnabled = stripeConfigured();

  return (
    <div className="container-page py-10 lg:py-14">
      <header>
        <p className="eyebrow">Checkout</p>
        <h1 className="mt-3 text-[2.1rem] leading-[1.1] sm:text-[2.5rem]">Delivery details</h1>
        {!user ? (
          <p className="mt-3 text-sm text-muted">
            Already have an account?{" "}
            <Link href="/sign-in?next=/checkout" className="text-ink underline decoration-line underline-offset-4">
              Sign in
            </Link>{" "}
            to keep this order in your history.
          </p>
        ) : null}
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
          <CheckoutForm
            defaults={{ name: user?.name ?? "", email: user?.email ?? "" }}
            cardPaymentsEnabled={cardPaymentsEnabled}
          />
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-lg border border-line bg-surface p-5 shadow-card">
            <h2 className="text-base font-medium">Your order</h2>
            <ul className="mt-4 divide-y divide-line">
              {cart.lines.map((line) => (
                <li key={line.productId} className="flex items-center gap-3 py-3">
                  <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded border border-line">
                    {line.image ? (
                      <Image src={line.image} alt="" fill sizes="48px" className="object-cover" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.8125rem] text-ink">{line.name}</p>
                    <p className="text-xs text-muted">Qty {line.quantity}</p>
                  </div>
                  <p className="text-xs tabular-nums text-ink">
                    {formatPrice(line.lineTotalCents, line.currency)}
                  </p>
                </li>
              ))}
            </ul>
            <dl className="mt-3 space-y-2 border-t border-line pt-3 text-sm">
              <div className="flex justify-between text-muted">
                <dt>Subtotal</dt>
                <dd className="tabular-nums text-ink">{formatPrice(cart.subtotalCents)}</dd>
              </div>
              <div className="flex justify-between text-muted">
                <dt>Insured delivery</dt>
                <dd className="text-ink">Complimentary</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 text-base font-medium text-ink">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatPrice(total)}</dd>
              </div>
            </dl>
            <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-2xs leading-relaxed text-muted">
              <Lock className="mt-0.5 h-3 w-3 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              {cardPaymentsEnabled
                ? "Card details are entered on Stripe's secure payment page and never touch this site."
                : "No card details are collected here. The atelier will confirm your order and send an invoice."}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
