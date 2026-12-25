"use client";

import { AreaChart } from "@/components/dithercn/area-chart";
import { BarChart } from "@/components/dithercn/bar-chart";
import { DonutChart } from "@/components/dithercn/donut-chart";
import { Heatmap } from "@/components/dithercn/heatmap";
import { StatCard } from "@/components/dithercn/stat-card";
import { EVENTS, TOTAL_TURNOUT } from "@/lib/events";

const day = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});
const running = EVENTS.map((event, i) => ({
  day: day.format(new Date(event.date)),
  total: EVENTS.slice(0, i + 1).reduce((sum, { turnout }) => sum + turnout, 0),
}));

const venues = [...new Set(EVENTS.map(({ venue }) => venue))]
  .map((venue) => ({
    label: venue,
    value: EVENTS.filter((event) => event.venue === venue).reduce(
      (sum, { turnout }) => sum + turnout,
      0,
    ),
  }))
  .toSorted((a, b) => b.value - a.value);
const VENUE_LOOK = [
  { color: "red", fill: "solid" },
  { color: "var(--foreground)", fill: "dotted" },
  { color: "grey", fill: "hatched" },
] as const;

const Panel = ({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <figure className={`bg-card min-w-0 p-5 sm:p-7 ${className}`}>
    <figcaption className="font-heading mb-6 text-2xl leading-none">
      {title}
    </figcaption>
    {children}
  </figure>
);

export const EventCharts = () => (
  <div className="grid gap-4 lg:grid-cols-6">
    <div className="lg:col-span-6">
      <StatCard
        label="Seats filled in 2025"
        value={`${TOTAL_TURNOUT}+`}
        trend={running.map(({ total }) => total)}
        color="red"
        className="bg-card border-0"
      />
    </div>
    <Panel title="People at each event" className="lg:col-span-4">
      <BarChart
        data={EVENTS}
        x="short"
        series={[{ color: "red", label: "People", value: "turnout" }]}
        highlight="max"
        height={280}
      />
    </Panel>
    <Panel title="Where they came" className="lg:col-span-2">
      <DonutChart
        label="People by venue"
        data={venues.map((venue, i) => ({ ...venue, ...VENUE_LOOK[i % 3] }))}
        size={200}
        unit=" people"
      />
    </Panel>
    <Panel title="Adding up over the year" className="lg:col-span-6">
      <AreaChart
        data={running}
        x="day"
        series={[{ color: "red", label: "People so far", value: "total" }]}
        curve="linear"
        height={240}
      />
    </Panel>
    <Panel title="Our 2025, day by day" className="lg:col-span-6">
      <Heatmap
        data={[
          ...EVENTS.map(({ date, turnout }) => ({ date, value: turnout })),
          { date: "2025-12-31", value: 0 },
        ]}
        weeks={53}
        color="red"
        unit={{ one: "person", other: "people" }}
      />
    </Panel>
  </div>
);
