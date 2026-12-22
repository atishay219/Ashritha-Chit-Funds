import { expect, test } from "@playwright/test";

test.describe("Ashritha Chit Funds corporate website", () => {
  test("navigates primary routes and displays brand identity", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /Structured Chit Fund Education/i,
      })
    ).toBeVisible();
    await expect(page.getByText("Part of Ashritha Group").first()).toBeVisible();

    await page.getByRole("link", { name: "About", exact: true }).first().click();
    await expect(page).toHaveURL(/\/about\/?$/);
    await expect(
      page.getByRole("heading", { name: "About Ashritha Chit Funds" })
    ).toBeVisible();

    await page.getByRole("link", { name: "Help", exact: true }).first().click();
    await expect(page).toHaveURL(/\/support\/?$/);
    await expect(
      page.getByRole("heading", { name: "Customer Support" })
    ).toBeVisible();
  });

  test("interactive walkthrough supports next, previous, and reset", async ({
    page,
  }) => {
    await page.goto("/how-it-works");
    await expect(
      page.getByText(/Interactive Walkthrough — Step 1 of 8/i)
    ).toBeVisible();

    await page.getByRole("button", { name: "Next", exact: true }).click();
    await expect(
      page.getByText(/Interactive Walkthrough — Step 2 of 8/i)
    ).toBeVisible();

    await page.getByRole("button", { name: "Previous", exact: true }).click();
    await expect(
      page.getByText(/Interactive Walkthrough — Step 1 of 8/i)
    ).toBeVisible();

    await page.getByRole("button", { name: "Next", exact: true }).click();
    await page.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(
      page.getByText(/Interactive Walkthrough — Step 1 of 8/i)
    ).toBeVisible();
  });

  test("example ledger edits discount, applies alternative, and resets", async ({
    page,
  }) => {
    await page.goto("/examples/example-a");
    await expect(page.getByTestId("gross-amount")).toHaveText("₹1,00,000");
    await expect(page.getByTestId("net-amount")).toHaveText("₹88,000");

    const input = page.locator("#discount-input");
    await input.fill("15000");
    await expect(page.getByTestId("net-amount")).toHaveText("₹85,000");

    await page.getByRole("button", { name: /Apply Alternative Discount/i }).click();
    await expect(page.getByTestId("net-amount")).toHaveText("₹94,000");

    await page.getByRole("button", { name: /Reset Figures/i }).click();
    await expect(page.getByTestId("net-amount")).toHaveText("₹88,000");
  });

  test("comparison supports selecting, swapping, resetting, and URL query params", async ({
    page,
  }) => {
    await page.goto("/examples?left=example-a&right=example-c");
    await expect(page.locator("#compare-left")).toHaveValue("example-a");
    await expect(page.locator("#compare-right")).toHaveValue("example-c");

    await page.getByRole("button", { name: "Swap", exact: true }).click();
    await expect(page.locator("#compare-left")).toHaveValue("example-c");
    await expect(page.locator("#compare-right")).toHaveValue("example-a");
    await expect(page).toHaveURL(/left=example-c/);

    await page.getByRole("button", { name: "Reset", exact: true }).click();
    await expect(page.locator("#compare-left")).toHaveValue("example-a");
    await expect(page.locator("#compare-right")).toHaveValue("example-b");
  });

  test("FAQ search, category filter, and adding to visit checklist", async ({
    page,
  }) => {
    await page.goto("/questions");

    await page
      .getByRole("button", { name: "Discounts and deductions", exact: true })
      .click();
    await expect(
      page.getByText(/How do gross amount and illustrative net amount differ/i)
    ).toBeVisible();

    await page
      .getByRole("button", {
        name: /How do gross amount and illustrative net amount differ/i,
      })
      .click();
    await page.getByRole("button", { name: /Add to Visit Checklist/i }).first().click();

    await page.goto("/visit-checklist");
    await expect(
      page
        .getByText(/How do gross amount and illustrative net amount differ/i)
        .first()
    ).toBeVisible();

    await page.getByRole("button", { name: /Clear Selection/i }).click();
    await expect(page.getByTestId("selected-count")).toHaveText("0");
  });

  test("branches search, area filter, and empty state", async ({ page }) => {
    await page.goto("/branches");
    await expect(page.getByText("Sample Branch — Central Area")).toBeVisible();
    await expect(page.getByText("Sample Branch — East Area")).toBeVisible();

    await page.locator("#branch-area").selectOption("East Area");
    await expect(page.getByText("Sample Branch — East Area")).toBeVisible();
    await expect(page.getByText("Sample Branch — Central Area")).toBeHidden();

    await page.locator("#branch-search").fill("Nonexistent Branch");
    await expect(page.getByTestId("branches-empty-state")).toBeVisible();
  });

  test("renders custom 404 page for unknown route", async ({ page }) => {
    await page.goto("/this-route-does-not-exist");
    await expect(
      page.getByRole("heading", { name: /404 — We could not find that page/i })
    ).toBeVisible();
  });
});
