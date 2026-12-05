"use client";

import Link from "next/link";
import { useActionState } from "react";
import { forgotPasswordAction } from "@/server/actions/auth";
import { initialActionState } from "@/lib/form";
import { Field, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { FormMessage } from "@/components/ui/form-message";

export function ForgotPasswordForm() {
  const [state, action] = useActionState(forgotPasswordAction, initialActionState);
  const errors = state.errors ?? {};

  if (state.status === "success") {
    return (
      <div className="space-y-5">
        <FormMessage state={state} />
        <p className="text-sm leading-relaxed text-muted">
          The link expires in one hour. If it does not arrive, check your spam folder before
          requesting another.
        </p>
        <Link
          href="/sign-in"
          className="inline-flex text-sm text-ink underline decoration-line underline-offset-4"
        >
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4" noValidate>
      <Field label="E-mail" htmlFor="email" error={errors.email} required>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          required
        />
      </Field>

      {state.status === "error" ? <FormMessage state={state} /> : null}

      <SubmitButton pendingLabel="Sending…" className="w-full">
        Send reset link
      </SubmitButton>

      <p className="text-center text-xs text-muted">
        <Link href="/sign-in" className="text-ink underline decoration-line underline-offset-4">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}
