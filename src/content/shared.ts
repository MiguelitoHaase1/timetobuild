export const contact = {
  name: "Michael Haase",
  email: "michael@timetobuild.ai",
  phone: { label: "+45 93 86 46 47", href: "tel:+4593864647" },
  domain: "timetobuild.ai",
  bookingText: "Book 15 minutes with me",
  mainText: "Start with a short call.",
  expandedText: "For CTOs, CEOs and product leaders at companies already building their software factory, who can see the next chapter: customers building on top of it.",
} as const;

/** The "Why me" block above the closing call to action. First person throughout. The career itself is in career.ts. */
export const michael = {
  eyebrow: "Why me",
  photo: "/michael-haase-pink.jpg",
  lead: "I'm Michael Haase. I have seen from the inside what it takes to turn AI-built software into outcomes.",
  linkedin: {
    label: "My LinkedIn profile",
    url: "https://www.linkedin.com/in/%F0%9F%8C%B1-michael-haase-5722b46/",
  },
} as const;

/**
 * Below Michael's CV: who he brings in when a job needs more than one person.
 * Michael chose the four names and logos on 12 Dec 2026 and asks each company himself. If one says no, take its row out here and its name out of `body`.
 */
export const partners = {
  heading: "Time To Build is a one-man band.",
  body: "When a job needs more people, I can bring in Heyra, Implement Consulting Group, Institute of AI or Framna. I put the team together, and I stay responsible for the result.",
  label: "Companies I bring in",
  companies: [
    { name: "Heyra", logo: "/logos/partners/heyra.svg", url: "https://heyra.ai" },
    { name: "Implement Consulting Group", logo: "/logos/partners/implement.svg", url: "https://implementconsultinggroup.com" },
    { name: "Institute of AI", logo: "/logos/partners/institute-of-ai.png", url: "https://www.instituteof.ai" },
    { name: "Framna", logo: "/logos/partners/framna.svg", url: "https://framna.com" },
  ],
} as const;

export const site = {
  name: "Time To Build",
  closingBody: "I work with a handful of companies at a time. Let's discuss how an outcome factory could work for your company.",
  independence: "Time To Build is an independent one-person consultancy run by Michael Haase. I am not Lovable and I do not speak for Lovable. Product names and logos belong to their owners.",
  nav: [
    { label: "Software Factory", href: "#why" },
    { label: "The problem", href: "#problem" },
    { label: "My approach", href: "#approach" },
    { label: "What you gain", href: "#impact" },
  ],
  headerCta: "Get in touch",
  /** Where every "get in touch" button leads (Michael, 13 Dec 2026). It was a pop-up before. */
  bookingPage: "/hej",
} as const;

export const cta = {
  primary: "Start the Conversation",
  secondary: "Take the Assessment",
} as const;
