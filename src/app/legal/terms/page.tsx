import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms & conditions",
  description:
    "Terms of sale for Benaiah Jewelry Architects: orders, card payments, delivery, returns, bespoke commissions, warranty and liability.",
  path: "/legal/terms",
});

export default function TermsPage() {
  return (
    <div className="container-page max-w-3xl py-12 lg:py-16">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-4 text-[2.2rem] leading-[1.1]">Terms &amp; conditions</h1>
      <p className="mt-3 text-xs text-muted">
        Last updated 5 December 2026 · {BUSINESS.legalName}
      </p>

      <div className="prose-editorial mt-10">
        <p>
          These terms govern purchases from {BUSINESS.legalName} (“Benaiah”, “we”, “us”), a business
          registered with the Malawi Business Registrar, whose atelier is at {BUSINESS.address.full}.
          By placing an order you accept these terms.
        </p>

        <h2>1. Orders and acceptance</h2>
        <p>
          An order is an offer to buy. A contract forms when we send an order confirmation e-mail and,
          where payment is taken online, when that payment succeeds. We may decline an order where a
          piece is no longer available, where a pricing error is evident, or where we suspect fraud.
          If we decline, any payment is refunded in full.
        </p>

        <h2>2. Prices and payment</h2>
        <p>
          Prices are shown in US dollars and include applicable taxes where required. For deliveries
          outside Malawi, import duties and local taxes are the responsibility of the recipient.
          Card payments are processed by Stripe on its hosted checkout page; Benaiah never receives
          or stores your card details. Bespoke commissions require a 50% deposit with the balance due
          before dispatch.
        </p>

        <h2>3. Making and delivery</h2>
        <p>
          In-stock pieces are dispatched within two working days. Made-to-order pieces are estimated
          at four to six weeks; bespoke commissions at six to ten weeks from approval of the final
          design. All deliveries are fully insured and require a signature. Risk passes to you on
          delivery; title passes on full payment.
        </p>

        <h2>4. Returns</h2>
        <p>
          Unworn, non-personalised pieces may be returned within 30 days of delivery for a full
          refund, in their original packaging and with all documentation. Engraved and bespoke pieces
          are made specifically for you and cannot be returned, though we will always correct a fault
          or adjust sizing free of charge. This does not affect any statutory rights that apply to
          your purchase.
        </p>

        <h2>5. Bespoke commissions</h2>
        <p>
          Commission quotes are valid for 30 days. Deposits become non-refundable once metal is
          ordered or stones are purchased on your behalf. Where you supply metal or stones, we will
          assess them before work begins and are not liable for pre-existing flaws discovered during
          setting, provided we tell you about them promptly.
        </p>

        <h2>6. Warranty and lifetime care</h2>
        <p>
          Every piece is warranted against defects in materials and workmanship for two years from
          delivery. Cleaning and polishing, and one resize per ring, are complimentary for as long as
          you own the piece. Wear and accidental damage are not covered but are repaired at cost,
          always with a quote before work begins.
        </p>

        <h2>7. Intellectual property</h2>
        <p>
          Designs, photography and text on this site belong to {BUSINESS.legalName}. Bespoke designs
          remain our intellectual property; we will not reproduce a commission for another customer
          without your written permission.
        </p>

        <h2>8. Liability</h2>
        <p>
          Our liability for any claim is limited to the price paid for the piece concerned. We do not
          exclude liability for death or personal injury caused by negligence, for fraud, or for any
          matter that cannot lawfully be excluded.
        </p>

        <h2>9. Governing law</h2>
        <p>
          These terms are governed by the laws of Malawi, and the courts of Malawi have exclusive
          jurisdiction, without prejudice to any consumer protection you are entitled to in your
          country of residence.
        </p>

        <h2>10. Contact</h2>
        <p>
          Questions about these terms:{" "}
          {BUSINESS.email ? (
            <a href={`mailto:${BUSINESS.email}`} className="text-ink underline decoration-line underline-offset-4">
              {BUSINESS.email}
            </a>
          ) : (
            <Link href="/contact" className="text-ink underline decoration-line underline-offset-4">
              our contact page
            </Link>
          )}
          , or write to {BUSINESS.address.full}.
        </p>
      </div>
    </div>
  );
}
