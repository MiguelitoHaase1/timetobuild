export const hero = {
  eyebrow: "The partner for your software factory",
  heading: "From software factory to outcome factory.",
  /** The part of the heading that gets the coral underline. Must be the end of `heading`. */
  headingAccent: "outcome factory.",
  /** Tiny labels on the squares-to-dots line under the heading. */
  lineLabels: { from: "Software", to: "Outcomes" },
  /** The line under the buttons that says who is behind the site: one person and his agents. */
  ledBy: "I'm Michael Haase. I built Time To Build and I run it myself, with my AI agents.",
  paragraphs: [
    "Anyone can build a software factory.",
    "I make sure yours builds the right things and turns them into business value.",
  ],
  punchline: "Building the factory is a solved problem. Making it produce business outcomes is the unsolved one.",
  primaryCta: "Talk to Michael",
  secondaryCta: "See how I work",
  toolsLabel: "The AI tools software factories are built on",
} as const;

export const film = {
  eyebrow: "A one-minute film",
  heading: "AI at work has one problem.",
  introduction: "Innovators get stopped. I.T. can't see. Everyone else gets left behind. Michael Haase explains it in one minute.",
  title: "AI at work has one problem",
  src: "/videos/ai-at-work-one-problem.mp4",
  poster: "/videos/ai-at-work-one-problem-poster.jpg",
  length: "1 min",
  soundOn: "Sound on",
  soundOff: "Sound off",
  play: "Play the film",
  fullScreen: "Watch full screen",
  mutedHint: "Playing without sound.",
} as const;
