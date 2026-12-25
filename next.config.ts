import type { NextConfig } from "next";

import { JOIN_URL } from "./lib/site";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ hostname: "ik.imagekit.io", pathname: "/cscitnu/**" }],
  },
  redirects: async () => [
    { destination: JOIN_URL, permanent: false, source: "/join" },
    { destination: JOIN_URL, permanent: false, source: "/join-us" },
    { destination: "/", permanent: true, source: "/home" },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
