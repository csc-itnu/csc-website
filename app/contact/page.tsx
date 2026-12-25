import { DissolveText } from "@/components/dithercn/dissolve-text";
import { ContactIcon } from "@/components/site/contact-icon";
import { CampusGlobe } from "@/components/site/campus-globe";
import { Faq } from "@/components/site/faq";
import { SectionTitle } from "@/components/site/section-title";
import { CONTACTS, SITE } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  description:
    "Email, WhatsApp, Instagram and LinkedIn for the Cyber Security Club at Nirma University, Ahmedabad.",
  image: "contact.png",
  imageAlt: "Dithered email, WhatsApp, Instagram and LinkedIn icons",
  path: "/contact",
  title: "Contact and join",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Contact", "/contact"]])} />
      <section className="shell grid items-center gap-12 pt-12 pb-20 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.1fr_1fr]">
        <div>
          <DissolveText
            as="h1"
            trigger="mount"
            accent="red"
            className="text-title"
          >
            Say hello
          </DissolveText>
          <p className="text-lead text-muted-foreground mt-5 max-w-md">
            Ask about joining, an event or speaking at one. You will find us at
            the {SITE.institute}, Ahmedabad.
          </p>
          <ul className="mt-10 grid gap-2 sm:grid-cols-2">
            {CONTACTS.map(({ title, contact, description, href, icon }) => {
              const outside = href.startsWith("https");
              return (
                <li key={title}>
                  <a
                    href={href}
                    target={outside ? "_blank" : undefined}
                    rel={outside ? "noopener noreferrer" : undefined}
                    className="bg-card hover:bg-muted group block h-full p-5 transition-colors duration-150"
                  >
                    <span className="flex items-center gap-3">
                      <ContactIcon icon={icon} className="size-10 sm:size-10" />
                      <span className="font-heading text-3xl leading-none">
                        {title}
                      </span>
                    </span>
                    <span className="mt-3 block break-words">{contact}</span>
                    <span className="text-muted-foreground block">
                      {description}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <CampusGlobe />
      </section>
      <section
        className="shell grid gap-x-16 gap-y-10 py-20 md:py-32 lg:grid-cols-[1fr_1.4fr]"
        aria-labelledby="faq"
      >
        <SectionTitle id="faq">Before you ask</SectionTitle>
        <Faq />
      </section>
    </>
  );
}
