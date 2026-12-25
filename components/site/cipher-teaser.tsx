"use client";

import Link from "next/link";

import { DitherButton } from "@/components/dithercn/dither-button";
import { ScrambleText } from "@/components/dithercn/scramble-text";
import { Skeleton } from "@/components/dithercn/skeleton";
import { useToday } from "@/components/site/use-today";
import { puzzleFor } from "@/lib/cipher";
import { SectionTitle } from "@/components/site/section-title";

export const CipherTeaser = () => {
  const today = useToday();
  return (
    <section className="shell py-24 md:py-36" aria-labelledby="cipher-title">
      <SectionTitle id="cipher-title">Can you read this?</SectionTitle>
      <div className="my-10 min-h-[1.9em] text-[clamp(2.75rem,8.2vw,8.5rem)] leading-[0.95] md:my-14">
        {today ? (
          <ScrambleText
            as="p"
            key={today}
            trigger="in-view"
            className="font-heading text-signal leading-[0.95] break-words"
          >
            {puzzleFor(today).cipher}
          </ScrambleText>
        ) : (
          <Skeleton className="h-[1.9em] w-full" />
        )}
      </div>
      <p className="text-lead text-muted-foreground max-w-xl">
        Every letter has been moved along the alphabet by the same amount. A new
        message goes up each day at midnight.
      </p>
      <DitherButton asChild color="red" size="lg" className="mt-8">
        <Link href="/challenge">Crack today&apos;s cipher</Link>
      </DitherButton>
    </section>
  );
};
