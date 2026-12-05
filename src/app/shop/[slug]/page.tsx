import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, PackageCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { getFeaturedProducts, getProductBySlug, getPublishedSlugs, getRelatedProducts } from "@/server/products";
import { getCurrentUser } from "@/lib/auth";
import { listWishlistIds } from "@/server/wishlist";
import { AddToCart } from "@/components/products/add-to-cart";
import { WishlistButton } from "@/components/products/wishlist-button";
import { ProductCard } from "@/components/products/product-card";
import { Badge } from "@/components/ui/surface";
import { CATEGORY_LABELS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { breadcrumbJsonLd, buildMetadata, productJsonLd } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return buildMetadata({ title: "Piece not found", path: "/shop", noIndex: true });
  }
  return buildMetadata({
    title: product.name,
    description: product.summary,
    path: `/shop/${product.slug}`,
    image: product.images[0],
    keywords: [product.name, product.material, product.category.toLowerCase(), "18k gold jewellery"],
  });
}

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs().catch(() => []);
  return slugs.map((entry) => ({ slug: entry.slug }));
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [related, user, featured] = await Promise.all([
    getRelatedProducts(product.category, product.id),
    getCurrentUser(),
    getFeaturedProducts(4),
  ]);
  const wishlistIds = user ? await listWishlistIds(user.id) : [];
  const alternatives = related.length > 0 ? related : featured.filter((item) => item.id !== product.id).slice(0, 3);

  const heroImage = product.images[0];
  const secondaryImages = product.images.slice(1);

  return (
    <div className="container-page py-6 lg:py-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
        <Link href="/" className="transition-colors hover:text-ink">Home</Link>
        <ChevronRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
        <Link href="/shop" className="transition-colors hover:text-ink">Collection</Link>
        <ChevronRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
        <Link
          href={`/shop?category=${product.category}`}
          className="transition-colors hover:text-ink"
        >
          {CATEGORY_LABELS[product.category]}
        </Link>
        <ChevronRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
        <span aria-current="page" className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="space-y-3">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-surface">
            {heroImage ? (
              <Image
                src={heroImage}
                alt={product.name}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted">
                Image coming soon
              </div>
            )}
            {product.stock > 0 && product.stock <= 2 ? (
              <div className="absolute left-3 top-3">
                <Badge tone="gold">Only {product.stock} left</Badge>
              </div>
            ) : null}
          </div>
          {secondaryImages.length > 0 ? (
            <div className="grid grid-cols-3 gap-3">
              {secondaryImages.map((image, index) => (
                <div key={image} className="relative aspect-square overflow-hidden rounded-lg border border-line">
                  <Image
                    src={image}
                    alt={`${product.name} detail ${index + 1}`}
                    fill
                    sizes="15vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{CATEGORY_LABELS[product.category]}</p>
          <h1 className="mt-3 text-[2rem] leading-[1.1] sm:text-[2.5rem]">{product.name}</h1>
          <p className="mt-3 text-xl tabular-nums text-ink">
            {formatPrice(product.priceCents, product.currency)}
          </p>
          <p className="mt-5 text-[0.925rem] leading-[1.75] text-muted">{product.summary}</p>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${product.stock > 0 ? "bg-success" : "bg-danger"}`}
                aria-hidden="true"
              />
              {product.stock > 0 ? `In stock · ready in 2–3 days` : "Made to order · 4–6 weeks"}
            </span>
            <span aria-hidden="true">·</span>
            <span>Complimentary insured delivery</span>
          </div>

          <div className="mt-7">
            <AddToCart productId={product.id} stock={product.stock} />
          </div>

          <div className="mt-3">
            <WishlistButton
              productId={product.id}
              initial={wishlistIds.includes(product.id)}
              signedIn={Boolean(user)}
              productName={product.name}
              variant="full"
            />
          </div>

          <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
            {[
              { label: "Material", value: product.material },
              ...(product.gemstone ? [{ label: "Stone", value: product.gemstone }] : []),
              { label: "Making", value: "Hand-finished in Lilongwe" },
              { label: "Reference", value: product.slug },
            ].map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="text-xs uppercase tracking-label text-muted">{row.label}</dt>
                <dd className="text-right text-[0.8125rem] text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>

          {product.details.length > 0 ? (
            <details className="group mt-6 border-b border-line pb-4" open>
              <summary className="cursor-pointer list-none text-sm font-medium text-ink">
                <span className="flex items-center justify-between">
                  Details
                  <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </summary>
              <ul className="mt-3 space-y-2 pl-1 text-[0.85rem] leading-relaxed text-muted">
                {product.details.map((detail) => (
                  <li key={detail} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {detail}
                  </li>
                ))}
              </ul>
            </details>
          ) : null}

          <details className="group border-b border-line pb-4 pt-4">
            <summary className="cursor-pointer list-none text-sm font-medium text-ink">
              <span className="flex items-center justify-between">
                Care &amp; delivery
                <ChevronRight className="h-4 w-4 transition-transform group-open:rotate-90" strokeWidth={1.6} aria-hidden="true" />
              </span>
            </summary>
            <div className="mt-3 space-y-3 text-[0.85rem] leading-relaxed text-muted">
              <p className="flex gap-2.5">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                Sent fully insured with signature on delivery. Complimentary worldwide.
              </p>
              <p className="flex gap-2.5">
                <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                Thirty-day returns on unworn pieces; bespoke commissions are final.
              </p>
              <p className="flex gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                Lifetime cleaning, polishing and one complimentary resize.
              </p>
              <p className="flex gap-2.5">
                <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
                Arrives in a linen pouch and recycled board box — no plastic.
              </p>
            </div>
          </details>

          <p className="mt-6 text-xs leading-relaxed text-muted">
            Questions about sizing or stones?{" "}
            <Link href="/contact" className="text-ink underline decoration-line underline-offset-4 hover:decoration-gold">
              Speak to the atelier
            </Link>
            .
          </p>
        </div>
      </div>

      <section className="mt-16 border-t border-line pt-12" aria-labelledby="related-heading">
        <h2 id="related-heading" className="text-2xl">You may also like</h2>
        <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-3">
          {alternatives.slice(0, 3).map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              signedIn={Boolean(user)}
              wishlisted={wishlistIds.includes(item.id)}
              showWishlist
            />
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            productJsonLd(product),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Collection", path: "/shop" },
              { name: CATEGORY_LABELS[product.category] ?? "Pieces", path: `/shop?category=${product.category}` },
              { name: product.name, path: `/shop/${product.slug}` },
            ]),
          ]),
        }}
      />
    </div>
  );
}
