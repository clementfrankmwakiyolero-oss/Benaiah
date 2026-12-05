"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request";
import { recordAudit } from "@/lib/audit";
import { fieldErrors, productFormSchema } from "@/lib/validation";
import {
  createProduct,
  deleteProduct,
  getProductById,
  parseImageList,
  updateProduct,
} from "@/server/products";
import { updateOrderStatus } from "@/server/orders";
import { updateCommission } from "@/server/commissions";
import { notifyUser } from "@/lib/mail";
import { hashPassword } from "@/lib/password";
import { randomToken } from "@/lib/tokens";
import type { ActionState } from "@/lib/form";

function readProductForm(formData: FormData) {
  return {
    name: formData.get("name"),
    slug: formData.get("slug"),
    summary: formData.get("summary"),
    description: formData.get("description"),
    details: formData.get("details"),
    price: formData.get("price"),
    category: formData.get("category"),
    material: formData.get("material"),
    gemstone: formData.get("gemstone"),
    stock: formData.get("stock"),
    images: formData.get("images"),
    featured: formData.get("featured") === "on",
    status: formData.get("status"),
  };
}

export async function createProductAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const admin = await requireAdmin();

  const parsed = productFormSchema.safeParse(readProductForm(formData));
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) };
  }

  const duplicate = await prisma.product.findUnique({ where: { slug: parsed.data.slug } });
  if (duplicate) {
    return {
      status: "error",
      message: "That slug is already in use.",
      errors: { slug: "Choose a unique slug" },
    };
  }

  const product = await createProduct({
    ...parsed.data,
    gemstone: parsed.data.gemstone || undefined,
    images: parseImageList(String(formData.get("images") ?? "")),
  });

  await recordAudit({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "product.created",
    entityType: "Product",
    entityId: product.id,
    metadata: { name: product.name, status: product.status },
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  redirect(`/admin/products/${product.id}?created=1`);
}

export async function updateProductAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await assertSameOrigin();
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return { status: "error", message: "Missing product." };

  const parsed = productFormSchema.safeParse(readProductForm(formData));
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) };
  }

  const duplicate = await prisma.product.findFirst({
    where: { slug: parsed.data.slug, NOT: { id } },
    select: { id: true },
  });
  if (duplicate) {
    return { status: "error", message: "That slug is already in use.", errors: { slug: "Choose a unique slug" } };
  }

  const existing = await getProductById(id);
  if (!existing) return { status: "error", message: "Product not found." };

  await updateProduct(id, {
    ...parsed.data,
    gemstone: parsed.data.gemstone || undefined,
    images: parseImageList(String(formData.get("images") ?? "")),
  });

  await recordAudit({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "product.updated",
    entityType: "Product",
    entityId: id,
    metadata: { name: parsed.data.name, status: parsed.data.status },
  });

  revalidatePath("/admin/products");
  revalidatePath(`/shop/${parsed.data.slug}`);
  revalidatePath("/shop");
  return { status: "success", message: "Product saved." };
}

export async function archiveProductAction(formData: FormData) {
  await assertSameOrigin();
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const existing = await getProductById(id);
  if (!existing) return;

  await updateProduct(id, {
    name: existing.name,
    slug: existing.slug,
    summary: existing.summary,
    description: existing.description,
    details: existing.details,
    price: existing.priceCents / 100,
    category: existing.category,
    material: existing.material,
    gemstone: existing.gemstone ?? undefined,
    stock: existing.stock,
    images: existing.images,
    featured: existing.featured,
    status: existing.status === "ARCHIVED" ? "PUBLISHED" : "ARCHIVED",
  });

  await recordAudit({
    actorId: admin.id,
    actorEmail: admin.email,
    action: existing.status === "ARCHIVED" ? "product.published" : "product.archived",
    entityType: "Product",
    entityId: id,
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
}

export async function deleteProductAction(formData: FormData) {
  await assertSameOrigin();
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const existing = await getProductById(id);
  if (!existing) return;

  await deleteProduct(id);
  await recordAudit({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "product.deleted",
    entityType: "Product",
    entityId: id,
    metadata: { name: existing.name },
  });

  revalidatePath("/admin/products");
  redirect("/admin/products?deleted=1");
}

export async function updateOrderStatusAction(formData: FormData) {
  await assertSameOrigin();
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !status) return;

  try {
    const order = await updateOrderStatus(id, status, admin);
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${id}`);
    if (order.userId) revalidatePath(`/account/orders/${order.orderNumber}`);
  } catch (error) {
    console.error("[admin] order status update failed", error);
  }
}

export async function updateCommissionAction(formData: FormData) {
  await assertSameOrigin();
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const internalNote = String(formData.get("internalNote") ?? "");
  if (!id || !status) return;

  await updateCommission(id, { status, internalNote }, admin);
  revalidatePath("/admin/commissions");
}

export async function updateUserRoleAction(formData: FormData) {
  await assertSameOrigin();
  const admin = await requireAdmin();
  const userId = String(formData.get("userId") ?? "");
  const role = String(formData.get("role") ?? "");
  if (!userId || !["CUSTOMER", "ADMIN"].includes(role)) return;
  if (userId === admin.id) return; // do not let an admin demote themselves

  await prisma.user.update({
    where: { id: userId },
    data: { role: role as "CUSTOMER" | "ADMIN" },
  });

  await recordAudit({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "user.role_updated",
    entityType: "User",
    entityId: userId,
    metadata: { role },
  });

  await notifyUser({
    userId,
    type: "ACCOUNT",
    title: "Your account role changed",
    body: `You now have ${role.toLowerCase()} access to Benaiah.`,
    href: "/account",
  });

  revalidatePath("/admin/users");
}

export async function resetUserPasswordAction(formData: FormData) {
  await assertSameOrigin();
  const admin = await requireAdmin();
  const userId = String(formData.get("userId") ?? "");
  if (!userId) return;

  const temporary = `Bn-${randomToken(6)}`;
  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: await hashPassword(temporary) },
  });

  await prisma.session.deleteMany({ where: { userId } });
  await notifyUser({
    userId,
    type: "ACCOUNT",
    title: "Your password was reset",
    body: "An administrator reset your password. Please set a new one from Account settings.",
    href: "/account/settings",
  });

  await recordAudit({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "user.password_reset",
    entityType: "User",
    entityId: userId,
  });

  revalidatePath("/admin/users");
}
