"use client";

import { useSyncExternalStore } from "react";

import { dayKey } from "@/lib/cipher";

const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(timer);
};

/** Today in India as "YYYY-MM-DD", or null while rendering on the server. */
export const useToday = () =>
  useSyncExternalStore(
    subscribe,
    () => dayKey(Date.now()),
    () => null,
  );
