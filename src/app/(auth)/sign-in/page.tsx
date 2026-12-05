import type { Metadata } from "next";
import Link from "next/link";
import { SignInForm } from "@/components/forms/sign-in-form";
import { Alert } from "@/components/ui/surface";
import { buildMetadata } from "@/lib/seo";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export const metadata: Metadata = buildMetadata({
  title: "Sign in",
  description: "Sign in to follow your orders, wishlist and bespoke commissions.",
  path: "/sign-in",
  noIndex: true,
});

export default async function SignInPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : undefined;
  const showReset = params.reset === "1";
  const showPasswordChanged = params.passwordChanged === "1";
  const verified = params.verified === "1";

  return (
    <div>
      <p className="eyebrow">Welcome back</p>
      <h1 className="mt-3 text-[1.9rem] leading-tight">Sign in</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Follow your orders, save pieces and manage care for anything you own.
      </p>

      <div className="mt-6 space-y-3">
        {showReset ? (
          <Alert tone="success">Your password has been reset. Sign in with your new password.</Alert>
        ) : null}
        {showPasswordChanged ? (
          <Alert tone="success">Password changed. Please sign in again.</Alert>
        ) : null}
        {verified ? (
          <Alert tone="success">Your e-mail is confirmed. Welcome to Benaiah.</Alert>
        ) : null}
      </div>

      <div className="mt-6">
        <SignInForm next={next} />
      </div>

      <p className="mt-6 text-center text-xs leading-relaxed text-muted">
        New to Benaiah?{" "}
        <Link href="/sign-up" className="text-ink underline decoration-line underline-offset-4">
          Create an account
        </Link>
      </p>
    </div>
  );
}
