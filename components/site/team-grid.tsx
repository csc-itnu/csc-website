"use client";

import type { CSSProperties, PointerEvent } from "react";

import Image from "next/image";

import { isInked } from "@/lib/dither";
import type { Member } from "@/lib/team";

const CELL = 3;
const CELLS = 16;

/** One dithered corner as an SVG mask, dense at the tip and gone by the edge. */
const corner = (flipX: boolean, flipY: boolean) => {
  let path = "";
  for (let y = 0; y < CELLS; y += 1) {
    for (let x = 0; x < CELLS; x += 1) {
      const tone = 1.05 - (x + y + 1) / CELLS;
      if (tone > 0 && isInked("bayer4", x, y, tone)) {
        const left = flipX ? CELLS - 1 - x : x;
        const top = flipY ? CELLS - 1 - y : y;
        path += `M${left} ${top}h1v1h-1z`;
      }
    }
  }
  const size = CELL * CELLS;
  return `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${CELLS} ${CELLS}' shape-rendering='crispEdges'%3E%3Cpath d='${path}'/%3E%3C/svg%3E")`;
};

// Made once and shared by every portrait.
const CORNERS = {
  "--corner-bl": corner(false, true),
  "--corner-br": corner(true, true),
  "--corner-tl": corner(false, false),
  "--corner-tr": corner(true, false),
} as CSSProperties;

/** Tell the portrait under the pointer where the pointer is, from -1 to 1. */
const lean = (event: PointerEvent<HTMLElement>) => {
  if (event.pointerType !== "mouse") {
    return;
  }
  const card = (event.target as Element).closest<HTMLElement>(".portrait");
  if (!card) {
    return;
  }
  const { offsetX, offsetY } = event.nativeEvent;
  card.style.setProperty(
    "--px",
    ((offsetX / card.offsetWidth) * 2 - 1).toFixed(2),
  );
  card.style.setProperty(
    "--py",
    ((offsetY / card.offsetHeight) * 2 - 1).toFixed(2),
  );
};

const Corners = () => (
  <span
    aria-hidden="true"
    className="portrait-corners pointer-events-none absolute inset-0"
  />
);

/**
 * Portraits with lightly dithered corners. The dither is one shared
 * CSS mask and the parallax is CSS too, so fifteen of them cost no canvas.
 */
export const TeamGrid = ({ team }: { team: readonly Member[] }) => (
  <ul
    onPointerMove={lean}
    style={CORNERS}
    className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-12"
  >
    {team.map(({ name, role, photo, linkedin }, i) => (
      <li key={name} className="portrait relative">
        <div className="bg-card relative aspect-4/5 overflow-hidden">
          <Image
            src={photo}
            alt=""
            width={480}
            height={600}
            sizes="(min-width: 1024px) 19rem, (min-width: 640px) 34vw, 52vw"
            preload={i < 5}
            className="portrait-photo absolute object-cover"
          />
          <Corners />
        </div>
        <h2 className="mt-4 text-2xl leading-none sm:text-3xl">
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0"
          >
            {name}
            <span className="sr-only"> on LinkedIn</span>
          </a>
        </h2>
        <p className="text-muted-foreground mt-1">{role}</p>
      </li>
    ))}
    {/* Two columns leave a gap after fifteen people: it is for the reader. */}
    <li className="portrait relative sm:hidden">
      <div className="bg-card relative grid aspect-4/5 place-items-center overflow-hidden">
        <span className="font-heading text-signal text-8xl leading-none">
          ?
        </span>
        <Corners />
      </div>
      <h2 className="mt-4 text-2xl leading-none">
        <a href="#you" className="after:absolute after:inset-0">
          You, next?
        </a>
      </h2>
      <p className="text-muted-foreground mt-1">Make your pass</p>
    </li>
  </ul>
);
