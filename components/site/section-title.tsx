import { DissolveText } from "@/components/dithercn/dissolve-text";

/** A section heading that dissolves in from dots, once, when it comes on screen. */
export const SectionTitle = ({
  children,
  id,
  className = "text-title",
}: {
  children: string;
  id?: string;
  className?: string;
}) => (
  <DissolveText
    as="h2"
    id={id}
    trigger="in-view"
    accent="red"
    stagger={16}
    duration={420}
    className={className}
  >
    {children}
  </DissolveText>
);
