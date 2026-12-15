# Design system — drdgalvez.com

One page, one person: Dr. Diana C. Galvez, nursing education leader.
Readers are deans, search committees and academic peers who skim first
and read second.

## Concept: the apricot hood

In academic regalia, apricot is the color of nursing. It is the velvet on
the doctoral hood. The site is built from that one fact: apricot velvet
against deep evergreen, with sturdy, bookish type. No medical teal, no
stock nurses, no emoji.

The direction was chosen from the subject matter, not from a survey of
reference sites.

## Color

Tokens live in `:root` in `assets/css/site.css`. Use the names, never raw values.

| Token | Value | Role |
|---|---|---|
| `--pine-950` | `#0A1716` | Deepest dark: hero base, footer |
| `--pine-900` | `#0F2220` | Dark sections |
| `--pine-800` | `#1A302D` | Hairlines and raised areas on dark |
| `--pine-700` | `#2B443F` | Borders on dark |
| `--pine-500` | `#4B635E` | Dividers between short notes on dark |
| `--paper` | `#F4F5F1` | Page background |
| `--white` | `#FFFFFF` | Alternate light surface |
| `--sage` | `#E7ECE5` | Alternate light surface |
| `--ink` | `#0F1F1D` | Text on light |
| `--muted` | `#4A5F5B` | Secondary text on light |
| `--mist` | `#A9BAB5` | Secondary text on dark |
| `--apricot-200` | `#F8DDCB` | Tint |
| `--apricot-400` | `#F2B08A` | Accent and links on dark |
| `--apricot-500` | `#E99C6E` | Accent fills: quote block, primary button on dark |
| `--apricot-700` | `#A04A1C` | Accent text on light |

Apricot is the only accent. On light backgrounds apricot text must use
`--apricot-700`; the lighter steps are for fills and for text on dark.

Contrast (WCAG): ink on paper 15.5, muted on paper 6.2, apricot-700 on
paper 5.5, paper on pine-900 15.1, mist on pine-900 8.2, apricot-400 on
pine-900 8.9, ink on apricot-500 7.7.

## Typography

| Family | Role |
|---|---|
| Besley (variable, 400–900, roman and italic) | Name, headings, quotes, figures |
| Instrument Sans (variable, 400–700, width 75–100) | Body, labels, navigation, tags |

Both are self-hosted in `assets/fonts/` (SIL Open Font License).

| Token | Size | Line height | Use |
|---|---|---|---|
| `--t-mega` | `clamp(3.75rem, 19vw, 7rem)` on phones; `clamp(5rem, min(10.4vw, 15.5svh), 10rem)` from 900px | 0.9 | Hero name |
| `--t-display` | `clamp(2.25rem, 5.2vw, 4.75rem)` | 1.04 | Quote, contact heading |
| `--t-h2` | `clamp(2rem, 3.7vw, 3.25rem)` | 1.08 | Section headings |
| `--t-h3` | `clamp(1.25rem, 1.7vw, 1.5rem)` | 1.22 | Item headings |
| `--t-lead` | `clamp(1.125rem, 1.5vw, 1.375rem)` | 1.5 | Lead paragraphs |
| `--t-body` | `1.0625rem` | 1.65 | Body |
| `--t-small` | `0.9375rem` | 1.55 | Secondary |
| `--t-label` | `0.8125rem` | 1.4 | Labels, tags |

Headings are weight 400–500 with slight negative tracking. Labels are
sentence case, weight 500–600, never tracked-out capitals. Body lines
stay under about 70 characters.

## Layout and spacing

- 12-column grid, 24px gutter, content max 1320px, page gutter
  `clamp(20px, 5vw, 64px)`.
- The first three columns are a margin column. It carries the section
  label (sticky while the section scrolls), years, and row titles. Body
  content starts at column 4. Everything is left-aligned.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
  Section padding is `clamp(72px, 10vw, 152px)`.
- Below 900px the margin column stacks above the content.
- The hero uses the drape as a full background from 1024px. Below that the
  picture is a block under the text, so type never sits on the fabric.

## Shape and depth

- Hairlines (1px) separate rows. No card boxes.
- Radius: pills for buttons and tags, 4px for framed images, none on rows.
- No shadows.

## Components

- **Button:** pill. On dark, apricot fill with ink text. On light, ink
  fill with paper text. Hover swaps to the other fill. Focus shows a 2px
  outline offset 3px.
- **Link:** 1px underline, thicker and apricot on hover.
- **Tag:** pill outline, label size, slightly condensed width. Used only
  where it adds a fact the title and description do not.
- **Career map:** the centrepiece of the career section. One lane per
  role, most recent first, on a year axis shared by all of them (2011 to
  the current year). The current role is apricot and ends in a point,
  earlier roles are paper, the clinical foundation is an outline. The
  years the three degrees were earned are tinted columns behind the bars,
  so each degree can be read against the role that followed it. A lane is
  a link to its row in the list below. Every figure on the map comes from
  the career list and the Education list; nothing is derived or counted.
- **Career row:** a `<details>` element. Summary shows years, status,
  title and organization. Opening it shows the description and tags.
  Arriving from the map opens the row and marks it for a moment.
- **Education stage:** the degrees sit on a full-width `pine-900` band
  with the regalia photographed into it: label, heading and degree list in
  the left five columns, the still life anchored to the bottom right and
  running off the right edge. Below 1024px the list comes first and the
  still life closes the band; below 620px a closer crop is used. The
  affiliations follow on paper as one row: the heading in the margin
  column, three lists beside it.
- **Ledger:** figure in Besley over a small label, separated by hairlines.
- **Navigation:** fixed, three states. Clear at the very top of the page,
  dark and blurred while the hero scrolls beneath it, paper once the hero
  has passed, with a scroll progress line. Full-screen menu below 900px.
  Without JavaScript it stays dark throughout.

## Imagery

One still-life series, generated with fal (Nano Banana 3) and art-directed
as a single shoot: evergreen seamless backdrop, apricot velvet, hard
daylight from upper left.

| File | Where |
|---|---|
| `hero-drape` | Hero background (desktop), cropped block (mobile) |
| `velvet` | Texture behind the philosophy quote |
| `regalia-wide`, `regalia-m` | The education stage: the whole frame from 620px up, a closer crop below |
| `drape-tall` | Contact section |
| `instruments` | Under the results heading: stethoscope, reflex hammer, tuning fork, penlight |

No AI portrait of Diana, and no generated people or classrooms. A real
photograph belongs beside the executive summary. `instruments` is a
stopgap until real photographs arrive; replace it then.

`instruments` and the two `regalia` sets are not in frames. Their edges
are dissolved into `pine-900` inside the image files, so the objects appear
to lie on the page in a patch of light: all four edges of `instruments`;
the left, top and right of `regalia-wide`; the top of `regalia-m`. The
bottom of the regalia is left as shot, because the band ends there. Three
things keep that seamless, and all three are in the files, not the CSS:

- The dissolve is done before export with fine grain added, because a
  smooth fade across tones this dark shows contour rings in 8-bit colour.
- The files are saved at higher quality than the other images (AVIF 74,
  WebP 90, JPEG 84). At the usual settings the codecs remove the grain.
- Each file's border is nudged until it decodes to exactly `#0F2220` in the
  browser. Codecs round a flat dark colour by a step, and a step is visible.

Do not fade them with a CSS mask or overlay: blending two near-black
greens in the browser rounds a step darker and leaves a ring. If
`pine-900` changes, the files have to be made again.

Icons are small inline SVGs (external-link arrow, plus, menu). No emoji.

The favicon is the Besley capital G in apricot on pine (`assets/favicon.svg`,
`favicon.ico`, `assets/apple-touch-icon.png`). `assets/og.jpg` is the
link-preview image: the name set beside the hero drape.

## Motion

- One hero entrance on load.
- The philosophy quote brightens word by word as it scrolls through view.
- The bars of the career map draw once, oldest first, when it first appears.
- Everything else responds to an action (hover, focus, open, close).
- `prefers-reduced-motion: reduce` turns all of it off.

## Copy

The words are Diana's and are not to be edited as part of design work.
Only interface labels (menu, expand all, skip link, 404) were added.

One copy edit has been made, as a separate piece of work approved line by
line: first person throughout, each figure stated once, role descriptions
cut to what was done, and tags kept only where they add a fact. Any further
change to wording goes through the same before-and-after approval.
