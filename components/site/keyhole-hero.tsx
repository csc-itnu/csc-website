"use client";

import { memo, useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionValueEvent, useSpring } from "motion/react";

import { ScrollRevealImage } from "@/components/dithercn/scroll-reveal-image";
import { DitherHalo } from "@/components/site/dither-halo";
import { DitherShader, usePrefersReducedMotion } from "@/lib/dither";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * The club crest as a door. The shield, its crimson and navy border and the
 * rays behind it all come from the crest; the padlock's keyhole is a real hole
 * that shows the photo underneath. `doorOpen` walks the camera through it.
 */
const HELPERS = `
float doorScale() { return doorSize * exp(doorOpen * 3.1); }

// Cell position in keyhole units, with the keyhole's round part drifting to
// the middle of the screen as the camera moves in.
vec2 doorPoint(vec2 uv, vec2 res) {
  float s = doorScale();
  vec2 at = mix(doorAt, vec2(0.5, 0.5 - 0.22 * s), smoothstep(0.0, 0.7, doorOpen));
  return (uv - at) * vec2(res.x / res.y, 1.0) / s;
}

float doorHole(vec2 p) {
  float bow = length(p - vec2(0.0, 0.22)) - 0.24;
  float flare = mix(0.1, 0.21, clamp((0.15 - p.y) / 0.55, 0.0, 1.0));
  float slot = max(abs(p.x) - flare, max(p.y - 0.2, -0.4 - p.y));
  return min(bow, slot);
}

// Signed distance to the shield, near enough for a border.
float doorShield(vec2 p) {
  float x = abs(p.x);
  float top = 0.86 + 0.17 * max(0.0, 1.0 - x / 0.5) - 0.05 * sin(clamp(x / 0.9, 0.0, 1.0) * 3.1416);
  float low = clamp((0.05 - p.y) / 1.1, 0.0, 1.0);
  float wide = 0.92 * sqrt(max(0.0, 1.0 - low * low * low));
  return max(p.y - top, max((x - wide) * mix(1.0, 0.75, low), -1.05 - p.y));
}

// 1 on the side of the screen that holds the words, 0 around the shield.
float doorQuiet(vec2 uv, vec2 res) {
  float past = doorBelow > 0.5
    ? doorText.y - doorText.w - uv.y
    : (uv.x - doorText.x - doorText.z) * res.x / res.y;
  return (1.0 - smoothstep(-0.02, 0.16, past)) * (1.0 - smoothstep(0.1, 0.35, doorOpen));
}
`;

const FIELD = `${HELPERS}
float field(vec2 uv, vec2 res, float t) {
  vec2 p = doorPoint(uv, res);
  float hole = doorHole(p);
  float edge = 0.02 + 0.05 * doorOpen;
  if (hole < edge) {
    return 1.0 - smoothstep(-edge, edge, hole);
  }

  float shield = doorShield(p);
  float border = smoothstep(-0.13, -0.115, shield) * (1.0 - smoothstep(0.0, 0.012, shield));
  float gap = smoothstep(-0.17, -0.16, shield) * (1.0 - smoothstep(-0.13, -0.115, shield));

  // Rays out of the keyhole, slowly turning, brighter towards the pointer.
  vec2 q = p - vec2(0.0, 0.12);
  float reach = length(q);
  float turn = atan(q.y, q.x);
  float rays = 0.5 + 0.5 * sin(turn * 18.0 + t * 0.12 + 0.5 * snoise(vec2(turn * 1.5, t * 0.05)));
  rays = smoothstep(0.42, 0.72, rays);
  float aim = 0.62 + 0.38 * dot(q / max(reach, 0.001), doorLook);
  float inside = rays * aim * exp(-reach * 0.75) * 1.05;
  float outside = rays * aim * exp(-max(reach - 0.7, 0.0) * 0.8) * 0.62;
  float light = shield < 0.0 ? inside : outside;
  light += 0.55 * exp(-max(hole - edge, 0.0) * 14.0);

  // Behind the words there is only a faint drift of dots under the rays.
  float quiet = doorQuiet(uv, res);
  float drift = 0.5 + 0.5 * snoise(uv * vec2(res.x / res.y, 1.0) * 2.2 + vec2(t * 0.03, -t * 0.02));
  light = mix(light, 0.1 + 0.2 * drift + 0.22 * rays, quiet);

  // Rays die out before the photo's edge; the shield is always drawn whole.
  float tone = light * (1.0 - gap) * smoothstep(0.0, 0.12, uv.y + doorOpen);
  tone = max(tone, border * (0.72 + 0.28 * smoothstep(-0.9, 0.9, p.y)));
  return clamp(tone, 0.0, 1.0);
}
`;

const COLOR_FIELD = `${HELPERS}
vec4 colorField(vec2 uv, vec2 res, float t) {
  vec2 p = doorPoint(uv, res);
  float edge = 0.02 + 0.05 * doorOpen;
  if (doorHole(p) < edge) return vec4(0.0);
  float shield = doorShield(p);
  bool isBorder = shield > -0.13 && shield < 0.012;
  // The crest's border: crimson down the left, plain down the right.
  if (isBorder && p.x < -0.35 * (p.y + 0.2)) return vec4(paletteColor(2.0 / 3.0).rgb, 1.0);
  if (isBorder) return vec4(paletteColor(1.0).rgb, 1.0);
  return vec4(mix(paletteColor(1.0 / 3.0).rgb, paletteColor(0.0).rgb, doorQuiet(uv, res)), 1.0);
}
`;

// Paper, the faint dots, the rays, then the two halves of the border.
const PALETTE = [
  "--dither-paper",
  "--door-faint",
  "--door-rays",
  "--dither-ink",
  "--foreground",
] as const;

// ScrollRevealImage spends this share of its progress sharpening the dither
// and the rest letting it break up into the photo.
const SHARP = 0.78;
type Box = readonly [number, number, number, number];
interface Shield {
  at: readonly [number, number];
  below: boolean;
  size: number;
}

const HEADER = 72;
// The shield's outline in keyhole units.
const SHIELD_HEIGHT = 2.08;
const SHIELD_WIDTH = 1.84;

/** Fit the whole shield beside the words, or below them on a narrow screen. */
const fitShield = (w: number, h: number, textEnd: number): Shield => {
  if (w / h < 1.05) {
    const space = Math.max(150, h - textEnd - 48);
    return {
      at: [0.5, (space / 2 + 20) / h],
      below: true,
      size: Math.min(space / SHIELD_HEIGHT, (w * 0.86) / SHIELD_WIDTH) / h,
    };
  }
  const room = h - HEADER;
  return {
    at: [0.755, room / 2 / h],
    below: false,
    size:
      Math.min((room * 0.88) / SHIELD_HEIGHT, (w * 0.42) / SHIELD_WIDTH) / h,
  };
};

const useTextBox = (
  frame: RefObject<HTMLElement | null>,
  text: RefObject<HTMLElement | null>,
) => {
  const [box, setBox] = useState<Box>([0.25, 0.5, 0, 0]);
  const [shield, setShield] = useState<Shield>(() => fitShield(1440, 900, 0));
  useEffect(() => {
    const host = frame.current;
    const block = text.current;
    if (!(host && block)) {
      return;
    }
    const measure = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (w === 0 || h === 0) {
        return;
      }
      const s = host.getBoundingClientRect();
      const r = block.getBoundingClientRect();
      const pad = w < 640 ? 10 : 20;
      setShield(fitShield(w, h, r.bottom - s.top));
      setBox([
        (r.left - s.left + r.width / 2) / w,
        1 - (r.top - s.top + r.height / 2) / h,
        (r.width / 2 + pad) / w,
        (r.height / 2 + pad) / h,
      ]);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    observer.observe(block);
    return () => observer.disconnect();
  }, [frame, text]);
  return { box, shield };
};

const Door = memo(function Door({
  open,
  box,
  shield,
}: {
  open: number;
  box: Box;
  shield: Shield;
}) {
  const [look, setLook] = useState<readonly [number, number]>([-0.6, 0.5]);
  const x = useSpring(-0.6, { damping: 20, stiffness: 60 });
  const y = useSpring(0.5, { damping: 20, stiffness: 60 });
  useMotionValueEvent(x, "change", (value) => setLook([value, y.get()]));
  useEffect(() => {
    const aim = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      const dx = event.clientX / window.innerWidth - 0.72;
      const dy = 0.5 - event.clientY / window.innerHeight;
      const reach = Math.max(0.001, Math.hypot(dx, dy));
      x.set(dx / reach);
      y.set(dy / reach);
    };
    window.addEventListener("pointermove", aim, { passive: true });
    return () => window.removeEventListener("pointermove", aim);
  }, [x, y]);
  return (
    <DitherShader
      className="absolute inset-0"
      field={FIELD}
      colorField={COLOR_FIELD}
      palette={PALETTE}
      fps={60}
      stillTime={4}
      uniforms={{
        doorAt: shield.at,
        doorBelow: shield.below ? 1 : 0,
        doorLook: look,
        doorOpen: open,
        doorSize: shield.size,
        doorText: box,
      }}
      fallback={<div className="bg-background absolute inset-0" />}
    />
  );
});

export const KeyholeHero = ({
  children,
  caption,
  photo,
  photoAlt,
}: {
  children: ReactNode;
  caption: ReactNode;
  photo: string;
  photoAlt: string;
}) => {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const after = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const [clear, setClear] = useState(0);
  const reduced = usePrefersReducedMotion();
  const { box, shield } = useTextBox(frame, text);

  useGSAP(
    () => {
      if (reduced) {
        setOpen(0);
        setClear(1);
        return;
      }
      const camera = { clear: 0, open: 0 };
      setClear(0);
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            end: "bottom bottom",
            scrub: true,
            start: "top top",
            trigger: root.current,
          },
        })
        .to(
          camera,
          {
            duration: 0.55,
            ease: "power1.in",
            onUpdate: () => setOpen(camera.open),
            open: 1,
          },
          0,
        )
        .to(
          camera,
          {
            clear: 1,
            duration: 0.25,
            onUpdate: () => setClear(camera.clear),
          },
          0.52,
        )
        .to(text.current, { autoAlpha: 0, duration: 0.1, y: -40 }, 0.06)
        .fromTo(
          after.current,
          { autoAlpha: 0, y: 40 },
          { autoAlpha: 1, duration: 0.1, y: 0 },
          0.78,
        );
    },
    { dependencies: [reduced], revertOnUpdate: true, scope: root },
  );

  const picture = (
    <ScrollRevealImage
      src={photo}
      alt={photoAlt}
      progress={SHARP + (1 - SHARP) * clear}
      palette={["#111112", "#a30d1a", "#ececee"]}
      method="bayer4"
      cell={3}
      contrast={1.25}
      brightness={0.08}
      className="size-full"
    />
  );

  return (
    <section
      ref={root}
      aria-label="Introduction"
      className={reduced ? undefined : "-mt-18 h-[360svh]"}
    >
      <div
        ref={frame}
        className={
          reduced
            ? "relative isolate -mt-18 h-svh min-h-[540px] overflow-hidden"
            : "sticky top-0 isolate h-svh min-h-[540px] overflow-hidden"
        }
      >
        <div className="absolute inset-0 -z-20 bg-[#111112]">{picture}</div>
        <div className="absolute inset-0 -z-10">
          <Door open={open} box={box} shield={shield} />
        </div>
        <div className="shell flex h-full items-start pt-26 md:items-center md:pt-18 md:pb-4">
          <div ref={text} className="w-fit max-w-full md:max-w-[46vw]">
            {children}
          </div>
        </div>
        {reduced ? null : (
          <div
            ref={after}
            className="invisible absolute inset-x-0 bottom-0 pb-10 md:pb-16"
          >
            <div className="shell">
              <DitherHalo color="#111112" className="max-w-3xl text-[#ececee]">
                {caption}
              </DitherHalo>
            </div>
          </div>
        )}
      </div>
      {reduced ? (
        <div className="relative isolate h-svh overflow-hidden bg-[#111112]">
          <div className="absolute inset-0 -z-10">{picture}</div>
          <div className="shell flex h-full items-end pb-16">
            <DitherHalo color="#111112" className="max-w-3xl text-[#ececee]">
              {caption}
            </DitherHalo>
          </div>
        </div>
      ) : null}
    </section>
  );
};
