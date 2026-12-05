import type { Metadata } from "next";
import { History } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getActivity } from "@/server/account";
import { EmptyState } from "@/components/ui/surface";
import { Pagination } from "@/components/ui/pagination";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Activity" };

const labels: Record<string, string> = {
  "account.created": "Account created",
  "account.signed_in": "Signed in",
  "account.profile_updated": "Profile updated",
  "account.email_changed": "E-mail address changed",
  "account.email_verified": "E-mail confirmed",
  "account.password_changed": "Password changed",
  "account.password_reset_requested": "Password reset requested",
  "account.password_reset": "Password reset completed",
  "account.sessions_revoked": "Other sessions signed out",
  "account.deleted": "Account deleted",
  "order.created": "Order placed",
  "order.cancelled_by_customer": "Order cancelled",
  "commission.created": "Bespoke enquiry sent",
  "user.role_updated": "Account role changed",
  "user.password_reset": "Password reset by an administrator",
};

export default async function ActivityPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const result = await getActivity(user.id, page);

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Activity</p>
        <h1 className="mt-3 text-[1.9rem] leading-tight">Account history</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Security-relevant events on your account. If something here looks unfamiliar, change your
          password and contact us.
        </p>
      </header>

      {result.items.length === 0 ? (
        <EmptyState
          icon={<History className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />}
          title="Nothing recorded yet"
          description="Sign-ins, profile changes and orders will be listed here."
        />
      ) : (
        <>
          <ol className="relative space-y-0 border-l border-line pl-5">
            {result.items.map((entry) => (
              <li key={entry.id} className="relative pb-6 last:pb-0">
                <span
                  className="absolute -left-[1.4rem] top-1.5 h-2 w-2 rounded-full border-2 border-paper bg-gold"
                  aria-hidden="true"
                />
                <p className="text-[0.8125rem] text-ink">
                  {labels[entry.action] ?? entry.action.replaceAll(".", " ").replaceAll("_", " ")}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {formatDateTime(entry.createdAt)}
                  {entry.entityType ? ` · ${entry.entityType}` : ""}
                  {entry.metadata && typeof entry.metadata === "object" && "status" in entry.metadata
                    ? ` · ${String((entry.metadata as Record<string, unknown>).status)}`
                    : ""}
                </p>
              </li>
            ))}
          </ol>
          <Pagination page={result.page} totalPages={result.totalPages} basePath="/account/activity" />
        </>
      )}
    </div>
  );
}
