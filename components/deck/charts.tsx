"use client";

import type { ReactNode } from "react";

import { BarChart } from "@/components/dithercn/bar-chart";
import { ProgressBar } from "@/components/dithercn/progress-bar";

const RED = "var(--dither-color-red)";
const GREY = "var(--stone)";

/** Charts are drawn at one size and zoomed with the slide. See deck.css. */
const Frame = ({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) => (
  <figure className="min-w-0">
    {title ? <figcaption className="chart-title">{title}</figcaption> : null}
    <div className="chart">{children}</div>
  </figure>
);

/**
 * Bars with their value in their name, because a PDF has nothing to hover
 * over. With `ours`, that bar is red and the rest are grey.
 */
export const Bars = ({
  title,
  data,
  before = "",
  after = "",
  height,
  highlight = "last",
  ours,
}: {
  title: string;
  data: readonly { name: string; value: number }[];
  before?: string;
  after?: string;
  height: number;
  highlight?: "last" | "max";
  ours?: number;
}) => {
  const rows = data.map(({ name, value }, i) => ({
    label: `${name ? `${name}: ` : ""}${before}${value.toLocaleString("en-IN")}${after}`,
    others: i === ours ? 0 : value,
    ours: i === ours ? value : 0,
    value,
  }));
  return (
    <Frame title={title}>
      {ours === undefined ? (
        <BarChart
          data={rows}
          x="label"
          series={[{ color: RED, label: title, value: "value" }]}
          highlight={highlight}
          height={height}
        />
      ) : (
        <BarChart
          data={rows}
          x="label"
          layout="stacked"
          fill="solid"
          highlight="none"
          legend={false}
          series={[
            { color: RED, label: "Us", value: "ours" },
            { color: GREY, label: "Others", value: "others" },
          ]}
          height={height}
        />
      )}
    </Frame>
  );
};

export const ShareBars = ({
  title,
  data,
}: {
  title: string;
  data: readonly { label: string; value: number }[];
}) => (
  <Frame title={title}>
    <div className="grid gap-5">
      {data.map(({ label, value }) => (
        <ProgressBar
          key={label}
          label={label}
          value={value}
          valueText={`${value}%`}
          color={RED}
          fill="gradient"
          size="lg"
        />
      ))}
    </div>
  </Frame>
);
