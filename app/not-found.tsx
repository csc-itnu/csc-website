import Link from "next/link";

import { DitherButton } from "@/components/dithercn/dither-button";
import { NotFound } from "@/components/dithercn/not-found";

export default function NotFoundPage() {
  return (
    <NotFound
      className="min-h-[80svh]"
      color="red"
      title="This door doesn't open"
      description="The page has moved or never existed."
      actions={
        <>
          <DitherButton asChild color="red" size="lg">
            <Link href="/">Go to the home page</Link>
          </DitherButton>
          <DitherButton asChild variant="outline" size="lg">
            <Link href="/events">See our events</Link>
          </DitherButton>
        </>
      }
    />
  );
}
