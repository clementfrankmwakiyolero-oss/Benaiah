"use client";

import { useActionState } from "react";
import { changePasswordAction } from "@/server/actions/account";
import { initialActionState } from "@/lib/form";
import { Field, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { FormMessage } from "@/components/ui/form-message";

export function PasswordForm() {
  const [state, action] = useActionState(changePasswordAction, initialActionState);
  const errors = state.errors ?? {};

  return (
    <form action={action} className="space-y-4" noValidate>
      <Field label="Current password" htmlFor="currentPassword" error={errors.currentPassword} required>
        <Input
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          aria-invalid={Boolean(errors.currentPassword)}
          required
        />
      </Field>

      <Field
        label="New password"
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
          required
        />
      </Field>

      <Field label="Confirm new password" htmlFor="confirmPassword" error={errors.confirmPassword} required>
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          aria-invalid={Boolean(errors.confirmPassword)}
          required
        />
      </Field>

      {state.status === "error" ? <FormMessage state={state} /> : null}

      <p className="text-xs leading-relaxed text-muted">
        Changing your password signs out every other device. You will be asked to sign in again.
      </p>

      <SubmitButton pendingLabel="Updating…">Update password</SubmitButton>
    </form>
  );
}
