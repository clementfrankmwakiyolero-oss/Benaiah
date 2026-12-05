"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Gem,
  LayoutDashboard,
  Package,
  ScrollText,
  Sparkles,
  Users,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Gem },
  { href: "/admin/orders", label: "Orders", icon: Package },
  { href: "/admin/commissions", label: "Commissions", icon: Sparkles },
  { href: "/admin/users", label: "Customers", icon: Users },
  { href: "/admin/audit", label: "Audit log", icon: ScrollText },
];

export function AdminNav({ openOrders }: { openOrders: number }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Atelier admin" className="lg:sticky lg:top-24">
      <div className="mb-3 flex items-center justify-between lg:mb-4">
        <p className="eyebrow">Atelier admin</p>
        <Link
          href="/"
          className="hidden items-center gap-1 text-2xs uppercase tracking-label text-muted transition-colors hover:text-ink lg:inline-flex"
        >
          View site
          <ExternalLink className="h-3 w-3" strokeWidth={1.7} aria-hidden="true" />
        </Link>
      </div>
      <ul className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 lg:flex-col lg:overflow-visible">
        {links.map((link) => {
          const active =
            link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
          return (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-3 py-2 text-[0.8125rem] transition-colors",
                  active ? "bg-ink text-paper" : "text-muted hover:bg-ink/[0.04] hover:text-ink",
                )}
              >
                <link.icon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span className="whitespace-nowrap">{link.label}</span>
                {link.href === "/admin/orders" && openOrders > 0 ? (
                  <span
                    className={cn(
                      "ml-auto hidden min-w-4 rounded-full px-1 text-center text-[0.6rem] leading-4 lg:block",
                      active ? "bg-paper text-ink" : "bg-gold text-white",
                    )}
                  >
                    {openOrders}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
