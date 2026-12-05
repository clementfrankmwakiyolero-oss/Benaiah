import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "@/content/faq";
import { faqJsonLd, buildMetadata } from "@/lib/seo";
import { buttonClass } from "@/components/ui/button";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Care & frequently asked questions",
  description:
    "Sizing, delivery, returns, lifetime care and how bespoke commissions work — answers from the Benaiah atelier.",
  path: "/faq",
});

const groups = ["Buying", "Orders", "Care", "Bespoke", "Account"];

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="container-page py-12 lg:py-16">
          <p className="eyebrow">Help</p>
          <h1 className="mt-4 max-w-2xl text-[2.4rem] leading-[1.06] sm:text-[3rem]">
            Questions, answered plainly.
          </h1>
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
            If something is not here,{" "}
            {BUSINESS.email ? (
              <>
                write to{" "}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-ink underline decoration-line underline-offset-4"
                >
                  {BUSINESS.email}
                </a>
              </>
            ) : (
              <Link href="/contact" className="text-ink underline decoration-line underline-offset-4">
                contact the atelier
              </Link>
            )}{" "}
            — a person reads it, usually the same day.
          </p>
        </div>
      </section>

      <div className="container-page grid gap-10 py-12 lg:grid-cols-[200px_1fr] lg:gap-16 lg:py-16">
        <nav aria-label="FAQ sections" className="hidden lg:block">
          <p className="eyebrow mb-4">Sections</p>
          <ul className="space-y-2.5">
            {groups.map((group) => (
              <li key={group}>
                <a
                  href={`#${group.toLowerCase()}`}
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {group}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 border-t border-line pt-5">
            <p className="text-xs leading-relaxed text-muted">
              Still stuck? The atelier answers the phone between ten and six.
            </p>
            <Link href="/contact" className={buttonClass("outline", "sm", "mt-3 w-full")}>
              Contact us
            </Link>
          </div>
        </nav>

        <div className="space-y-10">
          {groups.map((group) => {
            const items = faqs.filter((item) => item.group === group);
            if (items.length === 0) return null;
            return (
              <section key={group} id={group.toLowerCase()} aria-labelledby={`${group}-heading`}>
                <h2 id={`${group}-heading`} className="text-xl">
                  {group}
                </h2>
                <div className="mt-4 divide-y divide-line rounded-lg border border-line bg-surface">
                  {items.map((item) => (
                    <details key={item.question} className="group px-5 py-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-ink">
                        {item.question}
                        <span
                          className="shrink-0 text-lg leading-none text-muted transition-transform duration-200 group-open:rotate-45"
                          aria-hidden="true"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(faqs.map((item) => ({ question: item.question, answer: item.answer })))),
        }}
      />
    </>
  );
}
