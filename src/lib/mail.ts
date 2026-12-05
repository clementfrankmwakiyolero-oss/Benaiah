import { env } from "@/lib/env";
import { prisma } from "@/lib/prisma";
import { BUSINESS } from "@/lib/site";

type EmailPayload = { to: string; subject: string; html: string; text: string };

/**
 * Sends transactional e-mail through Resend when configured. Without an API key
 * (local development, tests) the message is logged so the flow stays testable.
 */
export async function sendEmail({ to, subject, html, text }: EmailPayload) {
  if (!env.RESEND_API_KEY) {
    console.info(`[email:dev] to=${to} subject="${subject}"\n${text}`);
    return { delivered: false as const };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: env.EMAIL_FROM, to, subject, html, text }),
  });

  if (!response.ok) {
    console.error(`[email] delivery failed (${response.status}) for ${to}`);
    return { delivered: false as const };
  }

  return { delivered: true as const };
}

export function emailShell(title: string, body: string, cta?: { label: string; url: string }) {
  return `<!doctype html><html><body style="margin:0;padding:32px;background:#f7f4ef;font-family:Helvetica,Arial,sans-serif;color:#1b1a18">
  <div style="max-width:520px;margin:0 auto;background:#fffdf9;border:1px solid #e6dfd4;border-radius:12px;padding:32px">
    <p style="letter-spacing:.22em;text-transform:uppercase;font-size:11px;color:#a6804a;margin:0 0 24px">Benaiah</p>
    <h1 style="font-size:22px;font-weight:500;margin:0 0 16px">${title}</h1>
    <div style="font-size:15px;line-height:1.6;color:#4a463f">${body}</div>
    ${
      cta
        ? `<p style="margin:28px 0 0"><a href="${cta.url}" style="display:inline-block;background:#1b1a18;color:#fffdf9;text-decoration:none;padding:12px 20px;border-radius:6px;font-size:14px">${cta.label}</a></p>`
        : ""
    }
    <p style="margin:28px 0 0;font-size:12px;color:#8c857a">${BUSINESS.name} · ${BUSINESS.address.full}</p>
  </div></body></html>`;
}

/** Notifications are always persisted so they appear in the account centre. */
export async function notifyUser(input: {
  userId: string;
  type: "ORDER" | "COMMISSION" | "ACCOUNT" | "SYSTEM";
  title: string;
  body: string;
  href?: string;
}) {
  await prisma.notification.create({ data: input });
}

export async function notifyAdmins(input: {
  type: "ORDER" | "COMMISSION" | "ACCOUNT" | "SYSTEM";
  title: string;
  body: string;
  href?: string;
}) {
  const admins = await prisma.user.findMany({
    where: { role: "ADMIN" },
    select: { id: true },
  });
  if (admins.length === 0) return;
  await prisma.notification.createMany({
    data: admins.map((admin) => ({ ...input, userId: admin.id })),
  });
}
