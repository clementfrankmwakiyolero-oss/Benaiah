import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { EmptyState } from "@/components/ui/surface";
import { Pagination } from "@/components/ui/pagination";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Audit log" };

const pageSize = 25;

export default async function AdminAuditPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;

  const [entries, total] = await Promise.all([
    prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.auditLog.count(),
  ]);

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Security</p>
        <h1 className="mt-2.5 text-[1.8rem] leading-tight">Audit log</h1>
        <p className="mt-1.5 text-sm text-muted">
          {total} recorded events. Append-only; entries cannot be edited or removed.
        </p>
      </header>

      {entries.length === 0 ? (
        <EmptyState title="Nothing recorded yet" description="Privileged and account actions appear here." />
      ) : (
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <div className="overflow-x-auto">
            <table className="table-base min-w-[48rem]">
              <thead>
                <tr className="[&>th]:px-4 [&>th]:pt-3.5">
                  <th scope="col">When</th>
                  <th scope="col">Actor</th>
                  <th scope="col">Action</th>
                  <th scope="col">Entity</th>
                  <th scope="col">IP</th>
                </tr>
              </thead>
              <tbody className="[&>tr>td]:px-4">
                {entries.map((entry) => (
                  <tr key={entry.id}>
                    <td className="whitespace-nowrap text-xs text-muted">{formatDateTime(entry.createdAt)}</td>
                    <td className="text-xs">
                      <span className="block text-ink">{entry.actorEmail ?? "system"}</span>
                      {entry.actorId ? (
                        <span className="text-2xs text-muted">{entry.actorId.slice(0, 10)}…</span>
                      ) : null}
                    </td>
                    <td className="text-xs text-ink">{entry.action}</td>
                    <td className="text-xs text-muted">
                      {entry.entityType}
                      {entry.entityId ? (
                        <span className="block text-2xs">{entry.entityId.slice(0, 12)}…</span>
                      ) : null}
                    </td>
                    <td className="text-xs text-muted">{entry.ipAddress ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Pagination page={page} totalPages={Math.max(1, Math.ceil(total / pageSize))} basePath="/admin/audit" />
    </div>
  );
}
