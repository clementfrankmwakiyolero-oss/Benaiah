"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button, buttonClass } from "@/components/ui/button";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] unhandled error", error);
  }, [error]);

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-danger/25 bg-danger/5 text-danger">
        <AlertTriangle className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <h1 className="mt-5 text-[1.8rem] leading-tight sm:text-[2.2rem]">Something went wrong</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        We have logged the problem and will look into it. Nothing you did caused it, and no payment
        has been taken twice.
      </p>
      {error.digest ? (
        <p className="mt-3 font-mono text-2xs uppercase tracking-label text-muted">
          Reference {error.digest}
        </p>
      ) : null}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={reset} size="md">
          <RotateCcw className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          Try again
        </Button>
        <Link href="/" className={buttonClass("secondary", "md")}>
          Return home
        </Link>
      </div>
    </div>
  );
}
