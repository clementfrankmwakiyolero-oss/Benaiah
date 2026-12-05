"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signUpAction } from "@/server/actions/auth";
import { initialActionState } from "@/lib/form";
import { Checkbox, Field, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { FormMessage } from "@/components/ui/form-message";

export function SignUpForm() {
  const [state, action] = useActionState(signUpAction, initialActionState);
  const errors = state.errors ?? {};

  return (
    <form action={action} className="space-y-4" noValidate>
      <Field label="Your name" htmlFor="name" error={errors.name} required>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          defaultValue={state.values?.name}
          aria-invalid={Boolean(errors.name)}
          required
        />
      </Field>

      <Field label="E-mail" htmlFor="email" error={errors.email} required>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values?.email}
          aria-invalid={Boolean(errors.email)}
          required
        />
      </Field>

      <Field
        label="Password"
        htmlFor="password"
        error={errors.password}
        hint="At least 10 characters, including a number."
        required
      >
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={10}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "password-error" : "password-hint"}
          required
        />
      </Field>

      <Checkbox
        name="marketingOptIn"
        label="Send me the journal letter"
        description="Occasional notes on new pieces. Unsubscribe any time."
      />

      {state.status === "error" ? <FormMessage state={state} /> : null}

      <SubmitButton pendingLabel="Creating account…" className="w-full">
        Create account
      </SubmitButton>

      <p className="text-center text-xs leading-relaxed text-muted">
        Already have an account?{" "}
        <Link href="/sign-in" className="text-ink underline decoration-line underline-offset-4">
          Sign in
        </Link>
      </p>
    </form>
  );
}
