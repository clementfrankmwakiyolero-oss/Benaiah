import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const upload = await prisma.upload.findUnique({
    where: { id },
    select: { data: true, mimeType: true, filename: true },
  });

  if (!upload) {
    return new Response("Not found", { status: 404 });
  }

  return new Response(new Uint8Array(upload.data), {
    headers: {
      "Content-Type": upload.mimeType,
      "Content-Length": String(upload.data.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Disposition": `inline; filename="${upload.filename.replace(/"/g, "")}"`,
    },
  });
}
