import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword } from "@/lib/password";
import { recordAudit } from "@/lib/audit";
import { randomToken, hashToken } from "@/lib/tokens";
import { env } from "@/lib/env";
import { emailShell, sendEmail } from "@/lib/mail";

export async function getUserProfile(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      marketingOptIn: true,
      emailVerifiedAt: true,
      createdAt: true,
      imageUrl: true,
    },
  });
}

export async function updateProfile(
  userId: string,
  input: { name: string; email: string; marketingOptIn: boolean },
) {
  const current = await prisma.user.findUnique({ where: { id: userId } });
  if (!current) throw new Error("NOT_FOUND");

  if (input.email !== current.email) {
    const taken = await prisma.user.findUnique({ where: { email: input.email } });
    if (taken) throw new Error("An account with that email already exists.");
  }

  const emailChanged = input.email !== current.email;

  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      name: input.name,
      email: input.email,
      marketingOptIn: input.marketingOptIn,
      ...(emailChanged ? { emailVerifiedAt: null } : {}),
    },
  });

  if (emailChanged) {
    const token = randomToken();
    await prisma.authToken.create({
      data: {
        tokenHash: hashToken(token),
        type: "VERIFY_EMAIL",
        userId,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });
    const url = `${env.siteUrl}/verify-email?token=${token}`;
    await sendEmail({
      to: user.email,
      subject: "Confirm your new Benaiah e-mail address",
      text: `Confirm your new e-mail address: ${url}`,
      html: emailShell(
        "Confirm your new address",
        "<p>We received a request to use this address for your Benaiah account.</p>",
        { label: "Confirm e-mail", url },
      ),
    });
  }

  await recordAudit({
    actorId: userId,
    actorEmail: user.email,
    action: emailChanged ? "account.email_changed" : "account.profile_updated",
    entityType: "User",
    entityId: userId,
  });

  return user;
}

export async function changePassword(
  userId: string,
  input: { currentPassword: string; password: string },
) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("NOT_FOUND");

  const valid = await verifyPassword(input.currentPassword, user.passwordHash);
  if (!valid) throw new Error("Your current password is incorrect.");

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: await hashPassword(input.password) },
  });

  // Invalidate all other devices after a credential change.
  await prisma.session.deleteMany({ where: { userId } });

  await recordAudit({
    actorId: userId,
    actorEmail: user.email,
    action: "account.password_changed",
    entityType: "User",
    entityId: userId,
  });
}

export async function getNotifications(userId: string, filter: "all" | "unread" = "all") {
  const [items, unread] = await Promise.all([
    prisma.notification.findMany({
      where: { userId, ...(filter === "unread" ? { readAt: null } : {}) },
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
    prisma.notification.count({ where: { userId, readAt: null } }),
  ]);
  return { items, unread };
}

export async function markNotificationRead(userId: string, id: string) {
  await prisma.notification.updateMany({
    where: { id, userId },
    data: { readAt: new Date() },
  });
}

export async function markAllNotificationsRead(userId: string) {
  await prisma.notification.updateMany({
    where: { userId, readAt: null },
    data: { readAt: new Date() },
  });
}

export async function getActivity(userId: string, page = 1, pageSize = 15) {
  const where = { actorId: userId };
  const [items, total] = await Promise.all([
    prisma.auditLog.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.auditLog.count({ where }),
  ]);
  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / pageSize)) };
}

export async function deleteAccount(userId: string, password: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("NOT_FOUND");
  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) throw new Error("Password is incorrect.");

  await recordAudit({
    actorId: null,
    actorEmail: user.email,
    action: "account.deleted",
    entityType: "User",
    entityId: userId,
  });

  await prisma.user.delete({ where: { id: userId } });
}

/** Builds a complete JSON export of everything we hold about a customer. */
export async function exportUserData(userId: string) {
  const [user, orders, wishlist, notifications, commissions] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        marketingOptIn: true,
        emailVerifiedAt: true,
        createdAt: true,
      },
    }),
    prisma.order.findMany({
      where: { userId },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.wishlistItem.findMany({
      where: { userId },
      include: { product: { select: { name: true, slug: true, priceCents: true } } },
    }),
    prisma.notification.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
    prisma.commission.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
  ]);

  return {
    exportedAt: new Date().toISOString(),
    account: user,
    orders,
    wishlist,
    notifications,
    commissions,
  };
}

export async function getAccountOverview(userId: string) {
  const [orderCount, openOrders, wishlistCount, unread, lastOrder] = await Promise.all([
    prisma.order.count({ where: { userId } }),
    prisma.order.count({
      where: { userId, status: { in: ["PENDING", "CONFIRMED", "IN_ATELIER", "SHIPPED"] } },
    }),
    prisma.wishlistItem.count({ where: { userId } }),
    prisma.notification.count({ where: { userId, readAt: null } }),
    prisma.order.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { items: true },
    }),
  ]);

  return { orderCount, openOrders, wishlistCount, unread, lastOrder };
}
