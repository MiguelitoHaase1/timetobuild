# Visual identity: the Lab Notebook look

The look of timetobuild.ai since 12 December 2026. It replaced the warm coral one.

**In this repo:** tokens are in `src/lab/tokens.css`, components in `src/lab/lab-notebook.css` and
`src/lab/page.css`, the Tailwind theme in `tailwind.config.ts`, drawing colours in
`src/components/ui/drawingColours.ts`, the logo in `design/logo/`. `tailwind.improve.config.ts` keeps the old
theme on purpose: it styles the improve panel, not the site.

**The same identity for everything else** is the `/design-ttb` skill, in
`~/AI/Products/build-system/skills/design-ttb/`. When the look changes here, change it there too.
Where this file says `lab-notebook.css`, `example.html` or `drawings/`, it means the files in that skill.
Its `ln-field`, `ln-choice` and `ln-dialog` classes are not used here: this site's pop-ups are styled with Tailwind.

## The idea

The page is a sheet from a careful person's notebook: graph paper with a red margin line. The writing is
serif, like a person thinking. Everything around it (labels, captions, buttons, numbers) is monospace,
like the printed parts of a form.

Three things make it different from a template:

1. **Two voices, never mixed.** Serif is the writing. Mono is the apparatus.
2. **Paper, ink, one red and a yellow marker.** Flat colour, hard edges.
3. **One argument down one line.** Everything hangs from the margin line and reads top to bottom.

## Colour

| Token | Value | Use |
|---|---|---|
| `--ln-paper` | `#EBF1E4` | The page |
| `--ln-grid` | `rgba(60,110,70,0.10)` | Graph lines: 1px, every 20px, both directions |
| `--ln-sheet` | `#F6F5EF` | Figure frames, pop-ups, fields, the closing sheet, text on ink |
| `--ln-ink` | `#1B2840` | Text, rules, borders, normal buttons |
| `--ln-red-line` | `#C4473A` | The margin line only |
| `--ln-red-text` | `#A8352A` | Section labels, hover, focus ring, the button that books a call |
| `--ln-yellow` | `#F7D65A` | The marker on headlines, the one loud band, fills in drawings |
| `--ln-blue` | `#A9CCDD` | Drawings only: the factory |
| `--ln-green` | `#5B9A74` | Drawings only: an outcome |
| `--ln-logo-ink`, `--ln-logo-red` | `#161F36`, `#BB452F` | The logo only |

Contrast, measured: ink on paper 12.8, ink on sheet 13.5, ink on yellow 10.3, red text on paper 5.7, red
text on yellow 4.6, sheet on red 6.0. All pass WCAG AA. Two do not, for small text: the margin red on paper
(4.2) and ink on green (4.4). Never set small text in either.

A scale that means something, such as the governance grid on the site, may run from green through yellow to
red. That is data, not decoration. Put words in the cells too.

There is no dark version of the page. The browser tab icon stands on its own white tile, so it needs none.

## Type

| Role | Font | Size | Notes |
|---|---|---|---|
| H1 | Newsreader 500 | `clamp(44px, 6.6vw, 88px)` | Line height 1.02, tracking -0.015em. One per page |
| H2, loud | Newsreader 500 | `clamp(38px, 5vw, 60px)` | On the yellow band only |
| H2 | Newsreader 500 | `clamp(32px, 4.2vw, 48px)` | Line height 1.1 |
| H3 | Newsreader 500 | `clamp(26px, 2.6vw, 32px)` | Line height 1.15 |
| Lead | Newsreader italic | 24px | One per page, under the H1 |
| Body | Newsreader 400 | 20px | Line height 1.5, lines up to 760px |
| Button, log, field label | IBM Plex Mono 400 | 15px | |
| Row key | IBM Plex Mono 400 | 14px | |
| Label, menu, footer | IBM Plex Mono 400 | 13px | Labels are uppercase, tracking 0.12em |
| Caption | IBM Plex Mono 400 | 12px | Nothing is smaller |

Fonts come from Google Fonts. The link is at the top of `tokens.css`.

- Sentence case everywhere. Uppercase only in labels.
- Headlines are full sentences that make a claim and end with a full stop.
- The words that matter get the yellow marker (`ln-marker`). In an H2 they are italic as well. A few words,
  never a whole headline, and not in every headline.

## Layout

- **The margin line.** One red line, 2px, down the full page. It sits `clamp(4px, 6vw, 88px)` in. All content is to
  its right. Nothing crosses it.
- **On a narrow screen (under 768px) the line stands on the left edge of the screen**, with no paper to the left of
  it. The writing starts 16px after the line and ends 16px before the right edge, so it has the full width.
- **Width.** 1160px at most.
- **One column of sections**, `clamp(104px, 11vw, 144px)` apart. The first headline sits 64px under the header.
  Inside a section, 16px between blocks.
- **Text beside a figure** (`ln-split`): text left, figure right, 56px between. They stack on a phone.
- **One pale green line above each part of the page** (`ln-ruled`), also above the partners and the closing sheet. Not above
  the opening or the yellow band. Inside a part, group with space, not lines or boxes.

## The order of a page

1. The claim of the whole page (H1), one italic line on who it is for, and the main video or drawing.
2. What is happening now.
3. The problem.
4. How it gets solved.
5. What the reader gains, on the yellow band.
6. Who is behind it.
7. One closing sheet with one action.

Each section has a red label in plain words ("The problem I solve"), a claim, one sentence, and one button.
The button unfolds the detail in place and says what is behind it: "The three things I deliver ↓". Keep the
closed page short enough to read in a minute.

## Components

All are in `lab-notebook.css` and shown in `example.html`.

| Component | Class | Use |
|---|---|---|
| Page and margin | `ln-page`, `ln-margin` | Wraps everything |
| Header | `ln-header`, `ln-logo`, `ln-nav` | Logo left, menu right, always in view |
| Label | `ln-label`, `ln-label--ink` | Red opens a section. Ink names a part inside one |
| Headings, lead, note | `ln-h1` `ln-h2` `ln-h3` `ln-lead` `ln-note` | A note is a claim in the writer's voice, in italics |
| Marker | `ln-marker` | Yellow under the words that matter |
| Button | `ln-btn`, `ln-btn--ghost`, `ln-btn--call` | Ink, outline, and red for booking a call |
| Link | `ln-link` | Underlined. Hover turns red |
| Loud band | `ln-band` | On an `ln-split`. One per page |
| Figure | `ln-figure`, `ln-figure__frame` | Any picture, video or chart, with a caption |
| Closed video | `ln-cover`, `ln-cover__art`, `ln-cover__bar` | A drawing, a play button and the length |
| Pair | `ln-pair` | Two things side by side under a strong rule |
| Columns | `ln-columns` | Three or more under a strong rule, split by thin ones |
| Rows | `ln-rows`, `ln-row` | Mono key, serif text. For steps, facts, a CV |
| Log | `ln-log`, `ln-log__row`, `--open` | All mono, for records. Red is the one in progress |
| Unfolded detail | `ln-panel` | What a section's button opens |
| Closing sheet | `ln-sheet` | The one framed card, at the end |
| Form | `ln-field`, `ln-choice` | Square fields. The chosen option is filled with ink |
| Pop-up | `ln-dialog` | A sheet over a dimmed page. Use a real `<dialog>` |
| Footer | `ln-footer` | Name left, address right |
| Links under the footer | `ln-more`, `ln-more__link` | A pair: the podcast (phones, after the x) and the project types. Small drawing, serif line, 48px tall, no frame |

Three things learned the hard way:

- **The header is `fixed`, not `sticky`.** In Chrome, a button inside a sticky header makes the page jump when
  it takes focus.
- **The header keeps one row at every width.** Under 1016px the menu links go. Under 360px the name in the
  logo goes. The red button never goes. Count again if you add a menu item.
- **`border-image` paints the header and the band out to the window's edge.** It adds no sideways scroll.

## Logo

- Four squares in a T, three ink and one red, beside the name in mono capitals. Michael drew it.
- Use `logo/Time-To-Build.svg`. The letters are outlines, so it needs no font.
- Top left, 32px tall on a wide screen, 18px at the least on a phone. Leave one square of space around it.
- On paper, sheet or white. There is no version for dark backgrounds, so don't put it on ink.
- In a tight spot use the squares alone: `logo/icon.svg`.
- The app and tab icon is the T on pure white, `public/piece-t*`. It comes from `design-ttb/assets/app-icons/make-icons.mjs`,
  where every app has its own Tetris piece. A new picture needs a new file name.
- The name is written "Time To Build", with three capitals.

## Drawings

- Thin ink strokes, 1.5px, round ends, flat fills, on the sheet colour.
- Blue is the factory. Green is an outcome. Red is the one thing to notice. Yellow is everything else: what
  the factory makes, people, things.
- One idea per drawing, taken from the words beside it: a pile of boxes for "How speed becomes a liability".
- Curves are fine in things that are round. Frames stay square.
- Small icons are ink strokes, never filled, never emoji.
- Motion is slow and has a still version for people who ask for less of it.

## Charts

- In a figure frame, with a caption that says what it shows.
- Ink axes at 1.5px. One red line at 2.5px for the thing to notice, ink for the rest. Labels sit at the line,
  in mono. No legend box, no grid, no fills.
- Numbers that are not real say so: "A sketch, not data."

## Photos and other people's logos

- Full colour, square corners, a 1.5px ink frame on photos.
- Michael's portrait appears where he speaks for himself. Never on a video cover.
- A client's or partner's logo is shown as they draw it.

## Words

- Plain, first person, specific. The full rules are in `~/AI/Tools_AI/Writing style.md`.
- Buttons say what happens or what is behind them. Arrows are typed: → ↓ ↑ ↗.
- An unknown is a placeholder in square brackets, such as `[CLIENT]`. Never invent a name or a number.

## Not settled yet

Slides, social pictures, a dark version, and the logo on dark. Show Michael one before making a set.

## What changed

**1.0.0, 12 December 2026.** From the 0.1.0 package, all asked for by Michael unless noted:

- Colour came in: the yellow marker, coloured drawings, logos in their own colours.
- The notebook labels went: book number, entry line, place, page numbers, O/H/M/R, "Fig.", "Next entry",
  signatures.
- His own logo. The package had none.
- Paler paper: `#E3ECD9` became `#EBF1E4`.
- A grid with 40% less contrast: 0.16 became 0.10.
- More space between sections: 64px became 104 to 144px.
- The header follows the reader, with a red button to get in touch.
- The loud yellow band for what the reader gains.
- No face on closed videos. No slides, on the front page or on /hej.
- Form fields and pop-ups, taken from the booking window on the site (my addition to the package).
- Print rules, so a page becomes a clean PDF (my addition).
