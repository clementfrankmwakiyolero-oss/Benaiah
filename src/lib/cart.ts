import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";
import { CART_COOKIE } from "@/lib/constants";
import { env } from "@/lib/env";

export type CartLine = { productId: string; quantity: number };

const MAX_LINES = 20;
const MAX_QUANTITY = 10;

function sign(payload: string) {
  return createHmac("sha256", env.AUTH_SECRET).update(payload).digest("base64url");
}

function encode(lines: CartLine[]) {
  const payload = Buffer.from(JSON.stringify(lines)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function decode(value: string): CartLine[] {
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return [];

  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return [];

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (line): line is CartLine =>
          typeof line?.productId === "string" &&
          Number.isInteger(line?.quantity) &&
          line.quantity > 0,
      )
      .slice(0, MAX_LINES)
      .map((line) => ({
        productId: line.productId,
        quantity: Math.min(MAX_QUANTITY, line.quantity),
      }));
  } catch {
    return [];
  }
}

export async function readCart(): Promise<CartLine[]> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(CART_COOKIE)?.value;
  return raw ? decode(raw) : [];
}

export async function writeCart(lines: CartLine[]) {
  const cookieStore = await cookies();
  const sanitized = lines.slice(0, MAX_LINES).map((line) => ({
    productId: line.productId,
    quantity: Math.min(MAX_QUANTITY, Math.max(0, line.quantity)),
  }));

  if (sanitized.length === 0) {
    cookieStore.delete(CART_COOKIE);
    return;
  }

  cookieStore.set(CART_COOKIE, encode(sanitized), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export function mergeCartLines(lines: CartLine[], productId: string, quantity: number): CartLine[] {
  const existing = lines.find((line) => line.productId === productId);
  if (!existing) {
    if (quantity <= 0) return lines;
    return [...lines, { productId, quantity: Math.min(MAX_QUANTITY, quantity) }].slice(0, MAX_LINES);
  }
  const nextQuantity = Math.min(MAX_QUANTITY, existing.quantity + quantity);
  if (nextQuantity <= 0) return lines.filter((line) => line.productId !== productId);
  return lines.map((line) =>
    line.productId === productId ? { ...line, quantity: nextQuantity } : line,
  );
}

export function cartCount(lines: CartLine[]) {
  return lines.reduce((total, line) => total + line.quantity, 0);
}
