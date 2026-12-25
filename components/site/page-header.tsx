import type { ReactNode } from "react";

import { DitherFade } from "@/components/dithercn/dither-fade";
import { DissolveText } from "@/components/dithercn/dissolve-text";

/** A page's title on clear paper, over a full-width band of dither. */
export const PageHeader = ({
  title,
  children,
  band,
}: {
  title: string;
  children?: ReactNode;
  band?: ReactNode;
}) => (
  <div>
    <div className="shell grid items-baseline-last gap-x-12 gap-y-6 pt-12 pb-12 md:pt-20 lg:grid-cols-[1.5fr_1fr]">
      <DissolveText
        as="h1"
        trigger="mount"
        accent="red"
        stagger={18}
        duration={420}
        className="text-title"
      >
        {title}
      </DissolveText>
      {children ? (
        <div className="text-lead text-muted-foreground max-w-xl">
          {children}
        </div>
      ) : null}
    </div>
    {band ? (
      <div className="relative isolate h-[34svh] min-h-60 overflow-hidden md:h-[46svh]">
        {band}
        <DitherFade side="top" size={90} />
        <DitherFade side="bottom" size={120} />
      </div>
    ) : null}
  </div>
);
