import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { listWishlist } from "@/server/wishlist";
import { ProductCard } from "@/components/products/product-card";
import { EmptyState } from "@/components/ui/surface";
import { buttonClass } from "@/components/ui/button";

export const metadata: Metadata = { title: "Wishlist" };

export default async function WishlistPage() {
  const user = await requireUser();
  const items = await listWishlist(user.id);

  return (
    <div className="space-y-6">
      <header>
        <p className="eyebrow">Wishlist</p>
        <h1 className="mt-3 text-[1.9rem] leading-tight">Saved pieces</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Keep an eye on something, or send the link to someone who might need a hint.
        </p>
      </header>

      {items.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />}
          title="Nothing saved yet"
          description="Tap the heart on any piece in the collection and it will wait for you here."
          action={
            <Link href="/shop" className={buttonClass("primary", "sm")}>
              Browse the collection
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <ProductCard
              key={item.id}
              product={item.product}
              signedIn
              wishlisted
              showWishlist
            />
          ))}
        </div>
      )}
    </div>
  );
}
