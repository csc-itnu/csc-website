"use client";

import { useEffect, useRef, useState } from "react";

import { DitherButton } from "@/components/dithercn/dither-button";
import { DitherImage } from "@/components/dithercn/dither-image";
import { DitherSlider } from "@/components/dithercn/dither-slider";
import { Dropzone } from "@/components/dithercn/dropzone";
import { ImageCompare } from "@/components/dithercn/image-compare";
import { InkPicker, INKS } from "@/components/site/ink-picker";
import type { Ink } from "@/components/site/ink-picker";
import { enlarge, save } from "@/components/site/save-image";

/** Dither your own photo. Nothing leaves the browser. */
export const PhotoMaker = () => {
  const output = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ink, setInk] = useState<Ink>(INKS[0]);
  const [cell, setCell] = useState(3);
  const [contrast, setContrast] = useState(1.2);
  const [status, setStatus] = useState("");

  useEffect(
    () => () => {
      if (src) {
        URL.revokeObjectURL(src);
      }
    },
    [src],
  );

  if (!src) {
    return (
      <div>
        <Dropzone
          accept="image/png,image/jpeg,image/webp"
          maxSize={20 * 1024 * 1024}
          color="red"
          title="Drop a photo here"
          description="PNG, JPEG or WebP, up to 20 MB. It stays on your device."
          browseLabel="Choose a photo"
          onFilesChange={({ accepted, rejected }) => {
            const [file] = accepted;
            if (file) {
              setSrc(URL.createObjectURL(file));
              setStatus("");
            } else if (rejected.length > 0) {
              setStatus("Use a PNG, JPEG or WebP photo under 20 MB.");
            }
          }}
        />
        <p role="status" className="mt-3 min-h-6">
          {status}
        </p>
      </div>
    );
  }

  const palette = [ink.paper, ink.ink] as const;
  const look = { cell, contrast, palette } as const;
  const download = async () => {
    const canvas = output.current?.querySelector("canvas");
    if (!canvas) {
      return;
    }
    try {
      save(await enlarge(canvas, 1600, false), "csc-dither.png");
      setStatus("Saved csc-dither.png");
    } catch {
      setStatus("The image could not be made. Try another photo.");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.9fr_1fr] lg:gap-12">
      <div className="min-w-0">
        <ImageCompare
          src={src}
          alt="Your photo, dithered on the left and original on the right"
          before={{ kind: "dither", ...look }}
          beforeLabel="Dithered"
          afterLabel="Original"
          defaultValue={70}
        />
        {/* The full picture, kept off screen for the download. */}
        <div
          ref={output}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 -z-50 w-[900px] opacity-0"
        >
          <DitherImage src={src} alt="" resolve={false} {...look} />
        </div>
      </div>
      <div className="min-w-0 space-y-8">
        <InkPicker name="photo-ink" value={ink} onChange={setInk} />
        <DitherSlider
          label="Dot size"
          unit=" px"
          color="red"
          min={2}
          max={10}
          value={[cell]}
          onValueChange={([value = 3]) => setCell(value)}
        />
        <DitherSlider
          label="Contrast"
          color="red"
          min={0.6}
          max={2.2}
          step={0.1}
          value={[contrast]}
          onValueChange={([value = 1.2]) => setContrast(value)}
        />
        <div className="flex flex-wrap gap-3">
          <DitherButton color="red" size="lg" onClick={() => void download()}>
            Download photo
          </DitherButton>
          <DitherButton
            variant="outline"
            size="lg"
            onClick={() => {
              setSrc(null);
              setStatus("");
            }}
          >
            Use another
          </DitherButton>
        </div>
        <p role="status" className="text-muted-foreground min-h-6">
          {status}
        </p>
      </div>
    </div>
  );
};
