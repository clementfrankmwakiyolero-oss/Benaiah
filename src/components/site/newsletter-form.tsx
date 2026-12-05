"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, Check } from "lucide-react";
import { subscribeNewsletterAction } from "@/server/actions/public";
import { initialActionState } from "@/lib/form";

function SubmitIcon() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label="Subscribe"
      className="flex h-9 w-9 items-center justify-center rounded-md bg-ink text-paper transition-colors hover:bg-ink/85 disabled:opacity-60"
    >
      {pending ? (
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-[1.5px] border-current border-t-transparent" />
      ) : (
        <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  );
}

export function NewsletterForm({ source = "footer" }: { source?: string }) {
  const [state, action] = useActionState(subscribeNewsletterAction, initialActionState);

  if (state.status === "success") {
    return (
      <div className="flex items-center gap-2 border-b border-line pb-2.5 text-sm text-success" role="status">
        <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        <span>{state.message}</span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <form action={action} className="flex items-center gap-2 border-b border-line pb-2.5">
        <input type="hidden" name="source" value={source} />
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Your e-mail"
          aria-label="E-mail address for the journal letter"
          className="h-9 w-full bg-transparent text-sm text-ink placeholder:text-muted/80 focus:outline-none"
        />
        <SubmitIcon />
      </form>
      {state.status === "error" ? (
        <p className="text-xs text-danger" role="alert">
          {state.message}
        </p>
      ) : (
        <p className="text-xs leading-relaxed text-muted">
          Occasional letters on new pieces and atelier notes. No noise.
        </p>
      )}
    </div>
  );
}
