"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession, destroySession, destroyOtherSessions, requireUser } from "@/lib/auth";
import { LIMITS, rateLimit } from "@/lib/rate-limit";
import { assertSameOrigin, clientIp } from "@/lib/request";
import { recordAudit } from "@/lib/audit";
import { notifyAdmins, notifyUser } from "@/lib/mail";
import { fieldErrors, forgotPasswordSchema, resetPasswordSchema, signInSchema, signUpSchema } from "@/lib/validation";
import { safeRedirectPath, type ActionState } from "@/lib/form";
import { issuePasswordResetToken, issueVerifyEmailToken } from "@/server/auth-tokens";

function error(message: string, errors?: Record<string, string>, values?: Record<string, string>): ActionState {
  return { status: "error", message, errors, values };
}

export async function signUpAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const ip = await clientIp();
  const limit = rateLimit(`signup:${ip}`, LIMITS.signUp);
  if (!limit.success) {
    return error(`Too many attempts. Try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minutes.`);
  }

  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    marketingOptIn: formData.get("marketingOptIn") === "on",
  });

  if (!parsed.success) {
    return error(
      "Please check the highlighted fields.",
      fieldErrors(parsed.error),
      { name: String(formData.get("name") ?? ""), email: String(formData.get("email") ?? "") },
    );
  }

  const { name, email, password, marketingOptIn } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return error("An account with this e-mail already exists.", { email: "This e-mail is already registered" });
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: await hashPassword(password),
      marketingOptIn,
    },
  });

  if (marketingOptIn) {
    await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {},
      create: { email, source: "signup" },
    });
  }

  await Promise.all([
    issueVerifyEmailToken(user.id, user.email, user.name),
    notifyUser({
      userId: user.id,
      type: "ACCOUNT",
      title: "Welcome to Benaiah",
      body: "Your account is ready. Confirm your e-mail to receive order updates and atelier notes.",
      href: "/account/profile",
    }),
    recordAudit({
      actorId: user.id,
      actorEmail: user.email,
      action: "account.created",
      entityType: "User",
      entityId: user.id,
    }),
    notifyAdmins({
      type: "ACCOUNT",
      title: "New customer registered",
      body: `${user.name} · ${user.email}`,
      href: "/admin/users",
    }),
  ]);

  await createSession(user.id);
  redirect("/account?welcome=1");
}

export async function signInAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const ip = await clientIp();
  const submittedEmail = String(formData.get("email") ?? "").trim().toLowerCase();
  const limit = rateLimit(`signin:${ip}:${submittedEmail}`, LIMITS.signIn);
  if (!limit.success) {
    return error(`Too many sign-in attempts. Try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minutes.`);
  }

  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return error("Enter your e-mail and password.", fieldErrors(parsed.error), { email: submittedEmail });
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  const valid = user ? await verifyPassword(parsed.data.password, user.passwordHash) : false;

  if (!user || !valid) {
    // Constant-ish response regardless of which half failed.
    return error("E-mail or password is incorrect.", {}, { email: parsed.data.email });
  }

  await createSession(user.id);
  await recordAudit({
    actorId: user.id,
    actorEmail: user.email,
    action: "account.signed_in",
    entityType: "User",
    entityId: user.id,
  });

  const next = safeRedirectPath(formData.get("next"), user.role === "ADMIN" ? "/admin" : "/account");
  redirect(next);
}

export async function signOutAction() {
  await assertSameOrigin();
  await destroySession();
  redirect("/");
}

export async function forgotPasswordAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const ip = await clientIp();
  const limit = rateLimit(`forgot:${ip}`, LIMITS.passwordReset);
  if (!limit.success) {
    return error(`Too many requests. Try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minutes.`);
  }

  const parsed = forgotPasswordSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return error("Enter a valid e-mail address.", fieldErrors(parsed.error));
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (user) {
    await issuePasswordResetToken(user.id, user.email);
    await recordAudit({
      actorId: user.id,
      actorEmail: user.email,
      action: "account.password_reset_requested",
      entityType: "User",
      entityId: user.id,
    });
  }

  // Always the same response: never reveal whether an account exists.
  return {
    status: "success",
    message: "If an account exists for that address, a reset link is on its way.",
  };
}

export async function resetPasswordAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const ip = await clientIp();
  const limit = rateLimit(`reset:${ip}`, LIMITS.passwordReset);
  if (!limit.success) {
    return error(`Too many attempts. Try again in ${Math.ceil(limit.retryAfterSeconds / 60)} minutes.`);
  }

  const parsed = resetPasswordSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });
  if (!parsed.success) {
    return error("Please check the highlighted fields.", fieldErrors(parsed.error));
  }

  const { findValidResetToken } = await import("@/server/auth-tokens");
  const record = await findValidResetToken(parsed.data.token);
  if (!record) {
    return error("This reset link is invalid or has expired. Request a new one.");
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { passwordHash: await hashPassword(parsed.data.password) },
    }),
    prisma.authToken.update({ where: { id: record.id }, data: { usedAt: new Date() } }),
    prisma.session.deleteMany({ where: { userId: record.userId } }),
    prisma.notification.create({
      data: {
        userId: record.userId,
        type: "ACCOUNT",
        title: "Password changed",
        body: "Your password was reset and all other devices were signed out.",
      },
    }),
  ]);

  await recordAudit({
    actorId: record.userId,
    actorEmail: record.user.email,
    action: "account.password_reset",
    entityType: "User",
    entityId: record.userId,
  });

  redirect("/sign-in?reset=1");
}

export async function resendVerificationAction(): Promise<ActionState> {
  const user = await requireUser();
  if (user.emailVerifiedAt) return { status: "success", message: "Your e-mail is already confirmed." };

  const limit = rateLimit(`verify:${user.id}`, { limit: 3, windowMs: 30 * 60_000 });
  if (!limit.success) {
    return error("Please wait a little before requesting another e-mail.");
  }

  await issueVerifyEmailToken(user.id, user.email, user.name);
  return { status: "success", message: "Verification e-mail sent. Check your inbox." };
}

/** Signs the current user out of every other device. */
export async function revokeOtherSessionsAction(): Promise<ActionState> {
  const user = await requireUser();
  await destroyOtherSessions(user.id);
  await recordAudit({
    actorId: user.id,
    actorEmail: user.email,
    action: "account.sessions_revoked",
    entityType: "User",
    entityId: user.id,
  });
  return { status: "success", message: "All other sessions have been signed out." };
}
