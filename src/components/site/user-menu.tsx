"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LayoutDashboard, LogOut, Package, Settings, User, Heart } from "lucide-react";
import { signOutAction } from "@/server/actions/auth";
import { initials } from "@/lib/utils";

export function UserMenu({
  name,
  email,
  role,
  unread,
}: {
  name: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
  unread: number;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const links = [
    { href: "/account", label: "Dashboard", icon: LayoutDashboard },
    { href: "/account/orders", label: "Orders", icon: Package },
    { href: "/account/wishlist", label: "Wishlist", icon: Heart },
    { href: "/account/profile", label: "Profile", icon: User },
    { href: "/account/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="relative inline-flex h-9 items-center gap-2 rounded-md pl-1 pr-2 text-ink transition-colors hover:bg-ink/[0.05]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-[0.6rem] font-medium tracking-wide text-paper">
          {initials(name)}
        </span>
        <span className="hidden text-[0.8rem] font-medium sm:block">{name.split(" ")[0]}</span>
        {unread > 0 ? (
          <>
            <span
              className="absolute right-0 top-0 h-1.5 w-1.5 rounded-full bg-gold"
              aria-hidden="true"
            />
            <span className="sr-only">{unread} unread notifications</span>
          </>
        ) : null}
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-64 animate-scale-in overflow-hidden rounded-lg border border-line bg-surface p-1.5 shadow-lift"
        >
          <div className="border-b border-line px-3 py-2.5">
            <p className="truncate text-sm font-medium text-ink">{name}</p>
            <p className="truncate text-xs text-muted">{email}</p>
          </div>
          <div className="py-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[0.8125rem] text-ink transition-colors hover:bg-ink/[0.04]"
              >
                <link.icon className="h-4 w-4 text-muted" strokeWidth={1.6} aria-hidden="true" />
                {link.label}
              </Link>
            ))}
            {role === "ADMIN" ? (
              <Link
                href="/admin"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[0.8125rem] text-gold transition-colors hover:bg-gold-soft/60"
              >
                <LayoutDashboard className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                Atelier admin
              </Link>
            ) : null}
          </div>
          <form action={signOutAction} className="border-t border-line pt-1">
            <button
              type="submit"
              role="menuitem"
              className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[0.8125rem] text-muted transition-colors hover:bg-ink/[0.04] hover:text-ink"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              Sign out
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}
