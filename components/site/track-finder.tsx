"use client";

import { useState } from "react";

import { DitherSlider } from "@/components/dithercn/dither-slider";
import { RadarChart } from "@/components/dithercn/radar-chart";
import { AREAS } from "@/lib/achievements";

const QUESTIONS = [
  "Poking at websites to see what breaks",
  "Reading code close to the machine",
  "Number puzzles and secret codes",
  "Piecing a story together from clues",
] as const;

/** Four sliders, one per CTF area. The highest one is where to start. */
export const TrackFinder = () => {
  const [scores, setScores] = useState<readonly number[]>([7, 3, 5, 4]);
  const top = scores.indexOf(Math.max(...scores));
  const area = AREAS[top] ?? AREAS[0];
  const tied = scores.filter((score) => score === scores[top]).length > 1;
  return (
    <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
      <div className="space-y-7">
        {QUESTIONS.map((question, i) => (
          <DitherSlider
            key={question}
            label={question}
            color="red"
            size="lg"
            min={0}
            max={10}
            value={[scores[i] ?? 0]}
            onValueChange={([value = 0]) =>
              setScores((now) => now.map((old, at) => (at === i ? value : old)))
            }
          />
        ))}
      </div>
      <div>
        <RadarChart
          axes={["Web", "Binary", "Crypto", "Forensics"]}
          series={[{ color: "red", label: "You", values: scores }]}
          max={10}
          legend={false}
          size={340}
          className="mx-auto max-w-full"
        />
        <div aria-live="polite" className="mt-6 text-center">
          <p className="font-heading text-3xl leading-none">
            {tied
              ? "Start anywhere you like"
              : `Start with ${area.title.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}`}
          </p>
          <p className="text-muted-foreground mx-auto mt-2 max-w-sm">
            {tied
              ? "Two or more areas tie for you, so try both and see which one sticks."
              : area.body}
          </p>
        </div>
      </div>
    </div>
  );
};
