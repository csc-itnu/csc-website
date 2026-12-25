import { JoinBand } from "@/components/site/join-band";
import { PageHeader } from "@/components/site/page-header";
import { PassMaker } from "@/components/site/pass-maker";
import { TeamGrid } from "@/components/site/team-grid";
import { TEAM } from "@/lib/team";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  description:
    "Meet the 15 students who run the Cyber Security Club at Nirma University, Ahmedabad, and make your own member pass.",
  image: "team.png",
  imageAlt:
    "Dithered portraits of the fifteen team members, and an empty tile that says You, next?",
  path: "/team",
  title: "Team",
});

export default function TeamPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Team", "/team"]])} />
      <PageHeader title="The people with the keys">
        <p>
          {TEAM.length} students run the club. If you have a question about a
          talk, a CTF or joining, any of them can help.
        </p>
      </PageHeader>
      <section className="shell pb-16 md:pb-28" aria-label="Team members">
        <TeamGrid team={TEAM} />
      </section>
      <PassMaker />
      <JoinBand />
    </>
  );
}
