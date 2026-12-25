"use client";

import Image from "next/image";

import { DitheredLogo } from "@/components/dithercn/dithered-logo";
import { cn } from "@/lib/utils";

/**
 * A brand mark in one dithered ink. Its real colours come in when the nearest
 * `group` is hovered or focused.
 */
export const ContactIcon = ({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) => (
  <span
    aria-hidden="true"
    className={cn("relative block size-12 sm:size-14", className)}
  >
    <DitheredLogo
      src={icon}
      alt=""
      color="var(--foreground)"
      cell={2}
      ratio={1}
      floor={0.45}
      className="h-full transition-opacity duration-200 group-hover:opacity-0 group-focus-visible:opacity-0"
    />
    <Image
      src={icon}
      alt=""
      fill
      unoptimized
      className="opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
    />
  </span>
);
