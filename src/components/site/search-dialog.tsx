"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if (event.key === "/" && !typing) {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const timeout = setTimeout(() => inputRef.current?.focus(), 30);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(timeout);
      document.body.style.overflow = "";
    };
  }, [open]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const value = query.trim();
    setOpen(false);
    router.push(value ? `/shop?q=${encodeURIComponent(value)}` : "/shop");
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the collection"
        className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink transition-colors hover:bg-ink/[0.05]"
      >
        <Search className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.6} aria-hidden="true" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[14vh]">
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/25 backdrop-blur-[3px] animate-fade-in"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search Benaiah"
            className="relative w-full max-w-xl animate-scale-in rounded-xl border border-line bg-surface shadow-lift"
          >
            <form onSubmit={submit} className="flex items-center gap-3 px-4">
              <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.6} aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search rings, pearls, signets…"
                aria-label="Search products"
                className="h-14 w-full bg-transparent text-[0.95rem] text-ink placeholder:text-muted/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="rounded p-1 text-muted transition-colors hover:text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </form>
            <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-2xs uppercase tracking-label text-muted">
              <span>Press enter to search</span>
              <span>Esc to close</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
