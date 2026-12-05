import { z } from "zod";
import {
  BUDGET_RANGES,
  CATEGORIES,
  ORDER_STATUSES,
  PRODUCT_STATUSES,
  SORT_OPTIONS,
} from "@/lib/constants";
import { passwordIssues } from "@/lib/password";

const password = z
  .string()
  .min(10, "Use at least 10 characters")
  .max(200, "Password is too long")
  .superRefine((value, ctx) => {
    for (const issue of passwordIssues(value)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: issue });
    }
  });

const email = z
  .string()
  .trim()
  .min(1, "Email is required")
  .max(254, "Email is too long")
  .email("Enter a valid email address")
  .transform((value) => value.toLowerCase());

export const signUpSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name")
    .max(80, "Name is too long")
    .regex(/^[\p{L}\p{M}' .-]+$/u, "Use letters, spaces, hyphens or apostrophes"),
  email,
  password,
  marketingOptIn: z.coerce.boolean().optional().default(false),
});

export const signInSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password").max(200),
});

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z
  .object({
    token: z.string().min(10, "This reset link is invalid"),
    password,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name")
    .max(80, "Name is too long")
    .regex(/^[\p{L}\p{M}' .-]+$/u, "Use letters, spaces, hyphens or apostrophes"),
  email,
  marketingOptIn: z.coerce.boolean().optional().default(false),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password"),
    password,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const commissionSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email,
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .transform((value) => (value ? value : undefined)),
  budgetRange: z.enum(BUDGET_RANGES),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more — at least 20 characters")
    .max(2000, "Keep it under 2000 characters"),
});

export const newsletterSchema = z.object({
  email,
  source: z.string().max(40).optional().default("footer"),
});

export const cartAddSchema = z.object({
  productId: z.string().min(1),
  quantity: z.coerce.number().int().min(1).max(10).default(1),
});

export const cartUpdateSchema = z.object({
  productId: z.string().min(1),
  quantity: z.coerce.number().int().min(0).max(10),
});

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, "Enter the recipient's name").max(80),
  customerEmail: email,
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  addressLine1: z.string().trim().min(3, "Enter a street address").max(120),
  addressLine2: z.string().trim().max(120).optional().or(z.literal("")),
  city: z.string().trim().min(2, "Enter a city").max(80),
  postalCode: z.string().trim().max(20).optional().or(z.literal("")),
  country: z.string().trim().min(2, "Enter a country").max(80),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
});

export const productFormSchema = z.object({
  name: z.string().trim().min(2, "Enter a product name").max(120),
  slug: z
    .string()
    .trim()
    .min(2, "Enter a slug")
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens"),
  summary: z.string().trim().min(10, "Write a short summary").max(200),
  description: z.string().trim().min(30, "Write at least 30 characters").max(4000),
  details: z
    .string()
    .max(2000)
    .optional()
    .transform((value) =>
      (value ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 12),
    ),
  price: z.coerce.number().min(1, "Enter a price").max(1_000_000),
  category: z.enum(CATEGORIES.map((category) => category.value) as [string, ...string[]]),
  material: z.string().trim().min(2, "Enter the material").max(80),
  gemstone: z.string().trim().max(80).optional().or(z.literal("")),
  stock: z.coerce.number().int().min(0).max(9999),
  images: z.string().max(2000).optional(),
  featured: z.coerce.boolean().optional().default(false),
  status: z.enum(PRODUCT_STATUSES),
});

export const productQuerySchema = z.object({
  q: z.string().trim().max(80).optional(),
  category: z
    .enum(CATEGORIES.map((category) => category.value) as [string, ...string[]])
    .optional(),
  gemstone: z.string().trim().max(40).optional(),
  sort: z.enum(SORT_OPTIONS.map((option) => option.value) as [string, ...string[]]).optional(),
  page: z.coerce.number().int().min(1).max(500).optional().default(1),
  min: z.coerce.number().int().min(0).optional(),
  max: z.coerce.number().int().min(0).optional(),
});

export const commissionStatusSchema = z.object({
  status: z.enum(["NEW", "IN_REVIEW", "QUOTED", "CLOSED"]),
  internalNote: z.string().trim().max(1000).optional(),
});

export const orderStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES),
});

export const roleSchema = z.object({
  role: z.enum(["CUSTOMER", "ADMIN"]),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type ProductFormInput = z.infer<typeof productFormSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type CommissionInput = z.infer<typeof commissionSchema>;

/** Flattens a ZodError into `{ field: message }` for inline form errors. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}
