"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Heart,
  History,
  LayoutDashboard,
  Package,
  Settings,
  User,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/account", label: "Overview", icon: LayoutDashboard },
  { href: "/account/orders", label: "Orders", icon: Package },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/notifications", label: "Notifications", icon: Bell, badgeKey: "unread" },
  { href: "/account/activity", label: "Activity", icon: History },
  { href: "/account/profile", label: "Profile", icon: User },
  { href: "/account/settings", label: "Settings", icon: Settings },
];

export function AccountNav({
  unread,
  role,
}: {
  unread: number;
  role: "CUSTOMER" | "ADMIN";
}) {
  const pathname = usePathname();

  return (
    <nav aria-label="Account" className="lg:sticky lg:top-28">
      <p className="eyebrow mb-3 hidden lg:block">Your account</p>
      <ul className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1 lg:flex-col lg:overflow-visible">
        {links.map((link) => {
          const active =
            link.href === "/account" ? pathname === "/account" : pathname.startsWith(link.href);
          return (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-3 py-2 text-[0.8125rem] transition-colors",
                  active
                    ? "bg-ink text-paper"
                    : "text-muted hover:bg-ink/[0.04] hover:text-ink",
                )}
              >
                <link.icon className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span className="whitespace-nowrap">{link.label}</span>
                {link.badgeKey === "unread" && unread > 0 ? (
                  <span
                    className={cn(
                      "ml-auto hidden min-w-4 rounded-full px-1 text-center text-[0.6rem] leading-4 lg:block",
                      active ? "bg-paper text-ink" : "bg-gold text-white",
                    )}
                  >
                    {unread}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
        {role === "ADMIN" ? (
          <li className="shrink-0 border-t border-line pt-1 lg:mt-2">
            <Link
              href="/admin"
              className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[0.8125rem] text-gold transition-colors hover:bg-gold-soft/50"
            >
              <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span className="whitespace-nowrap">Atelier admin</span>
            </Link>
          </li>
        ) : null}
      </ul>
    </nav>
  );
}
