"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  copy: string;
  href: string;
  cta: string;
  secondaryHref?: string;
  secondaryCta?: string;
};

export type HeroAsideCard = {
  image: string;
  alt: string;
  label: string;
  caption: string;
  href: string;
};

export function HeroSlider({
  slides,
  aside,
}: {
  slides: HeroSlide[];
  aside: HeroAsideCard[];
}) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const active = slides[index] ?? slides[0];

  function go(next: number) {
    setIndex((next + count) % count);
  }

  return (
    <section aria-label="Featured" className="border-b border-line">
      <div className="container-page grid gap-4 py-6 lg:grid-cols-[1.85fr_1fr] lg:gap-5 lg:py-10">
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Featured pieces"
          className="relative overflow-hidden rounded-xl border border-line bg-ink"
        >
          <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[30rem]">
            {active ? (
              <Image
                key={active.image}
                src={active.image}
                alt={active.alt}
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="animate-fade-in object-cover"
              />
            ) : null}
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/5"
              aria-hidden="true"
            />

            <div aria-live="polite" className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
              <p className="text-2xs uppercase tracking-label text-paper/70">{active?.eyebrow}</p>
              <h1 className="mt-3 max-w-lg text-[1.9rem] leading-[1.07] text-paper sm:text-[2.6rem]">
                {active?.title}
              </h1>
              <p className="mt-3 hidden max-w-md text-sm leading-relaxed text-paper/75 sm:block">
                {active?.copy}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <Link href={active?.href ?? "/shop"} className={buttonClass("gold", "md")}>
                  {active?.cta}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </Link>
                {active?.secondaryHref ? (
                  <Link
                    href={active.secondaryHref}
                    className="inline-flex h-11 items-center rounded-md border border-paper/30 px-5 text-sm text-paper transition-colors hover:border-paper/70"
                  >
                    {active.secondaryCta}
                  </Link>
                ) : null}
              </div>
            </div>

            <div className="absolute right-4 top-4 flex gap-1.5">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/35 text-paper backdrop-blur transition-colors hover:bg-ink/60"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/35 text-paper backdrop-blur transition-colors hover:bg-ink/60"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            <div className="absolute bottom-6 right-6 hidden items-center gap-1.5 sm:flex">
              {slides.map((slide, slideIndex) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setIndex(slideIndex)}
                  aria-label={`Go to slide ${slideIndex + 1}: ${slide.title}`}
                  aria-current={slideIndex === index ? "true" : undefined}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    slideIndex === index
                      ? "w-6 bg-paper"
                      : "w-1.5 bg-paper/50 hover:bg-paper/80",
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
          {aside.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative block min-h-[12rem] overflow-hidden rounded-xl border border-line bg-surface"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <div>
                  <p className="text-2xs uppercase tracking-label text-paper/70">{card.label}</p>
                  <p className="mt-1 font-display text-lg text-paper">{card.caption}</p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper/15 text-paper backdrop-blur">
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
