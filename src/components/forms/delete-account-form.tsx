"use client";

import { useActionState, useState } from "react";
import { deleteAccountAction } from "@/server/actions/account";
import { initialActionState } from "@/lib/form";
import { Field, Input } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form-message";

export function DeleteAccountForm() {
  const [state, action] = useActionState(deleteAccountAction, initialActionState);
  const [open, setOpen] = useState(false);
  const errors = state.errors ?? {};

  if (!open) {
    return (
      <Button type="button" variant="danger" size="md" onClick={() => setOpen(true)}>
        Delete account
      </Button>
    );
  }

  return (
    <form action={action} className="space-y-4" noValidate>
      <p className="text-xs leading-relaxed text-danger">
        This removes your profile, wishlist and notification history immediately. It cannot be
        undone. Order records required for tax and warranty are retained, anonymised.
      </p>

      <Field label="Your password" htmlFor="delete-password" error={errors.password} required>
        <Input
          id="delete-password"
          name="password"
          type="password"
          autoComplete="current-password"
          aria-invalid={Boolean(errors.password)}
          required
        />
      </Field>

      <Field
        label="Type DELETE to confirm"
        htmlFor="delete-confirmation"
        error={errors.confirmation}
        required
      >
        <Input
          id="delete-confirmation"
          name="confirmation"
          autoComplete="off"
          aria-invalid={Boolean(errors.confirmation)}
          required
        />
      </Field>

      {state.status === "error" ? <FormMessage state={state} /> : null}

      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="danger" size="md">
          Permanently delete
        </Button>
        <Button type="button" variant="ghost" size="md" onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
