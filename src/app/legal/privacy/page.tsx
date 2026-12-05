import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy policy",
  description:
    "How Benaiah Jewelry Architects collects, uses and protects personal data, your rights, and how to request an export or deletion.",
  path: "/legal/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="container-page max-w-3xl py-12 lg:py-16">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-4 text-[2.2rem] leading-[1.1]">Privacy policy</h1>
      <p className="mt-3 text-xs text-muted">Last updated 5 December 2026</p>

      <div className="prose-editorial mt-10">
        <p>
          {BUSINESS.legalName} is the data controller for personal information collected through this
          website. We keep the amount of data we hold to the minimum needed to make, sell and care for
          jewellery.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Account data</strong> — name, e-mail address, hashed password, marketing
            preference and, if you confirm it, your e-mail verification status.
          </li>
          <li>
            <strong>Order data</strong> — the pieces you ordered, delivery name and address, contact
            details, order notes and payment status. Card details are handled by Stripe and never
            reach our servers.
          </li>
          <li>
            <strong>Commission data</strong> — the details you choose to send us about a bespoke
            project, including photographs if you provide them.
          </li>
          <li>
            <strong>Technical data</strong> — session records (approximate device and IP address),
            and an audit log of account security events.
          </li>
        </ul>

        <h2>Why we use it</h2>
        <p>
          To perform our contract with you (taking payment, making and delivering your order,
          providing lifetime care); to comply with legal obligations such as tax and consumer law;
          and, where you have opted in, to send occasional journal letters. We do not sell personal
          data and we do not use it for automated profiling or advertising.
        </p>

        <h2>AI jewellery stylist</h2>
        <p>
          Messages you send to the AI jewellery stylist are used to generate a reply and are rate
          limited. When a model provider is configured, the conversation is sent to that provider to
          produce the answer. Do not include payment details, passwords or other sensitive personal
          information in the chat. You can always contact the atelier directly instead.
        </p>

        <h2>Cookies</h2>
        <p>
          We use strictly necessary cookies only: a session cookie to keep you signed in, a signed
          cookie for your shopping bag, and a preference cookie for light or dark mode. We do not set
          analytics or advertising cookies, so no consent banner is required.
        </p>

        <h2>Sharing</h2>
        <p>
          We share the minimum necessary with our payment processor (Stripe), our insured courier and
          our e-mail delivery provider. Where a stone requires certification, your name is shared with
          the grading laboratory. All processors act under contract and outside Malawi only with
          appropriate safeguards.
        </p>

        <h2>Retention</h2>
        <p>
          Account data is kept while your account is open. Order records are retained for six years
          to meet tax and warranty obligations. Audit logs are kept for 24 months. Marketing
          preferences are kept until you withdraw consent.
        </p>

        <h2>Your rights</h2>
        <p>
          Subject to applicable data protection law, you may access, correct, export or delete your
          data, object to processing, or withdraw consent at any time. Every account can download a
          full export from Account → Settings, and can delete the account there. You may also complain
          to the relevant supervisory authority in Malawi.
        </p>

        <h2>Security</h2>
        <p>
          Passwords are hashed with bcrypt and never stored in readable form. Sessions are held in
          server-side records and delivered as http-only, same-site cookies. All traffic is encrypted
          in transit. Access to customer records is limited to the people who run the atelier, and
          every privileged action is logged.
        </p>

        <h2>Contact</h2>
        <p>
          Data requests:{" "}
          {BUSINESS.privacyEmail ? (
            <a
              href={`mailto:${BUSINESS.privacyEmail}`}
              className="text-ink underline decoration-line underline-offset-4"
            >
              {BUSINESS.privacyEmail}
            </a>
          ) : (
            <Link href="/contact" className="text-ink underline decoration-line underline-offset-4">
              our contact page
            </Link>
          )}
          . Postal address: {BUSINESS.address.full}. We respond within 30 days.
        </p>
      </div>
    </div>
  );
}
