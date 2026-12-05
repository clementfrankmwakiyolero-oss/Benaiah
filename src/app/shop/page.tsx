import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SearchX } from "lucide-react";
import { getGemstoneFacets, listPublishedProducts } from "@/server/products";
import { getCurrentUser } from "@/lib/auth";
import { listWishlistIds } from "@/server/wishlist";
import { ProductGrid } from "@/components/products/product-card";
import { ProductFilters } from "@/components/products/product-filters";
import { StoneEmptyState } from "@/components/products/stone-empty-state";
import { EmptyState, Skeleton } from "@/components/ui/surface";
import { Pagination } from "@/components/ui/pagination";
import { buttonClass } from "@/components/ui/button";
import { productQuerySchema } from "@/lib/validation";
import { CATEGORY_LABELS, CATEGORIES } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : undefined;
  const label = category ? CATEGORY_LABELS[category] : undefined;

  return buildMetadata({
    title: label ? `${label} — the collection` : "The collection",
    description: label
      ? `Shop hand-made 18k gold ${label.toLowerCase()} from the Benaiah atelier in Lilongwe, Malawi. Solid gold, traceable stones and lifetime care.`
      : "Browse the full Benaiah collection: signet rings, pearl pendants, diamond bands, hoops and cuffs, all made by hand in 18k recycled gold.",
    path: category ? `/shop?category=${category}` : "/shop",
  });
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index}>
          <Skeleton className="aspect-[4/5] w-full rounded-lg" />
          <Skeleton className="mt-3.5 h-4 w-2/3" />
          <Skeleton className="mt-2 h-3 w-1/2" />
        </div>
      ))}
    </div>
  );
}

async function ShopResults({
  params,
  signedIn,
  wishlistIds,
  gemstones,
}: {
  params: {
    q?: string;
    category?: string;
    gemstone?: string;
    sort?: string;
    page: number;
    min?: number;
    max?: number;
  };
  signedIn: boolean;
  wishlistIds: string[];
  gemstones: string[];
}) {
  const result = await listPublishedProducts(params);

  if (result.items.length === 0) {
    // Only claim a stone is unstocked when it really has no pieces; a stone we do
    // stock can still come back empty through price, category or search.
    const { gemstone } = params;
    const stoneIsStocked = gemstone
      ? gemstones.some((name) => name.toLowerCase() === gemstone.toLowerCase())
      : false;

    if (gemstone && !stoneIsStocked) {
      return <StoneEmptyState stone={gemstone} stocked={gemstones} />;
    }

    return (
      <EmptyState
        icon={<SearchX className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />}
        title="Nothing matches that search"
        description="Try a broader term, or browse the full collection — there are only a few dozen pieces, so it is easy to see everything."
        action={
          <Link href="/shop" className={buttonClass("primary", "sm")}>
            Reset filters
          </Link>
        }
      />
    );
  }

  return (
    <>
      <ProductGrid products={result.items} signedIn={signedIn} wishlistIds={wishlistIds} />
      <Pagination
        page={result.page}
        totalPages={result.totalPages}
        basePath="/shop"
        searchParams={{
          q: params.q,
          category: params.category,
          gemstone: params.gemstone,
          sort: params.sort,
          min: params.min ? String(params.min) : undefined,
          max: params.max ? String(params.max) : undefined,
        }}
      />
    </>
  );
}

export default async function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const normalized = Object.fromEntries(
    Object.entries(raw).map(([key, value]) => [
      key,
      Array.isArray(value) ? value[0] : value,
    ]),
  ) as Record<string, string | undefined>;

  const parsed = productQuerySchema.safeParse({
    q: normalized.q || undefined,
    category: normalized.category || undefined,
    gemstone: normalized.gemstone || undefined,
    sort: normalized.sort || undefined,
    page: normalized.page || undefined,
    min: normalized.min || undefined,
    max: normalized.max || undefined,
  });

  const params = parsed.success
    ? parsed.data
    : {
        page: 1 as const,
        q: undefined,
        category: undefined,
        gemstone: undefined,
        sort: undefined,
        min: undefined,
        max: undefined,
      };

  const [user, totalResult, gemstones] = await Promise.all([
    getCurrentUser(),
    listPublishedProducts({ ...params, page: 1 }),
    getGemstoneFacets(),
  ]);
  const wishlistIds = user ? await listWishlistIds(user.id) : [];

  const activeCategory = params.category as string | undefined;

  return (
    <div className="container-page py-10 lg:py-14">
      <header className="max-w-2xl">
        <p className="eyebrow">The collection</p>
        <h1 className="mt-4 text-[2.2rem] leading-[1.1] sm:text-[2.8rem]">
          {activeCategory ? CATEGORY_LABELS[activeCategory] : "Every piece, made by hand"}
        </h1>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
          {CATEGORIES.find((category) => category.value === activeCategory)?.blurb ??
            "Solid 18k gold, traceable stones, and a lifetime of care. Each piece is finished in small batches at our bench in Lilongwe."}
        </p>
      </header>

      <div className="mt-8">
        <ProductFilters
          query={params.q}
          category={activeCategory}
          gemstone={params.gemstone}
          gemstones={gemstones}
          sort={params.sort}
          min={params.min !== undefined ? String(params.min) : undefined}
          max={params.max !== undefined ? String(params.max) : undefined}
          total={totalResult.total}
        />
      </div>

      <div className="mt-8">
        <Suspense key={JSON.stringify(params)} fallback={<GridSkeleton />}>
          <ShopResults
            params={{
              q: params.q,
              category: activeCategory,
              gemstone: params.gemstone,
              sort: params.sort,
              page: params.page ?? 1,
              min: params.min,
              max: params.max,
            }}
            signedIn={Boolean(user)}
            wishlistIds={wishlistIds}
            gemstones={gemstones}
          />
        </Suspense>
      </div>
    </div>
  );
}
