import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/lib/constants";
import { WishlistButton } from "@/components/products/wishlist-button";
import type { ProductListItem } from "@/server/products";

export function ProductCard({
  product,
  priority = false,
  signedIn = false,
  wishlisted = false,
  showWishlist = false,
}: {
  product: ProductListItem;
  priority?: boolean;
  signedIn?: boolean;
  wishlisted?: boolean;
  showWishlist?: boolean;
}) {
  const image = product.images[0];
  const outOfStock = product.stock <= 0;

  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-surface">
        <Link href={`/shop/${product.slug}`} className="absolute inset-0" aria-label={`${product.name} — ${formatPrice(product.priceCents, product.currency)}`}>
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              priority={priority}
              className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-muted">No image</div>
          )}
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.featured ? (
            <span className="rounded-full bg-surface/90 px-2.5 py-1 text-2xs uppercase tracking-label text-ink backdrop-blur">
              Signature
            </span>
          ) : null}
          {outOfStock ? (
            <span className="rounded-full bg-ink/85 px-2.5 py-1 text-2xs uppercase tracking-label text-paper backdrop-blur">
              Sold out
            </span>
          ) : null}
        </div>

        {showWishlist && image ? (
          <div className="absolute right-2.5 top-2.5">
            <WishlistButton
              productId={product.id}
              initial={wishlisted}
              signedIn={signedIn}
              productName={product.name}
            />
          </div>
        ) : null}
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link href={`/shop/${product.slug}`} className="block truncate text-[0.9rem] font-medium text-ink">
            {product.name}
          </Link>
          <p className="mt-0.5 truncate text-xs text-muted">
            {product.material} · {CATEGORY_LABELS[product.category] ?? product.category}
          </p>
        </div>
        <p className="shrink-0 text-[0.85rem] tabular-nums text-ink">
          {formatPrice(product.priceCents, product.currency)}
        </p>
      </div>
    </article>
  );
}

export function ProductGrid({
  products,
  signedIn = false,
  wishlistIds = [],
}: {
  products: ProductListItem[];
  signedIn?: boolean;
  wishlistIds?: string[];
}) {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={index < 3}
          signedIn={signedIn}
          wishlisted={wishlistIds.includes(product.id)}
          showWishlist
        />
      ))}
    </div>
  );
}
