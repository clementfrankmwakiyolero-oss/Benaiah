import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Gem, GraduationCap, Hammer, PenTool } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/surface";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About us",
  description:
    "Benaiah Jewelry Architects is a professional jewellery company in Lilongwe, Malawi, founded by Alexander Disman and James Mwambananji. We design, create, consult and teach.",
  path: "/atelier",
});

const pillars = [
  {
    icon: PenTool,
    title: "Design",
    copy: "Every piece begins with a drawing and a conversation. We design around the person, the occasion and the stone — never around a trend cycle.",
  },
  {
    icon: Hammer,
    title: "Creation",
    copy: "Rings, necklaces, earrings, bracelets and pendants are made by hand at our bench. The same hands that draw the piece finish and set it.",
  },
  {
    icon: Gem,
    title: "Consultancy",
    copy: "Geology and gemstone cutting under one roof. We advise on origin, cut, clarity and value before a stone is chosen or a commission is quoted.",
  },
  {
    icon: GraduationCap,
    title: "Training & literacy",
    copy: "Practical jewellery training and gemstone literacy programmes for people entering the trade — and for collectors who want to buy with confidence.",
  },
];

export default function AtelierPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow">About us</p>
            <h1 className="mt-4 text-[2.4rem] leading-[1.06] sm:text-[3.1rem]">
              Two founders, one bench, and a belief that jewellery should be understood as well as
              worn.
            </h1>
            <p className="mt-6 max-w-xl text-[0.97rem] leading-[1.8] text-muted">
              Benaiah Jewelry Architects is a professional jewellery company based at{" "}
              {BUSINESS.address.full}. We design, create and consult on jewellery, and we run
              training and literacy programmes that help more people take part in the trade.
            </p>
            <p className="mt-4 max-w-xl text-[0.97rem] leading-[1.8] text-muted">
              The company was founded by Alexander Disman, a jewellery designer, maker and gemstone
              cutter, and James Mwambananji, a geologist and mining entrepreneur. One brings the
              bench; the other brings the ground the stones come from.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className={buttonClass("primary", "md")}>
                See what we make
              </Link>
              <Link href="/contact" className={buttonClass("secondary", "md")}>
                Visit the atelier
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src="/images/atelier.jpg"
              alt="A jeweller's hands at a workbench holding a gold ring in tweezers"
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
          eyebrow="The founders"
          title="A designer and a geologist"
          description="Benaiah is small on purpose: the people who answer your questions are the people who make the piece."
        />
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          {BUSINESS.founders.map((founder, index) => (
            <article
              key={founder.name}
              className="rounded-xl border border-line bg-surface p-6 shadow-card lg:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-soft font-display text-base text-gold">
                  {founder.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>
                <span className="text-2xs uppercase tracking-label text-muted">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-xl">{founder.name}</h3>
              <p className="mt-1 text-2xs uppercase tracking-label text-gold">{founder.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{founder.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="container-page py-16 lg:py-20">
          <SectionHeading
            eyebrow="What we do"
            title="Design, creation, consultancy and teaching"
            description="Four parts of one practice. Each informs the others, which is why a commission or a repair is never treated as a separate business."
          />
          <div className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, index) => (
              <div key={pillar.title} className="border-t border-line pt-5">
                <div className="flex items-center justify-between">
                  <pillar.icon className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <p className="text-2xs uppercase tracking-label text-muted">0{index + 1}</p>
                </div>
                <h3 className="mt-4 text-lg">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">Why we teach</p>
            <h2 className="mt-4 text-[1.9rem] leading-[1.15] sm:text-[2.3rem]">
              Jewellery literacy is part of the service.
            </h2>
            <p className="mt-4 text-[0.95rem] leading-[1.8] text-muted">
              Buying a piece of jewellery should not require trusting a stranger completely. Our
              training and literacy programmes explain how metal is alloyed, how a stone is cut and
              set, and what a fair price looks like. Some students go on to work in the trade; others
              simply become more confident clients.
            </p>
            <p className="mt-4 text-[0.95rem] leading-[1.8] text-muted">
              Sessions run at the atelier in small groups, using the same tools and standards as
              client work. If you are interested in the next intake, write to us or send a WhatsApp
              message.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              <Link href="/services#training" className={buttonClass("primary", "md")}>
                Training programme
              </Link>
              {WHATSAPP_URL ? (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("secondary", "md")}
                >
                  WhatsApp the atelier
                </a>
              ) : null}
            </div>
          </div>
          <div className="rounded-xl border border-line bg-surface p-7 lg:p-9">
            <p className="eyebrow">The business</p>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-2xs uppercase tracking-label text-muted">Registered name</dt>
                <dd className="mt-1 text-ink">{BUSINESS.legalName}</dd>
              </div>
              <div>
                <dt className="text-2xs uppercase tracking-label text-muted">Registration</dt>
                <dd className="mt-1 text-ink">{BUSINESS.registration}</dd>
              </div>
              <div>
                <dt className="text-2xs uppercase tracking-label text-muted">Atelier</dt>
                <dd className="mt-1 text-ink">{BUSINESS.address.full}</dd>
              </div>
              <div>
                <dt className="text-2xs uppercase tracking-label text-muted">Hours</dt>
                <dd className="mt-1 text-ink">{BUSINESS.hours[0]}</dd>
                <dd className="text-muted">{BUSINESS.hours[1]}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-ink px-7 py-9 text-paper sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="text-2xs uppercase tracking-label text-gold">Open by appointment</p>
            <h2 className="mt-3 text-2xl text-paper">{BUSINESS.address.line1}</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-paper/70">
              {BUSINESS.address.city}, {BUSINESS.address.country}. Bring a piece you would like us to
              look at, or just come and see how the work is made.
            </p>
          </div>
          <Link href="/contact" className={buttonClass("gold", "md")}>
            Arrange a visit
            <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
