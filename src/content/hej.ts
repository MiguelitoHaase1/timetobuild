/**
 * The booking page, /hej. Words, slides and links come from Michael's Lovable page, hej-michael.lovable.app,
 * which still answers for his calendar (see lib/booking.ts).
 */
export const hej = {
  heading: "Hi, I'm Michael.",
  /** Follows the length of the call. */
  when: "Copenhagen time · Monday–Friday",
  linkedin: "LinkedIn",
  headerCta: "Pick a time",
  story: {
    label: "Time To Build",
    caption: "Building more software isn't the goal. Solving the right customer problems is.",
    lead: "AI made your team fast at delivery. Discovery hasn't caught up.",
    body: "We help your organization get as fast, efficient and good at discovery as AI has made you at delivery.",
    more: "Read more at Time To Build",
  },
  slidesLabel: "The eight-slide version of Time To Build",
  /** Michael's own eight slides, 4:5. The last one shows a button, so tapping it leads to the times. */
  slides: [
    "Coding got faster. Did your apps get better?",
    "A phone with the same apps and a few more buttons.",
    "Fast AI delivery bottlenecked by manual customer discovery.",
    "A product backlog filled with unchallenged feature requests.",
    "Feature overload makes booking a meeting room complicated.",
    "AI-assisted discovery: learn from customers, decide, and adapt.",
    "One heavy product becomes tailored tools for each person.",
    "Learn how you can work like the best teams around a software factory. Book 15 minutes.",
  ].map((alt, index) => ({ src: `/hej/slide-${index + 1}.jpg`, alt })),
} as const;
