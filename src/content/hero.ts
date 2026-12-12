export const hero = {
  eyebrow: "The partner for your software factory",
  heading: "From software factory to outcome factory.",
  /** The part of the heading that gets the yellow marker. Must be the end of `heading`. */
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

/**
 * Where the site's video files live. They sit in Supabase Storage, not in public/, because every
 * Vercel deploy kept its own copy of them: about 100 MB a deploy, which filled the free plan's
 * 10 GB of deployment storage on 11 Dec 2026. Posters stay in public/videos/; they are small.
 * The source files are kept in media/videos/, which .vercelignore leaves out of every deploy.
 */
export const VIDEO_HOST = "https://xwxsrsybllifbivhgojl.supabase.co/storage/v1/object/public/timetobuild-media/videos"

/** One of Michael's own videos. Closed it is a drawing with his face in the corner; it plays in the same frame (see VideoFigure). */
export interface SiteVideo {
  src: string
  /** The player's picture until it starts. Never shown while the video is closed. */
  poster: string
  /** Michael's face, cut from this same video. Shown in the corner while the video is closed. */
  face: string
  /** Seconds to skip at the start: a blank title card, or an opening line that no longer fits where the video sits. */
  startAt?: number
  /** What the video is, for screen readers. */
  title: string
  /** One line saying what the video is about. Under 35 characters, so it stays on one line on a phone. */
  label: string
  /** Running time as m:ss, shown in the play button. */
  length: string
}

/** Michael on camera: where the AI speed went, and what the best teams do instead. On the first screen. */
export const heroVideo: SiteVideo | null = {
  src: `${VIDEO_HOST}/ttb-intro-short.mp4`,
  poster: "/videos/ttb-intro-short-poster.jpg",
  face: "/videos/ttb-intro-short-face.jpg",
  startAt: 0.5,
  title: "Time To Build in 90 seconds: Michael Haase on why fast AI delivery needs discovery",
  label: "Time To Build in 90 seconds",
  length: "1:29",
};

/** The problem only: the trap Michael fell into himself, and how speed turns into feature slop. Under the picture in the problem section. */
export const problemVideo: SiteVideo = {
  src: `${VIDEO_HOST}/ttb-speed-liability.mp4`,
  poster: "/videos/ttb-speed-liability-poster.jpg",
  face: "/videos/ttb-speed-liability-face.jpg",
  title: "How speed becomes a liability: why a fast software factory ships feature slop",
  label: "How speed becomes a liability",
  length: "1:29",
};

/** The turn: what about 100 companies do with AI, and what the five that take discovery seriously do differently: learn, decide, adapt. Under the statement that opens the approach section. */
export const approachVideo: SiteVideo = {
  src: `${VIDEO_HOST}/ttb-five-companies.mp4`,
  poster: "/videos/ttb-five-companies-poster.jpg",
  face: "/videos/ttb-five-companies-face.jpg",
  title: "What I learned from 100 companies: the few that put AI on discovery too, and their three habits",
  label: "What I learned from 100 companies",
  length: "1:01",
};

/** The good story, above the two posters in "What you gain": go deep at the core, go broad at the edge, with the Jabra headset as the example. Michael opens and closes it on camera, outdoors (11 Dec 2026). */
export const outcomesVideo: SiteVideo = {
  src: `${VIDEO_HOST}/ttb-the-outcomes.mp4`,
  poster: "/videos/ttb-the-outcomes-poster.jpg",
  face: "/videos/ttb-the-outcomes-face.jpg",
  // Skips "So far I told you what not to do": the approach section now comes first. It starts on "What happens when you do it right?"
  startAt: 9.5,
  title: "What happens when you use a software factory right: deep at the core, broad at the edge",
  label: "What Jabra headsets taught me",
  length: "1:50",
};

export const film = {
  eyebrow: "A one-minute film",
  heading: "AI at work has one problem.",
  introduction: "Innovators get stopped. I.T. can't see. Everyone else gets left behind. Michael Haase explains it in one minute.",
  title: "AI at work has one problem",
  src: `${VIDEO_HOST}/ai-at-work-one-problem.mp4`,
  poster: "/videos/ai-at-work-one-problem-poster.jpg",
  length: "1 min",
  soundOn: "Sound on",
  soundOff: "Sound off",
  play: "Play the film",
  fullScreen: "Watch full screen",
  mutedHint: "Playing without sound.",
} as const;
