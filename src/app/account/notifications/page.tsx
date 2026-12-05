import type { Metadata } from "next";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getNotifications } from "@/server/account";
import { markAllNotificationsReadAction, markNotificationReadAction } from "@/server/actions/account";
import { EmptyState } from "@/components/ui/surface";
import { cn, timeAgo } from "@/lib/utils";
import { notificationIcon } from "@/components/account/notification-icon";

export const metadata: Metadata = { title: "Notifications" };

export default async function NotificationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const filter = params.filter === "unread" ? "unread" : "all";
  const { items, unread } = await getNotifications(user.id, filter);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Notifications</p>
          <h1 className="mt-3 text-[1.9rem] leading-tight">Updates</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Order progress, commission replies and account messages.
          </p>
        </div>
        {unread > 0 ? (
          <form action={markAllNotificationsReadAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs text-ink transition-colors hover:border-ink/30"
            >
              <CheckCheck className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              Mark all read
            </button>
          </form>
        ) : null}
      </header>

      <div className="flex gap-1 border-b border-line pb-px">
        {[
          { label: "All", value: "all", count: unread },
          { label: "Unread", value: "unread", count: unread },
        ].map((tab) => (
          <Link
            key={tab.value}
            href={tab.value === "all" ? "/account/notifications" : "/account/notifications?filter=unread"}
            className={cn(
              "border-b-2 px-3 py-2 text-xs transition-colors",
              filter === tab.value
                ? "border-ink text-ink"
                : "border-transparent text-muted hover:text-ink",
            )}
          >
            {tab.label}
            {tab.value === "unread" && unread > 0 ? ` (${unread})` : ""}
          </Link>
        ))}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={<Bell className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />}
          title={filter === "unread" ? "Nothing unread" : "No notifications yet"}
          description={
            filter === "unread"
              ? "You are all caught up. New updates will appear here."
              : "Order and commission updates will appear here as they happen."
          }
        />
      ) : (
        <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
          {items.map((notification) => (
            <li
              key={notification.id}
              className={cn(
                "flex items-start gap-3 px-5 py-4",
                !notification.readAt && "bg-gold-soft/25",
              )}
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted">
                {notificationIcon(notification.type)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[0.8125rem] font-medium text-ink">{notification.title}</p>
                  {!notification.readAt ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-label="Unread" />
                  ) : null}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">{notification.body}</p>
                <div className="mt-2 flex items-center gap-3 text-2xs uppercase tracking-label text-muted">
                  <span>{timeAgo(notification.createdAt)}</span>
                  {notification.href ? (
                    <Link href={notification.href} className="text-ink underline decoration-line underline-offset-4">
                      Open
                    </Link>
                  ) : null}
                </div>
              </div>
              {!notification.readAt ? (
                <form action={markNotificationReadAction}>
                  <input type="hidden" name="id" value={notification.id} />
                  <button
                    type="submit"
                    className="shrink-0 rounded-md border border-line px-2.5 py-1 text-2xs uppercase tracking-label text-muted transition-colors hover:border-ink/30 hover:text-ink"
                  >
                    Mark read
                  </button>
                </form>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
