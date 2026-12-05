import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { clientIp } from "@/lib/request";

/** Append-only audit trail for privileged and account-level actions. */
export async function recordAudit(input: {
  actorId?: string | null;
  actorEmail?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  metadata?: Prisma.InputJsonValue;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: input.actorId ?? null,
        actorEmail: input.actorEmail ?? null,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId ?? null,
        metadata: input.metadata,
        ipAddress: await clientIp(),
      },
    });
  } catch (error) {
    // Auditing must never break the user-facing operation.
    console.error("[audit] failed to record entry", error);
  }
}
