import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/surface";
import {
  ANNIVERSARY_STONES,
  BIRTHSTONES,
  gemstonePageHref,
  type GemstoneEntry,
} from "@/content/gemstones";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Gemstone guide",
  description:
    "Wedding anniversary stones and birthstones by month — what each gemstone traditionally means, and the Benaiah pieces to look for when you are choosing one.",
  path: "/gemstone-guide",
  keywords: [
    "gemstone guide",
    "birthstone by month",
    "wedding anniversary stones",
    "gemstone meanings",
  ],
});

function GemstoneCard({ entry }: { entry: GemstoneEntry }) {
  return (
    <Link
      href={gemstonePageHref(entry.stone)}
      className="relative flex h-full flex-col rounded-lg border border-line bg-surface p-5 transition-colors duration-200 hover:border-gold/50"
      style={{ borderTopWidth: 3, borderTopColor: entry.accent }}
    >
      <p className="text-2xs uppercase tracking-label text-muted">{entry.label}</p>
      <p className="mt-3 font-display text-lg text-ink">{entry.stone}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted">{entry.meaning}</p>
      <span className="mt-auto pt-4 text-2xs uppercase tracking-label text-gold">Explore the stone</span>
    </Link>
  );
}

export default function GemstoneGuidePage() {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-page py-14 text-center lg:py-20">
          <p className="eyebrow">Choosing a stone</p>
          <h1 className="mx-auto mt-4 max-w-2xl text-[2.4rem] leading-[1.08] sm:text-[3rem]">
            Gemstone <span className="text-gold">gift guide</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[0.97rem] leading-[1.8] text-muted">
            Celebrate love, milestones and birthdays with gemstones rich in meaning. Explore the
            traditional wedding-anniversary stones and the birthstone for each month, each one
            linked to the pieces in the collection.
          </p>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <SectionHeading
          eyebrow="Anniversaries"
          title="Wedding anniversary gemstones"
          description="The stone traditionally given for each year, and the quality it is meant to stand for."
        />
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ANNIVERSARY_STONES.map((entry) => (
            <GemstoneCard key={entry.label} entry={entry} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="container-page py-16 lg:py-20">
          <SectionHeading
            eyebrow="Birthdays"
            title="Birthstone by month"
            description="A stone for the month someone was born — the simplest way to make a piece personal."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BIRTHSTONES.map((entry) => (
              <GemstoneCard key={entry.label} entry={entry} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-ink px-7 py-10 text-paper sm:flex-row sm:items-center lg:px-10">
          <div>
            <p className="text-2xs uppercase tracking-label text-gold">A stone that means something</p>
            <h2 className="mt-3 max-w-lg text-2xl leading-snug text-paper">
              Not sure which stone suits the piece you have in mind?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/70">
              Bring us the story — a birthday, an anniversary, an inherited stone — and we will
              help you choose the cut, colour and setting around it.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link href="/shop" className={buttonClass("gold", "md")}>
              Explore the collection
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <Link
              href="/bespoke"
              className="inline-flex h-11 items-center rounded-md border border-paper/25 px-5 text-sm text-paper transition-colors hover:border-paper/60"
            >
              Start a commission
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
