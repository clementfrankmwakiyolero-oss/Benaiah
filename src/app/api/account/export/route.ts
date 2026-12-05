import { getCurrentUser } from "@/lib/auth";
import { exportUserData } from "@/server/account";
import { recordAudit } from "@/lib/audit";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await exportUserData(user.id);

  await recordAudit({
    actorId: user.id,
    actorEmail: user.email,
    action: "account.data_exported",
    entityType: "User",
    entityId: user.id,
  });

  const filename = `benaiah-data-${new Date().toISOString().slice(0, 10)}.json`;

  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
