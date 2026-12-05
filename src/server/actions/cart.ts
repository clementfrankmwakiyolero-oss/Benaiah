"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { readCart, writeCart, mergeCartLines } from "@/lib/cart";
import { getCurrentUser } from "@/lib/auth";
import { assertSameOrigin, clientIp } from "@/lib/request";
import { LIMITS, rateLimit } from "@/lib/rate-limit";
import { cartAddSchema, cartUpdateSchema, checkoutSchema, fieldErrors } from "@/lib/validation";
import { placeOrder } from "@/server/orders";
import type { ActionState } from "@/lib/form";

export async function addToCartAction(productId: string, quantity = 1): Promise<{ ok: boolean; message: string; count: number }> {
  await assertSameOrigin();
  const parsed = cartAddSchema.safeParse({ productId, quantity });
  if (!parsed.success) return { ok: false, message: "That piece could not be added.", count: 0 };

  const product = await prisma.product.findFirst({
    where: { id: parsed.data.productId, status: "PUBLISHED" },
    select: { id: true, name: true, stock: true },
  });
  if (!product) return { ok: false, message: "This piece is no longer available.", count: 0 };
  if (product.stock <= 0) return { ok: false, message: "This piece is currently out of stock.", count: 0 };

  const lines = await readCart();
  const existing = lines.find((line) => line.productId === product.id)?.quantity ?? 0;
  const nextQuantity = Math.min(existing + parsed.data.quantity, product.stock, 10);
  const next = mergeCartLines(lines, product.id, nextQuantity - existing);
  await writeCart(next);
  revalidatePath("/cart");

  return {
    ok: true,
    message: `${product.name} added to your bag.`,
    count: next.reduce((total, line) => total + line.quantity, 0),
  };
}

export async function updateCartAction(formData: FormData) {
  await assertSameOrigin();
  const parsed = cartUpdateSchema.safeParse({
    productId: formData.get("productId"),
    quantity: formData.get("quantity"),
  });
  if (!parsed.success) return;

  const lines = await readCart();
  const next =
    parsed.data.quantity === 0
      ? lines.filter((line) => line.productId !== parsed.data.productId)
      : lines.map((line) =>
          line.productId === parsed.data.productId
            ? { ...line, quantity: parsed.data.quantity }
            : line,
        );
  await writeCart(next);
  revalidatePath("/cart");
}

export async function removeCartItemAction(formData: FormData) {
  await assertSameOrigin();
  const productId = String(formData.get("productId") ?? "");
  const lines = await readCart();
  await writeCart(lines.filter((line) => line.productId !== productId));
  revalidatePath("/cart");
}

export async function clearCartAction() {
  await assertSameOrigin();
  await writeCart([]);
  revalidatePath("/cart");
}

export async function placeOrderAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const ip = await clientIp();
  const limit = rateLimit(`checkout:${ip}`, LIMITS.checkout);
  if (!limit.success) {
    return { status: "error", message: "Too many attempts. Please wait a few minutes and try again." };
  }

  const parsed = checkoutSchema.safeParse({
    customerName: formData.get("customerName"),
    customerEmail: formData.get("customerEmail"),
    phone: formData.get("phone"),
    addressLine1: formData.get("addressLine1"),
    addressLine2: formData.get("addressLine2"),
    city: formData.get("city"),
    postalCode: formData.get("postalCode"),
    country: formData.get("country"),
    notes: formData.get("notes"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please complete the delivery details.",
      errors: fieldErrors(parsed.error),
    };
  }

  const lines = await readCart();
  if (lines.length === 0) {
    return { status: "error", message: "Your bag is empty." };
  }

  const user = await getCurrentUser();

  try {
    const order = await placeOrder(
      lines,
      {
        ...parsed.data,
        phone: parsed.data.phone || undefined,
        addressLine2: parsed.data.addressLine2 || undefined,
        postalCode: parsed.data.postalCode || undefined,
        notes: parsed.data.notes || undefined,
      },
      user?.id,
    );

    await writeCart([]);
    redirect(
      `/order/${order.orderNumber}?email=${encodeURIComponent(order.customerEmail)}&placed=1`,
    );
  } catch (error) {
    if (error instanceof Error && "digest" in error) throw error; // preserve NEXT_REDIRECT
    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "We could not place the order. Please try again.",
    };
  }
}
