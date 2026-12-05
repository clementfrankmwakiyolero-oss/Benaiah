import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Bell,
  Heart,
  Package,
  Sparkles,
} from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getAccountOverview, getNotifications } from "@/server/account";
import { Badge, EmptyState, SectionHeading } from "@/components/ui/surface";
import { ResendVerification } from "@/components/account/resend-verification";
import { buttonClass } from "@/components/ui/button";
import { ORDER_STATUS_META } from "@/lib/constants";
import { formatDate, formatPrice, timeAgo } from "@/lib/utils";

export const metadata: Metadata = { title: "Overview" };

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const [overview, notifications] = await Promise.all([
    getAccountOverview(user.id),
    getNotifications(user.id),
  ]);

  const welcome = params.welcome === "1";
  const lastOrder = overview.lastOrder;
  const lastStatus = lastOrder ? ORDER_STATUS_META[lastOrder.status] : undefined;

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">Overview</p>
        <h1 className="mt-3 text-[1.9rem] leading-tight sm:text-[2.2rem]">
          Good to see you, {user.name.split(" ")[0]}.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Everything you own from us, and everything in progress, in one place.
        </p>
      </header>

      {welcome ? (
        <div className="flex items-start gap-3 rounded-md border border-success/25 bg-success/5 px-4 py-3">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={1.6} aria-hidden="true" />
          <div>
            <p className="text-[0.8125rem] font-medium text-ink">Your account is ready</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted">
              We have sent a confirmation link to {user.email}. You can order without confirming,
              but updates will only arrive once you do.
            </p>
          </div>
        </div>
      ) : null}

      {!user.emailVerifiedAt ? <ResendVerification /> : null}

      <section aria-label="At a glance" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Orders placed", value: overview.orderCount, icon: Package, href: "/account/orders" },
          { label: "In progress", value: overview.openOrders, icon: Sparkles, href: "/account/orders" },
          { label: "Saved pieces", value: overview.wishlistCount, icon: Heart, href: "/account/wishlist" },
          { label: "Unread", value: overview.unread, icon: Bell, href: "/account/notifications" },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group rounded-lg border border-line bg-surface p-4 shadow-card transition-colors hover:border-ink/20"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xs uppercase tracking-label text-muted">{stat.label}</span>
              <stat.icon className="h-4 w-4 text-muted transition-colors group-hover:text-gold" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <p className="mt-3 font-display text-3xl text-ink tabular-nums">{stat.value}</p>
          </Link>
        ))}
      </section>

      <section>
        <SectionHeading
          title="Your latest order"
          action={
            lastOrder ? (
              <Link href="/account/orders" className="link-underline text-sm">
                All orders
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </Link>
            ) : undefined
          }
        />
        <div className="mt-4">
          {lastOrder ? (
            <div className="rounded-lg border border-line bg-surface shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
                <div>
                  <p className="text-sm font-medium text-ink">{lastOrder.orderNumber}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    Placed {formatDate(lastOrder.createdAt)} · {lastOrder.items.length}{" "}
                    {lastOrder.items.length === 1 ? "piece" : "pieces"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {lastStatus ? <Badge tone={lastStatus.tone}>{lastStatus.label}</Badge> : null}
                  <span className="text-sm tabular-nums text-ink">
                    {formatPrice(lastOrder.totalCents, lastOrder.currency)}
                  </span>
                </div>
              </div>
              <ul className="divide-y divide-line">
                {lastOrder.items.slice(0, 3).map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-4 px-5 py-3">
                    <span className="truncate text-sm text-ink">{item.name}</span>
                    <span className="shrink-0 text-xs text-muted">× {item.quantity}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3">
                <p className="text-xs leading-relaxed text-muted">
                  {lastStatus?.description}
                </p>
                <Link
                  href={`/account/orders/${lastOrder.orderNumber}`}
                  className="shrink-0 text-xs text-ink underline decoration-line underline-offset-4 hover:decoration-gold"
                >
                  View order
                </Link>
              </div>
            </div>
          ) : (
            <EmptyState
              icon={<Package className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />}
              title="No orders yet"
              description="When you order a piece, you will be able to follow it from the bench to your door here."
              action={
                <Link href="/shop" className={buttonClass("primary", "sm")}>
                  Browse the collection
                </Link>
              }
            />
          )}
        </div>
      </section>

      <section>
        <SectionHeading
          title="Recent notifications"
          action={
            <Link href="/account/notifications" className="link-underline text-sm">
              View all
            </Link>
          }
        />
        <div className="mt-4 divide-y divide-line rounded-lg border border-line bg-surface">
          {notifications.items.length === 0 ? (
            <p className="px-5 py-6 text-sm text-muted">Nothing yet. Order updates will appear here.</p>
          ) : (
            notifications.items.slice(0, 4).map((notification) => (
              <div key={notification.id} className="flex items-start gap-3 px-5 py-3.5">
                <span
                  className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                    notification.readAt ? "bg-line" : "bg-gold"
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[0.8125rem] font-medium text-ink">{notification.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">{notification.body}</p>
                </div>
                <span className="ml-auto shrink-0 text-2xs uppercase tracking-label text-muted">
                  {timeAgo(notification.createdAt)}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
