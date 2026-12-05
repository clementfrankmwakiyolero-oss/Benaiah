import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { resetUserPasswordAction, updateUserRoleAction } from "@/server/actions/admin";
import { Badge, EmptyState } from "@/components/ui/surface";
import { Pagination } from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { formatDate, initials } from "@/lib/utils";

export const metadata: Metadata = { title: "Customers" };

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const q = typeof params.q === "string" ? params.q.trim() : undefined;
  const pageSize = 15;

  const where = q
    ? {
        OR: [
          { name: { contains: q, mode: "insensitive" as const } },
          { email: { contains: q, mode: "insensitive" as const } },
        ],
      }
    : {};

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        emailVerifiedAt: true,
        createdAt: true,
        _count: { select: { orders: true } },
      },
    }),
    prisma.user.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Customers</p>
          <h1 className="mt-2.5 text-[1.8rem] leading-tight">Accounts</h1>
          <p className="mt-1.5 text-sm text-muted">{total} accounts</p>
        </div>
        <form action="/admin/users" method="get" className="flex items-center gap-2">
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search name or e-mail"
            aria-label="Search customers"
            className="h-9 w-52 rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted/70 focus:border-gold focus:outline-none"
          />
          <button type="submit" className="h-9 rounded-md border border-line px-3 text-xs text-ink hover:border-ink/30">
            Search
          </button>
        </form>
      </header>

      {users.length === 0 ? (
        <EmptyState title="No accounts found" description="Try a different search term." />
      ) : (
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <div className="overflow-x-auto">
            <table className="table-base min-w-[42rem]">
              <thead>
                <tr className="[&>th]:px-4 [&>th]:pt-3.5">
                  <th scope="col">Account</th>
                  <th scope="col">Joined</th>
                  <th scope="col">Orders</th>
                  <th scope="col">Role</th>
                  <th scope="col" className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="[&>tr>td]:px-4">
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-soft text-2xs font-medium text-gold">
                          {initials(user.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[0.8125rem] text-ink">
                            {user.name}
                            {user.id === admin.id ? (
                              <span className="ml-2 text-2xs uppercase tracking-label text-muted">You</span>
                            ) : null}
                          </p>
                          <p className="truncate text-2xs text-muted">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap text-xs text-muted">{formatDate(user.createdAt)}</td>
                    <td className="text-muted">{user._count.orders}</td>
                    <td>
                      <div className="flex flex-col gap-1.5">
                        <Badge tone={user.role === "ADMIN" ? "gold" : "neutral"}>
                          {user.role === "ADMIN" ? "Admin" : "Customer"}
                        </Badge>
                        {!user.emailVerifiedAt ? (
                          <span className="text-2xs uppercase tracking-label text-muted">Unverified</span>
                        ) : null}
                      </div>
                    </td>
                    <td>
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        {user.id === admin.id ? (
                          <span className="text-2xs text-muted">—</span>
                        ) : (
                          <>
                            <form action={updateUserRoleAction}>
                              <input type="hidden" name="userId" value={user.id} />
                              <input
                                type="hidden"
                                name="role"
                                value={user.role === "ADMIN" ? "CUSTOMER" : "ADMIN"}
                              />
                              <button
                                type="submit"
                                className="text-xs text-ink underline decoration-line underline-offset-4 hover:decoration-gold"
                              >
                                {user.role === "ADMIN" ? "Make customer" : "Make admin"}
                              </button>
                            </form>
                            <form action={resetUserPasswordAction}>
                              <input type="hidden" name="userId" value={user.id} />
                              <Button
                                type="submit"
                                variant="ghost"
                                size="sm"
                                className="h-auto px-0 text-xs text-muted hover:bg-transparent hover:text-danger"
                              >
                                Reset password
                              </Button>
                            </form>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} basePath="/admin/users" searchParams={{ q }} />
    </div>
  );
}
