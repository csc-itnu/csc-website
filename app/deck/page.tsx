import type { CSSProperties, ReactNode } from "react";

import Image from "next/image";

import { Bars, ShareBars } from "@/components/deck/charts";
import { DeckShell } from "@/components/deck/deck-shell";
import { EdgeDither } from "@/components/deck/edge-dither";
import { Formation, PixelIcon, PixelPerson } from "@/components/deck/pixels";
import { CornerDither } from "@/components/site/corner-dither";
import { JsonLd } from "@/components/site/json-ld";
import { PadlockArt } from "@/components/site/padlock";
import {
  EVENT,
  FACULTY,
  INCIDENTS,
  LEADS,
  PARTNER,
  PERKS,
  QUESTIONS,
  rupees,
  SKILLS_GAP,
  SOURCES,
  TIERS,
  TIMELINE,
  TRACKS,
} from "@/lib/deck";
import { EVENTS, TOTAL_TURNOUT } from "@/lib/events";
import { MAIL_QR } from "@/lib/mail-qr";
import { breadcrumbs, pageMeta } from "@/lib/seo";
import { CONTACTS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

import "./deck.css";

export const metadata = pageMeta({
  description:
    "The sponsorship deck for Chakravyuh CTF, a 48-hour national contest by the Cyber Security Club at Nirma University: why now, how it runs, the timeline, the tiers and what partners get.",
  image: "deck.png",
  imageAlt: "The club padlock beside the words Chakravyuh CTF",
  path: "/deck",
  title: "Pitch deck for partners",
});

const vars = (values: Record<string, string>) => values as CSSProperties;
const hackverse = (episode: 1 | 2, shot: number) =>
  `https://ik.imagekit.io/cscitnu/hackverse-episode-${episode}/${shot}.jpg`;

const Shot = ({
  src,
  alt,
  position,
  className,
  sizes = "50vw",
  children,
}: {
  src: string;
  alt: string;
  position?: string;
  className?: string;
  sizes?: string;
  children?: ReactNode;
}) => (
  <div className={cn("shot", className)}>
    <Image
      src={src}
      alt={alt}
      fill
      sizes={`(max-width: 1023px) 100vw, ${sizes}`}
      loading="eager"
      className="object-cover"
      style={{ objectPosition: position }}
    />
    {children}
  </div>
);

const Tiles = ({ items }: { items: readonly (readonly [string, string])[] }) => (
  <dl className="tiles">
    {items.map(([value, label]) => (
      <div key={label}>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

const Cover = () => (
  <>
    <Shot
      src={hackverse(1, 28)}
      alt="Hundreds of students fill the red seats of C Auditorium"
      className="bleed cover"
      position="40% 50%"
    >
      <EdgeDither left={0.34} />
    </Shot>
    <p className="lead w-[44%] flow:w-full">
      {SITE.name}, {SITE.place}
      <br />
      Sponsorship deck
    </p>
    <div className="stack gap-[calc(var(--u)*34)]">
      <h1>
        Chakravyuh
        <br />
        <span className="ink">CTF</span>
      </h1>
      <p className="lead w-[44%] flow:w-full">
        {EVENT.dates}, online, across India. Someone who plays it will stop
        your next attack.
      </p>
    </div>
    <dl className="strip">
      {[
        [`${EVENT.hours}h`, "without a break"],
        [`${EVENT.players}+`, "players expected"],
        [`${TOTAL_TURNOUT}+`, "at our 2025 events"],
        ["₹0", "to enter"],
      ].map(([value, label]) => (
        <div key={label}>
          <dt className="small">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  </>
);

const Minute = () => (
  <>
    <h2>{EVENT.name} in one minute</h2>
    <div className="row items-center" style={vars({ "--cols": "1.6fr 1fr" })}>
      <div className="stack gap-[0.8em]">
        <p className="lead">
          A capture the flag contest for college students across India. Teams of
          up to {EVENT.teamSize} break into systems built for them, and every
          break-in earns a flag. Entry is free.
        </p>
        <p className="lead">
          A chakravyuh is a battle formation of rings inside rings. Each
          challenge solved takes a team one layer deeper.
        </p>
        <p className="lead ink">
          Partners give the prizes, vouchers and swag, from{" "}
          {rupees(TIERS[3].price)}.
        </p>
      </div>
      <Formation className="mx-auto w-[calc(var(--u)*380)] flow:w-64" />
    </div>
    <Tiles
      items={[
        [`${EVENT.hours}h`, "12 to 14 February"],
        [`${EVENT.players}+`, "players expected"],
        [`${TRACKS.length}`, "tracks, Easy to Expert"],
        ["10 Jan", "last day to confirm"],
      ]}
    />
  </>
);

const Why = () => (
  <>
    <h2>What a partner gets out of it</h2>
    <dl className="areas two">
      {[
        [
          "Be seen",
          "Your brand on our website, posters, social media and both event streams.",
        ],
        [
          "Reach security talent",
          `${EVENT.players}+ students who choose to spend a weekend solving security problems.`,
        ],
        [
          "Meet the best of them",
          "Internship interviews with the top teams. Title and Gold also get the résumés of players who opt in.",
        ],
        [
          "Do some good",
          "You pay for free, practical security learning for students across India.",
        ],
      ].map(([title, body]) => (
        <div key={title}>
          <dt>
            <h3>{title}</h3>
          </dt>
          <dd className="lead quiet">{body}</dd>
        </div>
      ))}
    </dl>
  </>
);

const Attacks = () => (
  <>
    <h2>Attacks doubled in four years</h2>
    <div className="row" style={vars({ "--cols": "1.25fr 1fr" })}>
      <div className="self-end">
        <Bars
          title="Cyber security incidents in India, in lakh"
          data={INCIDENTS}
          height={235}
        />
      </div>
      <div className="stack gap-[1.4em] self-end">
        <div>
          <p className="big mid ink">29.4 lakh</p>
          <p className="lead mt-[0.6em]">
            incidents in 2025. That is one every eleven seconds.
          </p>
        </div>
        <div>
          <p className="big mid ink">₹25.5 crore</p>
          <p className="lead mt-[0.6em]">
            is what the average breach costs. Paying people to attack you first
            saves ₹2.47 crore of it, more than anything else.
          </p>
        </div>
      </div>
    </div>
  </>
);

const Gap = () => (
  <>
    <h2>The defenders are missing</h2>
    <ShareBars title="Security teams and hiring in India, 2025 to 2026" data={SKILLS_GAP} />
    <p className="lead">
      Only 3% fill a security job in under a month.{" "}
      <span className="ink">
        Meet people who have practised, before you need them.
      </span>
    </p>
  </>
);

const RECRUITERS = [
  [
    "KPMG in India",
    "Its own CTF for final-year students, over 48 hours",
    "HR contacts the shortlist",
  ],
  [
    "InCTF, Amrita University",
    "₹5,00,000 in prizes, final in Bangalore",
    "Placements and internships with partners",
  ],
  [
    "Deccan CTF, IIIT Hyderabad",
    "₹2,00,000+ in prizes, over 12 hours",
    "Internships at its sponsor, Crustdata",
  ],
] as const;

const Recruiters = () => (
  <>
    <h2>Recruiters already look here</h2>
    <table className="facts">
      <thead className="flow:sr-only">
        <tr>
          <th scope="col">Who, in 2026</th>
          <th scope="col">What they ran</th>
          <th scope="col" className="ours">
            What came with it
          </th>
        </tr>
      </thead>
      <tbody>
        {RECRUITERS.map(([who, what, got]) => (
          <tr key={who} className="lead">
            <td>{who}</td>
            <td className="quiet">{what}</td>
            <td className="ours">{got}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="lead">
      84% of hiring managers give junior applicants a skills test.{" "}
      <span className="ink">Here is one.</span>
    </p>
  </>
);

const Year = () => (
  <>
    <h2>
      We filled {TOTAL_TURNOUT}+ seats in {EVENTS.length} events
    </h2>
    <div className="row" style={vars({ "--cols": "1.35fr 1fr" })}>
      <div className="self-end">
        <Bars
          title="People at each of our events, 2025"
          data={EVENTS.map(({ short, turnout }) => ({
            name: short.replace("Hackverse", "Ep.").replace(" 2.0", ""),
            value: turnout,
          }))}
          after="+"
          height={235}
          highlight="max"
        />
      </div>
      <div className="stack gap-[0.9em] self-end">
        <Shot
          src={hackverse(2, 63)}
          alt="A packed auditorium watches a live demo on the big screen"
          position="50% 60%"
          className="h-[calc(var(--u)*330)] flow:h-56"
        >
          <CornerDither />
        </Shot>
        <p className="lead">
          Episodes 1 and 2 are Hackverse, our live hacking show.{" "}
          <span className="ink">
            By October we had moved from a classroom to the auditorium.
          </span>
        </p>
      </div>
    </div>
  </>
);

const Tracks = () => (
  <>
    <h2>Six tracks</h2>
    <dl className="areas">
      {TRACKS.map(({ title, body }) => (
        <div key={title}>
          <dt>
            <h3>{title}</h3>
          </dt>
          <dd className="lead quiet">{body}</dd>
        </div>
      ))}
    </dl>
    <p className="lead">
      Designed by the club with {PARTNER.name},{" "}
      <span className="ink">which builds them.</span>
    </p>
  </>
);

const Timeline = () => (
  <>
    <h2>From your yes to your report</h2>
    <p className="lead">
      Registration runs 15 January to 11 February. The {EVENT.hours}-hour CTF
      runs {EVENT.dates}.
    </p>
    <ol className="timeline">
      {TIMELINE.map(({ when, what, icon, kind }) => (
        <li key={when} className={kind || undefined}>
          <PixelIcon name={icon} className="icon" />
          <h3>{when}</h3>
          <p>{what}</p>
        </li>
      ))}
    </ol>
  </>
);

const Partner = () => (
  <>
    <h2>{PARTNER.name} is in</h2>
    <div className="row items-center" style={vars({ "--cols": "auto 1fr" })}>
      <Shot
        src={PARTNER.mark}
        alt={`${PARTNER.name} logo`}
        className="size-[calc(var(--u)*330)] flow:size-40"
        sizes="25vw"
      />
      <div className="stack gap-[1em]">
        <h3 className="ink">{PARTNER.role}</h3>
        <p className="lead">
          It builds the challenges and runs the platform, hosting and labs, with
          live technical support through all {EVENT.hours} hours.
        </p>
        <p className="lead quiet">
          Also from Ahmedabad. It trains people on full applications, rebuilt
          from flaws its founders found in real companies.
        </p>
      </div>
    </div>
    <Tiles
      items={[
        ["2,500+", "hackers on its platform"],
        ["151", "in its 2026 BSides qualifiers"],
        ["328", "reports at that event"],
      ]}
    />
  </>
);

const Tiers = () => (
  <>
    <h2>Pick your tier</h2>
    <div className="tiers">
      {TIERS.map(({ name, price, give, gets }) => (
        <div key={name}>
          <h3>{name}</h3>
          <p className="price">{rupees(price)}</p>
          <p className="give">You give: {give.toLowerCase().replace("t-shirts", "T-shirts")}.</p>
          <ul>
            {gets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <p>
      Vouchers, licences, prizes and swag count at face value towards a tier.
      Gold works out to about {rupees(Math.round(TIERS[1].price / EVENT.players))}{" "}
      a player.
    </p>
  </>
);

const Perks = () => (
  <>
    <h2>Everything, side by side</h2>
    <table className="perks">
      <colgroup>
        <col className="w-[34%] flow:w-[30%]" />
      </colgroup>
      <thead>
        <tr>
          <td />
          {TIERS.map(({ name }, i) => (
            <th key={name} scope="col" className={i ? undefined : "ours"}>
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {PERKS.map(([perk, ...levels]) => (
          <tr key={perk}>
            <th scope="row">{perk}</th>
            {levels.map((level, i) => (
              <td key={TIERS[i]?.name} className={i ? undefined : "ours"}>
                {level || (
                  <>
                    <span aria-hidden="true" className="quiet">
                      –
                    </span>
                    <span className="sr-only">No</span>
                  </>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </>
);

const Questions = () => (
  <>
    <h2>What sponsors ask us</h2>
    <dl className="risks">
      {QUESTIONS.map(({ question, answer }) => (
        <div key={question}>
          <dt>
            <h3>{question}</h3>
          </dt>
          <dd>{answer}</dd>
        </div>
      ))}
    </dl>
  </>
);

const OTHERS = ["owl", "long", "cap"] as const;

const Team = () => (
  <>
    <h2>The people who run it</h2>
    <ul className="people">
      {LEADS.map(({ name, role, kind }, i) => (
        <li key={name}>
          <div className="face">
            <PixelPerson kind={kind} look={i} />
          </div>
          <div>
            <h3 className="name">{name}</h3>
            <p className="quiet">{role}</p>
          </div>
        </li>
      ))}
      <li>
        <div className="face crowd">
          {OTHERS.map((kind, i) => (
            <PixelPerson key={kind} kind={kind} look={i + 1} />
          ))}
        </div>
        <div>
          <h3 className="name">And others</h3>
          <p className="quiet">The CSC team</p>
        </div>
      </li>
    </ul>
    <div className="row" style={vars({ "--cols": "1fr 1fr 1.35fr" })}>
      {FACULTY.map(({ role, who, post }) => (
        <div key={role}>
          <p className="lead ink">{role}</p>
          <p>{who}</p>
          {post ? <p className="quiet">{post}</p> : null}
        </div>
      ))}
    </div>
  </>
);

const Ask = () => (
  <>
    <h2 className="huge">Enter the Chakravyuh</h2>
    <div className="row items-end" style={vars({ "--cols": "1fr auto" })}>
      <div className="stack gap-[1em]">
        <p className="lead max-w-[30em]">
          Confirm by {EVENT.deadline}. Tell us your tier, and whether you give
          prizes, vouchers or swag. Speakers, judges and internship interviews are
          welcome too.
        </p>
        <p className="mail">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
        <p className="lead">
          {[
            ...CONTACTS.filter(({ title }) =>
              ["Instagram", "LinkedIn"].includes(title),
            ),
            { href: SITE.url, title: new URL(SITE.url).host },
          ].map(({ href, title }) => (
            <a
              key={href}
              href={href}
              className="mr-[1.4em] inline-block underline underline-offset-4"
            >
              {title}
            </a>
          ))}
        </p>
      </div>
      <div className="flex items-end gap-[calc(var(--u)*40)] flow:gap-6">
        <PadlockArt open className="w-[calc(var(--u)*170)] flow:w-20" />
        <a
          href={`mailto:${SITE.email}`}
          className="block w-[calc(var(--u)*270)] bg-white p-[calc(var(--u)*26)] flow:w-40 flow:p-4"
        >
          <svg
            viewBox={`0 0 ${MAIL_QR.size} ${MAIL_QR.size}`}
            shapeRendering="crispEdges"
            role="img"
            aria-label="QR code that writes us an email"
          >
            <path d={MAIL_QR.path} fill="#111112" />
          </svg>
        </a>
      </div>
    </div>
  </>
);

const SLIDES: readonly (readonly [string, () => ReactNode, string?])[] = [
  ["Cover", Cover],
  ["In one minute", Minute],
  ["Why partner", Why],
  ["Attacks", Attacks],
  ["The gap", Gap],
  ["Recruiters", Recruiters],
  ["Our year", Year],
  ["Tracks", Tracks],
  ["Timeline", Timeline],
  ["Technical partner", Partner],
  ["Tiers", Tiers],
  ["Perks", Perks],
  ["Questions", Questions],
  ["Team", Team],
  ["The ask", Ask, "accent-band"],
];

const SlideSources = ({ slide }: { slide: string }) => {
  const sources = SOURCES.filter(({ on }) => on === slide);
  return sources.length ? (
    <span className="sources">
      {sources.length > 1 ? "Sources:" : "Source:"}
      {sources.map(({ href, text }) => (
        <a key={href} href={href}>
          {text}
        </a>
      ))}
    </span>
  ) : null;
};

export default function DeckPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([["Pitch deck", "/deck"]])} />
      <DeckShell count={SLIDES.length}>
        {SLIDES.map(([label, Slide, className], i) => (
          <section
            key={label}
            aria-label={`${i + 1}. ${label}`}
            className={cn("slide", className)}
          >
            <div className="stage">
              <div className="sheet">
                <Slide />
                <div className="slide-foot">
                  <span>
                    <span className="ink mr-[0.8em]">{i + 1}</span>
                    {SITE.name}
                  </span>
                  <SlideSources slide={label} />
                </div>
              </div>
            </div>
          </section>
        ))}
      </DeckShell>
    </>
  );
}
