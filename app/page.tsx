import Link from "next/link";

import { Avatar, AvatarGroup } from "@/components/dithercn/avatar";
import { DitherButton } from "@/components/dithercn/dither-button";
import { DitherNumber } from "@/components/dithercn/dither-number";
import { Divider } from "@/components/dithercn/divider";
import { CipherTeaser } from "@/components/site/cipher-teaser";
import { EventTimeline } from "@/components/site/event-timeline";
import { FlagGrid } from "@/components/site/flag-grid";
import { JoinBand } from "@/components/site/join-band";
import { KeyholeHero } from "@/components/site/keyhole-hero";
import { Photo } from "@/components/site/photo";
import { ScrubText } from "@/components/site/scrub-text";
import { SectionTitle } from "@/components/site/section-title";
import { Wordmarks } from "@/components/site/wordmarks";
import { JsonLd } from "@/components/site/json-ld";
import { ADANI } from "@/lib/achievements";
import { clubData, pageMeta } from "@/lib/seo";
import { ACTIVITIES, SITE } from "@/lib/site";
import { TEAM } from "@/lib/team";

export const metadata = {
  ...pageMeta({
    description: SITE.description,
    image: "home.jpg",
    imageAlt: "The club crest with red dithered light behind it",
    path: "/",
    title: `${SITE.name}, ${SITE.place}`,
  }),
  title: { absolute: `${SITE.name} (${SITE.short}), ${SITE.place}` },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={clubData} />
      <KeyholeHero
        photo="https://ik.imagekit.io/cscitnu/hackverse-episode-1/28.jpg?tr=w-1600"
        photoAlt="A full C Auditorium during Hackverse Episode 1"
        caption={
          <p className="font-heading text-heading">
            300+ people filled C Auditorium for Hackverse Episode 1.
          </p>
        }
      >
        <h1 className="text-display">
          <span className="block">Cyber</span>{" "}
          <span className="block">Security</span>{" "}
          <span className="block">Club</span>{" "}
          <span className="mt-3 block text-[0.42em] leading-none">
            Nirma University
          </span>
        </h1>
        <p className="text-lead mt-[2.5svh] max-w-md">
          Learn how attacks work, then learn to stop them. Free to join, and
          beginners are welcome.
        </p>
        <div className="mt-[3.5svh] flex flex-wrap gap-3">
          <DitherButton asChild color="red" size="lg">
            <a href="/join">Join the club</a>
          </DitherButton>
          <DitherButton asChild size="lg" variant="outline">
            <Link href="/challenge">Crack today&apos;s cipher</Link>
          </DitherButton>
        </div>
      </KeyholeHero>

      <section className="shell py-28 md:py-44" aria-label="Our mission">
        <ScrubText className="font-heading max-w-6xl text-[clamp(2.25rem,5.2vw,5rem)] leading-[0.95]">
          We give students cybersecurity knowledge and practical skills, and
          prepare the next generation of professionals to face new threats.
        </ScrubText>
        <Link
          href="/team"
          className="group mt-14 inline-flex flex-wrap items-center gap-5"
        >
          <AvatarGroup max={8} size={48}>
            {TEAM.map(({ name }, i) => (
              <Avatar
                key={name}
                name={name}
                color={i % 2 ? "var(--foreground)" : "red"}
              />
            ))}
          </AvatarGroup>
          <span className="link-ink group-hover:text-signal">
            Meet the {TEAM.length} students who run it
          </span>
        </Link>
      </section>

      <section
        aria-labelledby="adani-title"
        className="dark relative bg-[#78070d] py-24 text-white md:py-36"
      >
        <div className="shell">
          <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[1.25fr_1fr] lg:items-start">
            <div>
              <SectionTitle id="adani-title">
                First runner-up at the Adani National Inter University CTF
              </SectionTitle>
              <p className="text-lead mt-6 max-w-2xl">{ADANI.summary}</p>
            </div>
            <div>
              <DitherNumber
                value={ADANI.prize}
                from={0}
                prefix="₹"
                locales="en-IN"
                trigger="in-view"
                color="#ffffff"
                accent="#ffb3a8"
                className="font-heading text-[clamp(4.5rem,9vw,8.5rem)] leading-none"
              />
              <p className="text-lead mt-2">cash prize, July 2026</p>
            </div>
          </div>
          <div className="mt-16 grid gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <Photo
              src={ADANI.photo}
              alt={ADANI.photoAlt}
              sizes="(min-width: 1024px) 50vw, 100vw"
              corners="#78070d"
            />
            <div>
              <FlagGrid
                solved={ADANI.solved}
                total={ADANI.challenges}
                color="#ffffff"
              />
              <p className="text-lead mt-6">
                The team solved {ADANI.solved} of {ADANI.challenges} challenges,
                each one worth a hidden flag.
              </p>
              <DitherButton
                asChild
                variant="outline"
                color="#ffffff"
                size="lg"
                className="mt-8"
              >
                <Link href="/achievements">See how they did it</Link>
              </DitherButton>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Events">
        <EventTimeline />
      </section>

      <section className="shell py-24 md:py-32" aria-labelledby="do-title">
        <SectionTitle id="do-title">What you can join in on</SectionTitle>
        <ul className="mt-12">
          {ACTIVITIES.map(({ title, body }) => (
            <li key={title}>
              <Divider decorative thickness={3} fade={0} strength={0.7} />
              <div className="grid gap-x-16 gap-y-2 py-8 md:grid-cols-[1fr_1.1fr] md:items-baseline md:py-10">
                <h3 className="text-heading">{title}</h3>
                <p className="text-lead text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Wordmarks />
      <CipherTeaser />
      <JoinBand />
    </>
  );
}
