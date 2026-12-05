import Link from "next/link";
import { ArrowRight, ShoppingBag, Sparkles } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { readCart, cartCount } from "@/lib/cart";
import { prisma } from "@/lib/prisma";
import { Wordmark } from "@/components/site/wordmark";
import { SearchDialog } from "@/components/site/search-dialog";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { UserMenu } from "@/components/site/user-menu";
import { MobileNav } from "@/components/site/mobile-nav";
import { PrimaryNav } from "@/components/site/primary-nav";

const nav = [
  { href: "/shop", label: "Collections" },
  { href: "/services", label: "Services" },
  { href: "/atelier", label: "About us" },
  { href: "/gemstone-guide", label: "Gemstone guide" },
  { href: "/contact", label: "Contact" },
];

export async function SiteHeader() {
  const [user, cart] = await Promise.all([getCurrentUser(), readCart()]);
  const count = cartCount(cart);
  const unread = user
    ? await prisma.notification.count({ where: { userId: user.id, readAt: null } })
    : 0;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
      <div className="bg-ink text-paper">
        <div className="container-page flex h-8 items-center justify-between gap-3 text-[0.62rem] uppercase tracking-label">
          <p className="hidden truncate sm:block">
            Complimentary insured delivery
            <span aria-hidden="true" className="px-2 text-gold">·</span>
            Lifetime care &amp; resizing
            <span aria-hidden="true" className="hidden px-2 text-gold md:inline">·</span>
            <span className="hidden md:inline">Made in Lilongwe, Malawi</span>
          </p>
          <p className="truncate sm:hidden">Made in Lilongwe, Malawi</p>
          <Link
            href="/ai-stylist"
            className="inline-flex shrink-0 items-center gap-1.5 text-gold transition-colors hover:text-paper"
          >
            <Sparkles className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            AI jewellery stylist
            <ArrowRight className="h-2.5 w-2.5" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="container-page grid h-[var(--header-height)] grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex items-center gap-1 lg:hidden">
          <MobileNav signedIn={Boolean(user)} />
        </div>

        <PrimaryNav items={nav} />

        <div className="justify-self-center">
          <Wordmark />
        </div>

        <div className="flex items-center justify-end gap-0.5">
          <SearchDialog />
          <ThemeToggle />
          {user ? (
            <UserMenu
              name={user.name}
              email={user.email}
              role={user.role}
              unread={unread}
            />
          ) : (
            <Link
              href="/sign-in"
              className="ml-1 hidden rounded-md px-3 py-2 text-[0.8rem] font-medium text-ink transition-colors hover:bg-ink/[0.05] sm:inline-flex"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/cart"
            aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-ink transition-colors hover:bg-ink/[0.05]"
          >
            <ShoppingBag className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.6} aria-hidden="true" />
            {count > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.6rem] font-semibold text-white">
                {count}
              </span>
            ) : null}
          </Link>
        </div>
      </div>
    </header>
  );
}
