"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signInAction } from "@/server/actions/auth";
import { initialActionState } from "@/lib/form";
import { Field, Input, Checkbox } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { FormMessage } from "@/components/ui/form-message";

export function SignInForm({ next }: { next?: string }) {
  const [state, action] = useActionState(signInAction, initialActionState);
  const errors = state.errors ?? {};

  return (
    <form action={action} className="space-y-4" noValidate>
      <input type="hidden" name="next" value={next ?? ""} />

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
        action={
          <Link
            href="/forgot-password"
            className="text-xs text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink"
          >
            Forgot?
          </Link>
        }
        required
      >
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          aria-invalid={Boolean(errors.password)}
          required
        />
      </Field>

      <Checkbox name="remember" label="Keep me signed in on this device" defaultChecked />

      {state.status === "error" ? <FormMessage state={state} /> : null}

      <SubmitButton pendingLabel="Signing in…" className="w-full">
        Sign in
      </SubmitButton>
    </form>
  );
}
