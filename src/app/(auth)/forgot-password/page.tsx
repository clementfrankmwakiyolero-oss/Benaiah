import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/forms/forgot-password-form";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Reset your password",
  description: "Request a password reset link for your Benaiah account.",
  path: "/forgot-password",
  noIndex: true,
});

export default function ForgotPasswordPage() {
  return (
    <div>
      <p className="eyebrow">Account recovery</p>
      <h1 className="mt-3 text-[1.9rem] leading-tight">Forgot your password?</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Enter the e-mail address on your account and we will send a link to choose a new password.
      </p>
      <div className="mt-6">
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
