"use client";

import { Contours } from "@/components/dithercn/contours";
import { Moire } from "@/components/dithercn/moire";
import { RetroGrid } from "@/components/dithercn/retro-grid";
import { Ripples } from "@/components/dithercn/ripples";
import { Tunnel } from "@/components/dithercn/tunnel";

/** Each event gets its own field, picked for what it was about. */
export const EventBackdrop = ({ slug }: { slug: string }) => {
  const className = "absolute inset-0";
  switch (slug) {
    case "hackverse-episode-1":
      return <Tunnel className={className} />;
    case "hackverse-episode-2":
      return <Moire className={className} colors={["--dither-ink"]} />;
    case "csgc-2.0-briefing":
      return <RetroGrid className={className} />;
    case "expert-lecture-careers":
      return <Contours className={className} />;
    default:
      return <Ripples className={className} />;
  }
};
