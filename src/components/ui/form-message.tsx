"use client";

import { useActionState } from "react";
import type { ActionState } from "@/lib/form";

/** Renders a success or error message for a `useActionState` form. */
export function FormMessage({ state }: { state: ActionState }) {
  if (state.status === "idle" || !state.message) return null;
  return (
    <p
      role={state.status === "error" ? "alert" : "status"}
      className={
        state.status === "error"
          ? "rounded-md border border-danger/25 bg-danger/5 px-3.5 py-2.5 text-[0.8125rem] leading-relaxed text-danger"
          : "rounded-md border border-success/25 bg-success/5 px-3.5 py-2.5 text-[0.8125rem] leading-relaxed text-success"
      }
    >
      {state.message}
    </p>
  );
}

export type AuthFormState = ActionState;
export { useActionState };
