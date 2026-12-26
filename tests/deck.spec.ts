import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";

import { DECK_PDF, PERKS, TIERS, TIMELINE } from "../lib/deck";

test("the deck shows every tier, date and perk", async ({ page }) => {
  await page.goto("/deck");
  const slide = (name: string) =>
    page.locator(`.slide[aria-label$=". ${name}"]`);
  for (const { name, price } of TIERS) {
    await expect(slide("Tiers")).toContainText(name);
    await expect(slide("Tiers")).toContainText(price.toLocaleString("en-IN"));
  }
  await expect(slide("Timeline").locator("li")).toHaveCount(TIMELINE.length);
  await expect(slide("Perks").locator("tbody tr")).toHaveCount(PERKS.length);
});

test("the deck moves with keys and buttons", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones scroll the deck");
  await page.goto("/deck");
  const slide = (n: number) => page.locator(".slide").nth(n - 1);
  await expect(slide(1)).toBeInViewport({ ratio: 0.9 });
  await page.keyboard.press("ArrowRight");
  await expect(slide(2)).toBeInViewport({ ratio: 0.9 });
  await page.getByRole("button", { name: "Next slide" }).click();
  await expect(slide(3)).toBeInViewport({ ratio: 0.9 });
  await page.keyboard.press("End");
  await expect(slide(await page.locator(".slide").count())).toBeInViewport({
    ratio: 0.9,
  });
  await expect(page.getByRole("button", { name: "Next slide" })).toBeDisabled();
  await page.keyboard.press("Home");
  await expect(slide(1)).toBeInViewport({ ratio: 0.9 });
});

test("nothing spills out of a slide", async ({ page, isMobile }) => {
  test.skip(isMobile, "slides grow on phones");
  for (const size of [
    { height: 900, width: 1440 },
    { height: 800, width: 1280 },
    { height: 768, width: 1024 },
  ]) {
    await page.setViewportSize(size);
    await page.goto("/deck");
    await page.evaluate(() => document.fonts.ready);
    const spills = await page.evaluate(() =>
      [...document.querySelectorAll(".slide")].flatMap((slide) => {
        const sheet = slide.querySelector(".sheet")?.getBoundingClientRect();
        const foot = slide
          .querySelector(".slide-foot")
          ?.getBoundingClientRect();
        return [
          ...slide.querySelectorAll(
            ".sheet > :not(.bleed, .slide-foot)",
          ),
        ]
          .map((part) => part.getBoundingClientRect())
          .filter(
            (box) =>
              !sheet ||
              !foot ||
              box.top < sheet.top ||
              box.right > sheet.right ||
              box.bottom > foot.bottom - 20,
          )
          .map(() => slide.getAttribute("aria-label"));
      }),
    );
    expect(spills, `${size.width}`).toEqual([]);
  }
});

test("the PDF downloads, one page for each slide", async ({ page }) => {
  await page.goto("/deck");
  const slides = await page.locator(".slide").count();
  const link = page.getByRole("link", { name: "Download PDF" });
  await expect(link).toBeVisible();
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    link.click(),
  ]);
  expect(download.suggestedFilename()).toBe(DECK_PDF.slice(1));
  const pdf = (await readFile(await download.path())).toString("latin1");
  expect(pdf.startsWith("%PDF")).toBe(true);
  expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(slides);
});
