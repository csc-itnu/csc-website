"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";

import { usePrefersReducedMotion } from "@/lib/dither";

gsap.registerPlugin(ScrollTrigger);

/** Lenis drives the scroll, GSAP's ticker drives Lenis, so both agree on every frame. */
const SmoothScroll = () => {
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) {
      return;
    }
    const lenis = new Lenis({ anchors: true, lerp: 0.14 });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduced]);
  return null;
};

const MotionPreference = ({ children }: { children: ReactNode }) => {
  const reduced = usePrefersReducedMotion();
  return (
    <MotionConfig reducedMotion={reduced ? "always" : "never"}>
      {children}
    </MotionConfig>
  );
};

export const Providers = ({ children }: { children: ReactNode }) => (
  <ThemeProvider
    attribute="class"
    defaultTheme="dark"
    enableSystem={false}
    disableTransitionOnChange
    // React warns about script tags it renders in the browser.
    scriptProps={{
      type: typeof window === "undefined" ? "text/javascript" : "text/plain",
    }}
  >
    <MotionPreference>
      <SmoothScroll />
      {children}
    </MotionPreference>
  </ThemeProvider>
);
