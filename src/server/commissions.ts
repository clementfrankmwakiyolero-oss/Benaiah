import { prisma } from "@/lib/prisma";
import { recordAudit } from "@/lib/audit";
import { notifyAdmins, notifyUser } from "@/lib/mail";
import type { CommissionInput } from "@/lib/validation";
import { truncate } from "@/lib/utils";

export async function createCommission(input: CommissionInput, userId?: string) {
  const commission = await prisma.commission.create({
    data: {
      userId: userId ?? null,
      name: input.name,
      email: input.email,
      phone: input.phone ?? null,
      budgetRange: input.budgetRange,
      message: input.message,
    },
  });

  await Promise.all([
    notifyAdmins({
      type: "COMMISSION",
      title: "New bespoke enquiry",
      body: `${input.name} · ${input.budgetRange} — ${truncate(input.message, 100)}`,
      href: `/admin/commissions`,
    }),
    recordAudit({
      actorId: userId ?? null,
      actorEmail: input.email,
      action: "commission.created",
      entityType: "Commission",
      entityId: commission.id,
      metadata: { budgetRange: input.budgetRange },
    }),
  ]);

  if (userId) {
    await notifyUser({
      userId,
      type: "COMMISSION",
      title: "Your bespoke enquiry arrived",
      body: "A jeweller will reply within two working days with next steps.",
      href: "/account",
    });
  }

  return commission;
}

export async function listCommissions(params: { status?: string; page?: number }) {
  const pageSize = 12;
  const page = Math.max(1, params.page ?? 1);
  const where = params.status ? { status: params.status as "NEW" } : {};

  const [items, total] = await Promise.all([
    prisma.commission.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.commission.count({ where }),
  ]);

  return { items, total, page, totalPages: Math.max(1, Math.ceil(total / pageSize)) };
}

export async function updateCommission(
  id: string,
  input: { status: string; internalNote?: string },
  actor: { id: string; email: string },
) {
  const commission = await prisma.commission.update({
    where: { id },
    data: {
      status: input.status as "NEW",
      internalNote: input.internalNote || null,
    },
  });

  await recordAudit({
    actorId: actor.id,
    actorEmail: actor.email,
    action: "commission.status_updated",
    entityType: "Commission",
    entityId: id,
    metadata: { status: input.status },
  });

  if (commission.userId) {
    await notifyUser({
      userId: commission.userId,
      type: "COMMISSION",
      title: "Your bespoke enquiry was updated",
      body: `Status: ${input.status.replaceAll("_", " ").toLowerCase()}.`,
      href: "/account",
    });
  }

  return commission;
}
