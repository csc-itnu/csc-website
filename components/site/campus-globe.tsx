"use client";

import { DitherGlobe } from "@/components/dithercn/dither-globe";
import { SITE } from "@/lib/site";

const MARKERS = [{ at: SITE.campus }] as const;

export const CampusGlobe = () => (
  <DitherGlobe
    role="img"
    aria-label="A globe with the Nirma University campus in Ahmedabad marked"
    markers={MARKERS}
    color="var(--foreground)"
    accent="var(--signal)"
    start={SITE.campus[1]}
    tilt={18}
    speed={0.4}
    className="mx-auto aspect-square w-full max-w-[36rem]"
  />
);
