import { Prisma, type Product } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { PAGE_SIZE } from "@/lib/constants";

export type ProductListItem = Pick<
  Product,
  | "id"
  | "slug"
  | "name"
  | "summary"
  | "priceCents"
  | "currency"
  | "category"
  | "images"
  | "stock"
  | "featured"
  | "material"
> & { wishlisted?: boolean };

export const productCardSelect = {
  id: true,
  slug: true,
  name: true,
  summary: true,
  priceCents: true,
  currency: true,
  category: true,
  images: true,
  stock: true,
  featured: true,
  material: true,
} satisfies Prisma.ProductSelect;

type ListParams = {
  q?: string;
  category?: string;
  gemstone?: string;
  /** Any of several catalogue spellings for one stone, e.g. Pearl and Freshwater pearl. */
  gemstones?: string[];
  sort?: string;
  page?: number;
  min?: number;
  max?: number;
  pageSize?: number;
};

function orderByFor(sort?: string): Prisma.ProductOrderByWithRelationInput[] {
  switch (sort) {
    case "newest":
      return [{ createdAt: "desc" }];
    case "price-asc":
      return [{ priceCents: "asc" }, { name: "asc" }];
    case "price-desc":
      return [{ priceCents: "desc" }, { name: "asc" }];
    case "name-asc":
      return [{ name: "asc" }];
    default:
      return [{ featured: "desc" }, { createdAt: "desc" }];
  }
}

export async function listPublishedProducts(params: ListParams) {
  const pageSize = params.pageSize ?? PAGE_SIZE;
  const page = Math.max(1, params.page ?? 1);
  const q = params.q?.trim();

  const stoneOr: Prisma.ProductWhereInput[] = (params.gemstones ?? []).map((name) => ({
    gemstone: { equals: name, mode: "insensitive" },
  }));

  const searchOr: Prisma.ProductWhereInput[] = q
    ? [
        { name: { contains: q, mode: "insensitive" } },
        { summary: { contains: q, mode: "insensitive" } },
        { material: { contains: q, mode: "insensitive" } },
        { gemstone: { contains: q, mode: "insensitive" } },
      ]
    : [];

  const or = [...stoneOr, ...searchOr];

  const where: Prisma.ProductWhereInput = {
    status: "PUBLISHED",
    ...(params.category ? { category: params.category as Product["category"] } : {}),
    ...(params.gemstone
      ? { gemstone: { equals: params.gemstone, mode: "insensitive" } }
      : {}),
    ...(params.min !== undefined || params.max !== undefined
      ? {
          priceCents: {
            ...(params.min !== undefined ? { gte: params.min } : {}),
            ...(params.max !== undefined ? { lte: params.max } : {}),
          },
        }
      : {}),
    ...(or.length > 0 ? { OR: or } : {}),
  };

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: orderByFor(params.sort),
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: productCardSelect,
    }),
    prisma.product.count({ where }),
  ]);

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export async function getFeaturedProducts(take = 4) {
  return prisma.product.findMany({
    where: { status: "PUBLISHED", featured: true },
    orderBy: { createdAt: "desc" },
    take,
    select: productCardSelect,
  });
}

export async function getCategoryCounts() {
  const grouped = await prisma.product.groupBy({
    by: ["category"],
    where: { status: "PUBLISHED" },
    _count: { _all: true },
  });
  return Object.fromEntries(grouped.map((row) => [row.category, row._count._all])) as Record<
    string,
    number
  >;
}

/** Stones that actually appear in the published collection, for the shop filter. */
export async function getGemstoneFacets() {
  const grouped = await prisma.product.groupBy({
    by: ["gemstone"],
    where: { status: "PUBLISHED", gemstone: { not: null } },
  });

  return grouped
    .flatMap((row) => (row.gemstone ? [row.gemstone] : []))
    .sort((a, b) => a.localeCompare(b));
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
}

export async function getRelatedProducts(category: Product["category"], excludeId: string) {
  return prisma.product.findMany({
    where: { status: "PUBLISHED", category, id: { not: excludeId } },
    orderBy: { featured: "desc" },
    take: 3,
    select: productCardSelect,
  });
}

export async function getPublishedSlugs() {
  return prisma.product.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true, updatedAt: true },
  });
}

/* ------------------------------------------------------------------ */
/* Admin                                                              */
/* ------------------------------------------------------------------ */

export async function listAdminProducts(params: {
  q?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}) {
  const pageSize = params.pageSize ?? 12;
  const page = Math.max(1, params.page ?? 1);
  const q = params.q?.trim();

  const where: Prisma.ProductWhereInput = {
    ...(params.status
      ? { status: params.status as Product["status"] }
      : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { slug: { contains: q, mode: "insensitive" } },
            { material: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.product.count({ where }),
  ]);

  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / pageSize)) };
}

export type ProductWriteInput = {
  name: string;
  slug: string;
  summary: string;
  description: string;
  details: string[];
  price: number;
  category: string;
  material: string;
  gemstone?: string;
  stock: number;
  images: string[];
  featured: boolean;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
};

function toData(input: ProductWriteInput): Prisma.ProductUncheckedCreateInput {
  return {
    name: input.name,
    slug: input.slug,
    summary: input.summary,
    description: input.description,
    details: input.details,
    priceCents: Math.round(input.price * 100),
    category: input.category as Product["category"],
    material: input.material,
    gemstone: input.gemstone || null,
    stock: input.stock,
    images: input.images,
    featured: input.featured,
    status: input.status,
  };
}

export async function createProduct(input: ProductWriteInput) {
  return prisma.product.create({ data: toData(input) });
}

export async function updateProduct(id: string, input: ProductWriteInput) {
  const { ...data } = toData(input);
  return prisma.product.update({ where: { id }, data });
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({ where: { id } });
}

export async function deleteProduct(id: string) {
  return prisma.product.delete({ where: { id } });
}

export function parseImageList(value: string | undefined | null): string[] {
  if (!value) return [];
  return value
    .split(/[\n,]/)
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0 && entry.length < 400)
    .slice(0, 5);
}
