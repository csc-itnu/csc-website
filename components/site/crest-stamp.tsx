"use client";

import { DitheredLogo } from "@/components/dithercn/dithered-logo";
import { SITE } from "@/lib/site";

export const CrestStamp = ({ className }: { className?: string }) => (
  <DitheredLogo
    src="/crest.png"
    alt={`${SITE.name} crest`}
    source="alpha"
    tone="original"
    cell={2}
    ratio={1}
    className={className}
  />
);
