import { NextRequest } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { assertSameOrigin, clientIp } from "@/lib/request";
import { LIMITS, rateLimit } from "@/lib/rate-limit";
import { recordAudit } from "@/lib/audit";
import { detectImageType } from "@/lib/images";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 3 * 1024 * 1024;

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (user.role !== "ADMIN") return Response.json({ error: "Forbidden" }, { status: 403 });

  try {
    await assertSameOrigin();
  } catch {
    return Response.json({ error: "Cross-origin request rejected" }, { status: 403 });
  }

  const limit = rateLimit(`upload:${user.id}:${await clientIp()}`, LIMITS.upload);
  if (!limit.success) {
    return Response.json({ error: "Too many uploads. Try again later." }, { status: 429 });
  }

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return Response.json({ error: "No file provided" }, { status: 400 });
  }
  if (file.size === 0 || file.size > MAX_BYTES) {
    return Response.json({ error: "Images must be under 3 MB" }, { status: 413 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const detected = detectImageType(buffer);
  if (!detected) {
    return Response.json(
      { error: "Only PNG, JPEG and WebP images are accepted" },
      { status: 415 },
    );
  }

  const safeName = (file.name || "upload")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .slice(0, 80);

  const upload = await prisma.upload.create({
    data: {
      filename: safeName,
      mimeType: detected,
      size: buffer.byteLength,
      data: buffer,
    },
    select: { id: true },
  });

  await recordAudit({
    actorId: user.id,
    actorEmail: user.email,
    action: "upload.created",
    entityType: "Upload",
    entityId: upload.id,
    metadata: { mimeType: detected, size: buffer.byteLength },
  });

  return Response.json({ id: upload.id, url: `/api/uploads/${upload.id}` }, { status: 201 });
}
