import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Truck, ShieldCheck } from "lucide-react";
import { readCart } from "@/lib/cart";
import { resolveCart } from "@/server/orders";
import { updateCartAction, removeCartItemAction } from "@/server/actions/cart";
import { EmptyState } from "@/components/ui/surface";
import { buttonClass } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { SHIPPING_CENTS } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Your bag",
  description: "Review the pieces in your bag before checkout.",
  path: "/cart",
  noIndex: true,
});

export default async function CartPage() {
  const lines = await readCart();
  const cart = await resolveCart(lines);
  const total = cart.subtotalCents + (cart.lines.length > 0 ? SHIPPING_CENTS : 0);

  if (cart.lines.length === 0) {
    return (
      <div className="container-page py-12 lg:py-16">
        <header className="max-w-2xl">
          <p className="eyebrow">Your bag</p>
          <h1 className="mt-4 text-[2.2rem] leading-[1.1]">Nothing here yet</h1>
        </header>
        <div className="mt-8">
          <EmptyState
            icon={<ShoppingBag className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />}
            title="Your bag is empty"
            description="The collection is small by design — a few dozen pieces, each made by hand. Start with the signature pieces."
            action={
              <Link href="/shop" className={buttonClass("primary", "md")}>
                Browse the collection
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10 lg:py-14">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Your bag</p>
          <h1 className="mt-3 text-[2.1rem] leading-[1.1] sm:text-[2.5rem]">
            {cart.count} {cart.count === 1 ? "piece" : "pieces"}
          </h1>
        </div>
        <Link href="/shop" className="link-underline text-sm">
          Continue shopping
        </Link>
      </header>

      {cart.hasIssues ? (
        <p className="mt-5 rounded-md border border-gold/30 bg-gold-soft/50 px-4 py-3 text-xs leading-relaxed text-ink">
          One or more pieces were removed because they are no longer available in this quantity.
        </p>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <ul className="divide-y divide-line border-y border-line">
          {cart.lines.map((line) => (
            <li key={line.productId} className="flex gap-4 py-5">
              <Link
                href={`/shop/${line.slug}`}
                className="relative h-28 w-24 shrink-0 overflow-hidden rounded-md border border-line bg-surface sm:h-32 sm:w-28"
              >
                {line.image ? (
                  <Image src={line.image} alt={line.name} fill sizes="112px" className="object-cover" />
                ) : null}
              </Link>

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link href={`/shop/${line.slug}`} className="block truncate text-[0.9rem] font-medium text-ink">
                      {line.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">
                      {formatPrice(line.unitPriceCents, line.currency)} each
                    </p>
                    {line.stock <= 2 ? (
                      <p className="mt-1.5 text-2xs uppercase tracking-label text-gold">
                        Only {line.stock} available
                      </p>
                    ) : null}
                  </div>
                  <p className="shrink-0 text-sm tabular-nums text-ink">
                    {formatPrice(line.lineTotalCents, line.currency)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <form action={updateCartAction} className="inline-flex h-9 items-center rounded-md border border-line">
                    <input type="hidden" name="productId" value={line.productId} />
                    <button
                      type="submit"
                      name="quantity"
                      value={line.quantity - 1}
                      aria-label={`Decrease quantity of ${line.name}`}
                      className="flex h-8 w-8 items-center justify-center text-ink transition-colors hover:bg-ink/[0.05]"
                    >
                      <Minus className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                    </button>
                    <span className="min-w-7 text-center text-xs tabular-nums text-ink">{line.quantity}</span>
                    <button
                      type="submit"
                      name="quantity"
                      value={line.quantity + 1}
                      disabled={line.quantity >= line.stock || line.quantity >= 10}
                      aria-label={`Increase quantity of ${line.name}`}
                      className="flex h-8 w-8 items-center justify-center text-ink transition-colors hover:bg-ink/[0.05] disabled:opacity-30"
                    >
                      <Plus className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </form>

                  <form action={removeCartItemAction}>
                    <input type="hidden" name="productId" value={line.productId} />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-danger"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                      Remove
                    </button>
                  </form>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-lg border border-line bg-surface p-5 shadow-card">
            <h2 className="text-base font-medium">Order summary</h2>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-muted">
                <dt>Subtotal</dt>
                <dd className="tabular-nums text-ink">{formatPrice(cart.subtotalCents)}</dd>
              </div>
              <div className="flex justify-between text-muted">
                <dt>Insured delivery</dt>
                <dd className="text-ink">{SHIPPING_CENTS === 0 ? "Complimentary" : formatPrice(SHIPPING_CENTS)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base font-medium text-ink">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatPrice(total)}</dd>
              </div>
            </dl>

            <Link href="/checkout" className={buttonClass("primary", "lg", "mt-5 w-full")}>
              Continue to checkout
            </Link>

            <ul className="mt-5 space-y-2 border-t border-line pt-4 text-xs text-muted">
              <li className="flex items-center gap-2">
                <Truck className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                Fully insured, signature on delivery
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                Thirty-day returns on unworn pieces
              </li>
            </ul>
          </div>
          <p className="mt-3 px-1 text-2xs leading-relaxed text-muted">
            No payment is taken on this site — the atelier confirms availability and sends a secure
            payment link within one working day.
          </p>
        </aside>
      </div>
    </div>
  );
}
