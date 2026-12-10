export const contact = {
  name: "Michael Haase",
  email: "michael@timetobuild.ai",
  domain: "timetobuild.ai",
  bookingUrl: "https://hej-michael.lovable.app",
  bookingText: "Book 15 minutes with me",
  mainText: "Start with a short call.",
  expandedText: "For CTOs, CEOs and product leaders at companies already building their software factory, who can see the next chapter: customers building on top of it.",
} as const;

/** The "Why me" block above the closing call to action. First person throughout. The career itself is in career.ts. */
export const michael = {
  eyebrow: "Why me",
  photo: "/michael-haase-headshot.jpg",
  lead: "I'm Michael Haase. I have seen from the inside what it takes to turn AI-built software into outcomes.",
  /** Says it plainly: one person and his agents. */
  solo: "I run Time To Build myself. My AI agents do the heavy lifting.",
  thesis: "My thesis: software for one, by one.",
  linkedin: {
    label: "My LinkedIn profile",
    url: "https://www.linkedin.com/in/%F0%9F%8C%B1-michael-haase-5722b46/",
  },
} as const;

export const site = {
  name: "Time To Build",
  closingHeading: "Ready for an outcome factory?",
  closingBody: "I work with a handful of companies at a time. Let's talk about what an outcome factory could mean for yours.",
  independence: "Time To Build is an independent one-person consultancy run by Michael Haase. I am not Lovable and I do not speak for Lovable. Product names and logos belong to their owners.",
  nav: [
    { label: "Why now", href: "#why" },
    { label: "Deliverables", href: "#approach" },
    { label: "Outcomes", href: "#impact" },
  ],
  headerCta: "Get in touch",
} as const;

export const cta = {
  primary: "Start the Conversation",
  secondary: "Take the Assessment",
} as const;
