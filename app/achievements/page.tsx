import { DitherNumber } from "@/components/dithercn/dither-number";
import { Silk } from "@/components/dithercn/silk";
import { JoinBand } from "@/components/site/join-band";
import { PageHeader } from "@/components/site/page-header";
import { PhotoLens } from "@/components/site/photo-lens";
import { Scoreboard } from "@/components/site/scoreboard";
import { SectionTitle } from "@/components/site/section-title";
import { ADANI, AREAS } from "@/lib/achievements";
import { formatDate } from "@/lib/events";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  description: `${ADANI.result} at the ${ADANI.title}, with a prize of ₹3,00,000. Won by students of Nirma University.`,
  image: "achievements.jpg",
  imageAlt: "The Nirma University team on stage with the trophy and cheque",
  path: "/achievements",
  title: "Adani CTF first runner-up",
});

export default function AchievementsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Achievements", "/achievements"]])} />
      <PageHeader
        title="Second in the country"
        band={<Silk className="absolute inset-0" />}
      >
        <p>
          {ADANI.result} at the {ADANI.title}, {formatDate(ADANI.date)}.
        </p>
      </PageHeader>

      <section
        className="shell grid gap-x-16 gap-y-10 py-24 md:py-32 lg:grid-cols-[1.3fr_1fr] lg:items-baseline-last"
        aria-label="The result"
      >
        <div>
          <DitherNumber
            value={ADANI.prize}
            from={0}
            prefix="₹"
            locales="en-IN"
            trigger="in-view"
            accent="red"
            className="font-heading text-[clamp(4.5rem,13vw,12rem)] leading-[0.85]"
          />
          <p className="text-lead text-muted-foreground mt-3">
            Cash prize for the Nirma University team
          </p>
        </div>
        <p className="text-lead">
          {ADANI.summary} {ADANI.host}.
        </p>
      </section>

      <section className="shell" aria-label="The prize photo">
        <PhotoLens />
      </section>

      <section className="shell py-24 md:py-36" aria-labelledby="score">
        <SectionTitle id="score" className="text-title mb-12">
          How close it was
        </SectionTitle>
        <Scoreboard />
      </section>

      <section className="shell pb-24 md:pb-36" aria-labelledby="areas">
        <SectionTitle id="areas">What they had to know</SectionTitle>
        <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {AREAS.map(({ key, title, body }) => (
            <div key={key}>
              <dt className="font-heading text-heading">{title}</dt>
              <dd className="text-lead text-muted-foreground mt-2 max-w-md">
                {body}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <JoinBand />
    </>
  );
}
