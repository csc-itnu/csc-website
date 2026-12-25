const gallery = (episode: 1 | 2, shots: readonly number[]) =>
  shots.map(
    (shot) =>
      `https://ik.imagekit.io/cscitnu/hackverse-episode-${episode}/${shot}.jpg`,
  );

export interface ClubEvent {
  slug: string;
  title: string;
  /** Short name for charts and tight spaces. */
  short: string;
  /** "YYYY-MM-DD" */
  date: string;
  time: string;
  venue: string;
  /** Reported turnout; the club publishes these as "300+". */
  turnout: number;
  summary: string;
  /** What was on the programme, from the event's own poster. */
  covered?: readonly string[];
  image: string;
  imageAlt: string;
  gallery?: readonly string[];
}

/** Oldest first. */
export const EVENTS: readonly ClubEvent[] = [
  {
    slug: "cyber-awareness-session",
    title: "Cyber Awareness Session",
    short: "Awareness",
    date: "2025-03-05",
    time: "9:30 AM to 11:30 AM",
    venue: "E Block",
    turnout: 120,
    summary:
      "Dr. Uday Pratap Rao guided our M.Tech. in Cybersecurity students to a safe digital world. The session focused on best practices for digital hygiene and awareness against social engineering attacks.",
    image: "/events/cyber-awareness.webp",
    imageAlt:
      "A speaker writes on a whiteboard for students seated at computers",
  },
  {
    slug: "csgc-2.0-briefing",
    title: "CSGC 2.0 Briefing",
    short: "CSGC 2.0",
    date: "2025-03-28",
    time: "12:30 PM to 2:30 PM",
    venue: "W 501",
    turnout: 100,
    summary:
      "Mr. Hemang Prakhar introduced students to the Cybersecurity Grand Challenge 2.0. The session covered the rules, objectives and strategies for taking part in the competition.",
    image: "/events/csgc-briefing.webp",
    imageAlt:
      "Speakers and a full classroom of students pose for a group photo",
  },
  {
    slug: "expert-lecture-careers",
    title: "Expert Lecture on Careers in Cybersecurity",
    short: "Careers",
    date: "2025-07-29",
    time: "9:50 AM to 11:40 AM",
    venue: "W 501",
    turnout: 150,
    summary:
      "Mr. Sandip Jadav shared his industry experience and guided students through the career paths available, with key insights to help them kickstart a career in cybersecurity.",
    image: "/events/expert-lecture.webp",
    imageAlt:
      "Students gather around the speaker at the front of a lecture hall",
  },
  {
    slug: "hackverse-episode-1",
    title: "Hackverse Episode 1: The Journey Begins",
    short: "Hackverse 1",
    date: "2025-10-08",
    time: "12:30 PM to 2:30 PM",
    venue: "C Auditorium",
    turnout: 300,
    summary:
      "A live demonstration exploring vulnerabilities, data breaches and the dark web. Students learned the foundations of cybersecurity and how to protect against common threats.",
    covered: [
      "Live hacking demonstrations",
      "Secrets of the dark web",
      "Dorking the matrix",
    ],
    image: "https://ik.imagekit.io/cscitnu/hackverse-episode-1/28.jpg",
    imageAlt: "Hundreds of students fill the red seats of C Auditorium",
    gallery: gallery(1, [15, 19, 21, 25, 4, 6, 11, 1, 28]),
  },
  {
    slug: "hackverse-episode-2",
    title: "Hackverse Episode 2: Access Granted",
    short: "Hackverse 2",
    date: "2025-12-30",
    time: "12:30 PM to 2:30 PM",
    venue: "C Auditorium",
    turnout: 250,
    summary:
      "A live demonstration exploring Windows malware, Android spyware and digital espionage, with in-depth insights into the world of offensive security.",
    covered: ["Windows malware", "Android spyware", "Digital espionage"],
    image: "https://ik.imagekit.io/cscitnu/hackverse-episode-2/63.jpg",
    imageAlt: "A packed auditorium watches a live demo on the big screen",
    gallery: gallery(2, [9, 63, 32, 14, 88, 30, 45, 43, 11]),
  },
];

export const NEWEST_FIRST = EVENTS.toReversed();

export const TOTAL_TURNOUT = EVENTS.reduce((sum, e) => sum + e.turnout, 0);

const long = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
  year: "numeric",
});
export const formatDate = (date: string) =>
  long.format(new Date(`${date}T00:00:00Z`));

/** ImageKit resizes on the fly; local files are served as they are. */
export const sized = (src: string, width: number) =>
  src.startsWith("https://ik.imagekit.io/") ? `${src}?tr=w-${width},q-75` : src;
