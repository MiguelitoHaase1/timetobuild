export const contact = {
  name: "Michael Haase",
  email: "michael@timetobuild.ai",
  domain: "timetobuild.ai",
  bookingUrl: "https://hej-michael.lovable.app",
  bookingText: "Book 15 minutes with Michael",
  mainText: "Start with a short call.",
  expandedText: "For CTOs, CEOs and product leaders at companies already building their software factory, who can see the next chapter: customers building on top of it.",
} as const;

/** The "Why Michael" block above the closing call to action. */
export const michael = {
  eyebrow: "Why Michael",
  photo: "/michael-haase-headshot.jpg",
  lead: "Michael Haase: Country Head for Denmark at Lovable, one of the masters of the software factory. He has seen from the inside what it takes to turn AI-built software into outcomes.",
  career: "Before that: VP of Product Software at Jabra, Senior Director of Digital Health at Novo Nordisk, and founder of Plant Jammer.",
  thesis: "His thesis: software for one, by one.",
} as const;

export const site = {
  name: "Time To Build",
  closingHeading: "Ready for an outcome factory?",
  closingBody: "We work with a handful of companies at a time. Let's talk about what an outcome factory could mean for yours.",
  independence: "Time To Build is an independent consultancy. We are not Lovable and we do not speak for Lovable. Product names and logos belong to their owners.",
  nav: [
    { label: "Why now", href: "#why" },
    { label: "Approach", href: "#approach" },
    { label: "Outcomes", href: "#impact" },
  ],
  headerCta: "Get in touch",
} as const;

export const cta = {
  primary: "Start the Conversation",
  secondary: "Take the Assessment",
} as const;
