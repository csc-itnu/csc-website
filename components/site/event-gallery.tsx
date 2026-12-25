"use client";

import dynamic from "next/dynamic";

import { Skeleton } from "@/components/dithercn/skeleton";

const Masonry = dynamic(() => import("@/components/reactbits/Masonry"), {
  loading: () => (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => (
        <Skeleton key={i} className="aspect-3/2 w-full" delay={i * 80} />
      ))}
    </div>
  ),
  ssr: false,
});

/** The event's photos, all cropped to 3:2, opening larger on click. */
export const EventGallery = ({
  photos,
  title,
}: {
  photos: readonly string[];
  title: string;
}) => (
  <Masonry
    items={photos.map((photo, i) => ({
      alt: `${title}, photo ${i + 1} of ${photos.length}`,
      height: 800,
      id: photo,
      img: `${photo}?tr=w-1200,h-800,q-75`,
      width: 1200,
    }))}
    columnWidth={360}
    gap={12}
    radius={2}
    captions="none"
    hoverEffect="zoom"
    animateFrom="bottom"
    lightbox
    draggable={false}
  />
);
