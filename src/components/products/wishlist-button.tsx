"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { toggleWishlistAction } from "@/server/actions/wishlist";

export function WishlistButton({
  productId,
  initial,
  signedIn,
  productName,
  variant = "icon",
}: {
  productId: string;
  initial: boolean;
  signedIn: boolean;
  productName: string;
  variant?: "icon" | "full";
}) {
  const [saved, setSaved] = useState(initial);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();

  function onClick() {
    if (!signedIn) {
      router.push(`/sign-in?next=${encodeURIComponent(pathname)}`);
      return;
    }
    const next = !saved;
    setSaved(next);
    setMessage(next ? "Saved" : "Removed");
    window.setTimeout(() => setMessage(null), 2000);

    startTransition(async () => {
      try {
        const result = await toggleWishlistAction(productId);
        setSaved(result.added);
        router.refresh();
      } catch {
        setSaved(!next);
        setMessage("Could not save");
      }
    });
  }

  const label = saved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`;

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        aria-pressed={saved}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-ink/20 px-5 text-sm text-ink transition-colors hover:border-ink/45 disabled:opacity-60"
      >
        <Heart
          className={`h-4 w-4 ${saved ? "fill-gold text-gold" : ""}`}
          strokeWidth={1.6}
          aria-hidden="true"
        />
        {saved ? "Saved to wishlist" : "Save to wishlist"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={pending}
      aria-pressed={saved}
      aria-label={label}
      title={message ?? label}
      className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-ink shadow-sm backdrop-blur transition-colors hover:bg-surface"
    >
      <Heart
        className={`h-3.5 w-3.5 transition-colors ${saved ? "fill-gold text-gold" : ""}`}
        strokeWidth={1.7}
        aria-hidden="true"
      />
    </button>
  );
}
