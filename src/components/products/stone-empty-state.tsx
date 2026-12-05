import Link from "next/link";
import { Gem } from "lucide-react";
import { EmptyState } from "@/components/ui/surface";
import { buttonClass } from "@/components/ui/button";
import { gemstoneShopHref } from "@/content/gemstones";

/** A stone we do not stock yet: point the visitor at what we do have, or a commission. */
export function StoneEmptyState({ stone, stocked }: { stone: string; stocked: string[] }) {
  return (
    <EmptyState
      icon={<Gem className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />}
      title={`No ${stone} pieces in the collection`}
      description={`We set ${stone} to order rather than keep it in stock — tell us the occasion and we will source a stone for you.`}
      action={
        <div className="flex flex-col items-center gap-4">
          <Link href="/bespoke" className={buttonClass("primary", "sm")}>
            Commission a {stone} piece
          </Link>
          {stocked.length > 0 ? (
            <div className="flex max-w-md flex-col items-center gap-2">
              <p className="text-2xs uppercase tracking-label text-muted">In the collection now</p>
              <div className="flex flex-wrap justify-center gap-2">
                {stocked.map((name) => (
                  <Link
                    key={name}
                    href={gemstoneShopHref(name)}
                    className="rounded-full border border-line px-3 py-1 text-xs text-muted transition-colors hover:border-ink/30 hover:text-ink"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      }
    />
  );
}
