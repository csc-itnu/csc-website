import { expect, test } from "@playwright/test";

import { SITE } from "../lib/site";

test.skip(({ isMobile }) => isMobile, "the same on every screen");

test("every page in the sitemap can be found and shared", async ({
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, url]) => url,
  );
  expect(urls.length).toBeGreaterThan(10);
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const url of urls) {
    const path = new URL(url).pathname;
    const html = await (await request.get(path)).text();
    const meta = (name: string) =>
      new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`).exec(
        html,
      )?.[1] ?? "";
    const title = /<title>([^<]*)/.exec(html)?.[1] ?? "";
    titles.add(title);
    descriptions.add(meta("description"));
    expect(title, path).toContain(SITE.place);
    expect(meta("description").length, path).toBeGreaterThan(50);
    expect(meta("description").length, path).toBeLessThan(200);
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
    expect(new URL(canonical ?? "").href, path).toBe(url);
    expect(meta("robots"), path).not.toContain("noindex");
    expect(meta("twitter:card"), path).toBe("summary_large_image");
    expect(html.match(/<h1/g), path).toHaveLength(1);

    const image = await request.get(new URL(meta("og:image")).pathname);
    expect(image.status(), path).toBe(200);
    expect((await image.body()).length, path).toBeLessThan(300_000);

    const blocks = [
      ...html.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
      ),
    ].map(([, json]) => JSON.parse(json) as Record<string, string>);
    expect(blocks.length, path).toBeGreaterThan(0);
    for (const { startDate, endDate } of blocks) {
      if (startDate) {
        expect(Date.parse(endDate)).toBeGreaterThan(Date.parse(startDate));
      }
    }
  }
  expect(titles.size).toBe(urls.length);
  expect(descriptions.size).toBe(urls.length);
});

test("hidden and unknown pages stay out of search", async ({ request }) => {
  for (const path of ["/leave-me-here", "/events/nope"]) {
    expect(await (await request.get(path)).text()).toContain("noindex");
  }
});

test("the manifest and llms.txt are served", async ({ request }) => {
  const manifest = await (await request.get("/manifest.webmanifest")).json();
  for (const { src } of manifest.icons) {
    expect((await request.get(src)).status()).toBe(200);
  }
  expect(await (await request.get("/llms.txt")).text()).toContain("Hackverse");
});
