import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/about",
  "/events",
  "/events/hackverse-episode-2",
  "/achievements",
  "/team",
  "/challenge",
  "/studio",
  "/contact",
  "/deck",
  "/leave-me-here",
];

for (const path of PAGES) {
  test(`${path} loads clean, fits the screen and passes axe`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") {
        errors.push(message.text());
      }
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.waitForTimeout(800);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    for (const theme of ["dark", "light"]) {
      await page.evaluate((name) => {
        document.documentElement.classList.remove("dark", "light");
        document.documentElement.classList.add(name);
      }, theme);
      await page.waitForTimeout(250);
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        violations.map(
          ({ id, nodes }) =>
            `${theme} ${id}: ${nodes
              .slice(0, 3)
              .map(({ html }) => html.slice(0, 140))
              .join(" | ")}`,
        ),
      ).toEqual([]);
    }
    expect(errors).toEqual([]);
  });
}

test("unknown pages get the 404", async ({ page }) => {
  const response = await page.goto("/no-such-door");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "doesn't open",
  );
});

test("robots.txt and the sitemap are served", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "/leave-me-here",
  );
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("/events/hackverse-episode-2");
  expect(sitemap).not.toContain("leave-me-here");
});
