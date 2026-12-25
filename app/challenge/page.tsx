import { Voronoi } from "@/components/dithercn/voronoi";
import { CipherGame } from "@/components/site/cipher-game";
import { DitherHalo } from "@/components/site/dither-halo";
import { PageHeader } from "@/components/site/page-header";
import { PhishGame } from "@/components/site/phish-game";
import { SectionTitle } from "@/components/site/section-title";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  description:
    "Crack a new Caesar cipher every day, then see if you can tell a phish from the real thing. Free, and no sign-up.",
  image: "challenge.png",
  imageAlt: "A red pixel padlock with eyes, beside the words Can you open it?",
  path: "/challenge",
  title: "Daily cipher challenge and phishing quiz",
});

export default function ChallengePage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Challenge", "/challenge"]])} />
      <PageHeader title="Crack today's cipher">
        <p>
          Someone moved every letter along the alphabet. Find out how far, and
          the padlock opens.
        </p>
      </PageHeader>
      <section className="shell pt-6 pb-24" aria-label="Today's cipher">
        <CipherGame />
      </section>
      <section
        className="shell grid gap-x-16 gap-y-10 pb-24 md:pb-40 lg:grid-cols-[1fr_1.4fr]"
        aria-labelledby="phish"
      >
        <div>
          <SectionTitle id="phish">Phish or real?</SectionTitle>
          <p className="text-lead text-muted-foreground mt-5 max-w-md">
            Eight messages. Swipe left if you would delete it, right if you
            would trust it.
          </p>
        </div>
        <PhishGame />
      </section>
      <section className="relative isolate overflow-hidden py-28 md:py-40">
        <Voronoi
          className="absolute inset-0 -z-10"
          colors={["--dither-ink"]}
          fade={0.4}
        />
        <div className="shell">
          <DitherHalo className="max-w-3xl" spread={110}>
            <SectionTitle className="text-heading">
              Why this lock is so weak
            </SectionTitle>
            <div className="text-lead mt-5 space-y-4">
              <p>
                This is a Caesar cipher, named after Julius Caesar, who is said
                to have moved his letters by three.
              </p>
              <p>
                There are only 25 keys worth trying, so you can break it by hand
                in a minute. A modern AES key has at least 2 to the power of 128
                possibilities, which no computer can work through.
              </p>
            </div>
          </DitherHalo>
        </div>
      </section>
    </>
  );
}
