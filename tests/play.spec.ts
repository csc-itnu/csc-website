import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

import { puzzleFor, dayKey } from "../lib/cipher";
import { MESSAGES } from "../lib/phish";
import { FLAGS } from "../lib/secret-flags";

const openTerminal = async (page: Page) => {
  await page.waitForTimeout(500);
  await page.keyboard.type("fsociety");
  const terminal = page.getByRole("dialog", { name: "Hidden terminal" });
  await expect(terminal).toBeVisible();
  const send = async (text: string) => {
    await terminal.getByLabel("Command").fill(text);
    await page.keyboard.press("Enter");
  };
  return { log: terminal.getByRole("log"), send, terminal };
};

test("all three flags can really be found, and earn the hood", async ({
  page,
}) => {
  await page.goto("/leave-me-here");
  await expect(page.getByText(FLAGS.robots)).toBeVisible();
  const source = await page
    .locator('meta[name="hello-friend"]')
    .getAttribute("content");
  const { log, send, terminal } = await openTerminal(page);

  await send("ls");
  await expect(log).not.toContainText("rot13");
  await send("ls -a");
  await send("cat .csc1.9_s3cret.rot13");
  const hidden = /pfp\{\w+\}/.exec((await log.textContent()) ?? "")?.[0] ?? "";
  const decoded = hidden.replaceAll(/[a-z]/g, (c) =>
    String.fromCodePoint((((c.codePointAt(0) ?? 0) - 97 + 13) % 26) + 97),
  );
  expect(decoded).toBe(FLAGS.files);

  await send("flag csc{nope}");
  await expect(log).toContainText("not one of ours");
  await send(`flag ${FLAGS.robots}`);
  await expect(log).toContainText("2 to go");
  await send(`flag ${source}`);
  await expect(log).toContainText("1 to go");
  await send(decoded);
  await expect(log).toContainText("all three");
  await page.keyboard.press("Escape");
  await expect(terminal).toBeHidden();
  await expect(page.locator('footer [data-hood="true"]')).toHaveCount(1);
});

test("the takeover ends by itself", async ({ page }) => {
  await page.goto("/about");
  const { log, send } = await openTerminal(page);
  await send("sh csc1.1_b4ckups.sh");
  await expect(page.locator("html[data-takeover]")).toHaveCount(1);
  await expect(log).toContainText("Restored from backup");
  await expect(page.locator("html[data-takeover]")).toHaveCount(0);
});

test("the cipher opens, remembers, and can be passed on", async ({ page }) => {
  await page.goto("/challenge");
  const { key } = puzzleFor(dayKey(Date.now()));
  const forward = page.getByRole("button", {
    name: "Turn the key forward one",
  });
  for (let i = 0; i < key; i += 1) {
    await forward.click();
  }
  await expect(page.getByText("You cracked it")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Tell a friend" }),
  ).toBeVisible();
  await page.reload();
  await expect(page.getByText("You cracked it")).toBeVisible();
});

test("the phishing game scores a perfect round", async ({ page }) => {
  await page.goto("/challenge");
  for (const { phish } of MESSAGES) {
    await page
      .locator("main")
      .getByRole("button", { exact: true, name: phish ? "Phish" : "Real" })
      .click();
    await expect(page.getByText("Right", { exact: true })).toBeVisible();
    await page
      .getByRole("button", { name: /Next message|See my score/ })
      .click();
  }
  await expect(page.getByText("8 of 8")).toBeVisible();
});

test("the companion can be petted, quizzed and sent away", async ({ page }) => {
  await page.goto("/about");
  const face = page.getByRole("button", { name: "Padlock companion" });
  await face.click();
  await page.getByRole("button", { exact: true, name: "Pet" }).click();
  await expect(page.getByText("Oh. That’s nice.")).toBeVisible();
  await face.click();
  await page.getByRole("button", { name: "Quiz me" }).click();
  await page.getByRole("button", { exact: true, name: "Phish" }).click();
  await expect(page.getByText(/Right\./)).toBeVisible();
  await page.keyboard.press("Escape");
  await face.click();
  await page.getByRole("button", { name: "Go away" }).click();
  await expect(face).toHaveCount(0);
  await page.reload();
  await page.waitForTimeout(2500);
  await expect(face).toHaveCount(0);
  await page.getByLabel("Companion").click();
  // The footer has a padlock of its own, so this one waits further up.
  await page.evaluate(() => window.scrollTo({ behavior: "instant", top: 0 }));
  await expect(face).toHaveCount(1);
});

test("the companion steps aside for buttons", async ({ page, isMobile }) => {
  test.skip(!isMobile, "there is room beside the page on wide screens");
  await page.setViewportSize({ height: 740, width: 375 });
  await page.goto("/team");
  const face = page.getByRole("button", { name: "Padlock companion" });
  await expect(face).toBeInViewport({ ratio: 1 });
  await page.evaluate(() => {
    const chip = [...document.querySelectorAll("#you label")].at(-1);
    const { bottom } = chip?.getBoundingClientRect() ?? { bottom: 0 };
    window.scrollBy({ behavior: "instant", top: bottom - innerHeight + 20 });
  });
  await expect(face).toBeHidden();
});

test("a pass can be made and saved", async ({ page }) => {
  await page.goto("/team");
  await page.getByRole("textbox", { name: "Your name" }).fill("Ada");
  await page.getByText("Forensics", { exact: true }).click();
  await expect(
    page.getByRole("img", { name: "Pass for Ada, future member, Forensics" }),
  ).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Save my pass" }).click();
  expect((await download).suggestedFilename()).toBe("csc-future-member.png");
});

test("a wallpaper downloads", async ({ page }) => {
  await page.goto("/studio");
  await page.getByText("Waves", { exact: true }).click();
  await expect(page.locator("[data-dither-export] canvas")).toHaveCount(1);
  await page.waitForTimeout(1200);
  // Far from the preview, where it is switched off to save memory.
  await page.evaluate(() =>
    window.scrollTo({ behavior: "instant", top: document.body.scrollHeight }),
  );
  await page.waitForTimeout(600);
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download wallpaper" }).click();
  expect((await download).suggestedFilename()).toBe("csc-waves-desktop.png");
});

test("a photo turns into dots and downloads", async ({ page }) => {
  await page.goto("/studio");
  await page
    .locator('input[type="file"]')
    .setInputFiles("public/events/expert-lecture.webp");
  const button = page.getByRole("button", {
    name: /Download (photo|image|picture)|Save/,
  });
  await expect(button).toBeVisible();
  await page.waitForTimeout(1500);
  const download = page.waitForEvent("download");
  await button.click();
  expect((await download).suggestedFilename()).toMatch(/\.png$/);
});

test("dark mode and animations switch, and stick", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Dark mode").click();
  await page.getByLabel("Animations").click();
  await page.reload();
  await expect(page.locator("html.light[data-motion=off]")).toHaveCount(1);
});

test("the menu works on a phone", async ({ page, isMobile }) => {
  test.skip(!isMobile, "the links are in the header on wide screens");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("link", { name: "Team" })
    .click();
  await expect(page).toHaveURL(/\/team$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
