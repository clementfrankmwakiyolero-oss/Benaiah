import { expect, test } from "@playwright/test";

const customer = { email: "amara@example.com", password: "Customer2026!" };

test.describe("storefront", () => {
  test("home page renders the collection and navigation", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Jewellery for a lifetime");
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
  });

  test("shop filters by category and searches", async ({ page }) => {
    await page.goto("/shop");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    await page.getByRole("link", { name: "Rings", exact: true }).first().click();
    await expect(page).toHaveURL(/category=RINGS/);

    await page.getByRole("searchbox", { name: "Search the collection" }).fill("pearl");
    await page.getByRole("button", { name: "Apply" }).click();
    await expect(page).toHaveURL(/q=pearl/);
  });

  test("a product can be added to the bag and checked out", async ({ page }) => {
    await page.goto("/shop/aurelia-signet-ring");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Aurelia");

    await page.getByRole("button", { name: "Add to bag" }).click();
    await expect(page.getByRole("link", { name: "View bag" })).toBeVisible();

    await page.goto("/cart");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("piece");

    await page.getByRole("link", { name: "Continue to checkout" }).click();
    await page.getByLabel("Full name").fill("E2E Buyer");
    await page.getByLabel("E-mail", { exact: true }).fill("e2e@example.com");
    await page.getByLabel("Street address").fill("1 Test Street");
    await page.getByLabel("City").fill("London");
    await page.getByRole("button", { name: "Place order" }).click();

    await expect(page.getByRole("heading", { level: 1 })).toContainText("Thank you");
    await expect(page.getByText(/BN-\d{4}-/)).toBeVisible();
  });

  test("protected pages redirect to sign in", async ({ page }) => {
    await page.goto("/account");
    await expect(page).toHaveURL(/sign-in/);
  });

  test("a customer can sign in and reach the dashboard", async ({ page }) => {
    await page.goto("/sign-in");
    await page.getByLabel("E-mail").fill(customer.email);
    await page.getByLabel("Password").fill(customer.password);
    await page.getByRole("button", { name: "Sign in" }).click();

    await expect(page).toHaveURL(/\/account/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Amara");
  });

  test("invalid sign-in shows an error and does not reveal which field failed", async ({ page }) => {
    await page.goto("/sign-in");
    await page.getByLabel("E-mail").fill("nobody@example.com");
    await page.getByLabel("Password").fill("wrongpassword1");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByRole("alert")).toContainText("E-mail or password is incorrect");
  });

  test("404 page offers a route back", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("not at the bench");
  });
});
