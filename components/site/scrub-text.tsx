"use client";

import { useRef } from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import { usePrefersReducedMotion } from "@/lib/dither";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** A statement that inks itself in word by word as it is scrolled through. */
export const ScrubText = ({
  children,
  className,
}: {
  children: string;
  className?: string;
}) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();
  useGSAP(
    () => {
      if (reduced) {
        return;
      }
      // Words stay plain text for screen readers, so no aria rewrite.
      SplitText.create(ref.current, {
        aria: "none",
        autoSplit: true,
        onSplit: (split) =>
          gsap.from(split.words, {
            ease: "none",
            opacity: 0.18,
            scrollTrigger: {
              end: "bottom 55%",
              scrub: true,
              start: "top 85%",
              trigger: ref.current,
            },
            stagger: 0.1,
          }),
        type: "words",
      });
    },
    { dependencies: [reduced], revertOnUpdate: true, scope: ref },
  );
  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
};
