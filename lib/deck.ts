/*
 * Everything the pitch deck says in numbers. The event, its tiers, dates,
 * partner and people come from the club's own Chakravyuh CTF pitch deck. What
 * the club has done before comes from lib/events.ts.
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

export const QUESTIONS = [
  {
    question: "Does the club hold our money?",
    answer:
      "Never. You pay the winners and vendors directly, so you see where every rupee goes.",
  },
  {
    question: "What do we get after it?",
    answer:
      "A one-page report within a week: who played, the results and the write-ups.",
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

/** Percent, India. The first is ISC2, the other two DSCI and SANS. */
export const SKILLS_GAP = [
  { label: "of security teams lack a skill they need", value: 97 },
  { label: "of organisations take 1 to 6 months to hire", value: 84 },
  { label: "of enterprises find few skilled people", value: 73 },
] as const;

/** `on` is the name of a slide in app/deck/page.tsx. They show at its foot. */
export const SOURCES = [
  {
    href: "https://pib.gov.in/PressReleasePage.aspx?PRID=2244504",
    on: "Attacks",
    text: "PIB",
  },
  {
    href: "https://in.newsroom.ibm.com/India-Records-its-Highest-Average-Cost-of-a-Data-Breach-2026",
    on: "Attacks",
    text: "IBM",
  },
  {
    href: "https://www.isc2.org/Insights/2026/09/research-india-cybersecurity-workforce-reaches-a-turning-point-skills-ai",
    on: "The gap",
    text: "ISC2",
  },
  {
    href: "https://www.dsci.in/resource/content/indian-cyber-security-skilling-landscape-2025-2026",
    on: "The gap",
    text: "DSCI and SANS",
  },
  {
    href: "https://kpmg.com/in/en/insights/2026/09/capture-the-flag-2026-campus-edition.html",
    on: "Recruiters",
    text: "KPMG",
  },
  {
    href: "https://internshala.com/competitions/inctf-2026/",
    on: "Recruiters",
    text: "InCTF",
  },
  {
    href: "https://felicity.iiit.ac.in/infinium/",
    on: "Recruiters",
    text: "Deccan CTF",
  },
  {
    href: "https://www.isc2.org/Insights/2025/06/cybersecurity-hiring-trends-study",
    on: "Recruiters",
    text: "ISC2",
  },
  {
    href: "https://barracks.army/",
    on: "Technical partner",
    text: "barracks.army",
  },
] as const;
