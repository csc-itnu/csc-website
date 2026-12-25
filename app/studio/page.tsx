import { CrestStamp } from "@/components/site/crest-stamp";
import { PageHeader } from "@/components/site/page-header";
import { PhotoMaker } from "@/components/site/photo-maker";
import { SectionTitle } from "@/components/site/section-title";
import { WallpaperMaker } from "@/components/site/wallpaper-maker";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  description:
    "Make a dithered wallpaper with the club crest, or turn your own photo into dots. Your photo never leaves your device.",
  image: "studio.png",
  imageAlt: "A dithered red planet beside the word Studio",
  path: "/studio",
  title: "Dithered wallpaper studio",
});

export default function StudioPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Studio", "/studio"]])} />
      <PageHeader title="Make your own club wallpaper">
        <p>
          Pick a pattern and two colours, then download it for your phone or
          laptop.
        </p>
      </PageHeader>
      <section className="shell" aria-label="Wallpaper maker">
        <WallpaperMaker />
      </section>
      <section className="shell py-24 md:py-40" aria-labelledby="photo">
        <div className="mb-12 flex items-end justify-between gap-8">
          <div>
            <SectionTitle id="photo">Or dither a photo</SectionTitle>
            <p className="text-lead text-muted-foreground mt-5 max-w-xl">
              Your photo is processed in this browser and never uploaded.
            </p>
          </div>
          <CrestStamp className="hidden w-40 shrink-0 md:block" />
        </div>
        <PhotoMaker />
      </section>
    </>
  );
}
