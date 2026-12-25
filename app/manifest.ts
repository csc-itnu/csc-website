import type { MetadataRoute } from "next";

import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: "#111112",
    description: SITE.description,
    display: "standalone",
    icons: [
      { sizes: "192x192", src: "/icons/app-192.png", type: "image/png" },
      {
        purpose: "maskable",
        sizes: "512x512",
        src: "/icons/app-512.png",
        type: "image/png",
      },
    ],
    name: `${SITE.name}, ${SITE.place}`,
    short_name: "CSC Nirma",
    start_url: "/",
    theme_color: "#111112",
  };
}
