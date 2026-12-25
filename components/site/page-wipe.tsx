"use client";

import { useEffect, useRef } from "react";

import gsap from "gsap";
import { usePathname } from "next/navigation";

import { ditherMaskStyle, usePrefersReducedMotion } from "@/lib/dither";

const LEVELS = [0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1] as const;

/**
 * Covers the page in ink the moment the route changes, then lets it break up
 * from solid to a few dots. Skips the first load, so nothing hides the page a
 * visitor came for.
 */
export const PageWipe = () => {
  const pathname = usePathname();
  const last = useRef(pathname);
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (last.current === pathname) {
      return;
    }
    last.current = pathname;
    const layers = root.current?.children;
    if (reduced || !layers) {
      return;
    }
    const timeline = gsap.timeline();
    timeline.set(layers, { autoAlpha: 1 });
    // Densest first: each layer that leaves drops the coverage one step.
    timeline.set(gsap.utils.toArray(layers).toReversed(), {
      autoAlpha: 0,
      delay: 0.06,
      stagger: 0.045,
    });
    return () => {
      timeline.kill();
      gsap.set(layers, { autoAlpha: 0 });
    };
  }, [pathname, reduced]);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    >
      {LEVELS.map((level) => (
        <div
          key={level}
          className="bg-dither-ink invisible absolute inset-0"
          style={level === 1 ? undefined : ditherMaskStyle(level, { cell: 6 })}
        />
      ))}
    </div>
  );
};
