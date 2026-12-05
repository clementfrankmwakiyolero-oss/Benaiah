import type { Metadata } from "next";
import { SignUpForm } from "@/components/forms/sign-up-form";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Create an account",
  description: "Create a Benaiah account to track orders, save pieces and manage lifetime care.",
  path: "/sign-up",
  noIndex: true,
});

export default function SignUpPage() {
  return (
    <div>
      <p className="eyebrow">An account at the atelier</p>
      <h1 className="mt-3 text-[1.9rem] leading-tight">Create an account</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Keep your orders, wishlist and care record in one place. It takes a minute, and we only ask
        for what we need.
      </p>
      <div className="mt-6">
        <SignUpForm />
      </div>
    </div>
  );
}
