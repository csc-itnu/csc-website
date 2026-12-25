export interface Message {
  from: string;
  text: string;
  phish: boolean;
  why: string;
}

/** Invented messages. The addresses use names that can never be real. */
export const MESSAGES: readonly Message[] = [
  {
    from: "mail-admin@col1ege.example",
    phish: true,
    text: "Your mailbox is full. Sign in within 2 hours or lose your mail.",
    why: "The l in “col1ege” is the number one, and the deadline is there to stop you thinking.",
  },
  {
    from: "library@college.example",
    phish: false,
    text: "Your book is due on Friday. You can renew it from the library website.",
    why: "No link and no threat. It tells you to go to the site yourself.",
  },
  {
    from: "+91 number you don’t know",
    phish: true,
    text: "Hi, it’s your professor. I’m stuck in a meeting. Buy 3 gift cards and send me the codes.",
    why: "Urgent, secret and paid in gift cards. Call the person on a number you already have.",
  },
  {
    from: "A bank you just signed in to",
    phish: false,
    text: "Your sign-in code is 481 922. Do not share it with anyone.",
    why: "You asked for it a moment ago. If you had not, someone else would have your password.",
  },
  {
    from: "careers@dream-internship.example",
    phish: true,
    text: "You are selected! Send a photo of your ID and a ₹999 deposit to confirm.",
    why: "Real jobs pay you. They do not charge you to start.",
  },
  {
    from: "Class group, from your class rep",
    phish: false,
    text: "The 5 pm lab has moved upstairs. It’s on the timetable too.",
    why: "It asks you for nothing, and you can check it somewhere else.",
  },
  {
    from: "A sticker on the canteen counter",
    phish: true,
    text: "Scan to pay. (The QR code is stuck on top of another QR code.)",
    why: "Anyone can print a sticker. Check the name on your screen before you pay.",
  },
  {
    from: "delivery@parcel-track.example",
    phish: true,
    text: "You won a phone! Pay ₹49 for delivery to claim it.",
    why: "You never entered, and prizes do not come with a bill.",
  },
];
