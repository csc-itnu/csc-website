"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

import { DitherButton } from "@/components/dithercn/dither-button";
import { save } from "@/components/site/save-image";
import { SectionTitle } from "@/components/site/section-title";
import { burstFrom } from "@/lib/burst";
import { tell } from "@/lib/companion";
import { isInked } from "@/lib/dither";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const W = 1080;
const H = 1350;
const CELL = 9;
const AREAS = ["Web", "Binary", "Crypto", "Forensics"] as const;
type Area = (typeof AREAS)[number];

const hash = (text: string) => {
  let h = 2_166_136_261;
  for (const char of text) {
    h = Math.imul(h ^ (char.codePointAt(0) ?? 0), 16_777_619);
  }
  return h >>> 0;
};

/** A face made from the name: same name, same face. Mirrored, so it looks back. */
const drawFace = (context: CanvasRenderingContext2D, name: string) => {
  let seed = hash(name.trim().toLowerCase() || "you");
  const random = () => {
    seed = Math.imul(seed ^ (seed >>> 15), 2_246_822_519) + 0x9e_37_79_b9;
    return ((seed ^ (seed >>> 13)) >>> 0) / 4_294_967_296;
  };
  const size = 72;
  const left = (W - size * 9) / 2;
  const top = 150;
  for (let row = 0; row < 9; row += 1) {
    for (let column = 0; column < 5; column += 1) {
      const isEye = row === 4 && column === 2;
      const isEdge = Math.hypot(4 - column, row - 4) > 4.7;
      const shade = random();
      if (isEdge || (shade < 0.24 && !isEye)) {
        continue;
      }
      for (const at of column === 4 ? [4] : [column, 8 - column]) {
        const x = left + at * size;
        const y = top + row * size;
        for (let cy = 0; cy < 8; cy += 1) {
          for (let cx = 0; cx < 8; cx += 1) {
            if (isEye || isInked("bayer4", cx, cy, 0.45 + shade * 0.6)) {
              context.fillStyle = isEye ? "#ececee" : "#d10e16";
              context.fillRect(x + cx * CELL, y + cy * CELL, CELL, CELL);
            }
          }
        }
      }
    }
  }
};

const drawPass = (
  canvas: HTMLCanvasElement,
  name: string,
  area: Area,
  crest: HTMLImageElement | null,
) => {
  const context = canvas.getContext("2d");
  if (!context) {
    return;
  }
  const font = getComputedStyle(document.documentElement).getPropertyValue(
    "--font-jersey",
  );
  context.fillStyle = "#1b1b1d";
  context.fillRect(0, 0, W, H);
  drawFace(context, name);
  // Red rising from the bottom edge, and the corners eaten by dots.
  for (let y = 0; y < H / CELL; y += 1) {
    for (let x = 0; x < W / CELL; x += 1) {
      const rise = (y - 124) / 26;
      if (rise > 0 && isInked("bayer4", x, y, rise * 0.55)) {
        context.fillStyle = "#7d0913";
        context.fillRect(x * CELL, y * CELL, CELL, CELL);
      }
      const corner =
        1 -
        (Math.min(x, W / CELL - 1 - x) + Math.min(y, H / CELL - 1 - y)) / 16;
      if (corner > 0 && isInked("bayer4", x, y, corner)) {
        context.fillStyle = "#111112";
        context.fillRect(x * CELL, y * CELL, CELL, CELL);
      }
    }
  }
  const shown = name.trim() || "Your name";
  context.fillStyle = "#ececee";
  context.textBaseline = "alphabetic";
  let size = 150;
  do {
    size -= 6;
    context.font = `${size}px ${font}`;
  } while (context.measureText(shown).width > W - 160 && size > 60);
  context.fillText(shown, 80, 1010);
  context.font = `66px ${font}`;
  context.fillStyle = "#ff5a5a";
  context.fillText(`Future member, ${area}`, 80, 1090);
  context.fillStyle = "#ececee";
  context.font = `52px ${font}`;
  context.fillText(SITE.name, 230, 1232);
  context.fillText(SITE.place, 230, 1284);
  if (crest) {
    context.drawImage(crest, 80, 1172, 128, 128);
  }
};

/** "You, next?": a pass with your name on it, to keep or show around. */
export const PassMaker = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [name, setName] = useState("");
  const [area, setArea] = useState<Area>("Web");
  const [crest, setCrest] = useState<HTMLImageElement | null>(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const image = new Image();
    image.addEventListener("load", () => setCrest(image));
    image.src = "/crest.png";
  }, []);
  useEffect(() => {
    let live = true;
    void document.fonts.ready.then(() => {
      if (live && canvas.current) {
        drawPass(canvas.current, name, area, crest);
      }
    });
    return () => {
      live = false;
    };
  }, [name, area, crest]);

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") {
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width - 0.5;
    const py = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty(
      "--rx",
      `${(-py * 10).toFixed(1)}deg`,
    );
    event.currentTarget.style.setProperty("--ry", `${(px * 12).toFixed(1)}deg`);
  };
  const settle = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  };

  const blobOf = () =>
    new Promise<Blob | null>((resolve) => {
      if (canvas.current) {
        canvas.current.toBlob(resolve, "image/png");
      } else {
        resolve(null);
      }
    });
  const keep = async (share: boolean) => {
    const blob = await blobOf();
    if (!blob) {
      setStatus("The pass could not be made. Try again.");
      return;
    }
    const file = new File([blob], "csc-future-member.png", {
      type: "image/png",
    });
    if (share && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          text: `I might be next. ${SITE.url}/team`,
        });
      } catch {
        return;
      }
    } else {
      save(blob, file.name);
      setStatus("Saved. Now make it official and join.");
    }
    burstFrom(canvas.current);
    tell({ happy: true, text: "It suits you." });
  };

  return (
    <section
      id="you"
      aria-labelledby="you-title"
      className="shell grid scroll-mt-24 items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.2fr]"
    >
      <div
        onPointerMove={tilt}
        onPointerLeave={settle}
        className="mx-auto w-full max-w-sm [perspective:900px]"
      >
        <canvas
          ref={canvas}
          width={W}
          height={H}
          role="img"
          aria-label={`Pass for ${name.trim() || "your name"}, future member, ${area}`}
          className="pass aspect-4/5 w-full"
        />
      </div>
      <div>
        <SectionTitle id="you-title">You, next?</SectionTitle>
        <p className="text-lead text-muted-foreground mt-5 max-w-md">
          Type your name and see yourself on the wall. Every name gets its own
          face.
        </p>
        <label htmlFor="pass-name" className="mt-8 mb-2 block">
          Your name
        </label>
        <input
          id="pass-name"
          value={name}
          maxLength={24}
          autoComplete="off"
          onChange={(event) => setName(event.target.value)}
          className="border-input bg-card focus-visible:outline-ring h-13 w-full max-w-md rounded-sm border px-4 text-lg focus-visible:outline-3 focus-visible:outline-offset-2"
        />
        <fieldset className="mt-6">
          <legend className="mb-2">What pulls you in?</legend>
          <div className="flex flex-wrap gap-1.5">
            {AREAS.map((option) => (
              <label
                key={option}
                className={cn(
                  "has-focus-visible:outline-ring relative flex min-h-11 cursor-pointer items-center rounded-sm px-4 transition-colors duration-150 has-focus-visible:outline-3 has-focus-visible:outline-offset-2",
                  option === area
                    ? "bg-primary text-primary-foreground"
                    : "bg-card hover:bg-muted",
                )}
              >
                <input
                  type="radio"
                  name="pass-area"
                  className="absolute inset-0 cursor-pointer opacity-0"
                  checked={option === area}
                  onChange={() => setArea(option)}
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-8 flex flex-wrap gap-3">
          <DitherButton color="red" size="lg" onClick={() => void keep(false)}>
            Save my pass
          </DitherButton>
          <DitherButton
            variant="outline"
            size="lg"
            onClick={() => void keep(true)}
          >
            Share it
          </DitherButton>
        </div>
        <p role="status" className="text-muted-foreground mt-3 min-h-6">
          {status}
        </p>
      </div>
    </section>
  );
};
