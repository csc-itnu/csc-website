import Link from "next/link";

import { DitherGradient } from "@/components/dithercn/dither-gradient";
import { DitherText } from "@/components/dithercn/dither-text";
import { ContactIcon } from "@/components/site/contact-icon";
import { PacingPadlock } from "@/components/site/padlock";
import { Preferences } from "@/components/site/preferences";
import { DECK_LINK } from "@/lib/deck";
import { CONTACTS, NAV, SITE } from "@/lib/site";

export const Footer = () => (
  <footer className="relative isolate mt-auto overflow-hidden pt-20">
    <DitherGradient
      className="absolute inset-0 -z-10"
      angle={180}
      from={0}
      to={0.4}
      palette={["--dither-paper", "--dither-ink"]}
    />
    <div className="shell">
      <PacingPadlock />
      <div className="bg-background grid gap-12 p-6 sm:p-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="font-heading text-3xl leading-none">{SITE.name}</p>
          <p className="text-muted-foreground mt-3">
            We give students cybersecurity knowledge through hands-on workshops,
            competitions and real-world training.
          </p>
          <div className="mt-8">
            <Preferences />
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2">
            {[...NAV, DECK_LINK].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="hover:text-signal">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <ul className="-m-2 flex flex-wrap">
            {CONTACTS.map(({ title, href, contact, icon }) => (
              <li key={title}>
                <a
                  href={href}
                  aria-label={`${title}: ${contact}`}
                  title={contact}
                  className="group block p-2"
                >
                  <ContactIcon icon={icon} />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-6">
            {SITE.institute}, Ahmedabad
          </p>
        </div>
      </div>
      <DitherText
        as="p"
        className="font-heading mt-16 pb-6 text-center text-[clamp(2rem,9vw,9rem)] leading-[0.9] whitespace-nowrap"
        color="var(--foreground)"
        from={0.75}
        to={1}
        speed={0.4}
      >
        {SITE.motto}
      </DitherText>
    </div>
  </footer>
);
