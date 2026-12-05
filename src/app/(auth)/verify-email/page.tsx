import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MailX } from "lucide-react";
import { consumeVerifyEmailToken } from "@/server/auth-tokens";
import { buttonClass } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export const metadata: Metadata = buildMetadata({
  title: "Confirm your e-mail",
  description: "Confirm the e-mail address on your Benaiah account.",
  path: "/verify-email",
  noIndex: true,
});

export default async function VerifyEmailPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const token = typeof params.token === "string" ? params.token : undefined;

  if (!token) {
    return (
      <div>
        <p className="eyebrow">Account</p>
        <h1 className="mt-3 text-[1.9rem] leading-tight">Check your inbox</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          We have sent a confirmation link to the address on your account. Following it activates
          order updates and care reminders. Links are valid for 24 hours.
        </p>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Nothing arrived? Check your spam folder, then request a new link from your account page.
        </p>
        <Link href="/account" className={buttonClass("primary", "md", "mt-6 w-full")}>
          Go to your account
        </Link>
      </div>
    );
  }

  const result = await consumeVerifyEmailToken(token);

  if (!result.ok) {
    return (
      <div>
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-danger/25 bg-danger/5 text-danger">
          <MailX className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-[1.9rem] leading-tight">
          {result.reason === "expired" ? "This link has expired" : "That link is not valid"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Confirmation links are valid for 24 hours and can only be used once. Sign in and request a
          new one from your account page — it takes a moment.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Link href="/sign-in" className={buttonClass("primary", "md", "w-full")}>
            Sign in
          </Link>
          <Link href="/contact" className={buttonClass("ghost", "md", "w-full")}>
            Contact the atelier
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-success/25 bg-success/5 text-success">
        <CheckCircle2 className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <h1 className="mt-4 text-[1.9rem] leading-tight">E-mail confirmed</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        <span className="text-ink">{result.email}</span> is confirmed. You will now receive order
        updates and care reminders.
      </p>
      <div className="mt-6 flex flex-col gap-2">
        <Link href="/account" className={buttonClass("primary", "md", "w-full")}>
          Go to your account
        </Link>
        <Link href="/shop" className={buttonClass("secondary", "md", "w-full")}>
          Browse the collection
        </Link>
      </div>
    </div>
  );
}
