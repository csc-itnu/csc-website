import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next, Jersey_10 } from "next/font/google";

import { EasterEggs } from "@/components/site/easter-eggs";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { InlineScript } from "@/components/site/inline-script";
import { PageWipe } from "@/components/site/page-wipe";
import { Providers } from "@/components/site/providers";
import { FLAGS } from "@/lib/secret-flags";
import { SITE } from "@/lib/site";

import "./globals.css";

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-atkinson",
});

const jersey = Jersey_10({
  subsets: ["latin"],
  variable: "--font-jersey",
  weight: "400",
});

const TITLE = `${SITE.name} (${SITE.short}), ${SITE.place}`;

export const metadata: Metadata = {
  applicationName: `${SITE.name}, ${SITE.place}`,
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  // For people who read the source.
  other: { "hello-friend": FLAGS.source },
  robots: { googleBot: { "max-image-preview": "large" } },
  title: { default: TITLE, template: `%s | ${SITE.short}, ${SITE.place}` },
  // Set these where the site is hosted to prove ownership to each search engine.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : {},
  },
};

export const viewport: Viewport = {
  themeColor: [
    { color: "#efeff0", media: "(prefers-color-scheme: light)" },
    { color: "#111112", media: "(prefers-color-scheme: dark)" },
  ],
};

/** Applies the saved motion choice before the first paint. */
const MOTION_SCRIPT = `try{var m=localStorage.getItem("csc-motion");if(m)document.documentElement.dataset.motion=m}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${atkinson.variable} ${jersey.variable} antialiased`}
    >
      <head>
        <InlineScript html={MOTION_SCRIPT} />
      </head>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="bg-foreground text-background fixed top-3 left-3 z-50 -translate-y-20 px-4 py-2 focus:translate-y-0"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
          <PageWipe />
          <EasterEggs />
        </Providers>
      </body>
    </html>
  );
}
