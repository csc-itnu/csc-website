"use client";

import { cn } from "@/lib/utils";

export const INKS = [
  { ink: "#d10e16", name: "Red on black", paper: "#111112" },
  { ink: "#ececee", name: "White on black", paper: "#111112" },
  { ink: "#111112", name: "Black on red", paper: "#c80c14" },
  { ink: "#a3070f", name: "Red on white", paper: "#efeff0" },
  { ink: "#bcd6f2", name: "Blue on navy", paper: "#14203c" },
] as const;
export type Ink = (typeof INKS)[number];

export const InkPicker = ({
  value,
  onChange,
  name,
}: {
  value: Ink;
  onChange: (ink: Ink) => void;
  name: string;
}) => (
  <fieldset>
    <legend className="mb-3">Colours: {value.name}</legend>
    <div className="flex flex-wrap gap-2">
      {INKS.map((option) => (
        <label
          key={option.name}
          className={cn(
            "has-focus-visible:outline-ring relative grid size-11 cursor-pointer grid-cols-2 overflow-hidden rounded-sm has-focus-visible:outline-3 has-focus-visible:outline-offset-3",
            value === option
              ? "ring-foreground ring-offset-background ring-2 ring-offset-2"
              : "ring-border ring-1",
          )}
        >
          <input
            type="radio"
            name={name}
            className="absolute inset-0 cursor-pointer opacity-0"
            checked={value === option}
            onChange={() => onChange(option)}
            aria-label={option.name}
          />
          <span style={{ background: option.paper }} />
          <span style={{ background: option.ink }} />
        </label>
      ))}
    </div>
  </fieldset>
);
