"use client";

import { createElement } from "react";
import type { ComponentType } from "react";

import dynamic from "next/dynamic";

import { Loader } from "@/components/dithercn/loader";

interface FieldProps {
  cell?: number;
  speed?: number;
  className?: string;
}

const loading = () => (
  <div className="absolute inset-0 grid place-items-center">
    <Loader variant="dots" label="Loading pattern" color="red" />
  </div>
);

/*
 * Every animated field, loaded only when it is picked, so the page ships none
 * of them up front and runs one at a time.
 */
const Aurora = dynamic(
  () => import("@/components/dithercn/aurora").then((m) => m.Aurora),
  { loading, ssr: false },
);
const Beams = dynamic(
  () => import("@/components/dithercn/beams").then((m) => m.Beams),
  { loading, ssr: false },
);
const BlackHole = dynamic(
  () => import("@/components/dithercn/black-hole").then((m) => m.BlackHole),
  { loading, ssr: false },
);
const Contours = dynamic(
  () => import("@/components/dithercn/contours").then((m) => m.Contours),
  { loading, ssr: false },
);
const Eclipse = dynamic(
  () => import("@/components/dithercn/eclipse").then((m) => m.Eclipse),
  { loading, ssr: false },
);
const Fire = dynamic(
  () => import("@/components/dithercn/fire").then((m) => m.Fire),
  { loading, ssr: false },
);
const FlowField = dynamic(
  () => import("@/components/dithercn/flow-field").then((m) => m.FlowField),
  { loading, ssr: false },
);
const Galaxy = dynamic(
  () => import("@/components/dithercn/galaxy").then((m) => m.Galaxy),
  { loading, ssr: false },
);
const Glow = dynamic(
  () => import("@/components/dithercn/dither-glow").then((m) => m.DitherGlow),
  { loading, ssr: false },
);
const Gradient = dynamic(
  () =>
    import("@/components/dithercn/dither-gradient").then(
      (m) => m.DitherGradient,
    ),
  { loading, ssr: false },
);
const Halftone = dynamic(
  () => import("@/components/dithercn/halftone").then((m) => m.Halftone),
  { loading, ssr: false },
);
const Horizon = dynamic(
  () => import("@/components/dithercn/horizon").then((m) => m.Horizon),
  { loading, ssr: false },
);
const Mesh = dynamic(
  () =>
    import("@/components/dithercn/mesh-gradient").then((m) => m.MeshGradient),
  { loading, ssr: false },
);
const Metaballs = dynamic(
  () => import("@/components/dithercn/metaballs").then((m) => m.Metaballs),
  { loading, ssr: false },
);
const Moire = dynamic(
  () => import("@/components/dithercn/moire").then((m) => m.Moire),
  { loading, ssr: false },
);
const Noise = dynamic(
  () => import("@/components/dithercn/noise-field").then((m) => m.NoiseField),
  { loading, ssr: false },
);
const Orb = dynamic(
  () => import("@/components/dithercn/dither-orb").then((m) => m.DitherOrb),
  { loading, ssr: false },
);
const Plasma = dynamic(
  () => import("@/components/dithercn/plasma").then((m) => m.Plasma),
  { loading, ssr: false },
);
const Rain = dynamic(
  () => import("@/components/dithercn/rain").then((m) => m.Rain),
  { loading, ssr: false },
);
const RetroGrid = dynamic(
  () => import("@/components/dithercn/retro-grid").then((m) => m.RetroGrid),
  { loading, ssr: false },
);
const Ridgelines = dynamic(
  () => import("@/components/dithercn/ridgelines").then((m) => m.Ridgelines),
  { loading, ssr: false },
);
const Ripples = dynamic(
  () => import("@/components/dithercn/ripples").then((m) => m.Ripples),
  { loading, ssr: false },
);
const Silk = dynamic(
  () => import("@/components/dithercn/silk").then((m) => m.Silk),
  { loading, ssr: false },
);
const Smoke = dynamic(
  () => import("@/components/dithercn/smoke").then((m) => m.Smoke),
  { loading, ssr: false },
);
const Starfield = dynamic(
  () => import("@/components/dithercn/starfield").then((m) => m.Starfield),
  { loading, ssr: false },
);
const Tunnel = dynamic(
  () => import("@/components/dithercn/tunnel").then((m) => m.Tunnel),
  { loading, ssr: false },
);
const Voronoi = dynamic(
  () => import("@/components/dithercn/voronoi").then((m) => m.Voronoi),
  { loading, ssr: false },
);
const Waves = dynamic(
  () => import("@/components/dithercn/waves").then((m) => m.Waves),
  { loading, ssr: false },
);

const PLAIN = ["--dither-paper", "--dither-ink"] as const;
const DEEP = [
  "--dither-paper",
  "color-mix(in oklch, var(--dither-ink) 45%, var(--dither-paper))",
  "--dither-ink",
] as const;
const INK = "--dither-ink";
const PAPER = "--dither-paper";

/** Props that pin each field to the two chosen colours. */
const define = <P extends FieldProps>(
  Field: ComponentType<P>,
  props: Omit<P, keyof FieldProps>,
) =>
  function StudioField(shared: FieldProps) {
    return createElement(Field, { ...props, ...shared } as P);
  };

export const FIELDS = {
  "Black hole": define(BlackHole, { palette: PLAIN }),
  Galaxy: define(Galaxy, { palette: PLAIN }),
  Eclipse: define(Eclipse, { rimColor: INK, skyColor: PAPER }),
  Horizon: define(Horizon, { glowColor: INK, skyColor: PAPER }),
  Stars: define(Starfield, { palette: PLAIN }),
  Orb: define(Orb, { background: PAPER, color: INK, highlight: INK }),
  Rain: define(Rain, { palette: PLAIN }),
  Fire: define(Fire, { palette: DEEP }),
  Smoke: define(Smoke, { palette: PLAIN }),
  Waves: define(Waves, { palette: DEEP }),
  Aurora: define(Aurora, { background: PAPER, color: INK, tipColor: INK }),
  Beams: define(Beams, { palette: PLAIN }),
  Ripples: define(Ripples, { palette: PLAIN }),
  Tunnel: define(Tunnel, { palette: PLAIN }),
  Grid: define(RetroGrid, { palette: PLAIN }),
  Ridges: define(Ridgelines, { palette: PLAIN }),
  Contours: define(Contours, { palette: PLAIN }),
  Moiré: define(Moire, { colors: [INK] }),
  Voronoi: define(Voronoi, { colors: [INK] }),
  Flow: define(FlowField, { palette: PLAIN }),
  Silk: define(Silk, { palette: PLAIN }),
  Plasma: define(Plasma, { palette: PLAIN }),
  Blobs: define(Metaballs, { palette: PLAIN }),
  Mesh: define(Mesh, { palette: DEEP }),
  Noise: define(Noise, { background: PAPER, color: INK, highlight: INK }),
  Halftone: define(Halftone, { background: PAPER, color: INK }),
  Glow: define(Glow, { palette: PLAIN }),
  Gradient: define(Gradient, { angle: 180, palette: PLAIN }),
} as const;
export type FieldName = keyof typeof FIELDS;
export const FIELD_NAMES = Object.keys(FIELDS) as FieldName[];
