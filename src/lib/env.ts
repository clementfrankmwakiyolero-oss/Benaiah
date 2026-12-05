import { z } from "zod";
import { BUSINESS } from "@/lib/site";

/**
 * Validated, typed access to server environment variables.
 * Fails fast on missing critical configuration instead of surfacing
 * half-working behaviour at runtime.
 */
const schema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  AUTH_SECRET: z.string().min(32, "AUTH_SECRET must be at least 32 characters"),
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  // Sender for transactional e-mail. A blank value counts as unset, so copying
  // .env.example can never produce an empty From header.
  EMAIL_FROM: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  OPENAI_API_KEY: z.string().optional(),
  OPENAI_BASE_URL: z.string().optional(),
  OPENAI_MODEL: z.string().optional(),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
  throw new Error(`Invalid environment configuration:\n${details}`);
}

// Falls back to the configured public address so no invented domain can appear
// in a live message.
const defaultEmailFrom = `${BUSINESS.name} <${BUSINESS.email ?? "noreply@localhost"}>`;

export const env = {
  ...parsed.data,
  EMAIL_FROM: parsed.data.EMAIL_FROM?.trim() || defaultEmailFrom,
  isProduction: parsed.data.NODE_ENV === "production",
  isDevelopment: parsed.data.NODE_ENV === "development",
  siteUrl: parsed.data.NEXT_PUBLIC_SITE_URL.replace(/\/$/, ""),
  stripeEnabled: Boolean(parsed.data.STRIPE_SECRET_KEY),
  openaiBaseUrl: (parsed.data.OPENAI_BASE_URL ?? "https://api.openai.com/v1").replace(/\/$/, ""),
  openaiModel: parsed.data.OPENAI_MODEL ?? "gpt-4o-mini",
  aiEnabled: Boolean(parsed.data.OPENAI_API_KEY),
};
