export const SITE = {
  name: "Cyber Security Club",
  short: "CSC",
  place: "Nirma University",
  institute: "Institute of Technology, Nirma University",
  url: "https://csc-itnu.vercel.app",
  description:
    "The Cyber Security Club at Nirma University, Ahmedabad runs hands-on workshops, CTF competitions and expert sessions. Free to join, beginners welcome.",
  motto: "Together we are strong",
  email: "csc.nu@nirmauni.ac.in",
  /** [lat, lon] of the campus. */
  campus: [23.128, 72.542] as const,
} as const;

export const JOIN_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdNvWLwN3m3YPXJs-Df61u1kzIB1N5CtdEZYIO-IBSCDUZCZg/viewform";

export const NAV = [
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/achievements", label: "Achievements" },
  { href: "/team", label: "Team" },
  { href: "/challenge", label: "Challenge" },
  { href: "/studio", label: "Studio" },
  { href: "/contact", label: "Contact" },
] as const;

export const CONTACTS = [
  {
    title: "Email",
    icon: "/icons/email.svg",
    description: "General inquiries",
    contact: "csc.nu@nirmauni.ac.in",
    href: "mailto:csc.nu@nirmauni.ac.in",
  },
  {
    title: "WhatsApp",
    icon: "/icons/whatsapp.svg",
    description: "Join our community",
    contact: "CSC WhatsApp Community",
    href: "https://chat.whatsapp.com/CXXozICnzfT6JtIFmivFZ5?mode=ems_copy_t",
  },
  {
    title: "Instagram",
    icon: "/icons/instagram.svg",
    description: "Follow what we are doing",
    contact: "@csc.itnu",
    href: "https://www.instagram.com/csc.itnu/",
  },
  {
    title: "LinkedIn",
    icon: "/icons/linkedin.svg",
    description: "Connect professionally",
    contact: "Cyber Security Club, ITNU",
    href: "https://www.linkedin.com/company/cyber-security-club-itnu/",
  },
] as const;

export const ACTIVITIES = [
  {
    title: "Workshops and training",
    body: "Regular hands-on workshops on ethical hacking, penetration testing, digital forensics and emerging cybersecurity technologies.",
  },
  {
    title: "CTF competitions",
    body: "We organise and take part in Capture The Flag competitions to sharpen problem-solving skills and practical cybersecurity knowledge.",
  },
  {
    title: "Expert sessions",
    body: "We invite industry experts to give guidance on cybersecurity careers, internships, job opportunities and how the industry really works.",
  },
] as const;

export const FAQ = [
  {
    question: "Are there any prerequisites to participate?",
    answer:
      "No specific prerequisites. We welcome beginners and provide training from basics to advanced levels.",
  },
  {
    question: "Is there a membership fee?",
    answer:
      "No, CSC is completely free to join. All our workshops, events and activities are provided at no cost.",
  },
  {
    question: "What activities does the club organise?",
    answer:
      "Workshops, CTF competitions, expert lectures and hands-on training sessions throughout the academic year.",
  },
  {
    question: "How can I learn more about the club?",
    answer:
      "Contact us directly on LinkedIn. We will get back to you as soon as possible.",
  },
] as const;
