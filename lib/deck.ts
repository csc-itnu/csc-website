/*
 * Everything the pitch deck says in numbers. The event, its tiers, dates,
 * partner and people come from the club's own Chakravyuh CTF pitch deck. What
 * the club has done before comes from lib/events.ts and lib/achievements.ts.
 * Outside numbers are on the pages listed under SOURCES. Change them here,
 * then run `pnpm run deck-pdf`.
 */

export const DECK_PDF = "/csc-pitch-deck.pdf";
export const DECK_LINK = { href: "/deck", label: "Pitch deck" } as const;

const money = new Intl.NumberFormat("en-IN");
export const rupees = (amount: number) => `₹${money.format(amount)}`;

/* ---- The event ---- */

export const EVENT = {
  name: "Chakravyuh CTF",
  dates: "12 to 14 February 2027",
  deadline: "10 January 2027",
  hours: 48,
  /** Expected, not counted yet. */
  players: 300,
  teamSize: 4,
} as const;

export const TRACKS = [
  {
    title: "Web security",
    body: "Broken logins, injection and leaky APIs in websites.",
  },
  {
    title: "Linux and Windows",
    body: "Getting into a machine, then becoming its administrator.",
  },
  {
    title: "AI and bug bounty",
    body: "Finding real flaws and writing them up. The reports are scored.",
  },
  {
    title: "OSINT",
    body: "Finding a person, a place or a mistake using only what is public.",
  },
  {
    title: "Reverse engineering",
    body: "Taking a finished program apart to learn what it does.",
  },
  { title: "Misc", body: "Everything that fits nowhere else." },
] as const;

/** `kind` picks the colour, `icon` the picture in components/deck/pixels.tsx. */
export const TIMELINE = [
  { when: "10 January", what: "Sponsors confirm", icon: "contract", kind: "you" },
  { when: "15 January", what: "Registration opens", icon: "list", kind: "" },
  { when: "Late January", what: "Challenge testing", icon: "bug", kind: "" },
  { when: "11 February", what: "Registration closes", icon: "lock", kind: "" },
  {
    when: "12 February",
    what: "Opening stream, 48-hour CTF begins",
    icon: "flag",
    kind: "live",
  },
  {
    when: "14 February",
    what: "CTF ends, closing stream and results",
    icon: "trophy",
    kind: "live",
  },
  {
    when: "Within a week",
    what: "Certificates, write-ups and sponsor report",
    icon: "award",
    kind: "after",
  },
] as const;

export const PARTNER = {
  name: "Barracks Technologies",
  role: "Title sponsor and technical partner",
  mark: "/partners/barracks.webp",
} as const;

export const WANTED = [
  {
    title: "Prizes",
    body: "Rewards for the top teams, paid or given directly to the winners.",
  },
  {
    title: "Vouchers and licences",
    body: "Training subscriptions, certification vouchers or tool licences.",
  },
  {
    title: "Swag",
    body: "T-shirts, stickers or merchandise, ordered and paid for with the vendor.",
  },
  {
    title: "People",
    body: "Speakers, mentors, or judges for the challenges scored on a report.",
  },
  { title: "Hiring", body: "Internship interviews for the top teams." },
] as const;

export const TIERS = [
  {
    name: "Title",
    price: 100_000,
    give: "Top prizes paid directly to winners, or vouchers of that value",
    gets: ["Your name in the title", "10-minute opening talk", "Opted-in résumés"],
  },
  {
    name: "Gold",
    price: 50_000,
    give: "Prizes paid directly to winners, or vouchers and licences",
    gets: ["Logo on the stream", "3 posts and a reel", "Opted-in résumés"],
  },
  {
    name: "Silver",
    price: 25_000,
    give: "T-shirts or swag, or beginner prizes",
    gets: ["Logo on posters", "2 posts", "Two shout-outs"],
  },
  {
    name: "Supporter",
    price: 10_000,
    give: "Vouchers, certificates or goodies",
    gets: ["Logo on the website", "Shared thank-you post", "Mention at the closing"],
  },
] as const;

/** One row a perk: what Title, Gold, Silver and Supporter get. */
export const PERKS = [
  ["Your name in the event title", "Yes", "", "", ""],
  ["Logo on the website", "Largest", "Yes", "Yes", "Yes"],
  ["Logo on posters", "Largest", "Yes", "Yes", ""],
  ["Logo on the stream", "Largest", "Yes", "", ""],
  ["Instagram posts", "3", "2", "1", "1 shared"],
  ["Instagram reels", "2", "1", "", ""],
  ["LinkedIn posts", "2", "1", "1", ""],
  ["On the stream", "10-min talk", "", "Shout-outs", "Mention"],
  ["Résumés of players who opt in", "Yes", "Yes", "", ""],
  ["Report after the event", "Yes", "Yes", "Yes", "Yes"],
] as const;

/** What a tier costs for each student we expect, in rupees. */
export const PER_STUDENT = TIERS.map(({ name, price }) => ({
  name,
  value: Math.round(price / EVENT.players),
}));

export const QUESTIONS = [
  {
    question: "Does the club hold our money?",
    answer:
      "Never. Your support goes straight to the winners and the vendors.",
  },
  {
    question: "Can we give things instead?",
    answer:
      "Yes. Vouchers, licences, prizes and swag count at face value towards a tier.",
  },
  {
    question: "What if the platform fails?",
    answer:
      "Barracks Technologies runs it, with live technical support through all 48 hours.",
  },
  {
    question: "How do you stop cheating?",
    answer: "Fair-play monitoring runs for the whole event.",
  },
  {
    question: "Whose résumés do we get?",
    answer: "Only those of players who opt in.",
  },
] as const;

/** Drawn as pixel people, see components/deck/pixels.tsx. */
export const LEADS = [
  { name: "Dhruv Padhiyar", role: "President", kind: "founder" },
  { name: "Dhruv Matariya", role: "Vice President", kind: "cap" },
  { name: "Manthan Bhatt", role: "Technical Head", kind: "hood" },
  { name: "Kashyap Vadher", role: "Technical Head", kind: "goggles" },
] as const;

export const FACULTY = [
  { role: "Patron", who: "Dr. Himanshu Soni", post: "Director, SoT" },
  { role: "Chairman", who: "Dr. Ankit Thakkar", post: "HoD, CSE" },
  {
    role: "Faculty advisors",
    who: "Dr. Chandan Trivedi, Dr. Aparna Kumari",
    post: "",
  },
] as const;

/* ---- Outside numbers. Each is on the page named for it in SOURCES. ---- */

/** Incidents tracked by CERT-In, in lakh. */
export const INCIDENTS = [
  { name: "2021", value: 14 },
  { name: "2022", value: 13.9 },
  { name: "2023", value: 15.9 },
  { name: "2024", value: 20.4 },
  { name: "2025", value: 29.4 },
] as const;

/** Average cost of a data breach in India, in crore rupees. IBM. */
export const BREACH_COST = [
  { name: "2024", value: 19.5 },
  { name: "2025", value: 22 },
  { name: "2026", value: 25.5 },
] as const;

/** Percent of respondents in India, ISC2 workforce study. */
export const SKILLS_GAP = [
  { label: "need at least one skill they don’t have", value: 97 },
  { label: "have already been hurt by a skills gap", value: 85 },
  { label: "call the need critical or significant", value: 74 },
] as const;

/** Percent, DSCI and SANS, India, 2025 to 2026. */
export const HIRING_PAIN = [
  { label: "of organisations take one to six months to fill a role", value: 84 },
  { label: "of enterprises find few skilled candidates", value: 73 },
  { label: "of enterprises see too little hands-on skill", value: 63 },
] as const;

/** Change in demand, July to September 2026, percent. */
export const HIRING_SHARE = [
  { name: "Apr to Jun", value: 9.1 },
  { name: "Jul to Sep", value: 10.6 },
] as const;

export const GIFT_CITY = [
  { name: "At the start", value: 2300 },
  { name: "Now", value: 12_000 },
] as const;

export const DAWGCTF = [
  { name: "2023", value: 414 },
  { name: "2025", value: 789 },
] as const;
export const DELFT = [
  { name: "2024", value: 200 },
  { name: "2025", value: 350 },
] as const;

/** What the top sponsor pays, in thousands of rupees. */
export const TITLE_PRICES = [
  { name: "Chakravyuh CTF", value: TIERS[0].price / 1000 },
  { name: "Hack4Humanity", value: 100 },
  { name: "Codemahotsav", value: 100 },
  { name: "HackBaroda", value: 100 },
  { name: "Flying Wings, IITJ", value: 200 },
] as const;

/** `on` is the name of a slide in app/deck/page.tsx. */
export const SOURCES = [
  {
    href: "https://pib.gov.in/PressReleasePage.aspx?PRID=2244504",
    on: "Attacks",
    text: "CERT-In incidents, 2021 to 2025: PIB",
  },
  {
    href: "https://in.newsroom.ibm.com/India-Records-its-Highest-Average-Cost-of-a-Data-Breach-2026",
    on: "The cost",
    text: "Cost of a data breach in India: IBM, August 2026",
  },
  {
    href: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf",
    on: "The law",
    text: "Data protection rules and penalties: PIB, November 2025",
  },
  {
    href: "https://www.isc2.org/Insights/2026/09/research-india-cybersecurity-workforce-reaches-a-turning-point-skills-ai",
    on: "The gap",
    text: "Skills gaps in India: ISC2, September 2026",
  },
  {
    href: "https://www.dsci.in/resource/content/indian-cyber-security-skilling-landscape-2025-2026",
    on: "The wait",
    text: "Security hiring in India: DSCI and SANS, May 2026",
  },
  {
    href: "https://yourstory.com/enterprise-story/2026/11/gccs-increase-hiring-of-techies-with-ai-data-cybersecurity-skills",
    on: "Hiring",
    text: "Global centres’ hiring: Quess, in YourStory, 2026",
  },
  {
    href: "https://deshgujarat.com/2026/12/22/gift-city-emerges-as-key-gcc-hub-top-10-centres-employ-around-12000-professionals/",
    on: "Gujarat",
    text: "GIFT City and policy: DeshGujarat, December 2026",
  },
  {
    href: "https://www.hackerone.com/press-release/hackerone-report-finds-210-spike-ai-vulnerability-reports-amid-rise-ai-autonomy",
    on: "AI",
    text: "AI flaws and bounties: HackerOne, October 2025",
  },
  {
    href: "https://kpmg.com/in/en/insights/2026/09/capture-the-flag-2026-campus-edition.html",
    on: "Recruiters",
    text: "KPMG in India, Capture the Flag 2026, campus edition",
  },
  {
    href: "https://internshala.com/competitions/inctf-2026/",
    on: "Recruiters",
    text: "InCTF 2026: listing on Internshala",
  },
  {
    href: "https://felicity.iiit.ac.in/infinium/",
    on: "Recruiters",
    text: "Deccan CTF: Infinium ’26, IIIT Hyderabad",
  },
  {
    href: "https://www.isc2.org/Insights/2025/06/cybersecurity-hiring-trends-study",
    on: "Recruiters",
    text: "Survey of 929 hiring managers: ISC2, June 2025",
  },
  {
    href: "https://umbccd.umbc.edu/documents/sponsorship-packet-spring-2026.pdf",
    on: "Student CTFs",
    text: "DawgCTF: UMBC sponsorship packet, 2025 to 2026",
  },
  {
    href: "https://ctf.ewi.tudelft.nl/TU_Delft_CTF_2026_Sponsorship_Prospectus.pdf",
    on: "Student CTFs",
    text: "TU Delft CTF: sponsorship prospectus, 2026",
  },
  {
    href: "https://ctftime.org/event/2915",
    on: "Student CTFs",
    text: "BackdoorCTF 2025, IIT Roorkee: CTFtime",
  },
  {
    href: "https://barracks.army/",
    on: "Technical partner",
    text: "Barracks Technologies: barracks.army",
  },
  {
    href: "https://iitj.ac.in/flying-wings/en/sponsor",
    on: "Value",
    text: "Sponsor prices: Flying Wings, IIT Jodhpur, 2026",
  },
  {
    href: "https://hack4humanity.brainallianz.org/sponsorship-prospectus.pdf",
    on: "Value",
    text: "Sponsor prices and budget: Hack4Humanity, Pune, 2026",
  },
  {
    href: "https://codemahotsav.in/",
    on: "Value",
    text: "Sponsor prices: Codemahotsav, Pune, 2026",
  },
  {
    href: "https://steadfast-tuba-965.notion.site/HACKBARODA-2026-SPONSORSHIP-32d57cbc9eff80a4bc4affef3a9c7d75",
    on: "Value",
    text: "Sponsor prices: HackBaroda, Vadodara, 2026",
  },
  {
    href: "https://lac.tf/sponsorship.pdf",
    on: "Other CTFs",
    text: "LA CTF: UCLA sponsorship packet, 2027",
  },
  {
    href: "https://athackctf.com/pdfs/athack-2027-sponsor-kit.pdf",
    on: "Other CTFs",
    text: "@Hack: Concordia sponsor kit, 2027",
  },
] as const;
