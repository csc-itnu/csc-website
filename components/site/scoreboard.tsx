"use client";

import { Gauge } from "@/components/dithercn/gauge";
import { LineChart } from "@/components/dithercn/line-chart";
import { ProgressBar } from "@/components/dithercn/progress-bar";
import { ADANI } from "@/lib/achievements";

const RANKS = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th"];
const board = ADANI.board.map((solved, i) => ({
  place: RANKS[i] ?? "",
  solved,
}));
const number = new Intl.NumberFormat("en-IN");

export const Scoreboard = () => (
  <div className="grid gap-4 lg:grid-cols-[1fr_1.8fr]">
    <div className="bg-card flex flex-col items-center justify-center gap-10 p-6 sm:p-8">
      <Gauge
        value={ADANI.solved}
        max={ADANI.challenges}
        label="Challenges solved"
        color="red"
        size={240}
      />
      <ProgressBar
        className="w-full"
        label="Points"
        value={ADANI.points}
        max={ADANI.maxPoints}
        valueText={`${number.format(ADANI.points)} of ${number.format(ADANI.maxPoints)}`}
        color="red"
        size="lg"
      />
    </div>
    <figure className="bg-card min-w-0 p-5 sm:p-8">
      <figcaption className="mb-6">
        <span className="font-heading block text-3xl leading-none">
          Three solves behind first place
        </span>
        <span className="text-muted-foreground mt-2 block">
          Challenges solved by each of the top nine teams. We came 2nd.
        </span>
      </figcaption>
      <LineChart
        data={board}
        x="place"
        series={[{ color: "red", label: "Solved", value: "solved" }]}
        curve="linear"
        markers="all"
        zero
        height={280}
      />
    </figure>
  </div>
);
