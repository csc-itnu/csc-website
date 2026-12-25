"use client";

import { useState } from "react";

import { DitherButton } from "@/components/dithercn/dither-button";
import FocusLens from "@/components/reactbits/FocusLens";
import { Photo } from "@/components/site/photo";
import { ADANI } from "@/lib/achievements";

/**
 * The prize photo. The scoreboard behind the team is legible, so there is a
 * magnifier for it. It takes over touch, so it is off until asked for.
 */
export const PhotoLens = () => {
  const [lens, setLens] = useState(false);
  return (
    <div>
      {lens ? (
        <div className="aspect-3/2 overflow-hidden [&>*]:w-full">
          <FocusLens
            src={ADANI.photo}
            alt={ADANI.photoAlt}
            zoom={2.4}
            diameter={220}
            dispersion={0}
            width={1600}
            aspectRatio="3 / 2"
            radius={0}
            showBadge={false}
          />
        </div>
      ) : (
        <Photo
          src={ADANI.photo}
          alt={ADANI.photoAlt}
          sizes="(min-width: 1344px) 1248px, 100vw"
          preload
        />
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <DitherButton
          variant="outline"
          aria-pressed={lens}
          onClick={() => setLens((on) => !on)}
        >
          {lens ? "Put the magnifier away" : "Read the scoreboard"}
        </DitherButton>
        <p className="text-muted-foreground" aria-live="polite">
          {lens
            ? "Move over the photo, or use the arrow keys. Click to pin it."
            : "Our score is second from the top, behind the team."}
        </p>
      </div>
    </div>
  );
};
