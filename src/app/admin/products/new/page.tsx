import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { ProductForm } from "@/components/admin/product-form";
import { Card, CardBody, CardHeader } from "@/components/ui/surface";

export const metadata: Metadata = { title: "New product" };

export default async function NewProductPage() {
  await requireAdmin();

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Catalogue</p>
        <h1 className="mt-2.5 text-[1.8rem] leading-tight">Add a piece</h1>
        <p className="mt-1.5 text-sm text-muted">
          Save as draft while you finish the details. Published pieces appear in the shop immediately.
        </p>
      </header>

      <Card>
        <CardHeader title="Product details" description="Everything shown on the product page." />
        <CardBody>
          <ProductForm mode="create" />
        </CardBody>
      </Card>
    </div>
  );
}
