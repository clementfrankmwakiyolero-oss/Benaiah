"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, Check, ShoppingBag } from "lucide-react";
import { addToCartAction } from "@/server/actions/cart";
import { Button } from "@/components/ui/button";

export function AddToCart({
  productId,
  stock,
  size = "lg",
  showQuantity = true,
}: {
  productId: string;
  stock: number;
  size?: "md" | "lg";
  showQuantity?: boolean;
}) {
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const soldOut = stock <= 0;
  const max = Math.min(stock, 10);

  function add() {
    startTransition(async () => {
      const result = await addToCartAction(productId, quantity);
      setFeedback(result);
      if (result.ok) router.refresh();
    });
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        {showQuantity && !soldOut ? (
          <div className="inline-flex h-12 items-center justify-between rounded-md border border-line px-1 sm:w-32">
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="flex h-10 w-10 items-center justify-center rounded text-ink transition-colors hover:bg-ink/[0.05] disabled:opacity-30"
            >
              <Minus className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
            <span aria-live="polite" className="min-w-6 text-center text-sm tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((value) => Math.min(max, value + 1))}
              disabled={quantity >= max}
              aria-label="Increase quantity"
              className="flex h-10 w-10 items-center justify-center rounded text-ink transition-colors hover:bg-ink/[0.05] disabled:opacity-30"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <Button
          onClick={add}
          loading={pending}
          size={size}
          disabled={soldOut}
          className="flex-1"
        >
          {soldOut ? (
            "Currently sold out"
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              Add to bag
            </>
          )}
        </Button>
      </div>

      {soldOut ? (
        <p className="text-xs leading-relaxed text-muted">
          This piece is made to order —{" "}
          <a href="/contact" className="text-ink underline decoration-line underline-offset-4">
            enquire about the next release
          </a>
          .
        </p>
      ) : null}

      <div aria-live="polite" className="min-h-5">
        {feedback ? (
          <p
            className={`flex items-center gap-1.5 text-xs ${feedback.ok ? "text-success" : "text-danger"}`}
          >
            {feedback.ok ? <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> : null}
            {feedback.message}
            {feedback.ok ? (
              <button
                type="button"
                onClick={() => router.push("/cart")}
                className="ml-1 underline decoration-line underline-offset-4 hover:text-ink"
              >
                View bag
              </button>
            ) : null}
          </p>
        ) : null}
      </div>
    </div>
  );
}
