"use client";

import { useState } from "react";

import { MenuIcon, XIcon } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { DitherButton } from "@/components/dithercn/dither-button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { fillStyle } from "@/lib/dither";
import { NAV, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const isCurrent = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

export const Header = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30">
      {/* No bar: the page fades out softly before it reaches the links. */}
      <div
        aria-hidden="true"
        className="header-fade pointer-events-none absolute inset-x-0 top-0 -z-10 h-28"
      />
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/crest.png"
            alt=""
            width={48}
            height={48}
            className="dark:[filter:drop-shadow(0_0_1px_#e4edf8)] size-12"
            preload
          />
          <span className="font-heading truncate text-2xl leading-none">
            {SITE.name}
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map(({ href, label }) => {
            const current = isCurrent(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "hover:text-signal relative px-2.5 py-2 transition-colors",
                  current && "text-signal",
                )}
              >
                {label}
                {current ? (
                  <motion.span
                    layoutId="nav-mark"
                    aria-hidden="true"
                    className="absolute inset-x-2.5 bottom-0 h-1.5"
                    style={fillStyle("gradient", {
                      cell: 2,
                      color: "red",
                      edge: "bottom",
                      length: 5,
                    })}
                    transition={{ bounce: 0.15, duration: 0.4, type: "spring" }}
                  />
                ) : null}
              </Link>
            );
          })}
          <DitherButton asChild color="red" className="ml-3">
            <a href="/join">Join the club</a>
          </DitherButton>
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="-mr-2 grid size-11 place-items-center lg:hidden"
            aria-label="Open menu"
          >
            <MenuIcon aria-hidden="true" />
          </SheetTrigger>
          <SheetContent
            side="right"
            showCloseButton={false}
            className="bg-background w-full! max-w-none! gap-0 border-0 p-0"
          >
            <div className="shell flex h-18 items-center justify-between">
              <SheetTitle className="font-heading text-2xl">Menu</SheetTitle>
              <SheetClose
                className="-mr-2 grid size-11 place-items-center"
                aria-label="Close menu"
              >
                <XIcon aria-hidden="true" />
              </SheetClose>
            </div>
            <nav aria-label="Mobile" className="shell flex flex-col pt-4">
              {[{ href: "/", label: "Home" }, ...NAV].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === href ? "page" : undefined}
                  className="font-heading aria-[current=page]:text-signal py-2 text-5xl leading-none"
                >
                  {label}
                </Link>
              ))}
              <DitherButton asChild color="red" size="lg" className="mt-8">
                <a href="/join">Join the club</a>
              </DitherButton>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
