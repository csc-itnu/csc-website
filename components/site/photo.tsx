import Image from "next/image";

import { CornerDither } from "@/components/site/corner-dither";
import { cn } from "@/lib/utils";

/** Every photo on the site: the real picture in a 3:2 frame, dithered corners. */
export const Photo = ({
  src,
  alt,
  sizes,
  corners,
  preload,
  className,
  position,
}: {
  src: string;
  alt: string;
  sizes: string;
  /** The colour behind the photo, which the corners dissolve into. */
  corners?: string;
  preload?: boolean;
  className?: string;
  /** Which part to keep, as in `object-position`. */
  position?: string;
}) => (
  <div
    className={cn("bg-muted relative aspect-3/2 overflow-hidden", className)}
  >
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      className="object-cover"
      style={{ objectPosition: position }}
    />
    <CornerDither color={corners} />
  </div>
);
