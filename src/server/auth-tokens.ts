import { prisma } from "@/lib/prisma";
import { hashToken, randomToken } from "@/lib/tokens";
import { env } from "@/lib/env";
import { emailShell, sendEmail } from "@/lib/mail";
import { recordAudit } from "@/lib/audit";

const HOUR = 60 * 60 * 1000;

export async function issueVerifyEmailToken(userId: string, email: string, name: string) {
  await prisma.authToken.deleteMany({
    where: { userId, type: "VERIFY_EMAIL", usedAt: null },
  });

  const token = randomToken();
  await prisma.authToken.create({
    data: {
      tokenHash: hashToken(token),
      type: "VERIFY_EMAIL",
      userId,
      expiresAt: new Date(Date.now() + 24 * HOUR),
    },
  });

  const url = `${env.siteUrl}/verify-email?token=${token}`;
  await sendEmail({
    to: email,
    subject: "Confirm your Benaiah account",
    text: `Welcome, ${name}. Confirm your e-mail to finish setting up your account: ${url} (valid for 24 hours)`,
    html: emailShell(
      "One last step",
      `<p>Welcome, ${name}. Confirm this address to finish setting up your account.</p>`,
      { label: "Confirm e-mail", url },
    ),
  });
}

export async function issuePasswordResetToken(userId: string, email: string) {
  await prisma.authToken.deleteMany({
    where: { userId, type: "RESET_PASSWORD", usedAt: null },
  });

  const token = randomToken();
  await prisma.authToken.create({
    data: {
      tokenHash: hashToken(token),
      type: "RESET_PASSWORD",
      userId,
      expiresAt: new Date(Date.now() + HOUR),
    },
  });

  const url = `${env.siteUrl}/reset-password?token=${token}`;
  await sendEmail({
    to: email,
    subject: "Reset your Benaiah password",
    text: `Reset your password using this link, valid for one hour: ${url}. If you did not request this, you can ignore this e-mail.`,
    html: emailShell(
      "Reset your password",
      "<p>We received a request to reset the password for your Benaiah account. This link is valid for one hour.</p><p>If you did not request this, you can safely ignore this e-mail.</p>",
      { label: "Choose a new password", url },
    ),
  });
}

export async function consumeVerifyEmailToken(token: string) {
  const record = await prisma.authToken.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: { select: { id: true, email: true, name: true, emailVerifiedAt: true } } },
  });

  if (!record || record.type !== "VERIFY_EMAIL" || record.usedAt) {
    return { ok: false as const, reason: "invalid" as const };
  }
  if (record.expiresAt.getTime() < Date.now()) {
    return { ok: false as const, reason: "expired" as const };
  }

  await prisma.$transaction([
    prisma.authToken.update({ where: { id: record.id }, data: { usedAt: new Date() } }),
    prisma.user.update({
      where: { id: record.userId },
      data: { emailVerifiedAt: record.user.emailVerifiedAt ?? new Date() },
    }),
    prisma.notification.create({
      data: {
        userId: record.userId,
        type: "ACCOUNT",
        title: "E-mail confirmed",
        body: "Your address is confirmed. Your account is fully activated.",
        readAt: null,
      },
    }),
  ]);

  await recordAudit({
    actorId: record.userId,
    actorEmail: record.user.email,
    action: "account.email_verified",
    entityType: "User",
    entityId: record.userId,
  });

  return { ok: true as const, email: record.user.email };
}

export async function findValidResetToken(token: string) {
  const record = await prisma.authToken.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: { select: { id: true, email: true } } },
  });
  if (!record || record.type !== "RESET_PASSWORD" || record.usedAt) return null;
  if (record.expiresAt.getTime() < Date.now()) return null;
  return record;
}
