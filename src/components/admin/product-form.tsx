"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ImagePlus, Loader2, Wand2 } from "lucide-react";
import { createProductAction, updateProductAction } from "@/server/actions/admin";
import { initialActionState } from "@/lib/form";
import { CATEGORIES, PRODUCT_STATUSES, PRODUCT_STATUS_LABELS } from "@/lib/constants";
import { Field, Input, Select, Textarea, Checkbox } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { FormMessage } from "@/components/ui/form-message";
import { slugify } from "@/lib/utils";
import type { ProductFormInput } from "@/lib/validation";

export type ProductFormValues = {
  id?: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  details: string;
  price: string;
  category: string;
  material: string;
  gemstone: string;
  stock: string;
  images: string;
  featured: boolean;
  status: string;
};

const emptyValues: ProductFormValues = {
  name: "",
  slug: "",
  summary: "",
  description: "",
  details: "",
  price: "",
  category: "RINGS",
  material: "18k recycled gold",
  gemstone: "",
  stock: "1",
  images: "",
  featured: false,
  status: "DRAFT",
};

export function ProductForm({
  mode,
  values = emptyValues,
}: {
  mode: "create" | "edit";
  values?: ProductFormValues;
}) {
  const action = mode === "create" ? createProductAction : updateProductAction;
  const [state, formAction] = useActionState(action, initialActionState);
  const errors = state.errors ?? {};

  const [name, setName] = useState(values.name);
  const [slug, setSlug] = useState(values.slug);
  const [images, setImages] = useState(values.images);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const imageList = images
    .split(/[\n,]/)
    .map((entry) => entry.trim())
    .filter(Boolean);

  async function upload(file: File) {
    setUploading(true);
    setUploadError(null);
    try {
      const body = new FormData();
      body.append("file", file);
      const response = await fetch("/api/uploads", { method: "POST", body });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setUploadError(data.error ?? "Upload failed");
        return;
      }
      setImages((current) => (current.trim() ? `${current.trim()}\n${data.url}` : data.url!));
    } catch {
      setUploadError("Upload failed. Check your connection and try again.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <form action={formAction} className="space-y-6" noValidate>
      {values.id ? <input type="hidden" name="id" value={values.id} /> : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" error={errors.name} required>
          <Input
            id="name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(errors.name)}
            required
          />
        </Field>
        <Field label="Slug" htmlFor="slug" error={errors.slug} hint="Used in the product URL." required>
          <div className="flex gap-2">
            <Input
              id="slug"
              name="slug"
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              aria-invalid={Boolean(errors.slug)}
              required
            />
            <button
              type="button"
              onClick={() => setSlug(slugify(name))}
              className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-md border border-line px-3 text-xs text-ink transition-colors hover:border-ink/30"
            >
              <Wand2 className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              From name
            </button>
          </div>
        </Field>
      </div>

      <Field
        label="Short summary"
        htmlFor="summary"
        error={errors.summary}
        hint="One line, shown on cards and in search results."
        required
      >
        <Input id="summary" name="summary" defaultValue={values.summary} aria-invalid={Boolean(errors.summary)} required />
      </Field>

      <Field label="Description" htmlFor="description" error={errors.description} required>
        <Textarea
          id="description"
          name="description"
          rows={6}
          defaultValue={values.description}
          aria-invalid={Boolean(errors.description)}
          required
        />
      </Field>

      <Field
        label="Details"
        htmlFor="details"
        error={errors.details}
        hint="One bullet per line — metal, stone, dimensions, care."
      >
        <Textarea id="details" name="details" rows={4} defaultValue={values.details} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Price (USD)" htmlFor="price" error={errors.price} required>
          <Input
            id="price"
            name="price"
            type="number"
            min={1}
            step="1"
            defaultValue={values.price}
            aria-invalid={Boolean(errors.price)}
            required
          />
        </Field>
        <Field label="Stock" htmlFor="stock" error={errors.stock} required>
          <Input
            id="stock"
            name="stock"
            type="number"
            min={0}
            defaultValue={values.stock}
            aria-invalid={Boolean(errors.stock)}
            required
          />
        </Field>
        <Field label="Category" htmlFor="category" error={errors.category} required>
          <Select id="category" name="category" defaultValue={values.category} required>
            {CATEGORIES.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Material" htmlFor="material" error={errors.material} required>
          <Input id="material" name="material" defaultValue={values.material} required />
        </Field>
        <Field label="Gemstone" htmlFor="gemstone" error={errors.gemstone} hint="Optional">
          <Input id="gemstone" name="gemstone" defaultValue={values.gemstone} />
        </Field>
      </div>

      <Field
        label="Images"
        htmlFor="images"
        error={errors.images}
        hint="One URL or path per line. Upload a file to add it automatically."
      >
        <div className="space-y-3">
          <Textarea
            id="images"
            name="images"
            rows={3}
            value={images}
            onChange={(event) => setImages(event.target.value)}
            placeholder="/images/products/example.jpg"
          />
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-line px-3 text-xs text-ink transition-colors hover:border-ink/30">
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.7} aria-hidden="true" />
              ) : (
                <ImagePlus className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              )}
              {uploading ? "Uploading…" : "Upload image"}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                disabled={uploading}
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void upload(file);
                  event.target.value = "";
                }}
              />
            </label>
            <span className="text-2xs text-muted">PNG, JPEG or WebP · up to 3 MB</span>
          </div>
          {uploadError ? (
            <p className="text-xs text-danger" role="alert">
              {uploadError}
            </p>
          ) : null}
          {imageList.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {imageList.map((image) => (
                <div key={image} className="relative h-16 w-14 overflow-hidden rounded border border-line bg-paper">
                  <Image src={image} alt="" fill sizes="56px" className="object-cover" />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Status" htmlFor="status" error={errors.status} required>
          <Select id="status" name="status" defaultValue={values.status} required>
            {PRODUCT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {PRODUCT_STATUS_LABELS[status]}
              </option>
            ))}
          </Select>
        </Field>
        <div className="flex items-end pb-2.5">
          <Checkbox
            name="featured"
            label="Feature on the home page"
            defaultChecked={values.featured}
          />
        </div>
      </div>

      {state.status !== "idle" ? <FormMessage state={state} /> : null}

      <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <SubmitButton pendingLabel="Saving…">
          {mode === "create" ? "Create product" : "Save changes"}
        </SubmitButton>
        <Link href="/admin/products" className="text-xs text-muted underline decoration-line underline-offset-4 hover:text-ink">
          Cancel
        </Link>
      </div>
    </form>
  );
}

export type { ProductFormInput };
