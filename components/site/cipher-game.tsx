"use client";

import { useRef, useState, useSyncExternalStore } from "react";

import { MinusIcon, PlusIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { DitherButton } from "@/components/dithercn/dither-button";
import { DitherSlider } from "@/components/dithercn/dither-slider";
import { Skeleton } from "@/components/dithercn/skeleton";
import { UptimeBar } from "@/components/dithercn/uptime-bar";
import SplitFlapText from "@/components/reactbits/SplitFlapText";
import { PadlockArt } from "@/components/site/padlock";
import { useToday } from "@/components/site/use-today";
import { burstFrom } from "@/lib/burst";
import { lastDays, puzzleFor, shift } from "@/lib/cipher";
import { tell } from "@/lib/companion";
import { SITE } from "@/lib/site";

const STORE = "csc-solved";
const EVENT = "csc-solved-change";
const EMPTY = "[]";

const subscribe = (onChange: () => void) => {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};
const read = () => {
  try {
    return localStorage.getItem(STORE) ?? EMPTY;
  } catch {
    return EMPTY;
  }
};
const parse = (raw: string): string[] => {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value)
      ? value.filter((day) => typeof day === "string")
      : [];
  } catch {
    return [];
  }
};
const remember = (day: string) => {
  const days = parse(read());
  if (days.includes(day)) {
    return;
  }
  try {
    localStorage.setItem(STORE, JSON.stringify([...days, day].slice(-60)));
  } catch {
    // Without storage the game still works, it just forgets.
  }
  window.dispatchEvent(new Event(EVENT));
};

/** Days in a row up to today, or up to yesterday if today is still open. */
const streakOf = (solved: readonly string[], today: string) => {
  const recent = lastDays(today, 60).toReversed();
  const from = solved.includes(today) ? 0 : 1;
  let streak = 0;
  while (solved.includes(recent[from + streak] ?? "")) {
    streak += 1;
  }
  return streak;
};

const Board = ({ today }: { today: string }) => {
  const puzzle = puzzleFor(today);
  const solvedDays = parse(useSyncExternalStore(subscribe, read, () => EMPTY));
  const solvedBefore = solvedDays.includes(today);
  const [key, setKey] = useState(solvedBefore ? puzzle.key : 0);
  const [hint, setHint] = useState(false);
  const [shared, setShared] = useState("");
  const art = useRef<HTMLDivElement>(null);
  const open = key === puzzle.key;
  const streak = streakOf(solvedDays, today);
  const text = shift(puzzle.cipher, -key);

  const turn = (next: number) => {
    const value = (next + 26) % 26;
    setKey(value);
    if (value === puzzle.key) {
      remember(today);
      burstFrom(art.current);
      tell({ happy: true, text: "Hey! That was locked." });
    }
  };
  const share = async () => {
    const text = `I cracked today’s Cyber Security Club cipher${hint ? " with a hint" : ""}. ${SITE.url}/challenge`;
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
        setShared("Copied. Paste it anywhere.");
      }
    } catch {
      setShared("");
    }
  };

  const first = solvedDays.toSorted()[0];
  const days = lastDays(today, 30).map((date) => {
    if (solvedDays.includes(date)) {
      return { date, status: "up" as const, uptime: 1 };
    }
    // Days before the first solve don't count against anyone.
    return first === undefined || date < first || date === today
      ? { date, status: "none" as const, uptime: null }
      : { date, status: "down" as const, uptime: 0 };
  });

  return (
    <>
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.7fr_1fr]">
        <div className="min-w-0">
          <p className="sr-only" aria-live="polite">
            {open ? `Solved. The message is: ${puzzle.plain}` : ""}
          </p>
          <div className="flex min-h-40 flex-wrap content-start gap-x-6 gap-y-4 sm:min-h-52">
            {text.split(" ").map((word, i) => (
              <SplitFlapText
                key={i}
                text={word.toUpperCase()}
                charset="alpha"
                intro={false}
                flipsPerChar={0}
                stagger={0}
                flipDuration={0.16}
                padTo={word.length}
                tileColor={open ? "#a3070f" : "#28282b"}
                textColor="#f4f4f5"
                tileRadius={3}
                gap={3}
                fontSize="clamp(1.35rem, 3.1vw, 2.6rem)"
              />
            ))}
          </div>
          <div className="mt-10 flex items-end gap-3">
            <DitherButton
              size="icon"
              variant="outline"
              aria-label="Turn the key back one"
              onClick={() => turn(key - 1)}
              className="size-11"
            >
              <MinusIcon aria-hidden="true" />
            </DitherButton>
            <DitherSlider
              label="Key"
              color="red"
              size="lg"
              min={0}
              max={25}
              value={[key]}
              onValueChange={([value = 0]) => turn(value)}
              className="flex-1"
            />
            <DitherButton
              size="icon"
              variant="outline"
              aria-label="Turn the key forward one"
              onClick={() => turn(key + 1)}
              className="size-11"
            >
              <PlusIcon aria-hidden="true" />
            </DitherButton>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 text-center">
          <motion.div
            ref={art}
            animate={open ? { rotate: [0, -8, 7, -4, 0], y: [0, -26, 0] } : {}}
            transition={{ duration: 0.6 }}
          >
            <PadlockArt open={open} className="w-36 sm:w-44" />
          </motion.div>
          <div className="min-h-32 max-w-xs">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={open ? "open" : "shut"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                <p className="font-heading text-4xl leading-none">
                  {open ? "You cracked it" : "Still locked"}
                </p>
                <p className="text-muted-foreground mt-3">
                  {open
                    ? `The key was ${puzzle.key}. Come back tomorrow for a new message.`
                    : "Slide the key until the letters turn into words."}
                </p>
              </motion.div>
            </AnimatePresence>
            {open ? (
              <div className="mt-5">
                <DitherButton color="red" onClick={() => void share()}>
                  Tell a friend
                </DitherButton>
                <p role="status" className="text-muted-foreground mt-2 min-h-6">
                  {shared}
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setHint(true)}
                disabled={hint}
                className="link-ink mt-2 min-h-11 disabled:no-underline"
              >
                {hint
                  ? `The first word is “${puzzle.plain.split(" ")[0]}”`
                  : "Give me a hint"}
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="bg-card mt-16 p-5 sm:p-8">
        <UptimeBar
          label="Your last 30 days"
          noun="solved"
          days={days}
          colors={{ down: "grey", up: "red" }}
          statusText={{ down: "Missed", none: "Not played", up: "Solved" }}
        />
        <p className="text-muted-foreground mt-4 text-sm">
          {streak > 1 ? `${streak} days in a row. ` : ""}Kept in this browser
          only.
        </p>
      </div>
    </>
  );
};

export const CipherGame = () => {
  const today = useToday();
  return today ? (
    <Board key={today} today={today} />
  ) : (
    <Skeleton className="h-[34rem] w-full" />
  );
};
