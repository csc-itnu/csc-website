import Link from "next/link";

import { DitherButton } from "@/components/dithercn/dither-button";
import { EmptyState } from "@/components/dithercn/empty-state";
import { Waves } from "@/components/dithercn/waves";
import { EventCharts } from "@/components/site/event-charts";
import { PageHeader } from "@/components/site/page-header";
import { Photo } from "@/components/site/photo";
import { SectionTitle } from "@/components/site/section-title";
import { formatDate, NEWEST_FIRST } from "@/lib/events";
import { CONTACTS } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  description:
    "Hackverse, expert lectures and hands-on workshops by the Cyber Security Club at Nirma University, with photos and turnout.",
  image: "events.jpg",
  imageAlt:
    "A Hackverse session at Nirma University, its edge breaking into red dots",
  path: "/events",
  title: "Events: Hackverse, workshops and lectures",
});

const instagram = CONTACTS[2].href;

export default function EventsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Events", "/events"]])} />
      <PageHeader
        title="Live hacks, talks and workshops"
        band={
          <Waves
            className="absolute inset-0"
            palette={["--dither-paper", "--door-rays", "--dither-ink"]}
          />
        }
      >
        <p>Every event is free and open to all students, whatever you study.</p>
      </PageHeader>

      <section className="shell pt-16 md:pt-24" aria-labelledby="past">
        <SectionTitle id="past">Our events</SectionTitle>
        <ul className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2">
          <li>
            <EmptyState
              illustration="planet"
              color="red"
              titleAs="h2"
              title={
                <span className="font-heading text-4xl leading-none font-normal">
                  The next event is being planned
                </span>
              }
              description="We announce dates on Instagram first."
              action={
                <DitherButton asChild color="red" size="lg">
                  <a href={instagram} target="_blank" rel="noopener noreferrer">
                    Follow us on Instagram
                  </a>
                </DitherButton>
              }
              className="bg-card h-full border-0"
            />
          </li>
          {NEWEST_FIRST.map((event) => (
            <li key={event.slug} className="group relative">
              <Photo
                src={event.image}
                alt={event.imageAlt}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <p className="text-signal mt-5">{formatDate(event.date)}</p>
              <h3 className="mt-1 text-3xl lg:text-4xl">
                <Link
                  href={`/events/${event.slug}`}
                  className="decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"
                >
                  {event.title}
                </Link>
              </h3>
              <p className="text-muted-foreground mt-3 max-w-prose">
                {event.summary}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell py-28 md:py-40" aria-labelledby="numbers">
        <SectionTitle id="numbers" className="text-title mb-12">
          Our first year in numbers
        </SectionTitle>
        <EventCharts />
      </section>
    </>
  );
}
