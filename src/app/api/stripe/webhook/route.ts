import { NextResponse } from "next/server";
import { env } from "@/lib/env";
import { getStripe } from "@/server/payments";
import { cancelUnpaidOrder, markOrderPaid } from "@/server/orders";

export const runtime = "nodejs";

/**
 * Stripe webhook. This is the authoritative signal that an order was paid —
 * never trust the success redirect on its own.
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe || !env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Card payments are not configured." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  const payload = await request.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        if (session.payment_status === "paid") {
          await markOrderPaid(session.metadata?.orderId ?? "", session.id);
        }
        break;
      }
      case "checkout.session.async_payment_succeeded": {
        const session = event.data.object;
        await markOrderPaid(session.metadata?.orderId ?? "", session.id);
        break;
      }
      case "checkout.session.expired": {
        const session = event.data.object;
        if (session.metadata?.orderId) {
          await cancelUnpaidOrder(session.metadata.orderId);
        }
        break;
      }
      default:
        break;
    }
  } catch (error) {
    console.error("[stripe] webhook handling failed", error);
    return NextResponse.json({ error: "Webhook handling failed." }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
