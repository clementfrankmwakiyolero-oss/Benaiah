import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/surface";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "The atelier",
  description:
    "Benaiah is a three-person jewellery atelier in Clerkenwell, London. We work in recycled 18k gold with traceable stones, making pieces slowly and repairing them for life.",
  path: "/atelier",
});

const values = [
  {
    title: "Made in one room",
    copy: "Every piece is made on the same three benches in Clerkenwell. Nothing is outsourced, and nothing leaves the building unfinished.",
  },
  {
    title: "Metal with a past",
    copy: "Our 18k gold is refined from existing jewellery and bench sweeps. Inherited gold is welcome and is re-alloyed in-house.",
  },
  {
    title: "Repair before replace",
    copy: "We keep a record of every piece we make — photographs, dimensions, alloy — so it can be mended, resized or reimagined years later.",
  },
  {
    title: "Quiet by design",
    copy: "No seasonal drops, no manufactured scarcity. A small collection, remade when it runs out, priced honestly.",
  },
];

const timeline = [
  { year: "2011", title: "A single bench", copy: "Mara Ellison begins making signet rings for friends in a shared Clerkenwell workshop." },
  { year: "2015", title: "The collection", copy: "The first full collection of twelve pieces is shown in a borrowed gallery on Bleeding Heart Yard." },
  { year: "2019", title: "Recycled gold only", copy: "The atelier moves entirely to refined recycled 18k gold, with chain-of-custody for every batch." },
  { year: "2023", title: "Lifetime care", copy: "Free lifetime polishing and one resize become standard on every piece — including older commissions." },
  { year: "2026", title: "Still one room", copy: "Three jewellers, roughly 200 pieces a year, and a waiting list for bespoke work measured in weeks." },
];

const team = [
  { name: "Mara Ellison", role: "Founder & designer", bio: "Trained at Central Saint Martins and on a bench in Hatton Garden. Draws everything before it is modelled." },
  { name: "Thomas Reyes", role: "Head jeweller", bio: "Twenty-two years setting stones. Keeps the 1950s dies running and refuses to use a CNC for bezels." },
  { name: "Ines Okafor", role: "Atelier manager", bio: "Looks after commissions, sizing and the diary. The person who replies to your e-mail, usually the same day." },
];

export default function AtelierPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
          <div>
            <p className="eyebrow">Our story</p>
            <h1 className="mt-4 text-[2.4rem] leading-[1.06] sm:text-[3.1rem]">
              A small atelier that would rather make fewer, better things.
            </h1>
            <p className="mt-6 max-w-xl text-[0.97rem] leading-[1.8] text-muted">
              Benaiah began in 2011 with one bench, a set of inherited gravers and a stubborn idea:
              that jewellery should be made slowly enough to be repaired. Fifteen years later the
              room is bigger by two jewellers and the idea has not changed.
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
              alt="Jeweller's hands at a workbench holding a gold ring in tweezers"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">How we work</p>
            <h2 className="mt-4 text-[1.9rem] leading-[1.15] sm:text-[2.3rem]">
              Four rules we do not bend
            </h2>
            <p className="mt-4 text-[0.95rem] leading-[1.8] text-muted">
              They are not a manifesto. They are simply the decisions that keep the work honest,
              written down so we can be held to them.
            </p>
          </div>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {values.map((value, index) => (
              <div key={value.title} className="border-t border-line pt-5">
                <p className="text-2xs uppercase tracking-label text-gold">0{index + 1}</p>
                <h3 className="mt-2 text-lg">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{value.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="container-page py-16 lg:py-20">
          <SectionHeading eyebrow="A short history" title="Fifteen years, five milestones" />
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {timeline.map((entry) => (
              <li key={entry.year} className="relative border-t border-line pt-5">
                <span className="absolute -top-[3px] left-0 h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                <p className="font-display text-xl text-ink">{entry.year}</p>
                <p className="mt-1 text-sm font-medium text-ink">{entry.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{entry.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <SectionHeading eyebrow="The people" title="Three jewellers, no departments" />
        <div className="mt-9 grid gap-5 sm:grid-cols-3">
          {team.map((person) => (
            <div key={person.name} className="rounded-lg border border-line bg-surface p-6 shadow-card">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-soft font-display text-sm text-gold">
                {person.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>
              <h3 className="mt-4 text-base font-medium">{person.name}</h3>
              <p className="text-2xs uppercase tracking-label text-muted">{person.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{person.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-ink px-7 py-9 text-paper sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="text-2xs uppercase tracking-label text-gold">Open by appointment</p>
            <h2 className="mt-3 text-2xl text-paper">14 Linen Lane, Clerkenwell</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-paper/70">
              Weekdays, ten until six. Bring a piece you would like us to look at, or just come and
              see how the work is made.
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
