/**
 * Solve counts and points are read off the scoreboard behind the team in
 * the prize photo (31 July 2026).
 */
export const ADANI = {
  title: "Adani National Inter University CTF Championship",
  host: "Hosted by Adani Group",
  result: "First runner-up",
  prize: 300_000,
  date: "2026-07-31",
  summary:
    "Students from Nirma University competed against university teams from across India in challenges covering web security, binary analysis, network forensics and cryptography.",
  photo: "/achievements/adani-ctf-2026.webp",
  photoAlt:
    "The Nirma University team on stage with a trophy and a cheque for three lakh rupees, in front of the CTF scoreboard",
  solved: 39,
  challenges: 46,
  points: 26_826,
  maxPoints: 36_701,
  /** Challenges solved by each of the top nine teams, first place first. */
  board: [42, 39, 38, 38, 30, 27, 18, 10, 8],
} as const;

export const AREAS = [
  {
    key: "web",
    title: "Web exploitation",
    body: "Finding and using flaws in websites: injection, broken logins, leaky APIs.",
  },
  {
    key: "pwn",
    title: "Binary PWN",
    body: "Taking control of a compiled program by abusing how it handles memory.",
  },
  {
    key: "crypto",
    title: "Cryptography",
    body: "Breaking weak ciphers and the mistakes people make with strong ones.",
  },
  {
    key: "forensics",
    title: "Digital forensics",
    body: "Rebuilding what happened from disks, memory and captured network traffic.",
  },
] as const;
export type AreaKey = (typeof AREAS)[number]["key"];
