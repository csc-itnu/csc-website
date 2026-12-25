"use client";

import { useEffect, useRef, useState } from "react";

import { motion, useMotionValue, useTransform } from "motion/react";

import { DitherButton } from "@/components/dithercn/dither-button";
import { ProgressBar } from "@/components/dithercn/progress-bar";
import { burstFrom } from "@/lib/burst";
import { tell } from "@/lib/companion";
import { MESSAGES } from "@/lib/phish";
import type { Message } from "@/lib/phish";

const SWIPE = 90;

const Card = ({
  message,
  onAnswer,
}: {
  message: Message;
  onAnswer: (phish: boolean) => void;
}) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-240, 240], [-9, 9]);
  const phish = useTransform(x, [-SWIPE, -20], [1, 0]);
  const real = useTransform(x, [20, SWIPE], [0, 1]);
  return (
    <motion.div
      drag="x"
      dragSnapToOrigin
      dragElastic={0.7}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(_, { offset }) => {
        if (Math.abs(offset.x) > SWIPE) {
          onAnswer(offset.x < 0);
        }
      }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{ rotate, x }}
      className="bg-card relative flex min-h-72 cursor-grab touch-pan-y flex-col justify-center p-6 select-none active:cursor-grabbing sm:p-10"
    >
      <motion.span
        aria-hidden="true"
        style={{ opacity: phish }}
        className="font-heading text-signal absolute top-5 left-6 text-4xl leading-none"
      >
        Phish
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ opacity: real }}
        className="font-heading absolute top-5 right-6 text-4xl leading-none"
      >
        Real
      </motion.span>
      <p className="text-muted-foreground break-words">{message.from}</p>
      <p className="mt-3 text-2xl leading-snug sm:text-3xl">{message.text}</p>
    </motion.div>
  );
};

/** Eight messages. Swipe left for a phish and right for the real thing. */
export const PhishGame = () => {
  const root = useRef<HTMLDivElement>(null);
  const actions = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [score, setScore] = useState(0);
  const [given, setGiven] = useState<boolean | null>(null);
  const total = MESSAGES.length;
  const message = MESSAGES[at];
  const right = message !== undefined && given === message.phish;

  // Each step replaces the buttons, so keep the keyboard where the game is.
  const played = useRef(false);
  useEffect(() => {
    if (played.current) {
      actions.current?.querySelector("button")?.focus({ preventScroll: true });
    }
  }, [at, given]);

  const answer = (phish: boolean) => {
    played.current = true;
    if (given !== null || !message) {
      return;
    }
    setGiven(phish);
    if (phish === message.phish) {
      setScore((before) => before + 1);
    }
  };
  const next = () => {
    if (at + 1 === total && score === total) {
      burstFrom(root.current);
      tell({ happy: true, text: "Nothing gets past you." });
    }
    setAt(at + 1);
    setGiven(null);
  };

  return (
    <div ref={root} className="max-w-2xl">
      <ProgressBar
        value={at + (given === null ? 0 : 1)}
        max={total}
        label="Messages checked"
        color="red"
      />
      <div className="mt-6">
        {message === undefined ? (
          <div className="bg-card flex min-h-72 flex-col justify-center p-6 sm:p-10">
            <p className="font-heading text-6xl leading-none">
              {score} of {total}
            </p>
            <p className="text-muted-foreground mt-4 max-w-md">
              {score === total
                ? "A clean sweep. Now send it to the friend who clicks everything."
                : "The ones that got you are the ones to remember. Most real attacks start this way."}
            </p>
          </div>
        ) : given === null ? (
          <Card key={at} message={message} onAnswer={answer} />
        ) : (
          <div
            role="status"
            className="bg-card flex min-h-72 flex-col justify-center p-6 sm:p-10"
          >
            <p className="font-heading text-4xl leading-none">
              {right ? "Right" : "Not this time"}
            </p>
            <p className="mt-4 text-xl leading-snug sm:text-2xl">
              {message.phish ? "It’s a phish. " : "It’s real. "}
              {message.why}
            </p>
          </div>
        )}
      </div>
      <div ref={actions} className="mt-4 flex flex-wrap gap-3">
        {message === undefined ? (
          <DitherButton
            color="red"
            size="lg"
            onClick={() => {
              setAt(0);
              setScore(0);
            }}
          >
            Play again
          </DitherButton>
        ) : given === null ? (
          <>
            <DitherButton color="red" size="lg" onClick={() => answer(true)}>
              Phish
            </DitherButton>
            <DitherButton
              variant="outline"
              size="lg"
              onClick={() => answer(false)}
            >
              Real
            </DitherButton>
          </>
        ) : (
          <DitherButton color="red" size="lg" onClick={next}>
            {at + 1 === total ? "See my score" : "Next message"}
          </DitherButton>
        )}
      </div>
    </div>
  );
};
