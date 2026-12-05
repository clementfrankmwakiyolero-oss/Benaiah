import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { Badge, SectionHeading } from "@/components/ui/surface";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Commissions & pricing",
  description:
    "Transparent pricing for Benaiah bespoke commissions, resizing, repairs and engraving. Fixed quotes agreed before any work begins.",
  path: "/pricing",
});

const tiers = [
  {
    name: "The Keepsake",
    price: "$2,500",
    unit: "from",
    description: "A single stone re-set, or a simple ring made new.",
    features: [
      "One design, two sketches",
      "Stone assessment included",
      "Wax model to wear",
      "One resize, for life",
      "4 weeks from approval",
    ],
    cta: "Enquire",
    href: "/contact",
    featured: false,
  },
  {
    name: "The Commission",
    price: "$6,000",
    unit: "from",
    description: "A complete piece designed around your stones or ours.",
    features: [
      "Two design directions",
      "Stone sourcing support",
      "Two wax revisions",
      "Hand engraving included",
      "Photographic updates",
      "6 weeks from approval",
    ],
    cta: "Book a consultation",
    href: "/contact",
    featured: true,
  },
  {
    name: "The Heirloom",
    price: "$15,000",
    unit: "from",
    description: "Multiple stones, inherited gold, a piece meant to be passed on.",
    features: [
      "Full provenance research",
      "Gold re-refined in-house",
      "Unlimited wax revisions",
      "Certification for large stones",
      "Priority bench time",
      "8–10 weeks from approval",
    ],
    cta: "Speak to our team",
    href: "/contact",
    featured: false,
  },
];

const services = [
  { service: "Ring resize (same metal)", price: "Complimentary", note: "First resize, any ring we made" },
  { service: "Ring resize (additional)", price: "From $90", note: "Priced by metal and size change" },
  { service: "Cleaning & polish", price: "Complimentary", note: "Lifetime, for pieces we made" },
  { service: "Re-tipping prongs", price: "From $120", note: "Per setting, includes inspection" },
  { service: "Chain repair", price: "From $75", note: "Quoted after assessment" },
  { service: "Hand engraving", price: "From $220", note: "Up to 12 characters" },
  { service: "Pearl restringing", price: "From $180", note: "Knotted silk, sterling clasp" },
  { service: "Valuation documentation", price: "$150", note: "For insurance, with photographs" },
];

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 text-center lg:py-16">
          <p className="eyebrow">Commissions &amp; care</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-[2.4rem] leading-[1.06] sm:text-[3rem]">
            Clear prices, agreed before we touch a tool.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
            Commission pricing depends on stone and metal, so every quote is written individually.
            These bands show where most pieces land — and exactly what is included at each level.
          </p>
        </div>
      </section>

      <section className="container-page py-14 lg:py-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-xl border p-6 shadow-card ${
                tier.featured ? "border-gold/40 bg-surface ring-1 ring-gold/20" : "border-line bg-surface"
              }`}
            >
              {tier.featured ? (
                <div className="absolute -top-2.5 left-6">
                  <Badge tone="gold">Most commissioned</Badge>
                </div>
              ) : null}
              <h2 className="mt-2 font-display text-xl">{tier.name}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{tier.description}</p>
              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="text-2xs uppercase tracking-label text-muted">{tier.unit}</span>
                <span className="font-display text-3xl text-ink">{tier.price}</span>
              </div>
              <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-5">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href={tier.href}
                className={buttonClass(tier.featured ? "primary" : "secondary", "md", "mt-6 w-full")}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-xs leading-relaxed text-muted">
          A 50% deposit confirms a commission; the balance is due before dispatch. Instalments are
          available above $5,000. Collection pieces are priced individually in the shop.
        </p>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="container-page py-14 lg:py-16">
          <SectionHeading
            eyebrow="Care & services"
            title="Repairs, resizing and engraving"
            description="Fixed starting prices for 18k gold. Anything unusual is quoted after assessment — never after the work is done."
          />
          <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-surface">
            <table className="table-base min-w-[34rem]">
              <thead>
                <tr>
                  <th scope="col">Service</th>
                  <th scope="col">From</th>
                  <th scope="col">Notes</th>
                </tr>
              </thead>
              <tbody>
                {services.map((row) => (
                  <tr key={row.service}>
                    <td className="text-ink">{row.service}</td>
                    <td className="whitespace-nowrap tabular-nums text-ink">{row.price}</td>
                    <td className="text-muted">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted">
            Prices exclude insured return shipping outside Malawi. Pieces not made by Benaiah are
            assessed before any work is quoted.
          </p>
        </div>
      </section>

      <section className="container-page py-16 text-center">
        <h2 className="text-2xl">Not sure where your piece fits?</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Send a photograph and a rough budget. We will tell you what is realistic before you commit
          to anything.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className={buttonClass("primary", "md")}>
            Request a quote
          </Link>
          <Link href="/faq" className={buttonClass("ghost", "md")}>
            Read the care guide
          </Link>
        </div>
      </section>
    </>
  );
}
