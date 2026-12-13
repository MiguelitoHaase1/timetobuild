/** Where the site's audio lives: Supabase Storage, beside the videos and for the same reason (see VIDEO_HOST in hero.ts). */
export const AUDIO_HOST = "https://xwxsrsybllifbivhgojl.supabase.co/storage/v1/object/public/timetobuild-media/audio"

/**
 * The whole of Time To Build as a short podcast, for somebody who can't look at a screen: driving, walking, cycling or cooking.
 * It lives on phones only, as a small box at the bottom of the screen that is there from the start and can be closed (lab/Podcast.tsx).
 * Michael's idea and words (13 Dec 2026), tightened to fit the box.
 */
export const podcast = {
  src: `${AUDIO_HOST}/ttb-podcast-v2.mp3`,
  /** On the phone's lock screen, and over the seek bar once it plays. */
  title: "Time To Build: the short version",
  artist: "Michael Haase",
  /** The lock screen picture: 512px square, in public/. */
  artwork: "/podcast-cover.png",
  /** Running time as m:ss. Shown before anything is loaded, so it is written here and not read from the file.
   *  Measured on ttb-podcast-v2.mp3 with ffprobe, 13 Dec 2026: 446.5 seconds. Change both numbers when the file changes. */
  length: "7:26",
  /** The same running time in seconds, for the seek bar until the file has said its own. */
  seconds: 446,
  /** When it fits: four small drawings, each with one of these under it. The invite points at them. */
  moments: ["Driving", "Walking", "Cycling", "Cooking"],
  invite: "Doing one of these? Listen to this page in 7 minutes.",
  /** What a screen reader calls the box. */
  label: "Time To Build as a podcast",
  /** The x. While it plays, the x stops the sound too. */
  close: "Close the podcast",
  stopAndClose: "Stop the podcast and close it",
  /** After the x: one quiet line under the footer that brings the box back. */
  bringBack: "Listen to this page as a podcast",
  listen: "Listen",
  play: "Play",
  pause: "Pause",
  /** Seconds the two skip buttons jump. */
  skip: 15,
  back: "Back 15 seconds",
  forward: "Forward 15 seconds",
  position: "Position in the podcast",
  /** Under the seek bar while it plays. */
  locked: "Plays on when you lock your phone.",
  loading: "Loading the podcast.",
  failed: "Didn't load. Press play to try again.",
} as const;
