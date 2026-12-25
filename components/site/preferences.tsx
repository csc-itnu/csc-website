"use client";

import { useSyncExternalStore } from "react";

import { useTheme } from "next-themes";

import { DitherSwitch } from "@/components/dithercn/dither-switch";
import { setCompanion, useCompanion } from "@/lib/companion";
import { MOTION_EVENT } from "@/lib/dither/motion";

const STORAGE_KEY = "csc-motion";

const subscribe = (onChange: () => void) => {
  window.addEventListener(MOTION_EVENT, onChange);
  return () => window.removeEventListener(MOTION_EVENT, onChange);
};
const noop = () => () => {};

const setMotion = (on: boolean) => {
  document.documentElement.dataset.motion = on ? "on" : "off";
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {
    // Private browsing: the choice lasts for this page only.
  }
  window.dispatchEvent(new Event(MOTION_EVENT));
};

/** Dark mode and motion, as two labelled switches. */
export const Preferences = () => {
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  const motion = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.motion !== "off",
    () => true,
  );
  const companion = useCompanion();
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-4">
      <label htmlFor="pref-dark" className="flex items-center gap-3">
        <DitherSwitch
          id="pref-dark"
          checked={mounted && resolvedTheme === "dark"}
          onCheckedChange={(on) => setTheme(on ? "dark" : "light")}
        />
        Dark mode
      </label>
      <label htmlFor="pref-motion" className="flex items-center gap-3">
        <DitherSwitch
          id="pref-motion"
          checked={motion}
          onCheckedChange={setMotion}
        />
        Animations
      </label>
      <label htmlFor="pref-companion" className="flex items-center gap-3">
        <DitherSwitch
          id="pref-companion"
          checked={companion}
          onCheckedChange={setCompanion}
        />
        Companion
      </label>
    </div>
  );
};
