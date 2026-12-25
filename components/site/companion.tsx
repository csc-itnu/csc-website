"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

import { animate, motion, useMotionValue } from "motion/react";
import { usePathname } from "next/navigation";

import { PadlockArt } from "@/components/site/padlock";
import { usePrefersReducedMotion } from "@/lib/dither";
import { burstFrom } from "@/lib/burst";
import { SAY, setCompanion, useCompanion } from "@/lib/companion";
import type { Remark } from "@/lib/companion";
import { MESSAGES } from "@/lib/phish";
import { useHood } from "@/lib/secrets";

const PAGE_LINES: Record<string, string> = {
  "/": "Hello, friend. I guard this place.",
  "/about": "Move the sliders. I’ll tell you where to start.",
  "/achievements": "39 flags. I carried the bag.",
  "/challenge": "I know the key. I’m not telling.",
  "/contact": "Say hello. I already did.",
  "/events": "I had a front-row seat.",
  "/leave-me-here": "You weren’t supposed to see this.",
  "/studio": "Make a wallpaper. Put me on it.",
  "/team": "Fifteen people and one padlock. Guess who never sleeps.",
};
const PETTED = [
  "Oh. That’s nice.",
  "A bit to the left.",
  "I’m a security device. Don’t stop.",
  "Click. That was a purr.",
] as const;
/** Is there something to press where the padlock stands? Cards don't count. */
const isInTheWay = (self: Element | null) => {
  for (let dx = 12; dx <= 56; dx += 11) {
    for (let dy = 12; dy <= 72; dy += 12) {
      const x = window.innerWidth - dx;
      const y = window.innerHeight - dy;
      const blocked = document.elementsFromPoint(x, y).some((element) => {
        const control = element.closest(
          "a, button, input, label, [role=slider]",
        );
        if (!control || self?.contains(control)) {
          return false;
        }
        // Some links stretch over a whole card. Only their own box counts.
        const { bottom, height, left, right, top } =
          control.getBoundingClientRect();
        return (
          height < 100 && x >= left && x <= right && y >= top && y <= bottom
        );
      });
      if (blocked) {
        return true;
      }
    }
  }
  return false;
};

const TALK_MS = 4600;
const SLEEPS_AFTER = 25_000;

type View = "menu" | "quiz" | "answer" | null;

const CHIP =
  "bg-background text-foreground hover:bg-dither-ink hover:text-white min-h-11 cursor-pointer px-3.5 transition-colors duration-150";

/**
 * The padlock that keeps you company. It has a word for each page, likes being
 * petted, runs a quick phishing quiz and goes away when told to. It steps aside
 * when the footer, where it lives, comes on screen.
 */
export const Companion = () => {
  const on = useCompanion();
  const hood = useHood();
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const face = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const petted = useRef(0);
  const [line, setLine] = useState("");
  const [view, setView] = useState<View>(null);
  const [happy, setHappy] = useState(false);
  const [asleep, setAsleep] = useState(false);
  const [home, setHome] = useState(false);
  const [blocking, setBlocking] = useState(false);
  const [card, setCard] = useState(0);
  const [right, setRight] = useState(false);
  const hop = useMotionValue(0);

  const jump = () => {
    if (!reduced) {
      void animate(hop, [0, -20, 0, -6, 0], { duration: 0.55 });
    }
  };
  const say = ({ text, happy: glad = false }: Remark) => {
    window.clearTimeout(timer.current);
    setAsleep(false);
    setLine(text);
    setHappy(glad);
    if (glad) {
      jump();
    }
    timer.current = window.setTimeout(() => {
      setLine("");
      setHappy(false);
    }, TALK_MS);
  };
  const onSay = useEffectEvent((remark: Remark) => {
    setView(null);
    say(remark);
  });
  const greet = useEffectEvent(() => {
    const words = PAGE_LINES[pathname];
    const key = `csc-met-${pathname}`;
    if (!words || view) {
      return;
    }
    try {
      if (sessionStorage.getItem(key)) {
        return;
      }
      sessionStorage.setItem(key, "1");
    } catch {
      return;
    }
    say({ text: words });
  });

  useEffect(() => {
    const wait = window.setTimeout(() => greet(), 2200);
    return () => window.clearTimeout(wait);
  }, [pathname]);

  useEffect(() => {
    let nap = 0;
    const wake = () => {
      window.clearTimeout(nap);
      setAsleep(false);
      nap = window.setTimeout(() => setAsleep(true), SLEEPS_AFTER);
    };
    const heard = (event: Event) =>
      onSay((event as CustomEvent<Remark>).detail);
    const copied = () => onSay({ text: "Copied. Cite your sources." });
    const events = ["pointermove", "pointerdown", "keydown", "scroll"] as const;
    wake();
    for (const event of events) {
      window.addEventListener(event, wake, { passive: true });
    }
    window.addEventListener(SAY, heard);
    document.addEventListener("copy", copied);
    const footer = document.querySelector("body footer");
    const watch = new IntersectionObserver(([entry]) =>
      setHome(entry?.isIntersecting ?? false),
    );
    if (footer) {
      watch.observe(footer);
    }
    return () => {
      window.clearTimeout(nap);
      window.clearTimeout(timer.current);
      for (const event of events) {
        window.removeEventListener(event, wake);
      }
      window.removeEventListener(SAY, heard);
      document.removeEventListener("copy", copied);
      watch.disconnect();
    };
  }, []);

  // The button that was pressed is gone by the next view, so hand focus on.
  useEffect(() => {
    if (view) {
      panel.current?.focus({ preventScroll: true });
    }
  }, [view, card]);

  // Look again whenever the page comes to rest.
  useEffect(() => {
    let rest = 0;
    const settle = () => {
      window.clearTimeout(rest);
      rest = window.setTimeout(
        () => setBlocking(isInTheWay(root.current)),
        160,
      );
    };
    settle();
    window.addEventListener("scroll", settle, { passive: true });
    window.addEventListener("resize", settle);
    return () => {
      window.clearTimeout(rest);
      window.removeEventListener("scroll", settle);
      window.removeEventListener("resize", settle);
    };
  }, [pathname]);

  if (!on) {
    return null;
  }

  const message = MESSAGES[card % MESSAGES.length];
  const open = view !== null;
  const close = () => {
    setView(null);
    face.current?.focus();
  };
  const pet = () => {
    burstFrom(face.current);
    setView(null);
    say({ happy: true, text: PETTED[petted.current % PETTED.length] });
    petted.current += 1;
    face.current?.focus();
  };
  const answer = (phish: boolean) => {
    const correct = phish === message.phish;
    setRight(correct);
    setHappy(correct);
    setView("answer");
    if (correct) {
      burstFrom(face.current);
      jump();
    }
  };
  const nextCard = () => {
    setCard((before) => before + 1);
    setHappy(false);
    setView("quiz");
  };

  const mood = () => {
    if (happy) {
      return "happy" as const;
    }
    if (view === "answer" && !right) {
      return "cross" as const;
    }
    return asleep && !open ? ("asleep" as const) : ("calm" as const);
  };

  return (
    <div
      ref={root}
      data-away={(home || blocking) && !open}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          close();
        }
      }}
      className="fixed right-3 bottom-3 z-20 flex flex-col items-end transition-[translate,visibility] duration-300 data-[away=true]:invisible data-[away=true]:translate-y-32 sm:right-5 sm:bottom-5"
    >
      {open ? (
        <div
          ref={panel}
          id="companion-panel"
          tabIndex={-1}
          role="group"
          aria-label="Padlock companion"
          className="bg-foreground text-background mb-2 w-72 outline-none max-w-[calc(100vw-1.5rem)] p-4"
        >
          {view === "menu" ? (
            <>
              <p>What would you like?</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <button type="button" className={CHIP} onClick={pet}>
                  Pet
                </button>
                <button
                  type="button"
                  className={CHIP}
                  onClick={() => setView("quiz")}
                >
                  Quiz me
                </button>
                <button
                  type="button"
                  className={CHIP}
                  onClick={() => setCompanion(false)}
                >
                  Go away
                </button>
              </div>
            </>
          ) : null}
          {view === "quiz" ? (
            <>
              <p className="text-sm break-words">{message.from}</p>
              <p className="mt-1">{message.text}</p>
              <div className="mt-3 flex gap-1.5">
                <button
                  type="button"
                  className={CHIP}
                  onClick={() => answer(true)}
                >
                  Phish
                </button>
                <button
                  type="button"
                  className={CHIP}
                  onClick={() => answer(false)}
                >
                  Real
                </button>
              </div>
            </>
          ) : null}
          {view === "answer" ? (
            <div role="status">
              <p>
                {right
                  ? "Right."
                  : `No, that one is ${message.phish ? "a phish" : "real"}.`}{" "}
                {message.why}
              </p>
              <div className="mt-3 flex gap-1.5">
                <button type="button" className={CHIP} onClick={nextCard}>
                  Another
                </button>
                <button type="button" className={CHIP} onClick={close}>
                  Enough
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
      {line && !open ? (
        <p className="bg-foreground text-background pointer-events-none mb-1 max-w-60 px-3 py-2 leading-snug">
          {line}
        </p>
      ) : null}
      <motion.button
        ref={face}
        type="button"
        aria-label="Padlock companion"
        aria-expanded={open}
        aria-controls={open ? "companion-panel" : undefined}
        onClick={() => {
          window.clearTimeout(timer.current);
          setLine("");
          setHappy(false);
          setView(open ? null : "menu");
        }}
        style={{ y: hop }}
        className="w-11 cursor-pointer sm:w-16"
      >
        <PadlockArt mood={mood()} hood={hood} open={happy} />
      </motion.button>
    </div>
  );
};
