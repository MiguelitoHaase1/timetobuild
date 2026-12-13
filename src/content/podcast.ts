/** Where the site's audio lives: Supabase Storage, beside the videos and for the same reason (see VIDEO_HOST in hero.ts). */
export const AUDIO_HOST = "https://xwxsrsybllifbivhgojl.supabase.co/storage/v1/object/public/timetobuild-media/audio"

/**
 * The whole of Time To Build as a short podcast, for somebody who can't look at a screen: driving, walking, cycling or cooking.
 * The words are Michael's own (13 Dec 2026), tightened. The player sits right after the Shakespeare quote (lab/Podcast.tsx).
 */
export const podcast = {
  src: `${AUDIO_HOST}/ttb-podcast-v1.mp3`,
  /** On the phone's lock screen, and over the seek bar once it plays. */
  title: "Time To Build: the short version",
  artist: "Michael Haase",
  /** The lock screen picture: 512px square, in public/. */
  artwork: "/podcast-cover.png",
  /** Running time as m:ss. Shown before anything is loaded, so it is written here and not read from the file.
   *  Measured on ttb-podcast-v1.mp3 with ffprobe, 13 Dec 2026: 446.4 seconds. Change both numbers when the file changes. */
  length: "7:26",
  /** The same running time in seconds, for the seek bar until the file has said its own. */
  seconds: 446,
  /** When it fits: four small drawings over the words, each with one of these under it. The invite points at them. */
  moments: ["Driving", "Walking", "Cycling", "Cooking"],
  invite: "Want to listen to a short version of Time To Build while you do one of these?",
  offer: "Here's a 7-minute podcast for you, just for that.",
  /** Who it is not for. */
  otherwise: "If you can look at a screen, this page is better.",
  /** On a phone, after 15 seconds: a small box at the bottom of the screen with this line, the drawings and a play button. */
  boxLine: "Want to just listen?",
  boxLabel: "The page as a podcast",
  boxClose: "Close, and don't show this again",
  listen: "Listen",
  play: "Play",
  pause: "Pause",
  /** Seconds the two skip buttons jump. */
  skip: 15,
  back: "Back 15 seconds",
  forward: "Forward 15 seconds",
  position: "Position in the podcast",
  /** Under the controls while it plays. */
  locked: "It keeps playing when you lock your phone.",
  loading: "Loading the podcast.",
  failed: "The podcast didn't load. Press play to try again.",
  /** The same, beside the small button in the corner. */
  failedShort: "Didn't load. Try again.",
} as const;
