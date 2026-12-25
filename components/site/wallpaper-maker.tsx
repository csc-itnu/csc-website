"use client";

import { useRef, useState } from "react";
import type { CSSProperties } from "react";

import Image from "next/image";

import { DitherButton } from "@/components/dithercn/dither-button";
import { DitherSlider } from "@/components/dithercn/dither-slider";
import { DitherSwitch } from "@/components/dithercn/dither-switch";
import {
  DitherTabs,
  DitherTabsList,
  DitherTabsTrigger,
} from "@/components/dithercn/dither-tabs";
import { InkPicker, INKS } from "@/components/site/ink-picker";
import type { Ink } from "@/components/site/ink-picker";
import { enlarge, save } from "@/components/site/save-image";
import { FIELD_NAMES, FIELDS } from "@/components/site/studio-fields";
import type { FieldName } from "@/components/site/studio-fields";
import { cn } from "@/lib/utils";

const SIZES = {
  desktop: { frame: "aspect-16/9 w-full", label: "Desktop", width: 2560 },
  phone: {
    frame: "aspect-9/19 h-[min(62svh,34rem)] max-w-full",
    label: "Phone",
    width: 1290,
  },
  square: {
    frame: "aspect-square h-[min(62svh,34rem)] max-w-full",
    label: "Square",
    width: 2048,
  },
} as const;
type Size = keyof typeof SIZES;

/**
 * Patterns are switched off once they scroll away, and on a phone the button is
 * well below the preview. Bring it back and give it a moment to draw.
 */
const previewCanvas = async (frame: HTMLElement | null) => {
  const find = () => frame?.querySelector("canvas") ?? null;
  if (find()) {
    return find();
  }
  frame?.scrollIntoView({ behavior: "instant", block: "center" });
  for (let tries = 0; tries < 20 && !find(); tries += 1) {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 150);
    });
  }
  await new Promise((resolve) => {
    window.setTimeout(resolve, 500);
  });
  return find();
};

export const WallpaperMaker = () => {
  const frame = useRef<HTMLDivElement>(null);
  const [name, setName] = useState<FieldName>("Black hole");
  const [size, setSize] = useState<Size>("desktop");
  const [ink, setInk] = useState<Ink>(INKS[0]);
  const [cell, setCell] = useState(3);
  const [crest, setCrest] = useState(true);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const Field = FIELDS[name];

  const download = async () => {
    setBusy(true);
    const canvas = await previewCanvas(frame.current);
    if (!canvas) {
      setStatus("The pattern is still loading. Try again in a second.");
      setBusy(false);
      return;
    }
    try {
      const file = `csc-${name.toLowerCase().replaceAll(/[^a-z]+/g, "-")}-${size}.png`;
      save(await enlarge(canvas, SIZES[size].width, crest), file);
      setStatus(`Saved ${file}`);
    } catch {
      setStatus("The image could not be made. Try a different pattern.");
    }
    setBusy(false);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.9fr_1fr] lg:gap-12">
      <div className="grid min-w-0 place-items-center lg:sticky lg:top-24 lg:h-fit lg:min-h-[min(62svh,34rem)]">
        <div
          ref={frame}
          data-dither-export
          className={cn("relative overflow-hidden", SIZES[size].frame)}
          style={
            {
              "--dither-ink": ink.ink,
              "--dither-paper": ink.paper,
              background: ink.paper,
            } as CSSProperties
          }
        >
          <Field
            key={`${name}-${ink.name}-${size}`}
            cell={cell}
            className="absolute! inset-0"
          />
          {crest ? (
            <Image
              src="/crest.png"
              alt=""
              width={420}
              height={420}
              className={cn(
                "absolute top-1/2 left-1/2 -translate-1/2",
                size === "desktop" ? "h-[34%] w-auto" : "h-auto w-[34%]",
              )}
            />
          ) : null}
        </div>
      </div>
      <div className="min-w-0 space-y-8">
        <DitherTabs
          value={size}
          onValueChange={(value) => setSize(value as Size)}
          color="red"
        >
          <DitherTabsList aria-label="Wallpaper size">
            {(Object.keys(SIZES) as Size[]).map((key) => (
              // These switch the preview beside them; there is no panel to point to.
              <DitherTabsTrigger
                key={key}
                value={key}
                aria-controls={undefined}
              >
                {SIZES[key].label}
              </DitherTabsTrigger>
            ))}
          </DitherTabsList>
        </DitherTabs>
        <fieldset>
          <legend className="mb-3">Pattern</legend>
          <div className="flex flex-wrap gap-1.5">
            {FIELD_NAMES.map((option) => (
              <label
                key={option}
                className={cn(
                  "has-focus-visible:outline-ring relative flex min-h-11 cursor-pointer items-center rounded-sm px-3.5 transition-colors duration-150 has-focus-visible:outline-3 has-focus-visible:outline-offset-2",
                  option === name
                    ? "bg-primary text-primary-foreground"
                    : "bg-card hover:bg-muted",
                )}
              >
                <input
                  type="radio"
                  name="pattern"
                  className="absolute inset-0 cursor-pointer opacity-0"
                  checked={option === name}
                  onChange={() => setName(option)}
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
        <InkPicker name="wallpaper-ink" value={ink} onChange={setInk} />
        <DitherSlider
          label="Dot size"
          unit=" px"
          color="red"
          min={2}
          max={8}
          value={[cell]}
          onValueChange={([value = 3]) => setCell(value)}
        />
        <label
          htmlFor="wallpaper-crest"
          className="flex min-h-11 items-center gap-3"
        >
          <DitherSwitch
            id="wallpaper-crest"
            color="red"
            checked={crest}
            onCheckedChange={setCrest}
          />
          Put the club crest on it
        </label>
        <div>
          <DitherButton
            color="red"
            size="lg"
            loading={busy}
            onClick={() => void download()}
          >
            Download wallpaper
          </DitherButton>
          <p role="status" className="text-muted-foreground mt-3 min-h-6">
            {status}
          </p>
        </div>
      </div>
    </div>
  );
};
