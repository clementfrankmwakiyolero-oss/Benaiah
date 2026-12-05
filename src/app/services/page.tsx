import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Gem,
  GraduationCap,
  Hammer,
  MessageCircle,
  PenTool,
  Sparkles,
  Wrench,
} from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/surface";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { BUSINESS, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Our services",
  description:
    "Jewellery design, making, gemstone sourcing, repairs and jewellery training in Lilongwe. Benaiah Jewelry Architects works with clients across Malawi and beyond.",
  path: "/services",
  keywords: ["jewellery services Malawi", "bespoke jewellery Lilongwe", "jewellery training Malawi"],
});

const services = [
  {
    icon: PenTool,
    title: "Jewellery design",
    copy: "A piece drawn around you — an occasion, a stone you already own, or an idea you have not seen anywhere. We sketch, model in wax and agree the details before any metal is cut.",
    href: "/bespoke",
    cta: "Start a commission",
    anchor: "design",
  },
  {
    icon: Hammer,
    title: "Jewellery making",
    copy: "Rings, necklaces, earrings, bracelets and pendants, made by hand at our bench in Gateway Mall. Solid gold, careful settings and finishing that survives daily wear.",
    href: "/shop",
    cta: "See the collection",
    anchor: "making",
  },
  {
    icon: Gem,
    title: "Gemstone sourcing & consultancy",
    copy: "James is a geologist and mining entrepreneur; Alexander is a gemstone cutter. Together they help you understand origin, cut and value before you commit to a stone.",
    href: "/gemstone-guide",
    cta: "Read the gemstone guide",
    anchor: "gemstones",
  },
  {
    icon: Wrench,
    title: "Repairs, resizing & care",
    copy: "Resizing, re-tipping, re-polishing, pearl restringing and hand engraving — on pieces we made and on pieces you bring us. Every repair is quoted before work begins.",
    href: "/pricing",
    cta: "See care pricing",
    anchor: "care",
  },
  {
    icon: GraduationCap,
    title: "Jewellery training & literacy",
    copy: "Practical training in design, making and gemstone literacy for people entering the trade — plus short workshops for collectors who want to buy with confidence.",
    href: "#training",
    cta: "Explore the programme",
    anchor: "training",
  },
  {
    icon: Sparkles,
    title: "AI jewellery stylist",
    copy: "Describe an occasion, a budget and a stone, and our AI stylist suggests pieces from the live collection. A real jeweller is one message away when you want to go further.",
    href: "/ai-stylist",
    cta: "Ask the stylist",
    anchor: "ai",
  },
];

const training = [
  "Bench skills: sawing, filing, soldering, setting and finishing",
  "Design and rendering: from a sketch to a wearable model",
  "Gemstone literacy: identification, cut, clarity and honest pricing",
  "Client care: measuring, quoting and looking after a piece for life",
];

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow">Services</p>
            <h1 className="mt-4 text-[2.4rem] leading-[1.06] sm:text-[3.1rem]">
              Everything that happens around the piece.
            </h1>
            <p className="mt-6 max-w-xl text-[0.97rem] leading-[1.8] text-muted">
              Benaiah Jewelry Architects is a professional jewellery company: we design, create and
              consult, and we teach the craft. Whether you are commissioning an heirloom or learning
              to tell a good stone from a great one, the conversation starts in the same room.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={buttonClass("primary", "lg")}>
                Book a consultation
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </Link>
              {WHATSAPP_URL ? (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("secondary", "lg")}
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  WhatsApp us
                </a>
              ) : null}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src="/images/atelier.jpg"
              alt="A jeweller working at a bench with fine tools"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <SectionHeading
          eyebrow="What we do"
          title="Six ways we can help"
          description="Choose the service that fits, or tell us the problem and we will point you to the right one."
        />
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              id={service.anchor}
              className="flex scroll-mt-28 flex-col rounded-lg border border-line bg-surface p-6 shadow-card"
            >
              <service.icon className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="mt-4 text-xl leading-snug">{service.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.copy}</p>
              <Link
                href={service.href}
                className="link-underline mt-5 inline-flex items-center gap-1.5 self-start text-sm"
              >
                {service.cta}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section id="training" className="scroll-mt-28 border-y border-line bg-surface">
        <div className="container-page grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow">Training &amp; literacy</p>
            <h2 className="mt-4 text-[2rem] leading-[1.15] sm:text-[2.4rem]">
              A trade worth passing on.
            </h2>
            <p className="mt-4 text-[0.95rem] leading-[1.8] text-muted">
              Our programme exists because jewellery is easier to buy well when you understand how it
              is made. We teach practical bench skills and gemstone literacy in small groups, with
              the same tools and standards used on client work.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink">
              {training.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              <Link href="/contact" className={buttonClass("primary", "md")}>
                Ask about the next intake
              </Link>
              <Link href="/atelier" className={buttonClass("ghost", "md")}>
                Meet the founders
              </Link>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-paper p-7 lg:p-9">
            <p className="font-display text-2xl leading-snug text-ink">
              “We want people to leave knowing why a stone costs what it costs — and how to ask for a
              piece that will last.”
            </p>
            <p className="mt-5 text-2xs uppercase tracking-label text-muted">
              Alexander Disman &amp; James Mwambananji · Founders
            </p>
            <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              Sessions are held at {BUSINESS.address.full}. Numbers are kept small so everyone gets
              time at the bench.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-surface px-6 py-9 shadow-card sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="eyebrow">Not sure where to start?</p>
            <h2 className="mt-3 text-2xl">Tell us what you have in mind.</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
              A photograph, a budget or a half-formed idea is enough. We will tell you honestly
              whether it is a repair, a commission or a piece already in the collection.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link href="/contact" className={buttonClass("primary", "md")}>
              Contact us
            </Link>
            <Link href="/ai-stylist" className={buttonClass("ghost", "md")}>
              Ask the AI stylist
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ]),
          ),
        }}
      />
    </>
  );
}
