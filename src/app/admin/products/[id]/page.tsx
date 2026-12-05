import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getProductById } from "@/server/products";
import { archiveProductAction, deleteProductAction } from "@/server/actions/admin";
import { ProductForm } from "@/components/admin/product-form";
import { Badge, Card, CardBody, CardHeader } from "@/components/ui/surface";
import { Button } from "@/components/ui/button";
import { PRODUCT_STATUS_LABELS } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Edit product" };

type Params = Promise<{ id: string }>;

export default async function EditProductPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const { id } = await params;
  const query = await searchParams;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link href="/admin/products" className="text-xs text-muted transition-colors hover:text-ink">
            ← Products
          </Link>
          <h1 className="mt-2 text-[1.8rem] leading-tight">{product.name}</h1>
          <p className="mt-1.5 text-sm text-muted">
            Updated {formatDateTime(product.updatedAt)} · /{product.slug}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone={product.status === "PUBLISHED" ? "success" : "gold"}>
            {PRODUCT_STATUS_LABELS[product.status]}
          </Badge>
          <Link href={`/shop/${product.slug}`} className="text-xs text-ink underline decoration-line underline-offset-4">
            View in shop
          </Link>
        </div>
      </header>

      {query.created === "1" ? (
        <p className="rounded-md border border-success/25 bg-success/5 px-3.5 py-2.5 text-xs text-success">
          Product created.
        </p>
      ) : null}

      <Card>
        <CardHeader title="Product details" />
        <CardBody>
          <ProductForm
            mode="edit"
            values={{
              id: product.id,
              name: product.name,
              slug: product.slug,
              summary: product.summary,
              description: product.description,
              details: product.details.join("\n"),
              price: (product.priceCents / 100).toFixed(0),
              category: product.category,
              material: product.material,
              gemstone: product.gemstone ?? "",
              stock: String(product.stock),
              images: product.images.join("\n"),
              featured: product.featured,
              status: product.status,
            }}
          />
        </CardBody>
      </Card>

      <Card className="border-danger/20">
        <CardHeader
          title="Catalogue actions"
          description="Archive hides a piece from the shop but keeps its order history. Delete is permanent."
        />
        <CardBody className="flex flex-wrap gap-2">
          <form action={archiveProductAction}>
            <input type="hidden" name="id" value={product.id} />
            <Button type="submit" variant="secondary" size="sm">
              {product.status === "ARCHIVED" ? "Restore to shop" : "Archive product"}
            </Button>
          </form>
          <form action={deleteProductAction}>
            <input type="hidden" name="id" value={product.id} />
            <Button type="submit" variant="danger" size="sm">
              Delete permanently
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
