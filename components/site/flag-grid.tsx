"use client";

import { useRef } from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { fillStyle, usePrefersReducedMotion } from "@/lib/dither";
import type { DitherColor } from "@/lib/dither";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** One flag per challenge. The solved ones go up from the middle outwards. */
export const FlagGrid = ({
  solved,
  total,
  color = "red",
}: {
  solved: number;
  total: number;
  color?: DitherColor;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  useGSAP(
    () => {
      if (reduced) {
        return;
      }
      gsap.from("[data-flag]", {
        duration: 0.35,
        ease: "steps(5)",
        scaleY: 0,
        scrollTrigger: { once: true, start: "top 80%", trigger: ref.current },
        stagger: { each: 0.025, from: "start" },
        transformOrigin: "50% 100%",
      });
    },
    { dependencies: [reduced], revertOnUpdate: true, scope: ref },
  );
  return (
    <div
      ref={ref}
      role="img"
      aria-label={`${solved} of ${total} challenges solved`}
      className="grid grid-cols-8 sm:grid-cols-12 gap-x-2 gap-y-3"
    >
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="relative block h-9">
          <span className="bg-foreground/40 absolute inset-y-0 left-0 w-0.5" />
          {i < solved ? (
            <span
              data-flag
              className="absolute top-0 left-0.5 h-5 w-full max-w-7"
              style={fillStyle("gradient", {
                cell: 2,
                color,
                edge: "left",
                length: 24,
              })}
            />
          ) : null}
        </span>
      ))}
    </div>
  );
};
