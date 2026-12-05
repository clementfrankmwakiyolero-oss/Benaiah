import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { listAdminProducts } from "@/server/products";
import { archiveProductAction, deleteProductAction } from "@/server/actions/admin";
import { Badge, EmptyState } from "@/components/ui/surface";
import { Pagination } from "@/components/ui/pagination";
import { buttonClass } from "@/components/ui/button";
import { CATEGORY_LABELS, PRODUCT_STATUSES, PRODUCT_STATUS_LABELS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Products" };

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const page = Number(params.page ?? 1) || 1;
  const q = typeof params.q === "string" ? params.q : undefined;
  const status = typeof params.status === "string" ? params.status : undefined;
  const result = await listAdminProducts({ q, status, page });

  const statusParam = (value?: string) => {
    const search = new URLSearchParams();
    if (q) search.set("q", q);
    if (value) search.set("status", value);
    const query = search.toString();
    return query ? `/admin/products?${query}` : "/admin/products";
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Catalogue</p>
          <h1 className="mt-2.5 text-[1.8rem] leading-tight">Products</h1>
          <p className="mt-1.5 text-sm text-muted">{result.total} pieces in the catalogue</p>
        </div>
        <Link href="/admin/products/new" className={buttonClass("primary", "sm")}>
          <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          Add product
        </Link>
      </header>

      {params.deleted === "1" ? (
        <p className="rounded-md border border-success/25 bg-success/5 px-3.5 py-2.5 text-xs text-success">
          Product deleted.
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <Link
            href={statusParam()}
            className={cn(
              "rounded-full border px-3 py-1 text-xs transition-colors",
              !status ? "border-ink bg-ink text-paper" : "border-line text-muted hover:border-ink/30 hover:text-ink",
            )}
          >
            All
          </Link>
          {PRODUCT_STATUSES.map((value) => (
            <Link
              key={value}
              href={statusParam(value)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs transition-colors",
                status === value
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-muted hover:border-ink/30 hover:text-ink",
              )}
            >
              {PRODUCT_STATUS_LABELS[value]}
            </Link>
          ))}
        </div>

        <form action="/admin/products" method="get" className="flex items-center gap-2">
          {status ? <input type="hidden" name="status" value={status} /> : null}
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search products"
            aria-label="Search products"
            className="h-9 w-48 rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted/70 focus:border-gold focus:outline-none"
          />
          <button type="submit" className="h-9 rounded-md border border-line px-3 text-xs text-ink hover:border-ink/30">
            Search
          </button>
        </form>
      </div>

      {result.items.length === 0 ? (
        <EmptyState
          title="No products match"
          description="Adjust the filters, or add a new piece to the catalogue."
          action={
            <Link href="/admin/products/new" className={buttonClass("primary", "sm")}>
              Add product
            </Link>
          }
        />
      ) : (
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <div className="overflow-x-auto">
            <table className="table-base min-w-[46rem]">
              <thead>
                <tr className="[&>th]:px-4 [&>th]:pt-3.5">
                  <th scope="col">Piece</th>
                  <th scope="col">Category</th>
                  <th scope="col">Price</th>
                  <th scope="col">Stock</th>
                  <th scope="col">Status</th>
                  <th scope="col" className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="[&>tr>td]:px-4">
                {result.items.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-10 shrink-0 overflow-hidden rounded border border-line bg-paper">
                          {product.images[0] ? (
                            <Image src={product.images[0]} alt="" fill sizes="40px" className="object-cover" />
                          ) : null}
                        </div>
                        <div className="min-w-0">
                          <Link href={`/admin/products/${product.id}`} className="block truncate text-[0.8125rem] text-ink hover:text-gold">
                            {product.name}
                          </Link>
                          <span className="text-2xs text-muted">/{product.slug}</span>
                        </div>
                      </div>
                    </td>
                    <td className="text-muted">{CATEGORY_LABELS[product.category]}</td>
                    <td className="tabular-nums text-ink">{formatPrice(product.priceCents)}</td>
                    <td className={cn("tabular-nums", product.stock <= 2 ? "text-danger" : "text-muted")}>
                      {product.stock}
                    </td>
                    <td>
                      <Badge
                        tone={
                          product.status === "PUBLISHED"
                            ? "success"
                            : product.status === "DRAFT"
                              ? "gold"
                              : "neutral"
                        }
                      >
                        {PRODUCT_STATUS_LABELS[product.status]}
                      </Badge>
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="text-xs text-ink underline decoration-line underline-offset-4 hover:decoration-gold"
                        >
                          Edit
                        </Link>
                        <form action={archiveProductAction}>
                          <input type="hidden" name="id" value={product.id} />
                          <button type="submit" className="text-xs text-muted transition-colors hover:text-ink">
                            {product.status === "ARCHIVED" ? "Restore" : "Archive"}
                          </button>
                        </form>
                        <form action={deleteProductAction}>
                          <input type="hidden" name="id" value={product.id} />
                          <button type="submit" className="text-xs text-muted transition-colors hover:text-danger">
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Pagination page={result.page} totalPages={result.totalPages} basePath="/admin/products" searchParams={{ q, status }} />
    </div>
  );
}
