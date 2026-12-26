"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  DownloadIcon,
  MaximizeIcon,
} from "lucide-react";
import Link from "next/link";

import { DitherButton } from "@/components/dithercn/dither-button";
import { DECK_PDF } from "@/lib/deck";
import { SITE } from "@/lib/site";

const NEXT = new Set(["ArrowRight", "ArrowDown", "PageDown", " "]);
const BACK = new Set(["ArrowLeft", "ArrowUp", "PageUp"]);

/** Turns the slides below it into a deck: keys, buttons, full screen, PDF. */
export const DeckShell = ({
  count,
  children,
}: {
  count: number;
  children: ReactNode;
}) => {
  const root = useRef<HTMLDivElement>(null);
  const slides = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  const go = useCallback(
    (to: number) => {
      const slide =
        slides.current?.children[Math.min(count - 1, Math.max(0, to))];
      slide?.scrollIntoView({ behavior: "instant", block: "start" });
    },
    [count],
  );

  useEffect(() => {
    const list = [...(slides.current?.children ?? [])];
    // The slide on the middle line of the screen is the one being shown.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) {
            setAt(list.indexOf(target));
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const slide of list) {
      observer.observe(slide);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // How large a slide is shown, for the charts. See .chart in deck.css.
    const stage = slides.current?.querySelector(".stage");
    if (!stage) {
      return;
    }
    const observer = new ResizeObserver(() => {
      root.current?.style.setProperty("--k", `${stage.clientWidth / 1600}`);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const { key, target, metaKey, ctrlKey, altKey } = event;
      const onControl =
        target instanceof HTMLElement && target.closest("a, button, input");
      if (metaKey || ctrlKey || altKey || (onControl && key === " ")) {
        return;
      }
      if (key === "f") {
        void root.current?.requestFullscreen?.();
      } else if (NEXT.has(key)) {
        event.preventDefault();
        go(at + 1);
      } else if (BACK.has(key)) {
        event.preventDefault();
        go(at - 1);
      } else if (key === "Home" || key === "End") {
        event.preventDefault();
        go(key === "Home" ? 0 : count - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [at, count, go]);

  return (
    <div ref={root} className="deck dark">
      <div
        ref={slides}
        data-lenis-prevent
        className="deck-slides"
        // Reachable, so the arrow keys scroll it where scripts are off.
        tabIndex={0}
        role="region"
        aria-label="Slides"
      >
        {children}
      </div>
      <div className="deck-bar">
        <Link href="/" className="font-heading text-2xl leading-none">
          {SITE.name}
        </Link>
        <div className="flex items-center gap-1 max-lg:hidden">
          <button
            type="button"
            className="deck-step"
            aria-label="Previous slide"
            disabled={at === 0}
            onClick={() => go(at - 1)}
          >
            <ArrowLeftIcon />
          </button>
          <span className="w-20 text-center tabular-nums" aria-live="polite">
            <span className="sr-only">Slide </span>
            {at + 1} of {count}
          </span>
          <button
            type="button"
            className="deck-step"
            aria-label="Next slide"
            disabled={at === count - 1}
            onClick={() => go(at + 1)}
          >
            <ArrowRightIcon />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <DitherButton
            type="button"
            variant="outline"
            className="max-lg:hidden"
            onClick={() => void root.current?.requestFullscreen?.()}
          >
            <MaximizeIcon />
            Present
          </DitherButton>
          <DitherButton asChild color="red">
            <a href={DECK_PDF} download>
              <DownloadIcon />
              Download PDF
            </a>
          </DitherButton>
        </div>
      </div>
    </div>
  );
};
