"use client";

import { useRef, useState } from "react";
import type { FocusEvent } from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

import { ScrollRevealImage } from "@/components/dithercn/scroll-reveal-image";
import { usePrefersReducedMotion } from "@/lib/dither";
import { EVENTS, formatDate, sized } from "@/lib/events";
import { CornerDither } from "@/components/site/corner-dither";
import { SectionTitle } from "@/components/site/section-title";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * The club's events in order. On wide screens the row slides sideways as you
 * scroll and each photo sharpens as it reaches the middle; on phones, and with
 * motion off, it is a plain column.
 */
export const EventTimeline = () => {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [sharp, setSharp] = useState<readonly number[] | null>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add({ wide: "(min-width: 1024px) and (min-height: 600px)" }, () => {
        const row = track.current;
        if (reduced || !row) {
          return;
        }
        const distance = () => row.scrollWidth - window.innerWidth;
        const items = gsap.utils.toArray<HTMLElement>("li", row);
        const measure = () =>
          setSharp(
            items.map((item) => {
              const box = item.getBoundingClientRect();
              const from = window.innerWidth;
              const to = window.innerWidth * 0.42;
              const progress = (from - box.left) / (from - to);
              return Math.round(gsap.utils.clamp(0, 1, progress) * 60) / 60;
            }),
          );
        const slide = gsap.to(row, {
          ease: "none",
          scrollTrigger: {
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            onRefresh: measure,
            onUpdate: measure,
            pin: root.current,
            scrub: true,
            start: "top top",
          },
          x: () => -distance(),
        });
        trigger.current = slide.scrollTrigger ?? null;
        return () => {
          trigger.current = null;
          setSharp(null);
        };
      });
      return () => media.revert();
    },
    { dependencies: [reduced], revertOnUpdate: true, scope: root },
  );

  // Tabbing to an event brings it on screen by moving the scroll.
  const follow = (event: FocusEvent<HTMLElement>) => {
    const st = trigger.current;
    const row = track.current;
    const item = event.target.closest("li");
    if (!(st && row && item && event.target.matches(":focus-visible"))) {
      return;
    }
    const share = gsap.utils.clamp(
      0,
      1,
      (item.offsetLeft - window.innerWidth * 0.2) /
        (row.scrollWidth - window.innerWidth),
    );
    window.scrollTo({ top: st.start + (st.end - st.start) * share });
  };

  return (
    <div
      ref={root}
      className="@container overflow-hidden lg:h-svh lg:min-h-[600px]"
    >
      <div className="shell pt-24">
        <SectionTitle>What we have done so far</SectionTitle>
      </div>
      <ol
        ref={track}
        onFocus={follow}
        className="flex flex-col gap-16 px-[clamp(1.25rem,4vw,3rem)] pt-12 pb-24 lg:w-max lg:flex-row lg:items-start lg:gap-14 lg:pt-8 lg:pb-0 lg:pr-[12vw] lg:pl-[max(3rem,calc((100cqw-84rem)/2+3rem))]"
      >
        {EVENTS.map((event, i) => (
          <li
            key={event.slug}
            className="group relative lg:w-[calc(min(100svh-24.5rem,34rem)*1.5)]"
          >
            <div className="relative aspect-3/2 overflow-hidden">
              <ScrollRevealImage
                src={sized(event.image, 1100)}
                alt={event.imageAlt}
                progress={sharp?.[i]}
                className="size-full"
                style={{ aspectRatio: "auto" }}
              />
              <CornerDither />
            </div>
            <p className="text-signal mt-5">{formatDate(event.date)}</p>
            <h3 className="mt-1 text-3xl lg:text-4xl">
              <Link
                href={`/events/${event.slug}`}
                className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4"
              >
                {event.title}
              </Link>
            </h3>
            <p className="text-muted-foreground mt-2">
              {event.turnout}+ people in {event.venue}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
};
