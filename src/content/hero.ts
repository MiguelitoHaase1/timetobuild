export const hero = {
  eyebrow: "The partner for your software factory",
  heading: "From software factory to outcome factory.",
  /** The part of the heading that gets the coral underline. Must be the end of `heading`. */
  headingAccent: "outcome factory.",
  /** What the moving picture under the heading shows, for screen readers. */
  illustrationLabel:
    "Code rolls out of the software factory, passes through discovery with customers, and comes out as happy customers, hit targets and growth.",
  paragraphs: [
    // Non-breaking spaces keep each quoted phrase on one line.
    "I help your AI-assisted software engineers go from “create\u00a0code\u00a0fast” to “build\u00a0business\u00a0value”.",
  ],
  punchline: "Deploying code fast is a solved problem. Producing business outcomes is not.",
  /** Who the punchline is pinned on. A joke: he never shipped code. */
  punchlineBy: "William Shakespeare, 1601",
  /** The First Folio engraving by Martin Droeshout, 1623. Public domain, via Wikimedia Commons. */
  punchlinePortrait: {
    src: "/shakespeare-droeshout.jpg",
    alt: "William Shakespeare, engraved by Martin Droeshout for the First Folio, 1623",
  },
} as const;

/** One of Michael's own videos. It opens in place from a small box with his photo (see VideoBox). */
export interface SiteVideo {
  src: string
  poster: string
  /** What the video is, for screen readers. */
  title: string
  /** The words on the closed box. */
  label: string
  /** Running time, shown on the closed box. */
  length: string
}

/** Michael on camera: where the AI speed went, and what the best teams do instead. On the first screen. */
export const heroVideo: SiteVideo | null = {
  src: "/videos/ttb-intro-short.mp4",
  poster: "/videos/ttb-intro-short-poster.jpg",
  title: "Time To Build in 90 seconds: Michael Haase on why fast AI delivery needs discovery",
  label: "Watch me explain it in 90 seconds",
  length: "1:29",
};

/** The full version: the problem, the three habits, the service model. In the problem section, beside the slides. */
export const fullStoryVideo: SiteVideo = {
  src: "/videos/ttb-intro-long.mp4",
  poster: "/videos/ttb-intro-long-poster.jpg",
  title: "The whole story in four minutes: from software factory to outcome factory",
  label: "Watch the whole story",
  length: "4:06",
};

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
