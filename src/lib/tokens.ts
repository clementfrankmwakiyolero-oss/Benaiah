import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

/** Cryptographically random, URL-safe token. */
export function randomToken(bytes = 32) {
  return randomBytes(bytes).toString("base64url");
}

/** Tokens are stored hashed so a database leak cannot be replayed. */
export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function safeCompare(a: string, b: string) {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  if (bufferA.length !== bufferB.length) return false;
  return timingSafeEqual(bufferA, bufferB);
}
