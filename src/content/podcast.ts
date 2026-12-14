/** Where the site's audio lives: Supabase Storage, beside the videos and for the same reason (see VIDEO_HOST in hero.ts). */
export const AUDIO_HOST = "https://xwxsrsybllifbivhgojl.supabase.co/storage/v1/object/public/timetobuild-media/audio"

/**
 * The whole of Time To Build as a short podcast, for somebody who can't look at a screen: driving, walking, cycling or cooking.
 * It lives on phones only, as a small box at the bottom of the screen that is there from the start and can be closed (lab/Podcast.tsx).
 * Michael's idea and words (13 Dec 2026), tightened to fit the box.
 * Save is his too: play it at some other point. It shares a link to /listen, the one other place the podcast lives.
 */
const FILE = `${AUDIO_HOST}/ttb-podcast-v2.mp3`

export const podcast = {
  src: FILE,
  /** The podcast's own page (pages/Listen.tsx), and what Save hands to the phone. People keep this link, so the address never changes.
   *  It plays whatever `src` is today, so a link saved last month plays the newest version. */
  page: "https://www.timetobuild.ai/listen",
  /** The same file, sent as a download. */
  download: `${FILE}?download=Time%20To%20Build%20podcast.mp3`,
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
  /** After the x: a link under the footer, with a drawing of a microphone, that brings the box back. */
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
  /** Opens the phone's share menu with the link. The name starts with the word on the button. */
  save: "Save",
  saveName: "Save the podcast for later",
  /** Only in a browser without a share menu. The second one is for when copying is refused too. */
  copied: "Link copied. Paste it where you'll find it.",
  address: "Your link: timetobuild.ai/listen",
  /** The words on /listen. */
  listenPage: {
    label: "Podcast",
    heading: ["The ", "short version."],
    lead: "Time To Build in 7 minutes. For when you're driving, walking, cycling or cooking.",
    download: "Download the file",
    read: "Read the page instead",
  },
} as const;
