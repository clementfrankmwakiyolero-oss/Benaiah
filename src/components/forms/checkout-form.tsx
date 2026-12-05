"use client";

import { useActionState } from "react";
import { placeOrderAction } from "@/server/actions/cart";
import { initialActionState } from "@/lib/form";
import { Field, Input, Textarea } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { FormMessage } from "@/components/ui/form-message";

export function CheckoutForm({
  defaults,
  cardPaymentsEnabled,
}: {
  defaults: { name: string; email: string };
  cardPaymentsEnabled: boolean;
}) {
  const [state, action] = useActionState(placeOrderAction, initialActionState);
  const errors = state.errors ?? {};

  return (
    <form action={action} className="space-y-5" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="customerName" error={errors.customerName} required>
          <Input
            id="customerName"
            name="customerName"
            autoComplete="name"
            defaultValue={defaults.name}
            aria-invalid={Boolean(errors.customerName)}
            required
          />
        </Field>
        <Field label="E-mail" htmlFor="customerEmail" error={errors.customerEmail} required>
          <Input
            id="customerEmail"
            name="customerEmail"
            type="email"
            autoComplete="email"
            defaultValue={defaults.email}
            aria-invalid={Boolean(errors.customerEmail)}
            required
          />
        </Field>
      </div>

      <Field label="Phone" htmlFor="phone" error={errors.phone} hint="Optional — for delivery updates.">
        <Input id="phone" name="phone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} />
      </Field>

      <Field label="Street address" htmlFor="addressLine1" error={errors.addressLine1} required>
        <Input
          id="addressLine1"
          name="addressLine1"
          autoComplete="address-line1"
          aria-invalid={Boolean(errors.addressLine1)}
          required
        />
      </Field>

      <Field label="Apartment, suite, etc." htmlFor="addressLine2" error={errors.addressLine2} hint="Optional">
        <Input id="addressLine2" name="addressLine2" autoComplete="address-line2" />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="City" htmlFor="city" error={errors.city} required>
          <Input
            id="city"
            name="city"
            autoComplete="address-level2"
            aria-invalid={Boolean(errors.city)}
            required
          />
        </Field>
        <Field label="Postal code" htmlFor="postalCode" error={errors.postalCode}>
          <Input id="postalCode" name="postalCode" autoComplete="postal-code" />
        </Field>
      </div>

      <Field label="Country" htmlFor="country" error={errors.country} required>
        <Input
          id="country"
          name="country"
          autoComplete="country-name"
          defaultValue="Malawi"
          aria-invalid={Boolean(errors.country)}
          required
        />
      </Field>

      <Field
        label="Note to the atelier"
        htmlFor="notes"
        error={errors.notes}
        hint="Sizing, engraving or delivery instructions."
      >
        <Textarea id="notes" name="notes" rows={3} />
      </Field>

      {state.status === "error" ? <FormMessage state={state} /> : null}

      <SubmitButton
        pendingLabel={cardPaymentsEnabled ? "Opening secure payment…" : "Placing order…"}
        size="lg"
        className="w-full"
      >
        {cardPaymentsEnabled ? "Continue to secure payment" : "Place order"}
      </SubmitButton>

      <p className="text-center text-2xs leading-relaxed text-muted">
        {cardPaymentsEnabled
          ? "You will be taken to Stripe to pay by card. Your order is confirmed as soon as payment succeeds."
          : "No payment is taken online. The atelier will confirm availability and send an invoice."}
      </p>
    </form>
  );
}
