"use client";

import { useEffect, useState } from "react";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

import { OPEN_TERMINAL } from "@/lib/secrets";

const Terminal = dynamic(
  () => import("@/components/site/terminal").then((m) => m.Terminal),
  { ssr: false },
);

const Companion = dynamic(
  () => import("@/components/site/companion").then((m) => m.Companion),
  { ssr: false },
);

const WORDS = ["fsociety", "hellofriend"];
const LONGEST = Math.max(...WORDS.map((word) => word.length));

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    target.matches("input, textarea, select, [role=slider]"));

/** Listens for the ways in. The terminal itself loads only when one is used. */
export const EasterEggs = () => {
  const [open, setOpen] = useState(false);
  // The pitch deck is for reading, so nobody walks over it.
  const reading = usePathname() === "/deck";
  // The companion arrives once the page itself is done.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    let typed = "";
    const onKey = (event: KeyboardEvent) => {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        isTyping(event.target)
      ) {
        return;
      }
      if (event.key === "`") {
        event.preventDefault();
        setOpen(true);
        return;
      }
      if (!/^[a-z]$/i.test(event.key)) {
        return;
      }
      typed = (typed + event.key.toLowerCase()).slice(-LONGEST);
      if (WORDS.some((word) => typed.endsWith(word))) {
        typed = "";
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);

    // Leave the tab and it misses you.
    let title = "";
    const onLeave = () => {
      if (document.hidden) {
        ({ title } = document);
        document.title = "Hello? Friend?";
      } else if (title) {
        document.title = title;
      }
    };

    // oxlint-disable-next-line no-console
    console.log(
      "%cHello, friend.",
      "font:700 28px monospace;color:#ff3636",
      "\nYou opened the console, so you will fit right in. Now type fsociety on the page.",
    );
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_TERMINAL, onOpen);
    document.addEventListener("visibilitychange", onLeave);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_TERMINAL, onOpen);
      document.removeEventListener("visibilitychange", onLeave);
    };
  }, []);
  return (
    <>
      {settled && !reading ? <Companion /> : null}
      {open ? <Terminal onClose={() => setOpen(false)} /> : null}
    </>
  );
};
