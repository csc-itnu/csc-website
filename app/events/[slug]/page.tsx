import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DissolveText } from "@/components/dithercn/dissolve-text";
import { Sparkline } from "@/components/dithercn/sparkline";
import { DitherHalo } from "@/components/site/dither-halo";
import { EventBackdrop } from "@/components/site/event-backdrop";
import { EventGallery } from "@/components/site/event-gallery";
import { Photo } from "@/components/site/photo";
import { SectionTitle } from "@/components/site/section-title";
import { EVENTS, formatDate } from "@/lib/events";

// Every event is known at build time, so the page is already static.
import { JsonLd } from "@/components/site/json-ld";
import {
  breadcrumbs,
  eventData,
  eventDescription,
  eventImage,
  pageMeta,
} from "@/lib/seo";

export const instant = false;

export const generateStaticParams = () => EVENTS.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: PageProps<"/events/[slug]">): Promise<Metadata> => {
  const { slug } = await params;
  const event = EVENTS.find((item) => item.slug === slug);
  return event
    ? pageMeta({
        description: eventDescription(event),
        image: eventImage(event.slug),
        imageAlt: event.imageAlt,
        path: `/events/${event.slug}`,
        title: event.title,
        type: "article",
      })
    : {};
};

export default async function EventPage({
  params,
}: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const index = EVENTS.findIndex((item) => item.slug === slug);
  const event = EVENTS[index];
  if (!event) {
    notFound();
  }
  const other = EVENTS[index + 1] ?? EVENTS[index - 1];
  const facts = [
    ["When", formatDate(event.date)],
    ["Time", event.time],
    ["Where", event.venue],
  ] as const;
  return (
    <article>
      <JsonLd data={eventData(event)} />
      <JsonLd
        data={breadcrumbs([
          ["Events", "/events"],
          [event.title, `/events/${event.slug}`],
        ])}
      />
      <div className="relative isolate -mt-18 flex min-h-[64svh] items-end overflow-hidden pt-36 pb-10">
        <div className="absolute inset-0 -z-10">
          <EventBackdrop slug={event.slug} />
        </div>
        <div className="shell">
          <DitherHalo className="max-w-4xl">
            <DissolveText
              as="h1"
              trigger="mount"
              accent="red"
              stagger={14}
              className="text-title"
            >
              {event.title}
            </DissolveText>
          </DitherHalo>
        </div>
      </div>

      <div className="shell grid gap-x-16 gap-y-12 py-16 md:py-24 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-[clamp(1.25rem,2vw,1.75rem)] leading-snug">
            {event.summary}
          </p>
          {event.covered ? (
            <ul className="font-heading mt-10 space-y-2 text-4xl leading-none">
              {event.covered.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          ) : null}
        </div>
        <dl className="bg-card h-fit space-y-5 p-6 sm:p-8">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-lg">{value}</dd>
            </div>
          ))}
          <div>
            <dt className="text-muted-foreground">Turnout</dt>
            <dd className="mt-1 flex items-end gap-5">
              <span className="font-heading text-6xl leading-none">
                {event.turnout}+
              </span>
              <Sparkline
                data={EVENTS.slice(0, index + 1).map(({ turnout }) => turnout)}
                label={`Turnout for the club's events up to this one, ending at ${event.turnout}`}
                domain={[0, 300]}
                color="red"
                area
                dot
                height={44}
                className="min-w-0 flex-1"
              />
            </dd>
          </div>
        </dl>
      </div>

      <section className="shell" aria-labelledby="photos">
        <SectionTitle id="photos" className="text-title mb-10">
          Photos
        </SectionTitle>
        {event.gallery ? (
          <EventGallery photos={event.gallery} title={event.title} />
        ) : (
          <Photo
            src={event.image}
            alt={event.imageAlt}
            sizes="(min-width: 1344px) 1248px, 100vw"
          />
        )}
      </section>

      {other ? (
        <nav aria-label="More events" className="shell py-24 md:py-32">
          <Link
            href={`/events/${other.slug}`}
            className="group grid items-center gap-8 md:grid-cols-[1fr_1.4fr]"
          >
            <Photo
              src={other.image}
              alt=""
              sizes="(min-width: 768px) 40vw, 100vw"
            />
            <span>
              <span className="text-muted-foreground">
                {index + 1 < EVENTS.length
                  ? "What came next"
                  : "What came before"}
              </span>
              <span className="font-heading text-heading group-hover:text-signal mt-2 block transition-colors">
                {other.title}
              </span>
            </span>
          </Link>
          <Link href="/events" className="link-ink mt-12 inline-block py-2">
            All events
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
