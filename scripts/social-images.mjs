// Draws the images shown when a page is shared, plus the app icons.
// Start the site, then: pnpm run social-images http://localhost:3000
import { readFile, writeFile } from "node:fs/promises";

import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const only = process.argv[3];

const source = async (path) =>
  readFile(new URL(`../${path}`, import.meta.url), "utf8");
const padlock = await source("components/site/padlock.tsx");
const shape = (name) =>
  new RegExp(`const ${name} =\\s*"([^"]+)"`).exec(padlock)[1];
const events = await source("lib/events.ts");
const team = await source("lib/team.ts");
const photos = [...team.matchAll(/photo: "([^"]+)"/g)].map(([, url]) => url);

const CARDS = [
  {
    art: "crest",
    name: "home",
    sub: "Nirma University, Ahmedabad",
    title: "Cyber Security Club",
  },
  {
    art: "waves",
    name: "about",
    sub: "Free to join. Beginners welcome.",
    title: "For people who ask how it breaks",
  },
  {
    art: "photo",
    name: "events",
    photo: "https://ik.imagekit.io/cscitnu/hackverse-episode-2/63.jpg",
    sub: "Hackverse, workshops and expert lectures",
    title: "Events",
  },
  {
    art: "photo",
    name: "achievements",
    fade: 0.45, photo: "/achievements/adani-ctf-2026.webp",
    sub: "Adani CTF Championship, 2026",
    title: "First runner-up",
  },
  {
    art: "team",
    name: "team",
    sub: "Fifteen students and one padlock",
    title: "Meet the team",
  },
  {
    art: "padlock",
    name: "challenge",
    sub: "A new cipher every day",
    title: "Can you open it?",
  },
  {
    art: "padlock",
    name: "deck",
    sub: "12 to 14 February 2027",
    title: "Chakravyuh CTF",
  },
  {
    art: "planet",
    name: "studio",
    sub: "Make a dithered wallpaper",
    title: "Studio",
  },
  {
    art: "icons",
    name: "contact",
    sub: "Or come and join us",
    title: "Say hello",
  },
  ...[
    ...events.matchAll(
      /slug: "([^"]+)",\s*title: "([^"]+)"[\s\S]*?date: "([^"]+)"[\s\S]*?image: "([^"]+)"/g,
    ),
  ].map(([, slug, title, date, photo]) => ({
    art: "photo",
    name: `event-${slug.replaceAll(".", "-")}`,
    photo,
    sub: new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      timeZone: "UTC",
      year: "numeric",
    }),
    title,
  })),
];

const draw = async ({ card, photos: portraits, shapes }) => {
  const W = 1200;
  const H = 630;
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const inked = (x, y, level) =>
    level > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
  const RED = "#d10e16";
  const DEEP = "#6b0a10";
  const PAPER = "#ececee";
  const GROUND = "#111112";
  const font = getComputedStyle(document.documentElement).getPropertyValue(
    "--font-jersey",
  );
  await document.fonts.load(`100px ${font}`);
  const make = (w, h) =>
    Object.assign(document.createElement("canvas"), { height: h, width: w });
  const load = async (src) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = src;
    await image.decode();
    return image;
  };
  const cover = (c, image, x, y, w, h, focus = 0.5) => {
    const s = Math.max(w / image.naturalWidth, h / image.naturalHeight);
    const sw = w / s;
    const sh = h / s;
    c.imageSmoothingQuality = "high";
    c.drawImage(
      image,
      (image.naturalWidth - sw) / 2,
      (image.naturalHeight - sh) * focus,
      sw,
      sh,
      x,
      y,
      w,
      h,
    );
  };

  if (card.icon) {
    const canvas = make(card.icon, card.icon);
    const c = canvas.getContext("2d");
    c.fillStyle = GROUND;
    c.fillRect(0, 0, card.icon, card.icon);
    const size = card.icon * 0.78;
    c.imageSmoothingQuality = "high";
    c.drawImage(
      await load("/crest.png"),
      (card.icon - size) / 2,
      (card.icon - size) / 2,
      size,
      size,
    );
    return canvas.toDataURL("image/png");
  }

  const canvas = make(W, H);
  const c = canvas.getContext("2d");
  c.fillStyle = GROUND;
  c.fillRect(0, 0, W, H);
  /** Paints dots wherever `level(x, y)` beats the threshold. Units are pixels. */
  const dots = (color, level, cell = 6) => {
    c.fillStyle = color;
    for (let y = 0; y * cell < H; y += 1) {
      for (let x = 0; x * cell < W; x += 1) {
        if (inked(x, y, level(x * cell, y * cell))) {
          c.fillRect(x * cell, y * cell, cell, cell);
        }
      }
    }
  };
  const ease = (from, to, v) => {
    const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
    return t * t * (3 - 2 * t);
  };
  const cx = 885;
  const cy = 305;

  if (card.art === "crest" || card.art === "padlock" || card.art === "icons") {
    const rays = (x, y) => {
      const a = Math.atan2(y - cy, x - cx);
      const d = Math.hypot(x - cx, y - cy);
      const beam = 0.5 + 0.5 * Math.cos(a * 14 + 0.4);
      return { beam, d };
    };
    dots(DEEP, (x, y) => {
      const { beam, d } = rays(x, y);
      return ease(0.35, 0.9, beam) * (1.05 - d / 820) * ease(40, 620, x);
    });
    dots(RED, (x, y) => {
      const { beam, d } = rays(x, y);
      return ease(0.5, 1, beam) * (1.15 - d / 480) * ease(330, 700, x);
    });
  }
  if (card.art === "crest") {
    c.drawImage(await load("/crest.png"), cx - 235, cy - 230, 470, 470);
  }
  if (card.art === "padlock") {
    const s = 24;
    c.save();
    c.translate(cx - 8 * s, cy - 10.5 * s);
    c.scale(s, s);
    c.fillStyle = GROUND;
    for (const [dx, dy] of [
      [-0.5, 0],
      [0.5, 0],
      [0, -0.5],
      [0, 0.5],
    ]) {
      c.save();
      c.translate(dx, dy);
      c.fill(new Path2D(shapes.BODY));
      c.fill(new Path2D(shapes.SHACKLE));
      c.restore();
    }
    c.fillStyle = PAPER;
    c.fill(new Path2D(shapes.SHACKLE));
    c.fillRect(4, 17, 2, 3);
    c.fillRect(10, 17, 2, 3);
    c.fillStyle = RED;
    c.fill(new Path2D(shapes.BODY));
    c.fillStyle = DEEP;
    c.fill(new Path2D(shapes.SHADE));
    c.fillStyle = "#fff";
    c.fillRect(4, 10, 3, 3);
    c.fillRect(9, 10, 3, 3);
    c.fillStyle = GROUND;
    c.fillRect(4, 11, 2, 2);
    c.fillRect(9, 11, 2, 2);
    c.fillRect(6, 14, 4, 1);
    c.restore();
  }
  if (card.art === "icons") {
    const names = ["email", "whatsapp", "instagram", "linkedin"];
    c.fillStyle = GROUND;
    c.fillRect(cx - 219, cy - 214, 438, 438);
    for (const [i, name] of names.entries()) {
      const x = cx - 205 + (i % 2) * 220;
      const y = cy - 200 + Math.floor(i / 2) * 220;
      c.fillStyle = GROUND;
      c.fillRect(x - 14, y - 14, 218, 218);
      const layer = make(38, 38);
      const l = layer.getContext("2d", { willReadFrequently: true });
      l.drawImage(await load(`/icons/${name}.svg`), 0, 0, 38, 38);
      const { data } = l.getImageData(0, 0, 38, 38);
      for (let p = 0; p < 38 * 38; p += 1) {
        const px = p % 38;
        const py = Math.floor(p / 38);
        if (data[p * 4 + 3] > 110 && inked(px, py, 1.15 - (py / 38) * 0.5)) {
          c.fillStyle = PAPER;
          c.fillRect(x + px * 5, y + py * 5, 5, 5);
        }
      }
    }
  }
  if (card.art === "waves") {
    const height = (x, y, k) =>
      Math.sin(x / 150 + k) * 34 + Math.sin(x / 67 + k * 2.1 + y / 90) * 13;
    dots(
      DEEP,
      (x, y) =>
        ease(330, 660, y + height(x, y, 0.4) + (x - 760) * 0.3) * 0.95,
    );
    dots(RED, (x, y) => {
      const v = y + height(x, y, 1.9) + (x - 760) * 0.42;
      return ease(420, 700, v) * (0.55 + 0.45 * Math.sin(v / 17));
    });
    dots(PAPER, (x, y) => {
      const v = y + height(x, y, 1.9) + (x - 760) * 0.42;
      return (
        ease(0.93, 1, Math.sin(v / 17)) *
        ease(640, 1000, x) *
        ease(430, 560, v) *
        0.7
      );
    });
  }
  if (card.art === "planet") {
    const r = 235;
    dots(
      DEEP,
      (x, y) =>
        (1 - Math.hypot(x - cx, y - cy) / 560) * 0.5 * ease(300, 700, x),
    );
    c.fillStyle = GROUND;
    c.beginPath();
    c.arc(cx, cy, r + 9, 0, 7);
    c.fill();
    const light = (x, y) => {
      const nx = (x - cx) / r;
      const ny = (y - cy) / r;
      const z = 1 - nx * nx - ny * ny;
      return z < 0
        ? -1
        : Math.max(0, -0.55 * nx - 0.5 * ny + 0.67 * Math.sqrt(z));
    };
    dots(DEEP, (x, y) => (light(x, y) < 0 ? 0 : 0.2 + light(x, y) * 2));
    dots(RED, (x, y) => light(x, y) * 1.5 - 0.12);
    dots(PAPER, (x, y) => light(x, y) * 2.4 - 1.55);
  }
  if (card.art === "photo") {
    const left = card.fade ? 500 : 520;
    const fade = card.fade ?? 1;
    cover(c, await load(card.photo), left, 0, W - left, H, 0.45);
    // The photo breaks into the ground on its left, and a little at the corners.
    dots(RED, (x, y) => {
      const edge = x - left - Math.sin(y / 70) * 26;
      return edge < -10 || edge > 210 * fade ? 0 : (1 - edge / (210 * fade)) * 0.62;
    });
    dots(GROUND, (x, y) => {
      const edge = x - left - Math.sin(y / 70) * 26;
      const corner = 1 - (W - x + Math.min(y, H - y)) / 130;
      return Math.max(1.12 - edge / (165 * fade), corner);
    });
  }
  if (card.art === "team") {
    const size = 156;
    const left = W - size * 4;
    const cell = 3;
    const cells = size / cell;
    for (let i = 0; i < 16; i += 1) {
      const x = left + (i % 4) * size;
      const y = Math.floor(i / 4) * size + 3;
      const isYou = i === 15;
      c.fillStyle = isYou ? RED : "#1b1b1d";
      c.fillRect(x, y, size, size);
      if (isYou) {
        c.fillStyle = PAPER;
        c.font = `50px ${font}`;
        c.fillText("You,", x + 20, y + 74);
        c.fillText("next?", x + 20, y + 116);
        continue;
      }
      const layer = make(cells, cells);
      const l = layer.getContext("2d", { willReadFrequently: true });
      cover(l, await load(portraits[i]), 0, 0, cells, cells, 0.12);
      const { data } = l.getImageData(0, 0, cells, cells);
      for (let p = 0; p < cells * cells; p += 1) {
        const v =
          (data[p * 4] * 0.3 +
            data[p * 4 + 1] * 0.59 +
            data[p * 4 + 2] * 0.11) /
          255;
        const px = p % cells;
        const py = Math.floor(p / cells);
        const isHigh = inked(px, py, (v - 0.42) * 2);
        if (isHigh || inked(px, py, v * 2.1)) {
          c.fillStyle = isHigh
            ? PAPER
            : (i + Math.floor(i / 4)) % 2
              ? RED
              : "#77777d";
          c.fillRect(x + px * cell, y + py * cell, cell, cell);
        }
      }
    }
    dots(GROUND, (x) => 1.1 - (x - left + 20) / 110);
  }

  // Words, on a clear left side.
  const wide = { crest: 560, photo: 520, team: 470 }[card.art] ?? 590;
  const wrap = (text, size) => {
    c.font = `${size}px ${font}`;
    const lines = [];
    let line = "";
    for (const word of text.split(" ")) {
      const next = line ? `${line} ${word}` : word;
      if (line && c.measureText(next).width > wide) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    return [...lines, line];
  };
  const size =
    [170, 150, 130, 110, 100, 90, 80].find((s) => {
      const lines = wrap(card.title, s);
      return (
        lines.length * s * 0.8 < 400 &&
        lines.every((l) => c.measureText(l).width <= wide)
      );
    }) ?? 70;
  const lines = wrap(card.title, size);
  const sub = 46;
  const block = lines.length * size * 0.8;
  const isHome = card.name === "home";
  const area = isHome ? H - 20 : H - 130;
  let y = (area - block - sub * 1.5) / 2 + size * 0.68 + 10;
  const halo = document.createElement("canvas").getContext("2d");
  halo.font = `${sub}px ${font}`;
  c.fillStyle = PAPER;
  c.font = `${size}px ${font}`;
  for (const line of lines) {
    c.fillText(line, 64, y);
    y += size * 0.8;
  }
  c.font = `${sub}px ${font}`;
  c.fillStyle = "#ff5a5a";
  for (const line of wrap(card.sub, sub)) {
    c.fillText(line, 66, y - size * 0.8 + sub * 1.45);
    y += sub * 0.9;
  }
  if (!isHome) {
    c.drawImage(await load("/crest.png"), 60, H - 122, 76, 76);
    c.fillStyle = PAPER;
    c.font = `40px ${font}`;
    c.fillText("Cyber Security Club", 152, H - 86);
    c.fillStyle = "#a3a3a8";
    c.font = `32px ${font}`;
    c.fillText("Nirma University", 152, H - 56);
  }
  return card.art === "photo" || card.art === "crest"
    ? canvas.toDataURL("image/jpeg", 0.86)
    : canvas.toDataURL("image/png");
};

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto(`${base}/leave-me-here`);
const shapes = Object.fromEntries(
  ["SHACKLE", "BODY", "SHADE"].map((name) => [name, shape(name)]),
);
const save = async (file, card) => {
  const url = await page.evaluate(draw, { card, photos, shapes });
  const data = Buffer.from(url.split(",")[1], "base64");
  await writeFile(new URL(`../${file}`, import.meta.url), data);
  console.log(file, `${Math.round(data.length / 1024)} KB`);
};
for (const card of CARDS.filter(({ name }) => !only || name === only)) {
  await save(
    `public/og/${card.name}.${["crest", "photo"].includes(card.art) ? "jpg" : "png"}`,
    card,
  );
}
if (!only) {
  await save("app/apple-icon.png", { icon: 180 });
  await save("public/icons/app-192.png", { icon: 192 });
  await save("public/icons/app-512.png", { icon: 512 });
}
await browser.close();
