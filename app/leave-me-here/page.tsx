import type { Metadata } from "next";

import { PadlockArt } from "@/components/site/padlock";
import { FLAGS } from "@/lib/secret-flags";

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: "Leave me here",
};

export default function LeaveMeHerePage() {
  return (
    <section className="shell flex flex-col items-center gap-8 py-16 text-center md:py-24">
      <PadlockArt hood className="w-32 sm:w-40" />
      <h1 className="text-title max-w-3xl">You read robots.txt</h1>
      <p className="text-lead max-w-lg">
        Good habit. It lists the places a site would rather you didn&apos;t
        look, so it is the first file many testers open.
      </p>
      <p className="bg-card text-lead max-w-full px-6 py-4 break-words select-all">
        {FLAGS.robots}
      </p>
      <p className="text-muted-foreground max-w-lg">
        Press the ` key to hand it in. On a phone, keep tapping the padlock in
        the footer until it gives up.
      </p>
    </section>
  );
}
