import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/*
 * Pictures drawn one cell at a time. The people are the ones from the Osmosis
 * deck: a head of 7 by 5 on a body of 7 by 5. a accent, b shirt, c white,
 * d hair, e eye, g hood, p trousers, s skin.
 */
const HEADS = {
  cap: [".......", ".aaaaa.", ".aaaaaa", ".seses.", ".sssss."],
  founder: ["....dd.", "..dddd.", ".ddddd.", ".seses.", ".sssss."],
  goggles: [".......", ".ddddd.", "acacaca", ".seses.", ".sssss."],
  hood: [".......", ".ggggg.", "ggggggg", "gsesesg", "gsssssg"],
  long: [".......", ".ddddd.", "ddddddd", "dsesesd", "dsssssd"],
  owl: ["d.....d", "ddddddd", "ddddddd", ".seses.", ".sssss."],
} as const;
const BODY = [".bbbbb.", "sbbbbbs", "..bbb..", "..p.p..", "..p.p.."] as const;
export type Head = keyof typeof HEADS;

const SHIRTS: Record<Head, string> = {
  cap: "#8a8a93",
  founder: "var(--signal)",
  goggles: "#ececee",
  hood: "#6a6a73",
  long: "var(--signal)",
  owl: "#8a8a93",
};
const LOOKS = [
  { d: "#4a2c17", s: "#c98d63" },
  { d: "#5a3b24", s: "#8d5a3a" },
  { d: "#3a2a20", s: "#e8b98f" },
] as const;

const Cells = ({
  rows,
  colours,
  className,
}: {
  rows: readonly string[];
  colours: Record<string, string>;
  className?: string;
}) => {
  const paths = new Map<string, string>();
  rows.forEach((row, y) => {
    [...row].forEach((code, x) => {
      const colour = colours[code];
      if (colour) {
        paths.set(colour, `${paths.get(colour) ?? ""}M${x} ${y}h1v1h-1z`);
      }
    });
  });
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${rows[0]?.length ?? 1} ${rows.length}`}
      shapeRendering="crispEdges"
      className={cn("block", className)}
    >
      {[...paths].map(([colour, d]) => (
        <path key={colour} d={d} fill={colour} />
      ))}
    </svg>
  );
};

export const PixelPerson = ({
  kind,
  look = 0,
  className,
}: {
  kind: Head;
  look?: number;
  className?: string;
}) => (
  <Cells
    rows={[...HEADS[kind], ...BODY]}
    colours={{
      ...(LOOKS[look % LOOKS.length] ?? LOOKS[0]),
      a: "var(--signal)",
      b: SHIRTS[kind],
      c: "#fff",
      e: "#111112",
      g: "#6a6a73",
      p: "#53535b",
    }}
    className={className}
  />
);

/* 11 by 11. w is the text colour, a the accent. */
const ICONS = {
  award: [
    "wwwwwwwwwww",
    "w.........w",
    "w.wwwwwww.w",
    "w.........w",
    "w.wwww....w",
    "w......aaaw",
    "w.wwww.aaaw",
    "w......aaaw",
    "wwwwww.a.aw",
    "......a...a",
    "...........",
  ],
  bug: [
    "..w.....w..",
    "...w...w...",
    "...aaaaa...",
    "w.aaaaaaa.w",
    ".waaawaaaw.",
    "..aaawaaa..",
    "wwaaawaaaww",
    "..aaawaaa..",
    ".waaawaaaw.",
    "w..aaaaa..w",
    "...........",
  ],
  contract: [
    ".wwwwwww...",
    ".w.....ww..",
    ".w.www..w..",
    ".w......w..",
    ".w.wwww.w..",
    ".w......w.a",
    ".w.www...a.",
    ".w....a.a..",
    ".w.....a...",
    ".wwwwwwww..",
    "...........",
  ],
  flag: [
    ".w.........",
    ".waaaaaaa..",
    ".waaaaaaaa.",
    ".waaaaaaa..",
    ".waaaaaa...",
    ".waaaaaaa..",
    ".w.........",
    ".w.........",
    ".w.........",
    "www........",
    "...........",
  ],
  list: [
    "...wwwww...",
    ".wwwwwwwww.",
    ".w.......w.",
    ".w.a.www.w.",
    ".w.......w.",
    ".w.a.www.w.",
    ".w.......w.",
    ".w.a.www.w.",
    ".w.......w.",
    ".wwwwwwwww.",
    "...........",
  ],
  lock: [
    "...wwwww...",
    "..w.....w..",
    "..w.....w..",
    "..w.....w..",
    ".aaaaaaaaa.",
    ".aaaa.aaaa.",
    ".aaa...aaa.",
    ".aaaa.aaaa.",
    ".aaaa.aaaa.",
    ".aaaaaaaaa.",
    "...........",
  ],
  trophy: [
    "..aaaaaaa..",
    "wwaaaaaaaww",
    "w.aaaaaaa.w",
    "w.aaaaaaa.w",
    ".waaaaaaaw.",
    "...aaaaa...",
    "....aaa....",
    ".....w.....",
    "....www....",
    "...wwwww...",
    "...........",
  ],
} as const;

export const PixelIcon = ({
  name,
  className,
}: {
  name: keyof typeof ICONS;
  className?: string;
}) => (
  <Cells
    rows={ICONS[name]}
    colours={{ a: "var(--signal)", w: "var(--foreground)" }}
    className={className}
  />
);

/** Rings with one gate each, after the formation the event is named for. */
const RINGS = [
  { gate: 200, r: 92 },
  { gate: 20, r: 74 },
  { gate: 250, r: 56 },
  { gate: 110, r: 38 },
  { gate: 310, r: 20 },
] as const;

export const Formation = ({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) => (
  <svg
    viewBox="0 0 200 200"
    role="img"
    aria-label="Five rings, one inside the other, each with a single gate, and a flag in the middle"
    className={className}
  >
    {RINGS.map(({ gate, r }, i) => {
      const inner = i === RINGS.length - 1;
      const dots = [];
      const count = Math.round((2 * Math.PI * r) / 6);
      for (let n = 0; n < count; n += 1) {
        const angle = (n / count) * 360;
        const away = Math.abs(((angle - gate + 540) % 360) - 180);
        if ((away * Math.PI * r) / 180 > 9) {
          const x = 100 + r * Math.cos((angle * Math.PI) / 180);
          const y = 100 + r * Math.sin((angle * Math.PI) / 180);
          dots.push(`M${(x - 2).toFixed(1)} ${(y - 2).toFixed(1)}h4v4h-4z`);
        }
      }
      return (
        <path
          key={r}
          d={dots.join("")}
          fill={inner ? "var(--signal)" : "var(--dither-color-red)"}
          opacity={0.45 + (i / RINGS.length) * 0.55}
        />
      );
    })}
    <path d="M94 90h2v21h-2z" fill="var(--foreground)" />
    <path d="M96 90h12v3h-2v3h2v3H96z" fill="var(--signal)" />
    {children}
  </svg>
);
