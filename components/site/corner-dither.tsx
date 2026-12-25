"use client";

import { useEffect, useRef } from "react";

import { isInked, useDitherColors } from "@/lib/dither";
import { cn } from "@/lib/utils";

const CELL = 3;

/**
 * Lets the page eat into a photo's corners, dot by dot. Drawn once per size on
 * a canvas with one pixel per cell, so it costs nothing after that.
 */
export const CornerDither = ({
  reach = 0.2,
  color = "--background",
  className,
}: {
  /** How far the dots come in, as a share of the photo's shorter side. */
  reach?: number;
  color?: string;
  className?: string;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const ink = useDitherColors(ref, [color])?.[0];
  const [r, g, b] = ink ?? [];

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || r === undefined || g === undefined || b === undefined) {
      return;
    }
    const draw = () => {
      const columns = Math.ceil(canvas.clientWidth / CELL);
      const rows = Math.ceil(canvas.clientHeight / CELL);
      const context = canvas.getContext("2d");
      if (columns === 0 || rows === 0 || !context) {
        return;
      }
      canvas.width = columns;
      canvas.height = rows;
      const image = context.createImageData(columns, rows);
      const radius = Math.min(columns, rows) * reach;
      for (let y = 0; y < rows; y += 1) {
        const dy = Math.min(y, rows - 1 - y);
        if (dy > radius) {
          continue;
        }
        for (let x = 0; x < columns; x += 1) {
          // Distance to the nearest corner along both edges: a stepped notch.
          const near = 1 - (Math.min(x, columns - 1 - x) + dy) / radius;
          if (near > 0 && isInked("bayer4", x, y, near)) {
            image.data.set(
              [r * 255, g * 255, b * 255, 255],
              (y * columns + x) * 4,
            );
          }
        }
      }
      context.putImageData(image, 0, 0);
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [reach, r, g, b]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 size-full [image-rendering:pixelated]",
        className,
      )}
    />
  );
};
