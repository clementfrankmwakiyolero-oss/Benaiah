"use client";

import { useRef } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { CATEGORIES, SORT_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function ProductFilters({
  query,
  category,
  gemstone,
  sort,
  min,
  max,
  total,
  gemstones = [],
}: {
  query?: string;
  category?: string;
  gemstone?: string;
  sort?: string;
  min?: string;
  max?: string;
  total: number;
  gemstones?: string[];
}) {
  const formRef = useRef<HTMLFormElement>(null);
  // Resolve the requested stone to the catalogue's own spelling so a differently
  // cased URL selects the existing option instead of adding a duplicate.
  const matchedStone = gemstone
    ? gemstones.find((name) => name.toLowerCase() === gemstone.toLowerCase())
    : undefined;
  // A stone linked from the guide may not be in stock; keep it selectable so the
  // filter reflects the address rather than silently showing "All stones".
  const unknownStone = gemstone && !matchedStone ? gemstone : undefined;
  const stoneParam = matchedStone ?? gemstone;
  const hasFilters = Boolean(
    query || category || gemstone || min || max || (sort && sort !== "featured"),
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          <Link
            href="/shop"
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-xs transition-colors",
              !category
                ? "border-ink bg-ink text-paper"
                : "border-line text-muted hover:border-ink/30 hover:text-ink",
            )}
          >
            All pieces
          </Link>
          {CATEGORIES.map((item) => {
            const params = new URLSearchParams();
            if (item.value !== category) params.set("category", item.value);
            if (query) params.set("q", query);
            if (stoneParam) params.set("gemstone", stoneParam);
            if (sort && sort !== "featured") params.set("sort", sort);
            if (min) params.set("min", min);
            if (max) params.set("max", max);
            const search = params.toString();
            const href = search ? `/shop?${search}` : "/shop";
            return (
              <Link
                key={item.value}
                href={href}
                aria-current={category === item.value ? "page" : undefined}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-xs transition-colors",
                  category === item.value
                    ? "border-ink bg-ink text-paper"
                    : "border-line text-muted hover:border-ink/30 hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <form ref={formRef} action="/shop" method="get" className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search the collection"
              aria-label="Search the collection"
              className="h-10 w-full rounded-md border border-line bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-muted/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 sm:w-56"
            />
          </div>

          {category ? <input type="hidden" name="category" value={category} /> : null}

          {gemstones.length > 0 ? (
            <>
              <label htmlFor="gemstone" className="sr-only">
                Gemstone
              </label>
              <select
                id="gemstone"
                name="gemstone"
                defaultValue={matchedStone ?? unknownStone ?? ""}
                onChange={() => formRef.current?.requestSubmit()}
                className="h-10 rounded-md border border-line bg-surface px-3 pr-8 text-sm text-ink focus:border-gold focus:outline-none"
              >
                <option value="">All stones</option>
                {unknownStone ? <option value={unknownStone}>{unknownStone}</option> : null}
                {gemstones.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </>
          ) : null}

          <div className="flex items-center gap-2">
            <label htmlFor="min-price" className="sr-only">
              Minimum price
            </label>
            <input
              id="min-price"
              name="min"
              type="number"
              min={0}
              defaultValue={min}
              placeholder="Min $"
              className="h-10 w-24 rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted/70 focus:border-gold focus:outline-none"
            />
            <span aria-hidden="true" className="text-muted">
              –
            </span>
            <label htmlFor="max-price" className="sr-only">
              Maximum price
            </label>
            <input
              id="max-price"
              name="max"
              type="number"
              min={0}
              defaultValue={max}
              placeholder="Max $"
              className="h-10 w-24 rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted/70 focus:border-gold focus:outline-none"
            />
          </div>

          <label htmlFor="sort" className="sr-only">
            Sort by
          </label>
          <select
            id="sort"
            name="sort"
            defaultValue={sort ?? "featured"}
            onChange={() => formRef.current?.requestSubmit()}
            className="h-10 rounded-md border border-line bg-surface px-3 pr-8 text-sm text-ink focus:border-gold focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="h-10 rounded-md bg-ink px-4 text-sm text-paper transition-colors hover:bg-ink/85"
          >
            Apply
          </button>

          {hasFilters ? (
            <Link
              href="/shop"
              className="inline-flex h-10 items-center gap-1 rounded-md px-2 text-xs text-muted transition-colors hover:text-ink"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              Clear
            </Link>
          ) : null}
        </form>
      </div>

      <p className="text-xs text-muted" aria-live="polite">
        {total === 0
          ? "No pieces match those filters"
          : `${total} ${total === 1 ? "piece" : "pieces"}${query ? ` for “${query}”` : ""}`}
      </p>
    </div>
  );
}
