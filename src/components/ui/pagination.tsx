import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pagination({
  page,
  totalPages,
  basePath,
  searchParams = {},
}: {
  page: number;
  totalPages: number;
  basePath: string;
  searchParams?: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;

  function hrefFor(target: number) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams)) {
      if (value && key !== "page") params.set(key, value);
    }
    if (target > 1) params.set("page", String(target));
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  }

  const pages: (number | "gap")[] = [];
  const window = 1;
  for (let index = 1; index <= totalPages; index += 1) {
    if (index === 1 || index === totalPages || Math.abs(index - page) <= window) {
      pages.push(index);
    } else if (pages[pages.length - 1] !== "gap") {
      pages.push("gap");
    }
  }

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1.5 pt-10">
      {page > 1 ? (
        <Link
          href={hrefFor(page - 1)}
          rel="prev"
          aria-label="Previous page"
          className="inline-flex h-9 items-center gap-1 rounded-md border border-line px-2.5 text-xs text-ink transition-colors hover:border-ink/30"
        >
          <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          Prev
        </Link>
      ) : (
        <span className="inline-flex h-9 items-center gap-1 rounded-md border border-line px-2.5 text-xs text-muted/50">
          <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          Prev
        </span>
      )}

      {pages.map((entry, index) =>
        entry === "gap" ? (
          <span key={`gap-${index}`} className="px-1.5 text-xs text-muted" aria-hidden="true">
            …
          </span>
        ) : (
          <Link
            key={entry}
            href={hrefFor(entry)}
            aria-current={entry === page ? "page" : undefined}
            className={cn(
              "inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-2 text-xs tabular-nums transition-colors",
              entry === page
                ? "border-ink bg-ink text-paper"
                : "border-line text-ink hover:border-ink/30",
            )}
          >
            {entry}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link
          href={hrefFor(page + 1)}
          rel="next"
          aria-label="Next page"
          className="inline-flex h-9 items-center gap-1 rounded-md border border-line px-2.5 text-xs text-ink transition-colors hover:border-ink/30"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        </Link>
      ) : (
        <span className="inline-flex h-9 items-center gap-1 rounded-md border border-line px-2.5 text-xs text-muted/50">
          Next
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}
