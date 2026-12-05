"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { assertSameOrigin, clientIp } from "@/lib/request";
import { LIMITS, rateLimit } from "@/lib/rate-limit";
import { commissionSchema, fieldErrors, newsletterSchema } from "@/lib/validation";
import { createCommission } from "@/server/commissions";
import type { ActionState } from "@/lib/form";

export async function subscribeNewsletterAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const ip = await clientIp();
  const limit = rateLimit(`newsletter:${ip}`, LIMITS.newsletter);
  if (!limit.success) {
    return { status: "error", message: "Too many requests. Please try again later." };
  }

  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
    source: formData.get("source") ?? "footer",
  });
  if (!parsed.success) {
    return { status: "error", message: "Enter a valid e-mail address.", errors: fieldErrors(parsed.error) };
  }

  await prisma.newsletterSubscriber.upsert({
    where: { email: parsed.data.email },
    update: {},
    create: { email: parsed.data.email, source: parsed.data.source },
  });

  return { status: "success", message: "You're on the list. Letters arrive rarely, and only when there is news." };
}

export async function submitCommissionAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const ip = await clientIp();
  const limit = rateLimit(`commission:${ip}`, LIMITS.commission);
  if (!limit.success) {
    return { status: "error", message: "Too many enquiries from this connection. Please try again later." };
  }

  const parsed = commissionSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    budgetRange: formData.get("budgetRange"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors: fieldErrors(parsed.error),
      values: {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        budgetRange: String(formData.get("budgetRange") ?? ""),
        message: String(formData.get("message") ?? ""),
      },
    };
  }

  const user = await getCurrentUser();
  await createCommission(parsed.data, user?.id);
  revalidatePath("/admin/commissions");

  return {
    status: "success",
    message: "Thank you — your enquiry is with the atelier. We reply within two working days.",
  };
}
