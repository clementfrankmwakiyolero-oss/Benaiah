import Link from "next/link";
import { Instagram, MapPin } from "lucide-react";
import { Wordmark } from "@/components/site/wordmark";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { CATEGORIES } from "@/lib/constants";

const columns = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All pieces" },
      ...CATEGORIES.map((category) => ({
        href: `/shop?category=${category.value}`,
        label: category.label,
      })),
      { href: "/pricing", label: "Commissions & pricing" },
    ],
  },
  {
    title: "Atelier",
    links: [
      { href: "/atelier", label: "Our story" },
      { href: "/bespoke", label: "Bespoke service" },
      { href: "/journal", label: "Journal" },
      { href: "/faq", label: "Care & FAQ" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/sign-in", label: "Sign in" },
      { href: "/sign-up", label: "Create an account" },
      { href: "/account/orders", label: "Order history" },
      { href: "/account/wishlist", label: "Wishlist" },
      { href: "/cart", label: "Shopping bag" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div className="space-y-6">
            <Wordmark />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Fine jewellery, quietly made. Solid gold, responsibly sourced stones and a
              lifetime of care — from our bench in London.
            </p>
            <div className="max-w-xs">
              <p className="eyebrow mb-3">The Journal Letter</p>
              <NewsletterForm />
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="eyebrow mb-4">{column.title}</p>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.href}-${link.label}`}>
                      <Link
                        href={link.href}
                        className="text-[0.8125rem] text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-line pt-8 text-xs text-muted sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <p>
              14 Linen Lane
              <br />
              London EC2A 4RH
            </p>
          </div>
          <div>
            <p className="text-ink">By appointment</p>
            <p>Mon–Fri, 10am–6pm GMT</p>
          </div>
          <div>
            <a href="mailto:atelier@benaiah.example" className="transition-colors hover:text-ink">
              atelier@benaiah.example
            </a>
            <br />
            <a href="tel:+442071234567" className="transition-colors hover:text-ink">
              +44 20 7123 4567
            </a>
          </div>
          <div className="flex items-start gap-3 sm:justify-start lg:justify-end">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Benaiah on Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line transition-colors hover:border-ink/30 hover:text-ink"
            >
              <Instagram className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </a>
            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Benaiah on Pinterest"
              className="inline-flex h-8 items-center justify-center rounded-full border border-line px-3 text-2xs uppercase tracking-label transition-colors hover:border-ink/30 hover:text-ink"
            >
              Pinterest
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Benaiah Atelier Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/legal/terms" className="transition-colors hover:text-ink">
              Terms
            </Link>
            <Link href="/legal/privacy" className="transition-colors hover:text-ink">
              Privacy
            </Link>
            <Link href="/faq" className="transition-colors hover:text-ink">
              Care guide
            </Link>
            <span>VAT GB 123 456 789</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
