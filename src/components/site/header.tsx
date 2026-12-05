import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { readCart, cartCount } from "@/lib/cart";
import { prisma } from "@/lib/prisma";
import { Wordmark } from "@/components/site/wordmark";
import { SearchDialog } from "@/components/site/search-dialog";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { UserMenu } from "@/components/site/user-menu";
import { MobileNav } from "@/components/site/mobile-nav";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/atelier", label: "Atelier" },
  { href: "/bespoke", label: "Bespoke" },
  { href: "/journal", label: "Journal" },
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
        <div className="container-page flex h-8 items-center justify-center gap-3 text-[0.65rem] uppercase tracking-label">
          <span>Complimentary insured delivery</span>
          <span aria-hidden="true" className="text-gold">·</span>
          <span className="hidden sm:inline">Lifetime care &amp; resizing</span>
          <span aria-hidden="true" className="hidden text-gold sm:inline">·</span>
          <span className="hidden md:inline">Made by hand in London</span>
        </div>
      </div>

      <div className="container-page grid h-[var(--header-height)] grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex items-center gap-1 lg:hidden">
          <MobileNav signedIn={Boolean(user)} />
        </div>

        <nav aria-label="Primary" className="hidden lg:flex lg:items-center lg:gap-7">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-2xs font-medium uppercase tracking-label text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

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
