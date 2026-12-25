import Link from "next/link";

import { DitherButton } from "@/components/dithercn/dither-button";
import { DitherFade } from "@/components/dithercn/dither-fade";
import { Horizon } from "@/components/dithercn/horizon";
import { SectionTitle } from "@/components/site/section-title";

/** The invitation, on clear ground, with a sunrise in its own band below it. */
export const JoinBand = () => (
  <section
    aria-labelledby="join-title"
    className="overflow-hidden pt-24 md:pt-32"
  >
    <div className="shell text-center">
      <SectionTitle id="join-title" className="text-title mx-auto max-w-4xl">
        Free to join, open to beginners
      </SectionTitle>
      <p className="text-lead mx-auto mt-5 max-w-lg">
        You don&apos;t need any experience. We teach from the basics to advanced
        topics, and every event is free.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <DitherButton asChild color="red" size="lg">
          <a href="/join">Join the club</a>
        </DitherButton>
        <DitherButton asChild variant="outline" size="lg">
          <Link href="/contact">Ask us something</Link>
        </DitherButton>
      </div>
    </div>
    <div className="relative mt-6 h-[46svh] min-h-72">
      <Horizon
        className="absolute inset-0"
        horizon={0.5}
        curve={0.5}
        stars={0}
        aurora={0}
        glow={0.8}
        glowColor="red"
        skyColor="--dither-paper"
      />
      <DitherFade side="top" size={96} />
    </div>
  </section>
);
