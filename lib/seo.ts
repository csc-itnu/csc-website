import type { Metadata } from "next";

import { formatDate } from "@/lib/events";
import type { ClubEvent } from "@/lib/events";
import { CONTACTS, SITE } from "@/lib/site";

export const absolute = (path: string) => new URL(path, SITE.url).href;

interface Page {
  title: string;
  description: string;
  path: string;
  /** File in public/og, drawn by scripts/social-images.mjs. */
  image: string;
  imageAlt: string;
  type?: "article" | "website";
}

/** Everything a search engine or a chat app needs to show a page well. */
export const pageMeta = ({
  title,
  description,
  path,
  image,
  imageAlt,
  type = "website",
}: Page): Metadata => ({
  alternates: { canonical: path },
  description,
  openGraph: {
    description,
    images: [{ alt: imageAlt, height: 630, url: `/og/${image}`, width: 1200 }],
    locale: "en_IN",
    siteName: `${SITE.name}, ${SITE.place}`,
    title,
    type,
    url: path,
  },
  title,
  twitter: {
    card: "summary_large_image",
    description,
    images: [{ alt: imageAlt, url: `/og/${image}` }],
    title,
  },
});

const ORGANISER = { "@id": `${SITE.url}/#club` };

const PLACE = {
  "@type": "CollegeOrUniversity",
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
  },
  name: SITE.place,
  url: "https://nirmauni.ac.in",
};

export const clubData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": ORGANISER["@id"],
      "@type": "Organization",
      address: PLACE.address,
      alternateName: ["CSC", "CSC Nirma University", "CSC ITNU"],
      description: SITE.description,
      email: SITE.email,
      logo: absolute("/icons/app-512.png"),
      name: `${SITE.name}, ${SITE.place}`,
      parentOrganization: PLACE,
      sameAs: CONTACTS.filter(({ title }) =>
        ["Instagram", "LinkedIn"].includes(title),
      ).map(({ href }) => href),
      url: SITE.url,
    },
    {
      "@id": `${SITE.url}/#website`,
      "@type": "WebSite",
      alternateName: ["CSC Nirma University", "CSC ITNU"],
      inLanguage: "en-IN",
      name: `${SITE.name}, ${SITE.place}`,
      publisher: ORGANISER,
      url: `${SITE.url}/`,
    },
  ],
};

export const breadcrumbs = (trail: readonly (readonly [string, string])[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as const, ...trail].map(
    ([name, path], index) => ({
      "@type": "ListItem",
      item: absolute(path),
      name,
      position: index + 1,
    }),
  ),
});

/** "12:30 PM" on "2025-10-08" becomes "2025-10-08T12:30:00+05:30". */
const at = (date: string, time: string) => {
  const [, hour = "0", minute = "00", half] =
    /(\d+):(\d+) (AM|PM)/.exec(time) ?? [];
  const hours = (Number(hour) % 12) + (half === "PM" ? 12 : 0);
  return `${date}T${String(hours).padStart(2, "0")}:${minute}:00+05:30`;
};

export const eventImage = (slug: string) =>
  `event-${slug.replaceAll(".", "-")}.jpg`;

export const eventData = (event: ClubEvent) => {
  const [start = "", end = ""] = event.time.split(" to ");
  return {
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    description: event.summary,
    endDate: at(event.date, end),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [absolute(event.image), absolute(`/og/${eventImage(event.slug)}`)],
    isAccessibleForFree: true,
    location: {
      "@type": "Place",
      address: PLACE.address,
      name: `${event.venue}, ${SITE.institute}`,
    },
    name: event.title,
    organizer: {
      "@type": "Organization",
      ...ORGANISER,
      name: SITE.name,
      url: SITE.url,
    },
    startDate: at(event.date, start),
    url: absolute(`/events/${event.slug}`),
  };
};

/** Search results cut long descriptions, so lead with the facts. */
export const eventDescription = (event: ClubEvent) => {
  const lead = `${formatDate(event.date)} at ${SITE.place}. ${event.summary}`;
  return lead.length <= 160
    ? lead
    : `${lead.slice(0, lead.lastIndexOf(" ", 157))}…`;
};
