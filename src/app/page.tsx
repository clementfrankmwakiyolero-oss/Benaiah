import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, Hammer, PenTool, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { getCategoryCounts, getFeaturedProducts } from "@/server/products";
import { ProductGrid } from "@/components/products/product-card";
import { HeroSlider } from "@/components/site/hero-slider";
import { getCurrentUser } from "@/lib/auth";
import { listWishlistIds } from "@/server/wishlist";
import { SectionHeading } from "@/components/ui/surface";
import { Reveal } from "@/components/ui/reveal";
import { buttonClass } from "@/components/ui/button";
import { journalPosts } from "@/content/journal";
import { CATEGORIES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Benaiah — Fine jewellery, quietly made",
  description:
    "Hand-made 18k gold jewellery from Benaiah Jewelry Architects in Lilongwe, Malawi. Signet rings, pearl pendants, diamond bands and bespoke commissions, made to be worn for decades.",
  path: "/",
});

const promises = [
  { icon: Gem, title: "Solid 18k gold", copy: "Never plated, never hollow." },
  { icon: Hammer, title: "Made by hand", copy: "Nine days at the bench." },
  { icon: Truck, title: "Insured delivery", copy: "Worldwide, complimentary." },
  { icon: ShieldCheck, title: "Lifetime care", copy: "Resizing and polishing, always." },
];

const services = [
  {
    icon: Gem,
    title: "Jewellery consultancy",
    copy: "Gemstone guidance, styling and help choosing a piece for a person or an occasion.",
    href: "/services#gemstones",
    cta: "Book a consultation",
  },
  {
    icon: PenTool,
    title: "Jewellery design",
    copy: "Fine, traditional and modern pieces drawn around your story — or a stone you already own.",
    href: "/bespoke",
    cta: "Start a commission",
  },
  {
    icon: Hammer,
    title: "Jewellery creation",
    copy: "Rings, earrings, necklaces, bracelets and pendants, made by hand at our Lilongwe bench.",
    href: "/shop",
    cta: "View the pieces",
  },
  {
    icon: Sparkles,
    title: "Training & literacy",
    copy: "Practical bench training and gemstone literacy for the next generation of jewellers.",
    href: "/services#training",
    cta: "Explore the programme",
  },
];

const testimonials = [
  {
    quote:
      "I wore my mother's diamond for twenty years in a drawer. Now it is a ring I never take off. The whole process felt unhurried and completely honest.",
    name: "Eleanor R.",
    detail: "Bespoke commission, 2025",
  },
  {
    quote:
      "The signet is heavier than I expected, in the best way. You can feel that someone shaped it rather than printed it.",
    name: "Daniel A.",
    detail: "Aurelia signet",
  },
  {
    quote:
      "They resized a bracelet I bought in 2016 for free, and sent it back with a note about the polish they used. That is the whole brand, really.",
    name: "Priya M.",
    detail: "Meridian cuff",
  },
];

const categoryImages: Record<string, string> = {
  RINGS: "/images/products/aurelia-signet-ring.jpg",
  NECKLACES: "/images/products/nocturne-pearl-pendant.jpg",
  EARRINGS: "/images/products/solstice-hoops.jpg",
  BRACELETS: "/images/products/meridian-cuff.jpg",
};

export default async function HomePage() {
  const [featured, counts, user] = await Promise.all([
    getFeaturedProducts(4),
    getCategoryCounts(),
    getCurrentUser(),
  ]);
  const wishlistIds = user ? await listWishlistIds(user.id) : [];

  return (
    <>
      <HeroSlider
        slides={[
          {
            image: "/images/hero.jpg",
            alt: "A fine gold chain necklace with a pearl pendant resting on ivory silk",
            eyebrow: "Lilongwe atelier · Benaiah Jewelry Architects",
            title: "Jewellery for a lifetime, not a season.",
            copy: "Solid 18k gold and responsibly sourced stones, shaped by hand on a bench at Gateway Mall. Quiet pieces designed to be worn every day and passed on when the time comes.",
            href: "/shop",
            cta: "Explore the collection",
            secondaryHref: "/bespoke",
            secondaryCta: "Commission a piece",
          },
          {
            image: "/images/editorial.jpg",
            alt: "A woman wearing fine gold jewellery in soft natural light",
            eyebrow: "The collection",
            title: "The Nocturne pearl, worn every day.",
            copy: "One hand-selected freshwater pearl on a fine cable chain — the piece customers tell us they never take off.",
            href: "/shop/nocturne-pearl-pendant",
            cta: "See the pendant",
            secondaryHref: "/shop",
            secondaryCta: "All pieces",
          },
          {
            image: "/images/atelier.jpg",
            alt: "A jeweller working at a wooden bench with fine tools",
            eyebrow: "The atelier",
            title: "Three jewellers, one bench, and no rush.",
            copy: "Everything we sell is made at a single bench in Lilongwe, with hand tools that mostly predate us.",
            href: "/atelier",
            cta: "Inside the atelier",
            secondaryHref: "/contact",
            secondaryCta: "Book a visit",
          },
        ]}
        aside={[
          {
            image: "/images/products/nocturne-pearl-pendant.jpg",
            alt: "The Nocturne pearl pendant on a fine gold chain",
            label: "New arrivals",
            caption: "Nocturne pearl pendant",
            href: "/shop/nocturne-pearl-pendant",
          },
          {
            image: "/images/products/aurelia-signet-ring.jpg",
            alt: "The Aurelia signet ring in 18k gold with a cushion emerald",
            label: "Signature",
            caption: "Aurelia signet ring",
            href: "/shop/aurelia-signet-ring",
          },
        ]}
      />

      {/* Promises */}
      <section aria-label="Our promises" className="border-b border-line bg-surface">
        <div className="container-page grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
          {promises.map((promise, index) => (
            <Reveal key={promise.title} delay={index * 70} className="flex items-start gap-3">
              <promise.icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[0.8125rem] font-medium text-ink">{promise.title}</p>
                <p className="mt-0.5 text-xs text-muted">{promise.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section className="container-page py-16 lg:py-20">
        <SectionHeading
          eyebrow="Four collections"
          title="Find the piece that stays on"
          description="Each collection begins with a shape we kept returning to — a curve, a bevel, a weight."
          action={
            <Link href="/shop" className="link-underline text-sm">
              All pieces
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {CATEGORIES.map((category) => (
            <Link
              key={category.value}
              href={`/shop?category=${category.value}`}
              className="group relative block overflow-hidden rounded-lg border border-line bg-surface"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={categoryImages[category.value] ?? "/images/hero.jpg"}
                  alt={category.label}
                  fill
                  sizes="(min-width: 1024px) 22vw, 50vw"
                  className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-display text-lg text-white">{category.label}</p>
                  <p className="mt-0.5 text-2xs uppercase tracking-label text-white/75">
                    {counts[category.value] ?? 0} pieces
                  </p>
                </div>
              </div>
              <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-surface/85 text-ink opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="sr-only">{category.blurb}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="border-y border-line bg-surface">
        <div className="container-page py-16 lg:py-20">
          <SectionHeading
            eyebrow="Signature pieces"
            title="Made now, worn for decades"
            description="A small collection, finished in batches. When a piece sells out we make it again — never in a hurry."
            action={
              <Link href="/shop" className={buttonClass("outline", "sm")}>
                Shop all
              </Link>
            }
          />
          <div className="mt-9">
            {featured.length > 0 ? (
              <ProductGrid products={featured} signedIn={Boolean(user)} wishlistIds={wishlistIds} />
            ) : (
              <p className="text-sm text-muted">The next collection is at the bench. Join the letter to hear first.</p>
            )}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container-page scroll-mt-28 py-16 lg:py-20">
        <SectionHeading
          eyebrow="What we do"
          title="Our professional services"
          description="Craftsmanship, consultation and training — everything that happens around the pieces themselves."
          action={
            <Link href="/services" className="link-underline text-sm">
              All services
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              delay={index * 70}
              className="flex flex-col rounded-lg border border-line bg-surface p-5 hover:shadow-card"
            >
              <service.icon className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-3 text-lg">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.copy}</p>
              <Link
                href={service.href}
                className="link-underline mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-sm"
              >
                {service.cta}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* AI stylist */}
      <section className="border-y border-line bg-surface">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center lg:py-12">
          <div>
            <p className="eyebrow inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.7} aria-hidden="true" />
              New · AI jewellery stylist
            </p>
            <h2 className="mt-3 text-[1.6rem] leading-snug sm:text-[2rem]">
              Describe the moment. We will find the piece.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              Tell our stylist the occasion, budget and stone you have in mind. It suggests pieces
              from the live collection, then hands you to a person at the bench.
            </p>
          </div>
          <Link href="/ai-stylist" className={buttonClass("primary", "md")}>
            Ask the stylist
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Atelier */}
      <section className="container-page py-16 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src="/images/atelier.jpg"
              alt="A jeweller working at a wooden bench with fine tools"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={90}>
            <p className="eyebrow">The atelier</p>
            <h2 className="mt-4 text-[2rem] leading-[1.15] sm:text-[2.4rem]">
              A designer, a geologist, and a bench in Lilongwe.
            </h2>
            <p className="mt-5 text-[0.95rem] leading-[1.8] text-muted">
              We make everything at our bench in Gateway Mall, using hand tools that mostly predate
              us. There is no production line and no seasonal drop — just a queue of pieces, each
              finished before the next is started.
            </p>
            <p className="mt-4 text-[0.95rem] leading-[1.8] text-muted">
              If you visit, you will probably be handed a loupe and shown the difference between
              a good setting and a great one. It is the same conversation that starts every
              commission.
            </p>
            <div className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6">
              {[
                { value: "2", label: "Founders" },
                { value: "4", label: "Collections" },
                { value: "100%", label: "Hand-finished" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl text-ink">{stat.value}</p>
                  <p className="mt-1 text-2xs uppercase tracking-label text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/atelier" className={buttonClass("primary", "md")}>
                Our story
              </Link>
              <Link href="/contact" className={buttonClass("secondary", "md")}>
                Book a visit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bespoke */}
      <section className="bg-ink text-paper">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-20">
          <Reveal className="relative order-2 aspect-[3/4] overflow-hidden rounded-xl border border-paper/10 lg:order-1 lg:aspect-[4/5]">
            <Image
              src="/images/editorial.jpg"
              alt="A woman wearing fine gold jewellery in soft natural light"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={90} className="order-1 lg:order-2">
            <p className="text-2xs uppercase tracking-label text-gold">Bespoke</p>
            <h2 className="mt-4 text-[2rem] leading-[1.15] text-paper sm:text-[2.5rem]">
              Bring the stone. We will make the rest.
            </h2>
            <p className="mt-5 text-[0.95rem] leading-[1.8] text-paper/70">
              Inherited diamonds, a metal you love, a shape you have not quite seen anywhere —
              commissions start with a conversation and end with a piece nobody else owns.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-paper/80">
              {[
                "A written quote before any work begins",
                "Wax model to wear for a week before approval",
                "Photographs at every stage of making",
                "Four to six weeks from approval to delivery",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/bespoke" className={buttonClass("gold", "md")}>
                How it works
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-11 items-center rounded-md border border-paper/25 px-5 text-sm text-paper transition-colors hover:border-paper/60"
              >
                See commission pricing
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-page py-16 lg:py-24">
        <SectionHeading
          eyebrow="In their words"
          title="Bought once, worn constantly"
          align="center"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              as="figure"
              delay={index * 90}
              className="flex h-full flex-col justify-between rounded-lg border border-line bg-surface p-6 shadow-card"
            >
              <blockquote className="text-[0.9375rem] leading-[1.7] text-ink">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <p className="text-sm font-medium text-ink">{testimonial.name}</p>
                <p className="mt-0.5 text-xs text-muted">{testimonial.detail}</p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Journal */}
      <section className="border-t border-line bg-surface">
        <div className="container-page py-16 lg:py-20">
          <SectionHeading
            eyebrow="Journal"
            title="Notes from the bench"
            action={
              <Link href="/journal" className="link-underline text-sm">
                All entries
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </Link>
            }
          />
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {journalPosts.slice(0, 3).map((post, index) => (
              <Reveal key={post.slug} as="article" delay={index * 90} className="group">
                <Link href={`/journal/${post.slug}`} className="block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1024px) 30vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4">
                    <p className="text-2xs uppercase tracking-label text-muted">
                      {post.category} · {formatDate(post.publishedAt)}
                    </p>
                    <h3 className="mt-2 text-lg leading-snug">{post.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="container-page py-16 lg:py-20">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-surface px-6 py-9 shadow-card sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="eyebrow">Visit by appointment</p>
            <h2 className="mt-3 text-2xl">Come and see the work in person.</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
              Area 47, Gateway Mall, Lilongwe. Monday to Saturday, nine until six. Bring anything
              you would like us to look at — there is no charge for a conversation.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <Link href="/contact" className={buttonClass("primary", "md")}>
              Book a visit
            </Link>
            <Link href="/faq" className={buttonClass("ghost", "md")}>
              Care &amp; FAQ
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
