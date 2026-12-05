"use client";

import { BUSINESS } from "@/lib/site";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ background: "#faf7f2", color: "#1a1815", fontFamily: "system-ui, sans-serif" }}>
        <main
          style={{
            minHeight: "100dvh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <p style={{ letterSpacing: "0.3em", textTransform: "uppercase", fontSize: 11, color: "#a37d48" }}>
            Benaiah
          </p>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 500, marginTop: "1rem" }}>
            The atelier is momentarily closed
          </h1>
          <p style={{ marginTop: "0.75rem", maxWidth: 420, fontSize: 14, lineHeight: 1.6, color: "#787065" }}>
            Something unexpected broke the page. Please try again
            {BUSINESS.email ? ` — if it persists, write to ${BUSINESS.email}.` : "."}
          </p>
          <button
            onClick={reset}
            style={{
              marginTop: "1.5rem",
              background: "#1a1815",
              color: "#faf7f2",
              border: 0,
              borderRadius: 6,
              padding: "0.7rem 1.25rem",
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
          {error.digest ? (
            <p style={{ marginTop: "1rem", fontSize: 11, color: "#8c857a" }}>Reference {error.digest}</p>
          ) : null}
        </main>
      </body>
    </html>
  );
}
