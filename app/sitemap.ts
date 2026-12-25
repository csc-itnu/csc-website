import type { MetadataRoute } from "next";

import { ADANI } from "@/lib/achievements";
import { EVENTS } from "@/lib/events";
import { absolute } from "@/lib/seo";
import { NAV } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute("/") },
    ...NAV.map(({ href }) => ({
      url: absolute(href),
      ...(href === "/achievements" && { images: [absolute(ADANI.photo)] }),
    })),
    ...EVENTS.map(({ slug, image, gallery = [] }) => ({
      images: [image, ...gallery].map(absolute),
      url: absolute(`/events/${slug}`),
    })),
  ];
}
