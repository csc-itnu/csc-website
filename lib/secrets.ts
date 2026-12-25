"use client";

import { useSyncExternalStore } from "react";

import { FLAG_IDS, FLAGS } from "@/lib/secret-flags";

export { FLAG_IDS };

const KEY = "csc-flags";
const CHANGED = "csc-flags";
export const OPEN_TERMINAL = "csc-terminal";

export const openTerminal = () =>
  window.dispatchEvent(new Event(OPEN_TERMINAL));

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};

export const foundFlags = () => {
  const saved = read().split(",");
  return FLAG_IDS.filter((id) => saved.includes(id));
};

/** Hand in a flag. Says whether it was right, and whether it was new. */
export const submitFlag = (value: string): "new" | "again" | "wrong" => {
  const id = FLAG_IDS.find((key) => FLAGS[key] === value.trim());
  if (!id) {
    return "wrong";
  }
  const found = foundFlags();
  if (found.includes(id)) {
    return "again";
  }
  try {
    localStorage.setItem(KEY, [...found, id].join(","));
  } catch {
    // Private browsing: the flag counts, but is not remembered.
  }
  window.dispatchEvent(new Event(CHANGED));
  return "new";
};

const subscribe = (onChange: () => void) => {
  window.addEventListener(CHANGED, onChange);
  return () => window.removeEventListener(CHANGED, onChange);
};
const isHooded = () => {
  const now = new Date();
  const fiveNine = now.getMonth() === 4 && now.getDate() === 9;
  return fiveNine || foundFlags().length === FLAG_IDS.length;
};

/** The padlock wears its hood once every flag is in, and on the ninth of May. */
export const useHood = () =>
  useSyncExternalStore(subscribe, isHooded, () => false);
