"use client";

import { useEffect, useRef } from "react";

import { isInked, useDitherColors } from "@/lib/dither";

/** Cells across the photo, so the dots keep their size relative to the slide. */
const ACROSS = 230;

/**
 * Lets the slide dissolve into a photo from its left and bottom edges. A plain
 * canvas, one pixel per dot: a CSS mask would make the PDF enormous.
 */
export const EdgeDither = ({
  left = 0,
  bottom = 0,
}: {
  /** How far the dots reach in, as a share of the width or height. */
  left?: number;
  bottom?: number;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const ink = useDitherColors(ref, ["--background"])?.[0];
  const [r, g, b] = ink ?? [];

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || r === undefined || g === undefined || b === undefined) {
      return;
    }
    const draw = () => {
      const { clientWidth, clientHeight } = canvas;
      const context = canvas.getContext("2d");
      if (!clientWidth || !clientHeight || !context) {
        return;
      }
      const columns = ACROSS;
      const rows = Math.round((ACROSS * clientHeight) / clientWidth);
      canvas.width = columns;
      canvas.height = rows;
      const image = context.createImageData(columns, rows);
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < columns; x += 1) {
          const fromLeft = left ? 1 - (x + 0.5) / (columns * left) : 0;
          const fromBottom = bottom
            ? 1 - (rows - y - 0.5) / (rows * bottom)
            : 0;
          const near = Math.max(fromLeft, fromBottom);
          // Eased, so the photo thins out slowly and ends solid.
          if (near > 0 && isInked("bayer4", x, y, (near * 1.12) ** 1.4)) {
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
  }, [left, bottom, r, g, b]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full [image-rendering:pixelated]"
    />
  );
};
