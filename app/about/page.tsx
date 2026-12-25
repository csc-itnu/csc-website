import { DitherCard } from "@/components/dithercn/dither-card";
import { DotMap } from "@/components/dithercn/dot-map";
import { FlowField } from "@/components/dithercn/flow-field";
import { Faq } from "@/components/site/faq";
import { PageHeader } from "@/components/site/page-header";
import { Photo } from "@/components/site/photo";
import { ScrubText } from "@/components/site/scrub-text";
import { SectionTitle } from "@/components/site/section-title";
import { TrackFinder } from "@/components/site/track-finder";
import { EVENTS } from "@/lib/events";
import { ACTIVITIES, SITE } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  description:
    "What the Cyber Security Club at Nirma University, Ahmedabad does, how to join for free, and which area of security to start with.",
  image: "about.png",
  imageAlt:
    "Red dithered waves beside the words For people who ask how it breaks",
  path: "/about",
  title: "About the club",
});

const PHOTOS = [EVENTS[1], EVENTS[0], EVENTS[2]];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["About", "/about"]])} />
      <PageHeader
        title="A club for people who ask how it breaks"
        band={<FlowField className="absolute inset-0" />}
      >
        <p>
          We are students at the {SITE.institute}. We learn security by doing
          it, together.
        </p>
      </PageHeader>

      <section className="shell py-24 md:py-36" aria-label="Mission and vision">
        <ScrubText className="font-heading max-w-6xl text-[clamp(2rem,4.4vw,4.25rem)] leading-[0.98]">
          Our mission is to give students cybersecurity knowledge and practical
          skills, and to prepare them for the threats that come next.
        </ScrubText>
        <p className="text-lead text-muted-foreground mt-12 max-w-2xl">
          We want to be a leading cybersecurity community: one that closes the
          gap between what is taught in class and what the industry needs, and
          makes the digital world safer by working together.
        </p>
      </section>

      <section className="shell" aria-labelledby="activities">
        <SectionTitle id="activities">How you will learn</SectionTitle>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {ACTIVITIES.map(({ title, body }, i) => {
            const event = PHOTOS[i];
            return (
              <DitherCard
                key={title}
                color="red"
                radius={4}
                rim={false}
                strength={0}
                className="bg-card border-0 p-0"
              >
                {event ? (
                  <Photo
                    src={event.image}
                    alt={event.imageAlt}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    corners="--card"
                  />
                ) : null}
                <div className="p-6">
                  <h3 className="text-3xl">{title}</h3>
                  <p className="text-muted-foreground mt-3">{body}</p>
                </div>
              </DitherCard>
            );
          })}
        </div>
      </section>

      <section className="shell py-28 md:py-40" aria-labelledby="finder">
        <SectionTitle id="finder">Find where to start</SectionTitle>
        <p className="text-lead text-muted-foreground mt-5 mb-14 max-w-xl">
          CTF challenges fall into four main areas. Say how much each of these
          sounds like fun to you.
        </p>
        <TrackFinder />
      </section>

      <section
        className="bg-card relative overflow-hidden py-24 md:py-32"
        aria-labelledby="where"
      >
        <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionTitle id="where">Where we are</SectionTitle>
            <p className="text-lead text-muted-foreground mt-5 max-w-md">
              On the Nirma University campus in Ahmedabad, Gujarat. Our big
              nights fill C Auditorium.
            </p>
          </div>
          <DotMap
            title="Map of South Asia with Nirma University marked"
            bounds={{ east: 98, north: 37, south: 5, west: 62 }}
            markers={[{ at: SITE.campus, label: "Nirma University" }]}
            columns={90}
            color="var(--input)"
            accent="var(--signal)"
          />
        </div>
      </section>

      <section
        className="shell grid gap-x-16 gap-y-10 py-24 md:py-36 lg:grid-cols-[1fr_1.4fr]"
        aria-labelledby="faq"
      >
        <SectionTitle id="faq">Before you ask</SectionTitle>
        <Faq />
      </section>
    </>
  );
}
