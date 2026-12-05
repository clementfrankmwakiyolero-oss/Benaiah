import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { findGemstone } from "@/content/gemstones";
import { getGemstoneFacets, listPublishedProducts } from "@/server/products";
import { getCurrentUser } from "@/lib/auth";
import { listWishlistIds } from "@/server/wishlist";
import { ProductGrid } from "@/components/products/product-card";
import { StoneEmptyState } from "@/components/products/stone-empty-state";
import { buttonClass } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/surface";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

type Params = Promise<{ stone: string }>;

/**
 * Deliberately dynamic, not cached.
 *
 * The page renders per-visitor state (the signed-in flag and the visitor's
 * wishlist ids) alongside the stone's pieces, so a shared cached page would
 * serve one person's wishlist state to everyone and could not be revalidated
 * into something correct. Caching the catalogue part alone would need the
 * header and wishlist moved out of the page and fetched client-side, which is a
 * bigger change than the traffic on these guide pages justifies. The root
 * layout also reads the session cookie, so `generateStaticParams` would not
 * have produced prerendered pages anyway.
 */

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { stone } = await params;
  const profile = findGemstone(stone);
  if (!profile) {
    return buildMetadata({ title: "Stone not found", path: "/gemstone-guide", noIndex: true });
  }

  return buildMetadata({
    title: `${profile.stone} jewellery`,
    description: `${profile.stone}: ${profile.meaning.toLowerCase()}. Given for ${profile.occasions.join(" and ")}, and set by hand into 18k gold at the Benaiah atelier in Lilongwe, Malawi.`,
    path: `/gemstones/${profile.slug}`,
    keywords: [profile.stone, `${profile.stone} jewellery`, ...profile.occasions],
  });
}

export default async function GemstonePage({ params }: { params: Params }) {
  const { stone } = await params;
  const profile = findGemstone(stone);
  if (!profile) notFound();

  const pieces = await listPublishedProducts({ gemstones: profile.catalogNames, pageSize: 24 });
  // Facets are only needed to suggest stones we do stock, so skip the query otherwise.
  const stocked = pieces.items.length === 0 ? await getGemstoneFacets() : [];
  const user = await getCurrentUser();
  const wishlistIds = user ? await listWishlistIds(user.id) : [];

  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-page py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            <Link href="/gemstone-guide" className="transition-colors hover:text-ink">
              Gemstone guide
            </Link>
            <ChevronRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            <span aria-current="page" className="text-ink">
              {profile.stone}
            </span>
          </nav>

          <div className="mt-8 max-w-2xl">
            <span
              className="block h-1 w-14 rounded-full"
              style={{ backgroundColor: profile.accent }}
              aria-hidden="true"
            />
            <p className="eyebrow mt-5">Gemstone</p>
            <h1 className="mt-3 text-[2.3rem] leading-[1.08] sm:text-[2.9rem]">{profile.stone}</h1>
            <p className="mt-4 text-[0.97rem] leading-[1.8] text-muted">
              {profile.meaning}. Set by hand into 18k recycled gold at the bench in Lilongwe.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {profile.occasions.map((occasion) => (
                <li
                  key={occasion}
                  className="rounded-full border border-line px-3 py-1 text-xs capitalize text-muted"
                >
                  {occasion}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-page py-14 lg:py-16">
        <SectionHeading
          eyebrow="In the collection"
          title={`Pieces with ${profile.stone}`}
          action={
            <Link href="/shop" className={buttonClass("ghost", "sm")}>
              All pieces
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-9">
          {pieces.items.length > 0 ? (
            <ProductGrid products={pieces.items} signedIn={Boolean(user)} wishlistIds={wishlistIds} />
          ) : (
            <StoneEmptyState stone={profile.stone} stocked={stocked} />
          )}
        </div>
      </section>

      <section className="container-page pb-16 lg:pb-20">
        <div className="rounded-xl border border-line bg-surface px-6 py-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow">Made around your stone</p>
              <h2 className="mt-3 max-w-lg text-2xl leading-snug">
                Choosing a {profile.stone.toLowerCase()} piece
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Bring us the occasion and any stone you already own — we will talk through cut,
                colour and setting before anything is quoted.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Link href="/bespoke" className={buttonClass("primary", "md")}>
                Start a commission
              </Link>
              <Link href="/gemstone-guide" className={buttonClass("ghost", "md")}>
                Gemstone guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Gemstone guide", path: "/gemstone-guide" },
              { name: profile.stone, path: `/gemstones/${profile.slug}` },
            ]),
          ),
        }}
      />
    </>
  );
}
