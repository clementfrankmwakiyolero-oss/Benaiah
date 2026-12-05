"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser, destroySession } from "@/lib/auth";
import {
  changePassword,
  deleteAccount,
  markAllNotificationsRead,
  markNotificationRead,
  updateProfile,
} from "@/server/account";
import { changePasswordSchema, fieldErrors, profileSchema } from "@/lib/validation";
import { assertSameOrigin } from "@/lib/request";
import type { ActionState } from "@/lib/form";

export async function updateProfileAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const user = await requireUser();

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    marketingOptIn: formData.get("marketingOptIn") === "on",
  });

  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) };
  }

  try {
    await updateProfile(user.id, parsed.data);
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Could not update your profile.",
      errors: { email: "This e-mail may already be in use" },
    };
  }

  revalidatePath("/account/profile");
  revalidatePath("/account");
  return { status: "success", message: "Profile updated." };
}

export async function changePasswordAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const user = await requireUser();

  const parsed = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) };
  }

  try {
    await changePassword(user.id, parsed.data);
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Could not change your password.",
      errors: { currentPassword: "Check your current password" },
    };
  }

  // `changePassword` invalidates every session, including this one.
  redirect("/sign-in?passwordChanged=1");
}

export async function markNotificationReadAction(formData: FormData) {
  await assertSameOrigin();
  const user = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (id) await markNotificationRead(user.id, id);
  revalidatePath("/account/notifications");
  revalidatePath("/account");
}

export async function markAllNotificationsReadAction() {
  await assertSameOrigin();
  const user = await requireUser();
  await markAllNotificationsRead(user.id);
  revalidatePath("/account/notifications");
  revalidatePath("/account");
}

export async function deleteAccountAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const user = await requireUser();
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");

  if (confirmation !== "DELETE") {
    return { status: "error", message: "Type DELETE to confirm.", errors: { confirmation: "Type DELETE exactly" } };
  }
  if (!password) {
    return { status: "error", message: "Enter your password.", errors: { password: "Password is required" } };
  }

  try {
    await deleteAccount(user.id, password);
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Could not delete the account.",
      errors: { password: "Check your password" },
    };
  }

  await destroySession();
  redirect("/?accountDeleted=1");
}
