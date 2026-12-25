"use client";

import { useEffect, useRef, useState } from "react";

import { animate, motion, useMotionValue, useSpring } from "motion/react";

import { useInView, usePrefersReducedMotion } from "@/lib/dither";
import { openTerminal, useHood } from "@/lib/secrets";
import { cn } from "@/lib/utils";

/*
 * The padlock off the club crest, drawn on a 16 by 20 grid. Its eyes follow
 * the pointer, it blinks, and its shackle lifts when it is open.
 */
const SHACKLE = "M5 1h6v1H5zM4 2h2v1H4zM10 2h2v1h-2zM3 3h2v5H3zM11 3h2v5h-2z";
const BODY = "M2 8h12v1h1v7h-1v1H2v-1H1V9h1z";
const SHADE =
  "M2 15h1v1H2zM4 15h1v1H4zM6 15h1v1H6zM8 15h1v1H8zM10 15h1v1h-1zM12 15h1v1h-1zM3 16h1v1H3zM5 16h1v1H5zM7 16h1v1H7zM9 16h1v1H9zM11 16h1v1h-1zM13 16h1v1h-1zM13 14h1v1h-1zM14 13h1v1h-1z";
const HOOD = "M5 1h6v1h2v1h1v1h1v2h1v11h-2V9h-1V8H3v1H2v8H0V6h1V4h1V3h1V2h2z";
const HOOD_SHADE = "M4 6h8v1h1v1H3V7h1zM0 15h2v2H0zM14 15h2v2h-2z";

export type Mood = "calm" | "asleep" | "cross" | "scared" | "happy";

const SHUT: Partial<Record<Mood, string>> = {
  asleep: "M4 11.4h3v.8H4zM9 11.4h3v.8H9z",
  happy:
    "M4 11h1v1.2H4zM5 10h1v1.2H5zM6 11h1v1.2H6zM9 11h1v1.2H9zM10 10h1v1.2h-1zM11 11h1v1.2h-1z",
};

const Eyes = ({ mood }: { mood: Mood }) =>
  SHUT[mood] ? (
    <path d={SHUT[mood]} fill="#111112" />
  ) : (
    <path
      d={
        mood === "scared"
          ? "M3.6 9.4h3.6V13H3.6zM8.8 9.4h3.6V13H8.8z"
          : "M4 10h3v3H4zM9 10h3v3H9z"
      }
      fill="#fff"
    />
  );

const mouth = (mood: Mood, open: boolean) => {
  if (mood === "scared") {
    return "M7 14h2v1.8H7z";
  }
  if (mood === "asleep") {
    return "M7.4 14h1.2v.8H7.4z";
  }
  return open ? "M7 14h2v1H7z" : "M6 14h4v.7H6z";
};

export const PadlockArt = ({
  open = false,
  walking = false,
  mood = "calm",
  hood = false,
  className,
}: {
  open?: boolean;
  walking?: boolean;
  mood?: Mood;
  hood?: boolean;
  className?: string;
}) => {
  const ref = useRef<SVGSVGElement>(null);
  const reduced = usePrefersReducedMotion();
  const seen = useInView(ref);
  const x = useSpring(0, { damping: 18, stiffness: 220 });
  const y = useSpring(0, { damping: 18, stiffness: 220 });
  useEffect(() => {
    if (reduced || !seen) {
      return;
    }
    const look = (event: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) {
        return;
      }
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const reach = Math.max(60, Math.hypot(dx, dy));
      x.set((dx / reach) * 0.5);
      y.set((dy / reach) * 0.5);
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [reduced, seen, x, y]);
  return (
    <svg
      ref={ref}
      viewBox="0 -4 16 24"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn("overflow-visible", className)}
      data-open={open}
      data-mood={mood}
      data-hood={hood}
    >
      <motion.path
        d={SHACKLE}
        className="fill-foreground"
        initial={false}
        animate={open ? { x: 3, y: -3.2 } : { x: 0, y: 0 }}
        transition={{ bounce: 0.55, duration: 0.5, type: "spring" }}
      />
      <path d={BODY} fill="#d4101f" />
      <path d={SHADE} fill="#7d0913" />
      <g className={reduced || mood !== "calm" ? undefined : "padlock-blink"}>
        <Eyes mood={mood} />
        {SHUT[mood] ? null : (
          <motion.path
            d="M5 11h1.5v1.5H5zM10 11h1.5v1.5H10z"
            fill="#111112"
            style={{ x, y }}
          />
        )}
      </g>
      {mood === "cross" ? (
        <path
          d="M3.5 9h1.6v.9H3.5zM5.1 9.8h2v.9h-2zM10.9 9h1.6v.9h-1.6zM8.9 9.8h2v.9h-2z"
          fill="#111112"
        />
      ) : null}
      <path d={mouth(mood, open)} fill="#111112" />
      {hood ? (
        <>
          <path d={HOOD} fill="#45454d" />
          <path d={HOOD_SHADE} fill="#29292e" />
          <path d="M4 16h.8v2.4H4zM11.2 16h.8v2.4h-.8z" fill="#ececee" />
        </>
      ) : null}
      <g className="fill-foreground">
        <path
          d="M4 17h1.5v2H4zM3 19h2.5v1H3z"
          className={walking ? "padlock-leg" : undefined}
        />
        <path
          d="M10.5 17H12v2h-1.5zM10.5 19H13v1h-2.5z"
          className={walking ? "padlock-leg padlock-leg-late" : undefined}
        />
      </g>
    </svg>
  );
};

const LINES = [
  "Hello, friend.",
  "I open for 1.4 seconds. That counts as a breach.",
  "Turn on two-factor. I'll wait.",
  "Your dog's name is not a password.",
  "Never plug in a USB stick you found.",
  "I only trust people who test their backups.",
  "Someone hid flags here. Not telling where.",
  "Have you read robots.txt?",
] as const;

// Guess fast enough and it locks you out. Keep going and it gives in.
const GUESSES = 5;
const GIVES_IN = 9;
const GUESS_MS = 900;
const SLEEPS_AFTER = 14_000;

/**
 * Paces along whatever it stands on. Press it and it hops and talks, pick it
 * up and it panics, leave it alone and it falls asleep. Stands still when
 * motion is off.
 */
export const PacingPadlock = ({ className }: { className?: string }) => {
  const lane = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [resting, setResting] = useState(false);
  const [held, setHeld] = useState(false);
  const [asleep, setAsleep] = useState(false);
  const [locked, setLocked] = useState(false);
  const [line, setLine] = useState("");
  const [flip, setFlip] = useState(false);
  const reduced = usePrefersReducedMotion();
  const seen = useInView(lane);
  const hood = useHood();
  const x = useMotionValue(0);
  const hop = useMotionValue(0);
  const direction = useRef(1);
  const guesses = useRef({ count: 0, last: 0 });
  const next = useRef(0);
  const dragged = useRef(false);
  const timers = useRef<Record<string, number>>({});
  const walking = seen && !(reduced || resting || held || asleep || locked);

  const later = (name: string, run: () => void, ms: number) => {
    window.clearTimeout(timers.current[name]);
    timers.current[name] = window.setTimeout(run, ms);
  };
  useEffect(() => {
    const { current: pending } = timers;
    return () => Object.values(pending).forEach(window.clearTimeout);
  }, []);

  const say = (text: string, ms = 3200) => {
    setFlip(x.get() > (lane.current?.clientWidth ?? 0) / 2);
    setLine(text);
    later("line", () => setLine(""), ms);
  };

  useEffect(() => {
    if (!walking) {
      return;
    }
    let live = true;
    let run: ReturnType<typeof animate> | undefined;
    const pace = async () => {
      while (live) {
        const width = (lane.current?.clientWidth ?? 0) - 72;
        if (width <= 0) {
          return;
        }
        const to = direction.current > 0 ? width : 0;
        run = animate(x, to, {
          duration: Math.max(0.1, Math.abs(to - x.get()) / 46),
          ease: "linear",
        });
        await run;
        if (live) {
          direction.current *= -1;
        }
      }
    };
    void pace();
    return () => {
      live = false;
      run?.stop();
    };
  }, [walking, x]);

  // Nobody has moved for a while: nap until they do.
  useEffect(() => {
    if (!seen || reduced) {
      return;
    }
    let timer = 0;
    const wake = () => {
      window.clearTimeout(timer);
      setAsleep(false);
      timer = window.setTimeout(() => setAsleep(true), SLEEPS_AFTER);
    };
    wake();
    const events = ["pointermove", "pointerdown", "keydown", "scroll"] as const;
    for (const event of events) {
      window.addEventListener(event, wake, { passive: true });
    }
    return () => {
      window.clearTimeout(timer);
      for (const event of events) {
        window.removeEventListener(event, wake);
      }
    };
  }, [seen, reduced]);

  const jump = () => {
    if (!reduced) {
      void animate(hop, [0, -44, 0, -12, 0], {
        duration: 0.7,
        ease: ["easeOut", "easeIn", "easeOut", "easeIn"],
      });
    }
  };

  const press = () => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    const now = performance.now();
    const { current: guess } = guesses;
    guess.count = now - guess.last < GUESS_MS ? guess.count + 1 : 1;
    guess.last = now;
    if (guess.count >= GIVES_IN) {
      guess.count = 0;
      setLocked(false);
      setOpen(true);
      say("Fine. Brute force works. Come in.");
      later("open", () => setOpen(false), 1400);
      later("terminal", openTerminal, 900);
      return;
    }
    if (guess.count >= GUESSES) {
      setOpen(false);
      setLocked(true);
      say("Too many attempts. Locked for 3 seconds.", 3000);
      later("locked", () => setLocked(false), 3000);
      return;
    }
    if (locked) {
      return;
    }
    setOpen(true);
    jump();
    say(LINES[next.current % LINES.length]);
    next.current += 1;
    later("open", () => setOpen(false), 1400);
  };

  const mood = (): Mood => {
    if (held) {
      return "scared";
    }
    if (locked) {
      return "cross";
    }
    return asleep ? "asleep" : "calm";
  };
  const words = line || (asleep ? "zzz" : "");

  return (
    <div ref={lane} className={cn("relative h-24", className)}>
      <motion.button
        type="button"
        aria-label="Talk to the padlock"
        onClick={press}
        onPointerEnter={() => setResting(true)}
        onPointerLeave={() => setResting(false)}
        onFocus={() => setResting(true)}
        onBlur={() => setResting(false)}
        drag={!reduced}
        dragConstraints={lane}
        dragElastic={0.5}
        dragMomentum={false}
        onDragStart={() => {
          dragged.current = true;
          setHeld(true);
          say("Put me down!", 6000);
        }}
        onDragEnd={() => {
          setHeld(false);
          say("Rude. Fun, but rude.");
          void animate(hop, 0, { bounce: 0.6, duration: 0.8, type: "spring" });
        }}
        style={{ x, y: hop }}
        className="absolute bottom-0 left-0 z-10 w-18 cursor-grab px-1 active:cursor-grabbing"
      >
        <PadlockArt open={open} walking={walking} mood={mood()} hood={hood} />
        {words ? (
          <span
            aria-hidden="true"
            className={cn(
              "bg-foreground text-background pointer-events-none absolute bottom-[calc(100%-0.5rem)] w-max max-w-[min(15rem,60vw)] px-3 py-1.5 text-left leading-snug select-none",
              flip ? "right-1/2" : "left-1/2",
            )}
          >
            {words}
          </span>
        ) : null}
      </motion.button>
      <p role="status" className="sr-only">
        {line}
      </p>
    </div>
  );
};
