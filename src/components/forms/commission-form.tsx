"use client";

import { useActionState } from "react";
import { Check } from "lucide-react";
import { submitCommissionAction } from "@/server/actions/public";
import { initialActionState } from "@/lib/form";
import { BUDGET_RANGES } from "@/lib/constants";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { FormMessage } from "@/components/ui/form-message";

export function CommissionForm() {
  const [state, action] = useActionState(submitCommissionAction, initialActionState);

  if (state.status === "success") {
    return (
      <div className="rounded-lg border border-success/25 bg-success/5 p-6 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-success/10 text-success">
          <Check className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </div>
        <h3 className="mt-3 text-lg">Enquiry received</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">{state.message}</p>
        <p className="mt-4 text-xs text-muted">
          A copy has been logged in your account if you were signed in.
        </p>
      </div>
    );
  }

  const errors = state.errors ?? {};
  const values = state.values ?? {};

  return (
    <form action={action} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name" error={errors.name} required>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            defaultValue={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            required
          />
        </Field>
        <Field label="E-mail" htmlFor="email" error={errors.email} required>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={values.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone" htmlFor="phone" hint="Optional" error={errors.phone}>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={values.phone}
            aria-invalid={Boolean(errors.phone)}
          />
        </Field>
        <Field label="Budget" htmlFor="budgetRange" error={errors.budgetRange} required>
          <Select
            id="budgetRange"
            name="budgetRange"
            defaultValue={values.budgetRange}
            aria-invalid={Boolean(errors.budgetRange)}
            required
          >
            <option value="" disabled>
              Choose a range
            </option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field
        label="What would you like to make?"
        htmlFor="message"
        error={errors.message}
        hint="Stones you own, a shape you have in mind, timing — anything helps."
        required
      >
        <Textarea
          id="message"
          name="message"
          rows={5}
          defaultValue={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : "message-hint"}
          required
        />
      </Field>

      {state.status === "error" && !Object.keys(errors).length ? <FormMessage state={state} /> : null}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <SubmitButton pendingLabel="Sending…" size="md">
          Send enquiry
        </SubmitButton>
        <p className="text-xs leading-relaxed text-muted">
          We reply within two working days. No deposit is taken here.
        </p>
      </div>
    </form>
  );
}
