import { ADANI } from "@/lib/achievements";
import { DECK_LINK, DECK_PDF } from "@/lib/deck";
import { EVENTS, formatDate } from "@/lib/events";
import { absolute } from "@/lib/seo";
import { CONTACTS, FAQ, JOIN_URL, SITE } from "@/lib/site";

/** The club in plain text, for assistants that look for this file. */
export const GET = () =>
  new Response(
    [
      `# ${SITE.name}, ${SITE.place}`,
      `> ${SITE.description}`,
      `Also called CSC or CSC ITNU. Based at the ${SITE.institute}, Ahmedabad, India.`,
      "## Pages",
      [
        `- [About](${absolute("/about")}): what the club does`,
        `- [Events](${absolute("/events")}): past events with photos`,
        `- [Achievements](${absolute("/achievements")}): ${ADANI.result} at the ${ADANI.title}`,
        `- [Team](${absolute("/team")}): the students who run the club`,
        `- [Daily challenge](${absolute("/challenge")}): a new cipher every day and a phishing quiz`,
        `- [Pitch deck](${absolute(DECK_LINK.href)}): for partners who want to work with the club. As a PDF: ${absolute(DECK_PDF)}`,
        `- [Join](${JOIN_URL}): the membership form`,
      ].join("\n"),
      "## Events",
      EVENTS.toReversed()
        .map(
          (event) =>
            `- [${event.title}](${absolute(`/events/${event.slug}`)}), ${formatDate(event.date)}: ${event.summary}`,
        )
        .join("\n"),
      "## Questions",
      FAQ.map(({ question, answer }) => `### ${question}\n\n${answer}`).join(
        "\n\n",
      ),
      "## Contact",
      CONTACTS.map(({ title, href }) => `- ${title}: ${href}`).join("\n"),
    ].join("\n\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
