"use client";

import { useSyncExternalStore } from "react";

const KEY = "csc-companion";
const CHANGED = "csc-companion";
export const SAY = "csc-say";

export interface Remark {
  text: string;
  happy?: boolean;
}

/** Give the companion something to say, from anywhere. */
export const tell = (remark: Remark) =>
  window.dispatchEvent(new CustomEvent<Remark>(SAY, { detail: remark }));

const isOn = () => {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
};
export const setCompanion = (on: boolean) => {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Private browsing: it comes back on the next visit.
  }
  window.dispatchEvent(new Event(CHANGED));
};
const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
};
export const useCompanion = () =>
  useSyncExternalStore(subscribe, isOn, () => true);
