import { NextRequest } from "next/server";
import { listPublishedProducts } from "@/server/products";
import { productQuerySchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

/**
 * Public read-only product API.
 * GET /api/products?q=pearl&category=NECKLACES&sort=price-asc&page=1&min=100000
 */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const parsed = productQuerySchema.safeParse({
    q: params.get("q") ?? undefined,
    category: params.get("category") ?? undefined,
    sort: params.get("sort") ?? undefined,
    page: params.get("page") ?? undefined,
    min: params.get("min") ?? undefined,
    max: params.get("max") ?? undefined,
  });

  if (!parsed.success) {
    return Response.json(
      { error: "Invalid query parameters", details: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const result = await listPublishedProducts({ ...parsed.data, pageSize: 12 });

  return Response.json(
    {
      data: result.items.map((product) => ({
        id: product.id,
        slug: product.slug,
        name: product.name,
        summary: product.summary,
        priceCents: product.priceCents,
        currency: product.currency,
        category: product.category,
        material: product.material,
        images: product.images,
        inStock: product.stock > 0,
        url: `/shop/${product.slug}`,
      })),
      pagination: {
        page: result.page,
        pageSize: result.pageSize,
        total: result.total,
        totalPages: result.totalPages,
      },
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    },
  );
}
