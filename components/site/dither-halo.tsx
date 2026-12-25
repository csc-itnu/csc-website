"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import { isInked, useDitherColors } from "@/lib/dither";
import { cn } from "@/lib/utils";

const CELL = 3;

/**
 * Quiets whatever is behind some text without boxing it in: the page colour is
 * dense under the words and thins out, dot by dot, to nothing.
 */
export const DitherHalo = ({
  children,
  className,
  color = "--background",
  spread = 72,
  strength = 1,
}: {
  children: ReactNode;
  className?: string;
  color?: string;
  /** How far past the text the dots reach, in pixels. */
  spread?: number;
  /** Coverage right behind the text, 0 to 1. */
  strength?: number;
}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [r, g, b] = useDitherColors(ref, [color])?.[0] ?? [];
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
      const reach = (spread * 1.15) / CELL;
      for (let y = 0; y < rows; y += 1) {
        const dy = Math.max(0, reach - Math.min(y, rows - 1 - y));
        for (let x = 0; x < columns; x += 1) {
          const dx = Math.max(0, reach - Math.min(x, columns - 1 - x));
          const fade = Math.max(0, 1 - Math.hypot(dx, dy) / reach);
          const tone = strength * fade * fade * (3 - 2 * fade);
          if (isInked("bayer4", x, y, tone)) {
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
  }, [r, g, b, spread, strength]);
  return (
    <div className={cn("relative isolate w-fit", className)}>
      <canvas
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none absolute -z-10 [image-rendering:pixelated]"
        style={{
          height: `calc(100% + ${spread * 2}px)`,
          left: -spread,
          top: -spread,
          width: `calc(100% + ${spread * 2}px)`,
        }}
      />
      {children}
    </div>
  );
};
