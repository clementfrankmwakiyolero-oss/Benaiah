import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check, Gem, PenTool, Ruler, Sparkles } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/surface";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Bespoke commissions",
  description:
    "Commission a piece with the Benaiah atelier: bring inherited stones or start from a sketch. Written quotes, wax models, photographic updates and lifetime care.",
  path: "/bespoke",
});

const steps = [
  {
    icon: PenTool,
    title: "Conversation",
    copy: "Forty-five minutes, in person or by video. We look at what you own, talk about how you dress, and agree a budget band before anything is drawn.",
    detail: "Day 1",
  },
  {
    icon: Ruler,
    title: "Drawing & wax",
    copy: "Two or three sketches, then a wax model you wear for a week. Proportions are decided on your hand, not on a screen.",
    detail: "Week 1–2",
  },
  {
    icon: Gem,
    title: "Making",
    copy: "Stone selection, setting and finishing at the bench. You receive photographs at each stage and can change the finish before polishing.",
    detail: "Week 3–5",
  },
  {
    icon: Sparkles,
    title: "Delivery & care",
    copy: "Insured delivery in a linen pouch, with a materials card and a written record of the making. Lifetime polishing included.",
    detail: "Week 6",
  },
];

const features = [
  "Inherited gold re-refined in-house",
  "Old-cut and heirloom stones re-set",
  "Written quote before work begins",
  "Wax model to wear before approval",
  "Photographic updates at every stage",
  "One complimentary resize, for life",
  "Engraving by hand, not laser",
  "Full materials and provenance record",
];

export default function BespokePage() {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow">Bespoke</p>
            <h1 className="mt-4 text-[2.4rem] leading-[1.06] sm:text-[3.1rem]">
              Something that has never existed before.
            </h1>
            <p className="mt-6 max-w-xl text-[0.97rem] leading-[1.8] text-muted">
              Most commissions begin with something already owned: a grandmother&apos;s diamond, a
              ring that no longer fits, a stone from a trip. We measure it, test it, and build
              around it — with a fixed quote agreed before the first cut.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className={buttonClass("primary", "lg")}>
                Start a commission
                <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <Link href="/pricing" className={buttonClass("secondary", "lg")}>
                Commission pricing
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src="/images/editorial.jpg"
              alt="Editorial portrait wearing bespoke gold jewellery"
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
          eyebrow="The process"
          title="Four stages, six weeks, no surprises"
          description="Every commission follows the same path. You approve each stage before we move to the next."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="relative rounded-lg border border-line bg-surface p-6 shadow-card">
              <div className="flex items-center justify-between">
                <step.icon className="h-5 w-5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-2xs uppercase tracking-label text-muted">{step.detail}</span>
              </div>
              <p className="mt-5 text-2xs uppercase tracking-label text-gold">Step 0{index + 1}</p>
              <h3 className="mt-1.5 text-lg">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="container-page grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <Image
              src="/images/products/lumen-diamond-band.jpg"
              alt="A gold ring set with inherited diamonds"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">What is included</p>
            <h2 className="mt-4 text-[1.9rem] leading-[1.15] sm:text-[2.3rem]">
              Everything a commission should include
            </h2>
            <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-xs leading-relaxed text-muted">
              Typical commissions run from $2,500 for a simple re-set to $25,000+ for a full
              heirloom rebuild. We will tell you honestly if your budget is better spent on a
              collection piece.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <SectionHeading
          eyebrow="Frequently asked"
          title="The three questions everyone asks"
          align="center"
        />
        <div className="mx-auto mt-9 max-w-3xl divide-y divide-line rounded-lg border border-line bg-surface">
          {[
            {
              q: "Can you work with my own gold and stones?",
              a: "Yes. We test inherited metal, refine it to the correct alloy and assess stones for integrity before setting. If a stone needs re-cutting we quote for that separately and never proceed without agreement.",
            },
            {
              q: "How much of the budget is making, versus materials?",
              a: "Roughly a third labour, two thirds materials on a typical commission. Our quote breaks this down, so you can choose to spend more on stone or on finish.",
            },
            {
              q: "What if I do not like the wax model?",
              a: "Then we change it. Two rounds of revision are included. Nothing goes to metal until you are happy wearing the wax for a few days.",
            },
          ].map((item) => (
            <details key={item.q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-ink">
                {item.q}
                <span className="text-lg leading-none text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/contact" className={buttonClass("primary", "lg")}>
            Begin the conversation
          </Link>
        </div>
      </section>
    </>
  );
}
