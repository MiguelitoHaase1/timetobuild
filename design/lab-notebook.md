# Lab Notebook — design system

The visual identity for Time to Build and everything Michael Haase builds.

## The idea

Every piece of work is an **entry in a lab book**. The page is graph paper with a red margin line. The writing is set in a serif, like a person thinking. Everything around the writing (labels, numbers, captions, buttons) is set in a monospace, like the printed apparatus of a notebook.

It looks different because it follows three constraints that a default template never would:

1. **Two voices, never mixed.** Serif is the writing. Mono is the apparatus.
2. **Paper, ink and one red.** No other colours, no gradients, no shadows, no rounded corners.
3. **Everything is recorded.** Entries are numbered, figures are numbered, and claims are labelled as observation, hypothesis, method or result.

## Colour

| Token | Value | Use |
|---|---|---|
| `paper` | `#EBF1E4` | Page ground |
| `grid` | `rgba(60,110,70,0.10)` | Graph lines: 1px, every 20px, both directions |
| `sheet` | `#F6F5EF` | Figure frames, the closing sheet, text on ink |
| `ink` | `#1B2840` | All text, rules, borders, primary buttons |
| `red-line` | `#C4473A` | The margin line only |
| `red-text` | `#A8352A` | Section labels, the in-progress row, hover |

Rules:

- Red is rare. Per screen: the margin line, the section labels, and at most one in-progress item.
- `red-line` is too light for small text on paper. Use `red-text` for anything that is read.
- Ink on paper and ink on sheet both pass WCAG AA. So does sheet on ink and `red-text` on paper.
- No dark mode yet. If one is needed, invert to ink ground with sheet text and keep the red line.

## Type

| Role | Font | Size | Notes |
|---|---|---|---|
| H1 | Newsreader 500 | `clamp(44px, 6.6vw, 88px)` | Line height 1.02, tracking -0.015em. One per page. Ends with a full stop |
| H2 | Newsreader 500 | `clamp(32px, 4.2vw, 48px)` | Line height 1.1. A full sentence, not a topic word |
| Lead | Newsreader italic | 24px | Line height 1.4. One per page, under the H1 |
| Body | Newsreader 400 | 20px | Line height 1.5. Max line length about 760px |
| Note | Newsreader italic | 20px | A claim or aside in the writer's voice |
| Button, log | IBM Plex Mono 400 | 15px | |
| Entry line, row key | IBM Plex Mono 400 | 14px | |
| Label | IBM Plex Mono 400 | 13px | Uppercase, tracking 0.12em, `red-text` |
| Caption | IBM Plex Mono 400 | 12px | Tracking 0.06em |

Rules:

- Serif for anything a person would write by hand. Mono for anything a form would print.
- Sentence case everywhere. Uppercase only in labels and the header title.
- Never bold the serif beyond 500. Emphasis is italic.
- No third typeface. No sans-serif.

## Layout

- **The margin line.** One vertical red line, 2px, down the full page. All content sits to its right. Nothing crosses it and nothing sits to its left. It moves in from the page edge by `clamp(4px, 6vw, 88px)`, so on a phone it hugs the left edge.
- **One column of sections**, 104px apart on a phone and up to 144px on a wide screen. Inside a section, 16px between blocks.
- **Two-up** where a figure sits beside text: a wrapping flex row, 56px gap, each side at least 340 to 460px, so it stacks on a phone.
- **Rules, not boxes.** Group things with a horizontal rule above them (1px, or 1.5px for emphasis). The only boxed things are figure frames and the one closing sheet.
- Square corners. No shadows. No cards with fills, apart from the closing sheet.
- Page max width 1160px.

## Structure of an entry

Every page, post or case study is one entry, and reads in this order:

| Label | What it holds | Heading style |
|---|---|---|
| Entry line | `Entry 001 · Place · p. 1` | Mono, with a strong rule under it |
| (title) | The claim of the whole entry | H1 |
| `O. OBSERVATION` | What is true in the world today. The problem | H2 sentence |
| `H. HYPOTHESIS` | What you believe would be better. Sub-claims are H1, H2 | H2 sentence |
| `M. METHOD` | How you test or deliver it. Steps are M1, M2, M3 | H2 sentence |
| `R. RESULTS` | What happened. A log, one row per record | H2 sentence |
| `NEXT ENTRY` | The one call to action, on the closing sheet | H2 sentence |

Not every piece needs all five. A short post can be Observation and Hypothesis only. Keep the order, and never invent other labels.

For software interfaces, the same idea maps to: entry line as the page header, labels as section headers, rows and logs as the data views, and the closing sheet as the primary action.

## Components

All are in `lab-notebook.css` and shown in `example.html`.

| Component | Class | Use |
|---|---|---|
| Page and margin | `ln-page`, `ln-margin` | Wraps everything |
| Header | `ln-header`, `ln-nav` | Book title left, entry sections right |
| Entry line | `ln-entry-line` | Opens the page |
| Label | `ln-label` | Opens each section. `ln-label--ink` for sub-labels |
| Headings | `ln-h1`, `ln-h2` | |
| Lead, note | `ln-lead`, `ln-note` | Italic serif |
| Button | `ln-btn`, `ln-btn--ghost` | Mono, square. One primary per view |
| Figure | `ln-figure`, `ln-figure__frame` | Any image, video or chart, with a numbered caption |
| Pair | `ln-pair` | Two claims side by side under a strong rule |
| Rows | `ln-rows`, `ln-row` | Mono key, serif text. For methods, specs, settings |
| Log | `ln-log`, `ln-log__row` | All mono. For results and records. `--open` marks the one in progress |
| Sheet | `ln-sheet` | The single loose page that closes an entry |
| Signatures | `ln-signatures` | "Recorded by / Witnessed by" |
| Footer | `ln-footer` | Ends with "continued on p. 2 →" |

## Figures and charts

- Every visual is a figure: a 1.5px ink frame on sheet, with a mono caption `Fig. N — what it shows.`
- Number figures in order through the page.
- Charts are line drawings: ink axes at 1.5px, one red data line at 2.5px, ink dots at data points, mono axis labels. No fills, no legends in boxes, no grid inside the chart (the paper is the grid).
- A sketch that is not real data says so in its caption: `Fig. 3 — sketch, not data.`
- Icons are rare. If needed, thin ink strokes at 1.5px, never filled, never emoji.

## Voice

- Write like a careful person keeping notes: plain, first person, specific.
- Headings are full sentences that make a claim.
- State what is known and what is not. Unknowns are written as placeholders in square brackets, such as `[CLIENT]`, never as invented detail.
- Buttons say what happens, in the notebook's terms where it is natural: "Add your problem to the book →", "Read the entry ↓", "Book a chat →".
- Arrows are typed characters: → ↓.

## Do and don't

Do:

- Number things: entries, figures, method steps.
- Leave paper showing. White space is graph paper.
- Use one red item to show where the attention should go.

Don't:

- Add gradients, shadows, rounded corners, glass effects or emoji.
- Add a third colour or a third typeface.
- Put handwriting fonts, coffee stains, paper textures, tape or torn edges on it. The notebook is implied by structure, not by decoration.
- Centre-align text. Everything hangs from the margin line.
- Use red for more than a label, the line and one highlight.

## Accessibility

- Body text is 20px; nothing read is smaller than 12px.
- Touch targets are at least 44px tall.
- Links are underlined or sit in a nav; hover turns `red-text`.
- Focus ring is 2px `red-text`, offset 3px.
- The graph grid is decoration at 10% opacity and does not reduce text contrast below AA.

## What Michael changed on this site, 12 Dec 2026

- Colour: logos and photos keep their own colours. In the drawings blue is the factory, green is an outcome, red is the one thing to notice, and yellow fills the rest. See `src/components/ui/drawingColours.ts`. Headlines have a yellow marker on the words that matter.
- No notebook labels: no "Lab Book No. 1", entry line, place, page number, O/H/M/R letters, figure numbers, "Next entry" or signatures.
- No picture of him on a closed video. He tried it and found it too noisy.
- No slides.
- The header stays in view, with "Get in touch" as a red button. Red buttons book a call, nothing else.
- "What you gain" stands on a yellow band with the biggest headline after the first. It's the only band on the page.
- Paler paper, a grid with 40% less contrast, and about twice the space between sections.
- Logo: his own, `design/logo/Time-To-Build.svg`, top left. Its squares are the browser icon.
