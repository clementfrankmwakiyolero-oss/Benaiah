import type { Metadata } from "next";
import Link from "next/link";
import { ResetPasswordForm } from "@/components/forms/reset-password-form";
import { findValidResetToken } from "@/server/auth-tokens";
import { Alert } from "@/components/ui/surface";
import { buttonClass } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export const metadata: Metadata = buildMetadata({
  title: "Choose a new password",
  description: "Set a new password for your Benaiah account.",
  path: "/reset-password",
  noIndex: true,
});

export default async function ResetPasswordPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const token = typeof params.token === "string" ? params.token : "";
  const record = token ? await findValidResetToken(token) : null;

  if (!record) {
    return (
      <div>
        <p className="eyebrow">Account recovery</p>
        <h1 className="mt-3 text-[1.9rem] leading-tight">This link has expired</h1>
        <Alert tone="danger" className="mt-5">
          Reset links are valid for one hour and can only be used once. Request a fresh one and it
          will arrive in a moment.
        </Alert>
        <div className="mt-6 flex flex-col gap-2">
          <Link href="/forgot-password" className={buttonClass("primary", "md", "w-full")}>
            Request a new link
          </Link>
          <Link href="/sign-in" className={buttonClass("ghost", "md", "w-full")}>
            Back to sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p className="eyebrow">Account recovery</p>
      <h1 className="mt-3 text-[1.9rem] leading-tight">Choose a new password</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Setting a new password for <span className="text-ink">{record.user.email}</span>. All other
        devices will be signed out.
      </p>
      <div className="mt-6">
        <ResetPasswordForm token={token} />
      </div>
    </div>
  );
}
