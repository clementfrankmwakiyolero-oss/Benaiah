import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Sparkles } from "lucide-react";
import { StylistChat } from "@/components/ai/stylist-chat";
import { buttonClass } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "AI jewellery stylist",
  description:
    "Describe the occasion, budget and stone you have in mind and the Benaiah AI stylist will suggest pieces from the collection — with a real jeweller one message away.",
  path: "/ai-stylist",
  keywords: ["AI jewellery stylist", "jewellery recommendation", "gemstone guide Malawi"],
});

export default function AiStylistPage() {
  return (
    <>
      <section className="border-b border-line bg-surface">
        <div className="container-page grid gap-8 py-12 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:py-16">
          <div>
            <p className="eyebrow inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.7} aria-hidden="true" />
              New · AI jewellery stylist
            </p>
            <h1 className="mt-4 max-w-2xl text-[2.4rem] leading-[1.06] sm:text-[3rem]">
              Tell us the moment. We will find the piece.
            </h1>
            <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-muted">
              Our stylist reads the collection, the gemstone guide and the way our pieces are made,
              then suggests a short list for the occasion and budget you describe. It is a starting
              point — every recommendation ends with a person at the bench in {BUSINESS.address.city}.
            </p>
          </div>
          <ul className="grid gap-3 text-sm text-muted sm:grid-cols-2 lg:grid-cols-1">
            <li className="rounded-lg border border-line bg-paper px-4 py-3">
              <p className="font-medium text-ink">Occasion first</p>
              <p className="mt-1 text-xs leading-relaxed">Engagements, birthdays, everyday pieces.</p>
            </li>
            <li className="rounded-lg border border-line bg-paper px-4 py-3">
              <p className="font-medium text-ink">Only real pieces</p>
              <p className="mt-1 text-xs leading-relaxed">Suggestions come from the live catalogue.</p>
            </li>
            <li className="rounded-lg border border-line bg-paper px-4 py-3">
              <p className="font-medium text-ink">A jeweller behind it</p>
              <p className="mt-1 text-xs leading-relaxed">Continue the conversation with a person.</p>
            </li>
          </ul>
        </div>
      </section>

      <div className="container-page grid gap-8 py-12 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-14 lg:py-16">
        <StylistChat />

        <aside className="space-y-5">
          <div className="rounded-xl border border-line bg-surface p-6">
            <p className="eyebrow">How to ask</p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              <li>
                <span className="text-ink">Who is it for?</span> A partner, a parent, yourself.
              </li>
              <li>
                <span className="text-ink">What is the occasion?</span> Engagement, anniversary,
                birthday, a first piece.
              </li>
              <li>
                <span className="text-ink">What is the budget?</span> A range is enough — we will
                stay inside it.
              </li>
              <li>
                <span className="text-ink">Any stone or metal?</span> Emerald, pearl, diamond, warm
                gold, cooler tones.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-ink px-6 py-7 text-paper">
            <MessageCircle className="h-5 w-5 text-gold" strokeWidth={1.6} aria-hidden="true" />
            <h2 className="mt-3 text-xl text-paper">Prefer a person?</h2>
            <p className="mt-2 text-sm leading-relaxed text-paper/70">
              Send a photograph or a rough idea to the atelier. Alexander and James answer between
              9am and 6pm CAT, Monday to Saturday.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {WHATSAPP_URL ? (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("gold", "md")}
                >
                  Chat on WhatsApp
                </a>
              ) : null}
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-md border border-paper/25 px-5 text-sm text-paper transition-colors hover:border-paper/60"
              >
                Contact the atelier
              </Link>
            </div>
          </div>

          <p className="px-1 text-2xs leading-relaxed text-muted">
            The stylist does not collect payment or reserve stock. Stone availability and final
            pricing are always confirmed by a person before an order is confirmed. See our{" "}
            <Link href="/legal/privacy" className="text-ink underline decoration-line underline-offset-4">
              privacy policy
            </Link>{" "}
            for how conversations are handled.
          </p>
        </aside>
      </div>
    </>
  );
}
