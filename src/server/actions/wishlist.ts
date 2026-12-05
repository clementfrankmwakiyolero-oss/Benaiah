"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request";
import { toggleWishlist } from "@/server/wishlist";
import { cancelOwnOrder } from "@/server/orders";
import { recordAudit } from "@/lib/audit";

export async function toggleWishlistAction(productId: string): Promise<{ ok: boolean; added: boolean; message: string }> {
  await assertSameOrigin();
  const user = await requireUser();

  const result = await toggleWishlist(user.id, productId);
  revalidatePath("/account/wishlist");
  revalidatePath("/shop");

  return {
    ok: true,
    added: result.added,
    message: result.added ? "Saved to your wishlist." : "Removed from your wishlist.",
  };
}

export async function cancelOrderAction(formData: FormData) {
  await assertSameOrigin();
  const user = await requireUser();
  const orderId = String(formData.get("orderId") ?? "");
  if (!orderId) return;

  try {
    const order = await cancelOwnOrder(orderId, user.id);
    await recordAudit({
      actorId: user.id,
      actorEmail: user.email,
      action: "order.cancelled_by_customer",
      entityType: "Order",
      entityId: order.id,
      metadata: { orderNumber: order.orderNumber },
    });
  } catch (error) {
    console.error("[orders] cancel failed", error);
  }

  revalidatePath("/account/orders");
  revalidatePath(`/account/orders/${String(formData.get("orderNumber") ?? "")}`);
}
