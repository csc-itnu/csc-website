// Saves the pitch deck as public/csc-pitch-deck.pdf.
// Start the site, then: pnpm run deck-pdf http://localhost:3000
import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const file = fileURLToPath(
  new URL("../public/csc-pitch-deck.pdf", import.meta.url),
);

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
  colorScheme: "dark",
  deviceScaleFactor: 1,
  reducedMotion: "reduce",
  viewport: { height: 960, width: 1600 },
});
const response = await page.goto(`${base}/deck`);
if (!response?.ok()) {
  await browser.close();
  throw new Error(`The deck did not load (${response?.status()}).`);
}
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all(
    [...document.querySelectorAll(".deck img")].map((image) => image.decode()),
  );
});
await page.emulateMedia({ colorScheme: "dark", media: "print" });
await page.waitForTimeout(800);
await page.pdf({
  outline: true,
  path: file,
  preferCSSPageSize: true,
  printBackground: true,
  tagged: true,
});
await browser.close();
console.log(file, `${Math.round((await stat(file)).size / 1024)} KB`);
