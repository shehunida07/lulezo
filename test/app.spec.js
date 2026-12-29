import { test, expect } from "@playwright/test";

const APP = new URL("../index.html", import.meta.url).href;

test.beforeEach(async ({ page }) => { await page.goto(APP); });

async function plant(page, name) {
  await page.locator("#addB").click();
  await page.locator("#hName").fill(name);
  await page.locator("#saveH").click();
}

test("ticking a habit starts its streak and survives a reload", async ({ page }) => {
  await plant(page, "Vrapo");
  const tick = page.locator("#todayL li", { hasText: "Vrapo" }).getByRole("button");
  await expect(tick).toHaveAttribute("aria-pressed", "false");
  await tick.click();
  await expect(tick).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#todayL li", { hasText: "Vrapo" })).toContainText("1 ditë seri");
  await page.reload();
  await expect(tick).toHaveAttribute("aria-pressed", "true");
});

test("a deleted habit can be restored", async ({ page }) => {
  await plant(page, "Vrapo");
  const card = page.locator("#hg .hc", { hasText: "Vrapo" });
  await card.getByRole("button", { name: "Fshi" }).click();
  await expect(card).toHaveCount(0);
  await page.locator("#undo").click();
  await expect(card).toHaveCount(1);
});

test("a habit can be renamed", async ({ page }) => {
  await plant(page, "Vrapo");
  await page.locator("#hg .hc", { hasText: "Vrapo" }).getByRole("button", { name: "Ndrysho" }).click();
  await page.locator("#hName").fill("Noto");
  await page.locator("#saveH").click();
  await expect(page.locator("#hg")).toContainText("Noto");
  await expect(page.locator("#hg")).not.toContainText("Vrapo");
});

test("saves the daily note and mood", async ({ page }) => {
  await page.locator("#note").fill("Ditë e mirë");
  await expect(page.locator("#noteS")).toHaveText("U ruajt.");
  await page.locator("[data-m='3']").click();
  await page.reload();
  await expect(page.locator("#note")).toHaveValue("Ditë e mirë");
  await expect(page.locator("[data-m='3']")).toHaveAttribute("aria-pressed", "true");
});

test("habit names are shown as text, never as HTML", async ({ page }) => {
  await plant(page, "<img src=x>");
  await expect(page.locator("#hg")).toContainText("<img src=x>");
  await expect(page.locator("#hg img, #garden img, #todayL img")).toHaveCount(0);
});
