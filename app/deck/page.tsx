import type { CSSProperties, ReactNode } from "react";

import Image from "next/image";

import { Bars, ShareBars } from "@/components/deck/charts";
import { DeckShell } from "@/components/deck/deck-shell";
import { EdgeDither } from "@/components/deck/edge-dither";
import { Formation, PixelIcon, PixelPerson } from "@/components/deck/pixels";
import { DotMap } from "@/components/dithercn/dot-map";
import { CornerDither } from "@/components/site/corner-dither";
import { JsonLd } from "@/components/site/json-ld";
import { PadlockArt } from "@/components/site/padlock";
import { ADANI } from "@/lib/achievements";
import {
  BREACH_COST,
  DAWGCTF,
  DELFT,
  EVENT,
  FACULTY,
  GIFT_CITY,
  HIRING_PAIN,
  HIRING_SHARE,
  INCIDENTS,
  LEADS,
  PARTNER,
  PER_STUDENT,
  PERKS,
  QUESTIONS,
  rupees,
  SKILLS_GAP,
  SOURCES,
  TIERS,
  TIMELINE,
  TITLE_PRICES,
  TRACKS,
  WANTED,
} from "@/lib/deck";
import { EVENTS, formatDate, TOTAL_TURNOUT } from "@/lib/events";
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
const number = new Intl.NumberFormat("en-IN");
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
        ["2nd", "at a national CTF"],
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
    <div className="row items-center" style={vars({ "--cols": "1.25fr 1fr" })}>
      <div className="stack gap-[0.8em]">
        <p className="lead">
          A capture the flag contest for college students across India. Teams
          break into systems built for them, and every break-in earns a flag.
        </p>
        <p className="lead">
          Entry is free, so any student with a laptop and internet can play.
        </p>
        <p className="lead ink">
          Partners give the prizes, vouchers and swag, from{" "}
          {rupees(TIERS[3].price)}.
        </p>
      </div>
      <div className="chart">
        <DotMap
          title="Map of South Asia with Nirma University marked"
          bounds={{ east: 98, north: 37, south: 5, west: 62 }}
          markers={[{ at: SITE.campus, label: "Nirma University" }]}
          columns={64}
          color="var(--stone)"
          accent="var(--signal)"
          animate={false}
          className="mx-auto max-w-[14rem]"
        />
      </div>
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
    <h2>Attacks in India doubled in four years</h2>
    <div className="row" style={vars({ "--cols": "1.5fr 1fr" })}>
      <div className="self-end">
        <Bars
          title="Cyber security incidents tracked by CERT-In, in lakh"
          data={INCIDENTS}
          height={235}
        />
      </div>
      <div className="stack gap-[1.1em] self-end">
        <p className="big mid ink">29.4 lakh</p>
        <p className="lead">
          incidents in 2025. That is about 8,000 every day, or one every eleven
          seconds.
        </p>
        <p className="lead quiet">
          2025 alone added nine lakh to the year before.
        </p>
      </div>
    </div>
  </>
);

const Cost = () => (
  <>
    <h2>One breach costs ₹25.5 crore</h2>
    <div className="row" style={vars({ "--cols": "1.15fr 1fr" })}>
      <div className="self-end">
        <Bars
          title="Average cost of a data breach in India, in crore rupees"
          data={BREACH_COST}
          before="₹"
          height={235}
        />
      </div>
      <div className="stack gap-[1.1em] self-end">
        <p className="big mid ink">₹2.47 crore</p>
        <p className="lead">
          is what companies save on a breach if they pay people to attack them
          first. Nothing else cut the cost as much.
        </p>
        <p className="lead quiet">
          That job is what a CTF trains. In finance a breach costs ₹40.9 crore,
          in technology ₹35.7 crore.
        </p>
      </div>
    </div>
  </>
);

const Law = () => (
  <>
    <h2>A weak lock now has a price</h2>
    <div className="row items-end" style={vars({ "--cols": "1.2fr 1fr" })}>
      <div>
        <p className="big wide ink">₹250 crore</p>
        <p className="lead mt-[0.8em]">
          is the highest penalty for failing to keep personal data reasonably
          safe.
        </p>
      </div>
      <div className="stack gap-[1.1em]">
        <div>
          <h3>₹200 crore</h3>
          <p className="quiet mt-[0.3em]">
            for not telling the board or the people affected about a breach.
          </p>
        </div>
        <div>
          <h3>18 months</h3>
          <p className="quiet mt-[0.3em]">
            is what the rules gave companies to get ready, counted from November
            2025.
          </p>
        </div>
      </div>
    </div>
    <p className="lead">
      The time runs out in May 2027.{" "}
      <span className="ink">Every company will need people who can defend.</span>
    </p>
  </>
);

const Gap = () => (
  <>
    <h2>The people to do it are missing</h2>
    <ShareBars title="Security teams in India that…" data={SKILLS_GAP} />
    <p className="lead">
      Security is learned with your hands.{" "}
      <span className="ink">
        Students need somewhere to practise before their first job.
      </span>
    </p>
  </>
);

const Wait = () => (
  <>
    <h2>Hiring them takes months</h2>
    <ShareBars title="Security hiring in India, 2025 to 2026" data={HIRING_PAIN} />
    <p className="lead">
      Only 3% fill a security job in under a month.{" "}
      <span className="ink">
        Meet people who have practised, before you need them.
      </span>
    </p>
  </>
);

const Hiring = () => (
  <>
    <h2>Hiring fell. Security hiring grew</h2>
    <div className="row" style={vars({ "--cols": "1fr 1.15fr" })}>
      <div className="self-end">
        <Bars
          title="Security’s share of tech hiring at global centres in India, 2026"
          data={HIRING_SHARE}
          after="%"
          height={215}
        />
      </div>
      <div className="stack gap-[1.3em] self-end">
        <div className="flex items-end gap-[calc(var(--u)*50)]">
          <div>
            <p className="big mid ink">+12%</p>
            <p className="mt-[0.7em]">security and risk roles</p>
          </div>
          <div>
            <p className="big mid quiet">−3.5%</p>
            <p className="mt-[0.7em]">all tech roles there</p>
          </div>
        </div>
        <p className="lead">
          In one quarter, July to September 2026. The same report puts the
          shortage of security people at 30 to 35%.
        </p>
      </div>
    </div>
  </>
);

const Gujarat = () => (
  <>
    <h2>The jobs are moving next door</h2>
    <div className="row" style={vars({ "--cols": "1fr 1.15fr" })}>
      <div className="self-end">
        <Bars
          title="People at GIFT City’s ten largest global centres"
          data={GIFT_CITY}
          height={215}
        />
      </div>
      <div className="stack gap-[1.1em] self-end">
        <p className="lead">
          GIFT City’s largest centres grew more than five times over. Gujarat’s
          new policy, for 2026 to 2031, wants more:
        </p>
        <div className="row" style={vars({ "--cols": "1fr 1fr", "--phone": "1fr 1fr" })}>
          <div>
            <p className="big mid ink">250</p>
            <p className="mt-[0.7em]">new global centres</p>
          </div>
          <div>
            <p className="big mid ink">50,000</p>
            <p className="mt-[0.7em]">new jobs, and more</p>
          </div>
        </div>
        <p className="quiet">
          Our campus is in the same corner of the state, and our students are
          already here.
        </p>
      </div>
    </div>
  </>
);

const Ai = () => (
  <>
    <h2>AI opened a new door</h2>
    <div className="row items-end" style={vars({ "--cols": "1.2fr 1fr" })}>
      <div>
        <p className="big wide ink">+540%</p>
        <p className="lead mt-[0.8em]">
          valid reports of prompt injection on HackerOne in 2025, compared with
          the year before.
        </p>
      </div>
      <div className="stack gap-[1.1em]">
        <div>
          <h3>$81 million</h3>
          <p className="quiet mt-[0.3em]">
            paid to people who found and reported flaws there, 13% more than the
            year before.
          </p>
        </div>
        <div>
          <h3>78%</h3>
          <p className="quiet mt-[0.3em]">
            of organisations in India report high demand for AI security
            engineers, say DSCI and SANS.
          </p>
        </div>
      </div>
    </div>
    <p className="lead">
      <span className="ink">
        Chakravyuh has a whole track for AI security and bug bounty.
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

const StudentCtfs = () => (
  <>
    <h2>Student CTFs fill up fast</h2>
    <div className="row" style={vars({ "--cols": "1fr 1fr" })}>
      <div className="stack">
        <Bars title="Teams at DawgCTF, UMBC, USA" data={DAWGCTF} height={170} />
        <p>
          1,278 players sent in almost 27,930 flags over 72 hours in 2025.
        </p>
      </div>
      <div className="stack">
        <Bars
          title="Players at TU Delft CTF, Netherlands"
          data={DELFT}
          height={170}
        />
        <p>Both years were fully booked in about a week.</p>
      </div>
    </div>
    <p className="lead">
      In India, IIT Roorkee’s BackdoorCTF drew{" "}
      <span className="ink">602 teams</span> in December 2025, with OffSec, Hack
      The Box and Google Cloud among its sponsors.
    </p>
  </>
);

const Year = () => (
  <>
    <h2>
      We filled {TOTAL_TURNOUT}+ seats in {EVENTS.length} events
    </h2>
    <Bars
      title="People at each of our events, 2025"
      data={EVENTS.map(({ short, turnout }) => ({
        name: short,
        value: turnout,
      }))}
      after="+"
      height={215}
      highlight="max"
    />
    <p className="lead">
      {Math.round(TOTAL_TURNOUT / EVENTS.length)} people at an average event.{" "}
      <span className="ink">
        By October we had moved from a classroom to the auditorium.
      </span>
    </p>
  </>
);

const EPISODES = [
  {
    alt: "A speaker on stage at Hackverse Episode 1",
    event: EVENTS[3],
    position: "50% 62%",
    src: hackverse(1, 25),
  },
  {
    alt: "A packed auditorium watches a live demo on the big screen",
    event: EVENTS[4],
    position: "50% 60%",
    src: hackverse(2, 63),
  },
] as const;

const Hackverse = () => (
  <>
    <h2>Hackverse, our live hacking show</h2>
    <div className="row" style={vars({ "--cols": "1fr 1fr" })}>
      {EPISODES.map(({ alt, event, position, src }) =>
        event ? (
          <div key={event.slug} className="stack">
            <Shot
              src={src}
              alt={alt}
              position={position}
              className="h-[calc(var(--u)*350)] flow:h-56"
            >
              <CornerDither />
            </Shot>
            <h3 className="mt-[0.3em]">{event.title.replace("Hackverse ", "")}</h3>
            <p className="ink">
              {formatDate(event.date)}. {event.turnout}+ people.
            </p>
            <p className="quiet">{event.covered?.join(", ")}.</p>
          </div>
        ) : null,
      )}
    </div>
  </>
);

const Adani = () => (
  <>
    <Shot
      src={ADANI.photo}
      alt={ADANI.photoAlt}
      className="bleed half"
      position="38% 50%"
    >
      <EdgeDither left={0.16} />
    </Shot>
    <h2 className="w-[48%] flow:w-full">Second in the country</h2>
    <div className="stack gap-[1em] w-[42%] flow:w-full">
      <p className="big mid ink">{rupees(ADANI.prize)}</p>
      <p className="lead">
        {ADANI.result} at the {ADANI.title}, {formatDate(ADANI.date)}.
      </p>
      <p className="quiet">
        University teams from across India competed in web security, binary
        analysis, network forensics and cryptography.
      </p>
    </div>
  </>
);

const Close = () => (
  <>
    <h2>Three solves behind first place</h2>
    <div className="row" style={vars({ "--cols": "1.6fr 1fr" })}>
      <div className="self-end">
        <Bars
          title="Challenges solved by the top nine teams. We are in red"
          data={ADANI.board.map((value) => ({
            name: "",
            value,
          }))}
          ours={1}
          height={225}
        />
      </div>
      <div className="stack gap-[1em] self-end">
        <div
          className="flags"
          role="img"
          aria-label={`${ADANI.solved} of ${ADANI.challenges} challenges solved`}
        >
          {Array.from({ length: ADANI.challenges }, (_, i) => (
            <i key={i} className={i < ADANI.solved ? "on" : undefined} />
          ))}
        </div>
        <p className="lead">
          {ADANI.solved} of {ADANI.challenges} challenges solved, and{" "}
          {number.format(ADANI.points)} of {number.format(ADANI.maxPoints)}{" "}
          points.
        </p>
        <p className="lead ink">
          We know what a good CTF feels like from the inside.
        </p>
      </div>
    </div>
  </>
);

const How = () => (
  <>
    <h2>Built in layers, like its name</h2>
    <div className="row items-center" style={vars({ "--cols": "1fr 1.35fr" })}>
      <Formation className="w-[calc(var(--u)*500)] flow:mx-auto flow:w-64" />
      <div className="stack gap-[1em]">
        <p className="lead">
          A chakravyuh is a battle formation of rings inside rings. Here every
          challenge solved takes a team one layer deeper, from Easy to Expert.
        </p>
        <p className="lead">
          Each challenge hides a secret string, the flag. Submit it, score
          points and climb the live leaderboard.
        </p>
        <dl className="strip mt-[0.6em]">
          {[
            [`${EVENT.hours}h`, "online"],
            [`1 to ${EVENT.teamSize}`, "players in a team"],
            ["₹0", "to enter"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="ink">{value}</dd>
            </div>
          ))}
        </dl>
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

const Wanted = () => (
  <>
    <h2>What we are looking for</h2>
    <dl className="areas">
      {WANTED.map(({ title, body }) => (
        <div key={title}>
          <dt>
            <h3>{title}</h3>
          </dt>
          <dd className="lead quiet">{body}</dd>
        </div>
      ))}
      <div>
        <dt>
          <h3 className="ink">Already covered</h3>
        </dt>
        <dd className="lead">
          Platform, hosting and labs, by {PARTNER.name}.
        </dd>
      </div>
    </dl>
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

const First = () => (
  <>
    <h2>Why back a first edition</h2>
    <div className="row" style={vars({ "--cols": "1.1fr 1fr" })}>
      <div className="self-end">
        <Bars
          title={`Cost for each student, at ${EVENT.players} players`}
          data={PER_STUDENT}
          before="₹"
          height={235}
          highlight="max"
        />
      </div>
      <div className="stack gap-[1.2em] self-end">
        <div>
          <h3>Founding partner</h3>
          <p className="lead quiet mt-[0.3em]">
            You are there from the start of the club’s flagship CTF.
          </p>
        </div>
        <div>
          <h3>Small cost, right people</h3>
          <p className="lead quiet mt-[0.3em]">
            Gold works out to about ₹167 a student, Silver to about ₹83.
          </p>
        </div>
        <div>
          <h3>Real numbers after</h3>
          <p className="lead quiet mt-[0.3em]">
            Every sponsor gets a one-page report.
          </p>
        </div>
      </div>
    </div>
  </>
);

const Value = () => (
  <>
    <h2>The going rate for the top spot</h2>
    <Bars
      title="Starting price of the top sponsor tier at student events in India, in thousand rupees"
      data={TITLE_PRICES}
      ours={0}
      height={215}
    />
    <p className="lead">
      The other four are 2026 hackathons that publish their prices.{" "}
      <span className="ink">
        We match most of them, and every player is there for security.
      </span>
    </p>
  </>
);

const ELSEWHERE = [
  [
    "LA CTF, UCLA",
    "1,285 teams in 2026",
    "From $500",
    "Logo on shirts. Partners can get top teams’ résumés",
  ],
  [
    "@Hack, Montréal",
    "400+ sign-ups in 2026",
    "$1,500 to $15,000",
    "First prize or a challenge in your name, a careers booth",
  ],
  [
    "TU Delft CTF",
    "350 players in 2025",
    "€1,250 to €6,500",
    "A stand, custom challenges, the opening keynote",
  ],
] as const;

const Elsewhere = () => (
  <>
    <h2>Sponsors pay for this abroad</h2>
    <table className="facts others">
      <colgroup>
        <col className="w-[20%]" />
        <col className="w-[20%]" />
        <col className="w-[22%]" />
      </colgroup>
      <thead className="flow:sr-only">
        <tr>
          <th scope="col">Student CTF</th>
          <th scope="col">Size</th>
          <th scope="col">Price</th>
          <th scope="col">What sponsors get</th>
        </tr>
      </thead>
      <tbody>
        {ELSEWHERE.map(([who, size, price, gets]) => (
          <tr key={who}>
            <td>{who}</td>
            <td className="quiet">{size}</td>
            <td>{price}</td>
            <td className="quiet">{gets}</td>
          </tr>
        ))}
        <tr>
          <td className="ours">{EVENT.name}</td>
          <td className="ours">{EVENT.players}+ players expected</td>
          <td className="ours">
            {rupees(TIERS[3].price)} to {rupees(TIERS[0].price)}
          </td>
          <td className="ours">
            Your name in the title, a talk, posts, opted-in résumés
          </td>
        </tr>
      </tbody>
    </table>
  </>
);

const Money = () => (
  <>
    <h2>We never touch your money</h2>
    <table className="facts">
      <thead className="flow:sr-only">
        <tr>
          <th scope="col">You give</th>
          <th scope="col" className="ours">
            It goes to
          </th>
          <th scope="col">How</th>
        </tr>
      </thead>
      <tbody>
        {[
          ["Prize money", "The winners", "You pay them directly"],
          ["Vouchers, licences", "The winners", "You hand them over, at face value"],
          ["T-shirts, stickers", "The vendor", "You order and pay directly"],
        ].map(([what, who, how]) => (
          <tr key={what} className="lead">
            <td>{what}</td>
            <td className="ours">{who}</td>
            <td className="quiet">{how}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="lead">
      The club handles no money.{" "}
      <span className="ink">You see where every rupee went, because you sent it.</span>
    </p>
  </>
);

const Report = () => (
  <>
    <h2>Your report, within a week</h2>
    <div className="row" style={vars({ "--cols": "1fr 1fr 1fr" })}>
      {[
        ["Who played", "How many students took part, on one page."],
        ["What they did", "The results, and the write-ups of how they got in."],
        ["Who to call", "Résumés of the players who opted in, for Title and Gold."],
      ].map(([title, body]) => (
        <div key={title} className="stack">
          <h3>{title}</h3>
          <p className="lead quiet">{body}</p>
        </div>
      ))}
    </div>
    <div className="stack">
      <p className="lead">What LA CTF tells sponsors about its 2026 edition:</p>
      <Tiles
        items={[
          ["1,285", "teams signed up"],
          ["955", "solved at least one"],
          ["12,736", "flags captured"],
        ]}
      />
    </div>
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
          prizes, vouchers or swag. {SITE.place} is NAAC accredited, grade A+.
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

const Sources = () => (
  <>
    <h2>Where the numbers come from</h2>
    <ul className="small grid grid-cols-2 gap-x-[calc(var(--u)*64)] gap-y-[calc(var(--u)*7)] flow:grid-cols-1 flow:gap-4">
      {SOURCES.map(({ on, text, href }) => (
        <li key={href} className="flex gap-[1em]">
          <span className="ink w-[4.2em] flex-none">
            Slide {slideNumber(on)}
          </span>
          <a href={href} className="underline underline-offset-4">
            {text}
          </a>
        </li>
      ))}
    </ul>
    <p className="small quiet max-w-[62em]">
      Turnout is what we reported after each event. {EVENT.players}+ players is
      what we expect, not a count.
    </p>
  </>
);

const SLIDES: readonly (readonly [string, () => ReactNode, string?])[] = [
  ["Cover", Cover],
  ["In one minute", Minute],
  ["Why partner", Why],
  ["Attacks", Attacks],
  ["The cost", Cost],
  ["The law", Law],
  ["The gap", Gap],
  ["The wait", Wait],
  ["Hiring", Hiring],
  ["Gujarat", Gujarat],
  ["AI", Ai],
  ["Recruiters", Recruiters],
  ["Student CTFs", StudentCtfs],
  ["Our year", Year],
  ["Hackverse", Hackverse],
  ["Adani CTF", Adani],
  ["The scoreboard", Close],
  ["The event", How],
  ["Tracks", Tracks],
  ["Timeline", Timeline],
  ["Technical partner", Partner],
  ["What we need", Wanted],
  ["Tiers", Tiers],
  ["Perks", Perks],
  ["First edition", First],
  ["Value", Value],
  ["Other CTFs", Elsewhere],
  ["The money", Money],
  ["The report", Report],
  ["Questions", Questions],
  ["Team", Team],
  ["The ask", Ask, "accent-band"],
  ["Sources", Sources],
];
const slideNumber = (label: string) =>
  SLIDES.findIndex(([name]) => name === label) + 1;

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
                </div>
              </div>
            </div>
          </section>
        ))}
      </DeckShell>
    </>
  );
}
