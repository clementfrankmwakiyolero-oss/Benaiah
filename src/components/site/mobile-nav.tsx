"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { Wordmark } from "@/components/site/wordmark";
import { CATEGORIES } from "@/lib/constants";
import { BUSINESS, WHATSAPP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const primary = [
  { href: "/shop", label: "Collections" },
  { href: "/services", label: "Services" },
  { href: "/atelier", label: "About us" },
  { href: "/gemstone-guide", label: "Gemstone guide" },
  { href: "/ai-stylist", label: "AI jewellery stylist" },
  { href: "/bespoke", label: "Bespoke commissions" },
  { href: "/pricing", label: "Pricing & care" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav({ signedIn }: { signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a, button")?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ).filter((element) => element.offsetParent !== null);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink transition-colors hover:bg-ink/[0.05] lg:hidden"
      >
        <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
      </button>

      {open ? (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="absolute inset-0 animate-fade-in bg-ink/25 backdrop-blur-[2px]"
          />
          <div
            id="mobile-navigation"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm animate-fade-in flex-col overflow-y-auto border-r border-line bg-paper p-5 shadow-lift"
          >
            <div className="flex items-center justify-between">
              <Wordmark size="sm" />
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="rounded-md p-2 text-ink transition-colors hover:bg-ink/[0.05]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-8 flex-1">
              <ul className="space-y-1">
                {primary.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-md px-2 py-2.5 font-display text-lg transition-colors hover:bg-ink/[0.04]",
                          active ? "text-ink" : "text-ink/90",
                        )}
                      >
                        {item.label}
                        {item.href === "/ai-stylist" ? (
                          <Sparkles className="h-4 w-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  );
                })}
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
              {WHATSAPP_URL ? (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 rounded-md border border-line px-4 py-3 text-sm text-ink"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" strokeWidth={1.7} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              ) : null}
              <p className="mt-5 text-xs leading-relaxed text-muted">
                {BUSINESS.address.line1}, {BUSINESS.address.city}
                <br /> {BUSINESS.hours[0]}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
