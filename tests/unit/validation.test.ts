import { describe, expect, it } from "vitest";
import {
  checkoutSchema,
  commissionSchema,
  fieldErrors,
  productFormSchema,
  productQuerySchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
} from "@/lib/validation";

describe("signUpSchema", () => {
  const valid = {
    name: "Amara Osei",
    email: "  Amara@Example.com ",
    password: "atelier2026",
  };

  it("accepts a valid registration and normalises the e-mail", () => {
    const result = signUpSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("amara@example.com");
      expect(result.data.marketingOptIn).toBe(false);
    }
  });

  it("rejects a short password", () => {
    const result = signUpSchema.safeParse({ ...valid, password: "short1" });
    expect(result.success).toBe(false);
  });

  it("requires a number in the password", () => {
    const result = signUpSchema.safeParse({ ...valid, password: "onlylettershere" });
    expect(result.success).toBe(false);
  });

  it("rejects invalid e-mail addresses", () => {
    const result = signUpSchema.safeParse({ ...valid, email: "nope" });
    expect(result.success).toBe(false);
  });

  it("rejects names with digits", () => {
    const result = signUpSchema.safeParse({ ...valid, name: "Amara 2" });
    expect(result.success).toBe(false);
  });
});

describe("signInSchema", () => {
  it("requires both fields", () => {
    expect(signInSchema.safeParse({ email: "a@b.com", password: "" }).success).toBe(false);
  });
});

describe("resetPasswordSchema", () => {
  it("requires matching passwords", () => {
    const result = resetPasswordSchema.safeParse({
      token: "a".repeat(20),
      password: "newpassword1",
      confirmPassword: "different1",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(fieldErrors(result.error).confirmPassword).toBe("Passwords do not match");
    }
  });
});

describe("checkoutSchema", () => {
  it("accepts a minimal address", () => {
    const result = checkoutSchema.safeParse({
      customerName: "Amara Osei",
      customerEmail: "amara@example.com",
      addressLine1: "42 Wilmington Square",
      city: "London",
      country: "United Kingdom",
    });
    expect(result.success).toBe(true);
  });

  it("rejects a missing street", () => {
    const result = checkoutSchema.safeParse({
      customerName: "Amara Osei",
      customerEmail: "amara@example.com",
      addressLine1: "",
      city: "London",
      country: "United Kingdom",
    });
    expect(result.success).toBe(false);
  });
});

describe("productQuerySchema", () => {
  it("coerces pagination and price filters", () => {
    const result = productQuerySchema.safeParse({ page: "3", min: "100000", category: "RINGS" });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.page).toBe(3);
      expect(result.data.min).toBe(100000);
    }
  });

  it("rejects unknown categories", () => {
    expect(productQuerySchema.safeParse({ category: "HATS" }).success).toBe(false);
  });
});

describe("productFormSchema", () => {
  const base = {
    name: "Test Ring",
    slug: "test-ring",
    summary: "A ring used only for testing purposes.",
    description: "A longer description that comfortably exceeds the thirty character minimum.",
    price: "1200",
    category: "RINGS",
    material: "18k gold",
    stock: "2",
    status: "DRAFT",
  };

  it("coerces price and stock", () => {
    const result = productFormSchema.safeParse(base);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.price).toBe(1200);
      expect(result.data.stock).toBe(2);
      expect(result.data.details).toEqual([]);
    }
  });

  it("rejects an invalid slug", () => {
    expect(productFormSchema.safeParse({ ...base, slug: "Test Ring!" }).success).toBe(false);
  });
});

describe("commissionSchema", () => {
  it("rejects a message that is too short", () => {
    const result = commissionSchema.safeParse({
      name: "Eleanor",
      email: "eleanor@example.com",
      budgetRange: "$1,000 – $2,500",
      message: "too short",
    });
    expect(result.success).toBe(false);
  });
});
