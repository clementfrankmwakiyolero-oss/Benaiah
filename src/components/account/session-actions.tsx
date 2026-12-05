"use client";

import { useState, useTransition } from "react";
import { revokeOtherSessionsAction } from "@/server/actions/auth";
import { Button } from "@/components/ui/button";

export function RevokeSessionsButton() {
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        loading={pending}
        onClick={() =>
          startTransition(async () => {
            const result = await revokeOtherSessionsAction();
            setMessage(result.message ?? null);
          })
        }
      >
        Sign out other devices
      </Button>
      {message ? (
        <p className="text-xs text-success" role="status">
          {message}
        </p>
      ) : null}
    </div>
  );
}
