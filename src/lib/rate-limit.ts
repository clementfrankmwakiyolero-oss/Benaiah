/**
 * Lightweight in-memory rate limiter.
 *
 * Suitable for a single Node process (development, tests, a single VPS).
 * In a multi-instance serverless deployment, swap `store` for a shared
 * Redis/Upstash implementation — the public API stays the same.
 */
type Bucket = { count: number; resetAt: number };

const store = new Map<string, Bucket>();
let lastSweep = Date.now();

function sweep(now: number) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [key, bucket] of store) {
    if (bucket.resetAt <= now) store.delete(key);
  }
}

export type RateLimitResult = {
  success: boolean;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
};

export function rateLimit(
  key: string,
  options: { limit: number; windowMs: number },
): RateLimitResult {
  const now = Date.now();
  sweep(now);

  const existing = store.get(key);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + options.windowMs;
    store.set(key, { count: 1, resetAt });
    return {
      success: true,
      remaining: options.limit - 1,
      resetAt,
      retryAfterSeconds: Math.ceil(options.windowMs / 1000),
    };
  }

  existing.count += 1;
  const success = existing.count <= options.limit;
  return {
    success,
    remaining: Math.max(0, options.limit - existing.count),
    resetAt: existing.resetAt,
    retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

/** Clears limiter state — used by tests. */
export function resetRateLimits() {
  store.clear();
}

export const LIMITS = {
  signIn: { limit: 8, windowMs: 5 * 60_000 },
  signUp: { limit: 5, windowMs: 60 * 60_000 },
  passwordReset: { limit: 4, windowMs: 15 * 60_000 },
  commission: { limit: 5, windowMs: 60 * 60_000 },
  newsletter: { limit: 5, windowMs: 60 * 60_000 },
  checkout: { limit: 12, windowMs: 10 * 60_000 },
  upload: { limit: 20, windowMs: 60 * 60_000 },
  ai: { limit: 20, windowMs: 60 * 60_000 },
} as const;
