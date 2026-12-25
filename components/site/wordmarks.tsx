"use client";

import { LogoMarquee } from "@/components/dithercn/logo-marquee";
import { usePrefersReducedMotion } from "@/lib/dither";

const LOGOS = [
  {
    alt: "Hackverse",
    href: "/events/hackverse-episode-1",
    ratio: 4.748,
    src: "/wordmarks/hackverse.svg",
  },
  {
    alt: "Adani CTF",
    href: "/achievements",
    ratio: 4.197,
    src: "/wordmarks/adani-ctf.svg",
  },
  {
    alt: "The Journey Begins",
    href: "/events/hackverse-episode-1",
    ratio: 8.67,
    src: "/wordmarks/the-journey-begins.svg",
  },
  {
    alt: "CSGC 2.0",
    href: "/events/csgc-2.0-briefing",
    ratio: 3.716,
    src: "/wordmarks/csgc.svg",
  },
  {
    alt: "Access Granted",
    href: "/events/hackverse-episode-2",
    ratio: 7.087,
    src: "/wordmarks/access-granted.svg",
  },
  {
    alt: "Cyber Awareness",
    href: "/events/cyber-awareness-session",
    ratio: 7.844,
    src: "/wordmarks/cyber-awareness.svg",
  },
  {
    alt: "Careers in Cybersecurity",
    href: "/events/expert-lecture-careers",
    ratio: 11.284,
    src: "/wordmarks/careers.svg",
  },
] as const;

export const Wordmarks = () => {
  // Standing still, the row wraps, so each name has to fit a phone.
  const still = usePrefersReducedMotion();
  return (
    <LogoMarquee
      logos={LOGOS}
      label="Events we have run and competed in"
      logoHeight={still ? 28 : 56}
      gap={still ? 40 : 88}
      cell={2}
      fade="dither"
      speed={40}
    />
  );
};
