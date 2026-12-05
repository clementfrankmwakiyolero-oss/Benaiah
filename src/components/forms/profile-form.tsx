"use client";

import { useActionState } from "react";
import { updateProfileAction } from "@/server/actions/account";
import { initialActionState } from "@/lib/form";
import { Checkbox, Field, Input } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { FormMessage } from "@/components/ui/form-message";

export function ProfileForm({
  name,
  email,
  marketingOptIn,
}: {
  name: string;
  email: string;
  marketingOptIn: boolean;
}) {
  const [state, action] = useActionState(updateProfileAction, initialActionState);
  const errors = state.errors ?? {};

  return (
    <form action={action} className="space-y-4" noValidate>
      <Field label="Name" htmlFor="name" error={errors.name} required>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          defaultValue={name}
          aria-invalid={Boolean(errors.name)}
          required
        />
      </Field>

      <Field
        label="E-mail"
        htmlFor="email"
        error={errors.email}
        hint="Changing this will require confirming the new address."
        required
      >
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={email}
          aria-invalid={Boolean(errors.email)}
          required
        />
      </Field>

      <Checkbox
        name="marketingOptIn"
        label="Send me the journal letter"
        description="Occasional notes on new pieces and atelier news."
        defaultChecked={marketingOptIn}
      />

      {state.status !== "idle" ? <FormMessage state={state} /> : null}

      <div className="pt-1">
        <SubmitButton pendingLabel="Saving…">Save changes</SubmitButton>
      </div>
    </form>
  );
}
