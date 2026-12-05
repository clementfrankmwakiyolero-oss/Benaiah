"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { readCart, writeCart, mergeCartLines } from "@/lib/cart";
import { getCurrentUser } from "@/lib/auth";
import { assertSameOrigin, clientIp } from "@/lib/request";
import { LIMITS, rateLimit } from "@/lib/rate-limit";
import { cartAddSchema, cartUpdateSchema, checkoutSchema, fieldErrors } from "@/lib/validation";
import { cancelUnpaidOrder, placeOrder } from "@/server/orders";
import { createCheckoutSession, stripeConfigured } from "@/server/payments";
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

  let order: Awaited<ReturnType<typeof placeOrder>>;
  try {
    order = await placeOrder(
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
  } catch (error) {
    return {
      status: "error",
      message:
        error instanceof Error ? error.message : "We could not place the order. Please try again.",
    };
  }

  // Card payments are taken on Stripe's hosted page. The order is confirmed
  // only when the signed webhook reports that payment succeeded. The bag is
  // cleared only once the next step is known to work, so a Stripe outage never
  // leaves the customer with an empty bag and no order to pay for.
  if (stripeConfigured()) {
    let paymentUrl: string | null = null;
    try {
      paymentUrl = await createCheckoutSession(order.id);
    } catch (error) {
      console.error("[checkout] could not create Stripe session", error);
      await cancelUnpaidOrder(order.id).catch(() => undefined);
      return {
        status: "error",
        message:
          "We could not open the secure card payment page, so your bag has been kept. Please try again.",
      };
    }
    if (paymentUrl) {
      await writeCart([]);
      redirect(paymentUrl);
    }
  }

  await writeCart([]);
  redirect(`/order/${order.orderNumber}?email=${encodeURIComponent(order.customerEmail)}&placed=1`);
}

/** Re-opens Stripe Checkout for an unpaid order after a cancellation or expiry. */
export async function payOrderAction(formData: FormData) {
  await assertSameOrigin();
  const ip = await clientIp();
  const limit = rateLimit(`pay:${ip}`, LIMITS.checkout);
  if (!limit.success) redirect("/cart");

  const orderId = String(formData.get("orderId") ?? "");
  const orderNumber = String(formData.get("orderNumber") ?? "");
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.orderNumber !== orderNumber || order.customerEmail.toLowerCase() !== email) {
    throw new Error("Order not found");
  }

  const back = `/order/${order.orderNumber}?email=${encodeURIComponent(order.customerEmail)}`;
  if (order.paidAt || order.status === "CANCELLED") redirect(back);

  let paymentUrl: string | null = null;
  try {
    paymentUrl = await createCheckoutSession(order.id);
  } catch (error) {
    console.error("[checkout] could not re-open Stripe session", error);
  }
  redirect(paymentUrl ?? `${back}&payment=unavailable`);
}
