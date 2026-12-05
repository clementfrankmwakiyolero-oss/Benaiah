"use client";

import { useState, useTransition } from "react";
import { MailWarning } from "lucide-react";
import { resendVerificationAction } from "@/server/actions/auth";
import type { ActionState } from "@/lib/form";

export function ResendVerification() {
  const [result, setResult] = useState<ActionState | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-col gap-3 rounded-md border border-gold/25 bg-gold-soft/50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-2.5">
        <MailWarning className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden="true" />
        <div>
          <p className="text-[0.8125rem] font-medium text-ink">Confirm your e-mail address</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted">
            {result?.status === "success"
              ? result.message
              : "Confirm your address to receive order updates and care reminders."}
          </p>
        </div>
      </div>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const next = await resendVerificationAction();
            setResult(next);
          })
        }
        className="shrink-0 self-start rounded-md border border-ink/20 px-3 py-1.5 text-xs text-ink transition-colors hover:border-ink/45 disabled:opacity-60 sm:self-auto"
      >
        {pending ? "Sending…" : "Resend link"}
      </button>
    </div>
  );
}
