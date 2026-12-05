"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, Send, Sparkles } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

type Recommendation = {
  slug: string;
  name: string;
  priceCents: number;
  currency: string;
  image: string | null;
};

type Message = {
  role: "user" | "assistant";
  content: string;
  recommendations?: Recommendation[];
};

const greeting: Message = {
  role: "assistant",
  content:
    "Hello — I'm the Benaiah stylist. Tell me who the piece is for, the occasion and a rough budget, and I'll suggest a few pieces from the collection.",
};

const prompts = [
  "A gift for a 30th birthday",
  "Everyday gold under $1,000",
  "An engagement ring with a coloured stone",
  "Something with pearl",
];

export function StylistChat() {
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/stylist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.slice(-8).map((message) => ({
            role: message.role,
            content: message.content,
          })),
        }),
      });
      const data = (await response.json()) as {
        reply?: string;
        recommendations?: Recommendation[];
        error?: string;
      };
      if (!response.ok || !data.reply) {
        throw new Error(data.error ?? "The stylist is unavailable right now.");
      }
      setMessages([
        ...next,
        {
          role: "assistant",
          content: data.reply,
          recommendations: data.recommendations ?? [],
        },
      ]);
    } catch (error) {
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "I could not reach the stylist just now. Please try again, or message the atelier on WhatsApp.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
      <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
        <Sparkles className="h-4 w-4 text-gold" strokeWidth={1.7} aria-hidden="true" />
        <p className="text-sm font-medium text-ink">Benaiah stylist</p>
        <span className="ml-auto inline-flex items-center gap-1.5 text-2xs uppercase tracking-label text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
          Online
        </span>
      </div>

      <div className="max-h-[30rem] min-h-[20rem] space-y-4 overflow-y-auto px-4 py-5 sm:px-5" aria-live="polite">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed",
                message.role === "user"
                  ? "bg-ink text-paper"
                  : "border border-line bg-paper text-ink",
              )}
            >
              <p className="whitespace-pre-line">{message.content}</p>

              {message.recommendations && message.recommendations.length > 0 ? (
                <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
                  {message.recommendations.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/shop/${item.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-[0.8125rem] transition-colors hover:bg-ink/[0.04]"
                      >
                        <span className="truncate text-ink">{item.name}</span>
                        <span className="shrink-0 tabular-nums text-muted">
                          {formatPrice(item.priceCents, item.currency)}
                        </span>
                        <ArrowRight
                          className="h-3 w-3 shrink-0 text-muted transition-transform group-hover:translate-x-0.5"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        ))}

        {loading ? (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-4 py-3 text-sm text-muted">
              <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.8} aria-hidden="true" />
              Looking through the collection…
            </div>
          </div>
        ) : null}

        <div ref={endRef} />
      </div>

      <div className="border-t border-line px-4 py-4 sm:px-5">
        <div className="flex flex-wrap gap-2">
          {prompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void send(prompt)}
              disabled={loading}
              className="rounded-full border border-line px-3 py-1.5 text-2xs text-muted transition-colors hover:border-ink/30 hover:text-ink disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            void send(input);
          }}
          className="mt-3 flex items-end gap-2"
        >
          <label htmlFor="stylist-message" className="sr-only">
            Your message
          </label>
          <textarea
            id="stylist-message"
            rows={2}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void send(input);
              }
            }}
            placeholder="Tell me about the piece you have in mind…"
            maxLength={1200}
            className="min-h-[2.75rem] flex-1 resize-none rounded-md border border-line bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-ink/30 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || input.trim().length === 0}
            aria-label="Send message"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-ink text-paper transition-colors hover:bg-ink/90 disabled:opacity-40"
          >
            <Send className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </form>
        <p className="mt-2 text-2xs leading-relaxed text-muted">
          AI guidance is a starting point. Prices and availability are confirmed by the atelier.
        </p>
      </div>
    </div>
  );
}
