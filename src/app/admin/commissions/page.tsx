import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { listCommissions } from "@/server/commissions";
import { updateCommissionAction } from "@/server/actions/admin";
import { Badge, Card, CardBody, CardHeader, EmptyState } from "@/components/ui/surface";
import { Pagination } from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { Select, Textarea } from "@/components/ui/field";
import { COMMISSION_STATUSES, COMMISSION_STATUS_META } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Commissions" };

export default async function AdminCommissionsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const status = typeof params.status === "string" ? params.status : undefined;
  const result = await listCommissions({ status, page });

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Bespoke</p>
        <h1 className="mt-2.5 text-[1.8rem] leading-tight">Commissions</h1>
        <p className="mt-1.5 text-sm text-muted">
          {result.total} enquiries. Reply within two working days.
        </p>
      </header>

      {result.items.length === 0 ? (
        <EmptyState
          title="No enquiries yet"
          description="Bespoke enquiries submitted through the contact page appear here."
        />
      ) : (
        <div className="space-y-3">
          {result.items.map((commission) => {
            const meta = COMMISSION_STATUS_META[commission.status];
            return (
              <Card key={commission.id}>
                <CardHeader
                  title={
                    <span className="flex flex-wrap items-center gap-2">
                      {commission.name}
                      {meta ? <Badge tone={meta.tone}>{meta.label}</Badge> : null}
                    </span>
                  }
                  description={`${formatDateTime(commission.createdAt)} · ${commission.budgetRange}`}
                />
                <CardBody className="space-y-4">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-ink">
                    {commission.message}
                  </p>

                  <div className="flex flex-wrap gap-4 text-xs text-muted">
                    <a href={`mailto:${commission.email}`} className="inline-flex items-center gap-1.5 hover:text-ink">
                      <Mail className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                      {commission.email}
                    </a>
                    {commission.phone ? (
                      <a href={`tel:${commission.phone}`} className="inline-flex items-center gap-1.5 hover:text-ink">
                        <Phone className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                        {commission.phone}
                      </a>
                    ) : null}
                  </div>

                  <form
                    action={updateCommissionAction}
                    className="grid gap-3 border-t border-line pt-4 sm:grid-cols-[10rem_1fr_auto] sm:items-end"
                  >
                    <input type="hidden" name="id" value={commission.id} />
                    <div>
                      <label
                        htmlFor={`status-${commission.id}`}
                        className="mb-1.5 block text-2xs uppercase tracking-label text-muted"
                      >
                        Status
                      </label>
                      <Select id={`status-${commission.id}`} name="status" defaultValue={commission.status}>
                        {COMMISSION_STATUSES.map((value) => (
                          <option key={value} value={value}>
                            {COMMISSION_STATUS_META[value]?.label ?? value}
                          </option>
                        ))}
                      </Select>
                    </div>
                    <div>
                      <label
                        htmlFor={`note-${commission.id}`}
                        className="mb-1.5 block text-2xs uppercase tracking-label text-muted"
                      >
                        Internal note
                      </label>
                      <Textarea
                        id={`note-${commission.id}`}
                        name="internalNote"
                        rows={2}
                        defaultValue={commission.internalNote ?? ""}
                        placeholder="Quote sent 12 Nov, awaiting reply…"
                        className="min-h-[2.75rem]"
                      />
                    </div>
                    <Button type="submit" size="sm">
                      Save
                    </Button>
                  </form>
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}

      <Pagination
        page={result.page}
        totalPages={result.totalPages}
        basePath="/admin/commissions"
        searchParams={{ status }}
      />
    </div>
  );
}
