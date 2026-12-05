import Stripe from "stripe";
import { env } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { absoluteUrl } from "@/lib/utils";

let stripeClient: Stripe | null = null;

/** Returns the Stripe client only when a secret key is configured. */
export function getStripe(): Stripe | null {
  if (!env.STRIPE_SECRET_KEY) return null;
  if (!stripeClient) {
    stripeClient = new Stripe(env.STRIPE_SECRET_KEY);
  }
  return stripeClient;
}

export function stripeConfigured() {
  return Boolean(env.STRIPE_SECRET_KEY);
}

/**
 * Creates a hosted Stripe Checkout session for an existing order and stores
 * the session id on the order. Returns the hosted payment URL, or null when
 * card payments are not configured.
 */
export async function createCheckoutSession(orderId: string): Promise<string | null> {
  const stripe = getStripe();
  if (!stripe) return null;

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true },
  });
  if (!order) throw new Error("Order not found");
  if (order.paidAt) return null;

  const email = encodeURIComponent(order.customerEmail);
  const base = `/order/${order.orderNumber}?email=${email}`;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: order.customerEmail,
    client_reference_id: order.id,
    metadata: { orderId: order.id, orderNumber: order.orderNumber },
    line_items: order.items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: order.currency.toLowerCase(),
        unit_amount: item.unitPriceCents,
        product_data: {
          name: item.name,
          ...(item.imageUrl ? { images: [absoluteUrl(item.imageUrl)] } : {}),
        },
      },
    })),
    success_url: `${env.siteUrl}${base}&paid=1`,
    cancel_url: `${env.siteUrl}${base}&cancelled=1`,
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { stripeSessionId: session.id },
  });

  return session.url;
}
