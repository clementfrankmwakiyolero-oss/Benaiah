import { headers } from "next/headers";

/**
 * Defense-in-depth CSRF protection for mutation endpoints.
 *
 * Session cookies are `SameSite=Lax`, server actions carry an encrypted action
 * id, and every mutating request path additionally asserts that the request
 * originates from our own site.
 */
export async function assertSameOrigin() {
  const headerList = await headers();
  const origin = headerList.get("origin");
  const referer = headerList.get("referer");
  const host = headerList.get("host");

  if (!host) throw new Error("Missing host header");

  const allowedHosts = new Set([host]);
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    try {
      allowedHosts.add(new URL(process.env.NEXT_PUBLIC_SITE_URL).host);
    } catch {
      // ignore malformed configuration; host check still applies
    }
  }

  const candidate = origin ?? (referer ? safeOrigin(referer) : null);
  if (!candidate) {
    // Same-origin form posts from older browsers may omit both headers.
    return;
  }

  const candidateUrl = safeUrl(candidate);
  if (!candidateUrl || !allowedHosts.has(candidateUrl.host)) {
    throw new Error("Cross-origin request rejected");
  }
}

function safeUrl(value: string) {
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

function safeOrigin(referer: string) {
  const url = safeUrl(referer);
  return url ? url.origin : null;
}

/** Best-effort client IP for rate limiting and audit trails. */
export async function clientIp() {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return headerList.get("x-real-ip") ?? "unknown";
}

export async function userAgent() {
  const headerList = await headers();
  return headerList.get("user-agent")?.slice(0, 255) ?? null;
}
