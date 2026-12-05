import Image from "next/image";
import Link from "next/link";
import { Clock, Facebook, Instagram, Mail, MapPin, MessageCircle, Music2, Phone } from "lucide-react";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { CATEGORIES } from "@/lib/constants";
import { BUSINESS, SOCIAL_LINKS, WHATSAPP_URL } from "@/lib/site";

const columns = [
  {
    title: "Collections",
    links: [
      { href: "/shop", label: "All pieces" },
      ...CATEGORIES.map((category) => ({
        href: `/shop?category=${category.value}`,
        label: category.label,
      })),
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/atelier", label: "About us" },
      { href: "/services", label: "Services" },
      { href: "/bespoke", label: "Bespoke commissions" },
      { href: "/pricing", label: "Pricing & care" },
      { href: "/gemstone-guide", label: "Gemstone guide" },
      { href: "/ai-stylist", label: "AI jewellery stylist" },
      { href: "/journal", label: "Journal" },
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
      { href: "/faq", label: "Care & FAQ" },
    ],
  },
];

const iconFor = (label: string) => {
  if (label === "Instagram") return Instagram;
  if (label === "Facebook") return Facebook;
  if (label === "TikTok") return Music2;
  return MessageCircle;
};

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div className="space-y-6">
            <Link href="/" aria-label="Benaiah Jewelry Architects — home" className="inline-block">
              <span className="inline-block rounded-md bg-[#faf7f2] px-3 py-2">
                <Image
                  src="/logo.svg"
                  alt="Benaiah Jewelry Architects"
                  width={144}
                  height={161}
                  unoptimized
                  className="h-auto w-36"
                />
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Benaiah Jewelry Architects designs, creates and consults on fine jewellery in
              Lilongwe, Malawi — and teaches the craft through our jewellery training and literacy
              programmes.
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
              {BUSINESS.address.line1}
              <br />
              {BUSINESS.address.city}, {BUSINESS.address.country}
            </p>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
            <div>
              <p className="text-ink">By appointment</p>
              <p>{BUSINESS.hours[0]}</p>
            </div>
          </div>
          <div className="space-y-1.5">
            {BUSINESS.email ? (
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2 transition-colors hover:text-ink"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                {BUSINESS.email}
              </a>
            ) : null}
            {BUSINESS.phone ? (
              <a
                href={`tel:${BUSINESS.phone.href}`}
                className="flex items-center gap-2 transition-colors hover:text-ink"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                {BUSINESS.phone.display}
              </a>
            ) : null}
            {WHATSAPP_URL ? (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-ink"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                Chat on WhatsApp
              </a>
            ) : null}
          </div>
          <div className="flex items-start gap-2 lg:justify-end">
            {SOCIAL_LINKS.map((social) => {
              const Icon = iconFor(social.label);
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Benaiah on ${social.label}`}
                  title={social.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line transition-colors hover:border-ink/30 hover:text-ink"
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
            <span className="mx-2 hidden text-line sm:inline">|</span>
            <span className="mt-1 block sm:mt-0 sm:inline">{BUSINESS.registration} · Lilongwe, Malawi</span>
          </p>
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
          </div>
        </div>
      </div>
    </footer>
  );
}
