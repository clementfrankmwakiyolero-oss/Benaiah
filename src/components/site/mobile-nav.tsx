"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { Wordmark } from "@/components/site/wordmark";
import { CATEGORIES } from "@/lib/constants";

const primary = [
  { href: "/shop", label: "Shop all" },
  { href: "/atelier", label: "The atelier" },
  { href: "/bespoke", label: "Bespoke" },
  { href: "/pricing", label: "Commissions & pricing" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav({ signedIn }: { signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink transition-colors hover:bg-ink/[0.05] lg:hidden"
      >
        <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/25 backdrop-blur-[2px] animate-fade-in"
          />
          <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto border-r border-line bg-paper p-5 shadow-lift animate-fade-in">
            <div className="flex items-center justify-between">
              <Wordmark size="sm" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="rounded-md p-2 text-ink transition-colors hover:bg-ink/[0.05]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-8 flex-1">
              <ul className="space-y-1">
                {primary.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between rounded-md px-2 py-3 font-display text-xl text-ink transition-colors hover:bg-ink/[0.04]"
                    >
                      {item.label}
                      <ArrowRight className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-8 px-2 text-2xs uppercase tracking-label text-muted">Collections</p>
              <ul className="mt-2 space-y-1">
                {CATEGORIES.map((category) => (
                  <li key={category.value}>
                    <Link
                      href={`/shop?category=${category.value}`}
                      className="block rounded-md px-2 py-2 text-sm text-muted transition-colors hover:bg-ink/[0.04] hover:text-ink"
                    >
                      {category.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 border-t border-line pt-5">
              {signedIn ? (
                <Link
                  href="/account"
                  className="flex items-center justify-between rounded-md bg-ink px-4 py-3 text-sm text-paper"
                >
                  Your account
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              ) : (
                <div className="flex gap-2">
                  <Link
                    href="/sign-in"
                    className="flex-1 rounded-md border border-line px-4 py-3 text-center text-sm text-ink"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/sign-up"
                    className="flex-1 rounded-md bg-ink px-4 py-3 text-center text-sm text-paper"
                  >
                    Create account
                  </Link>
                </div>
              )}
              <p className="mt-5 text-xs leading-relaxed text-muted">
                14 Linen Lane, London
                <br />
                Mon–Fri, 10am–6pm
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
