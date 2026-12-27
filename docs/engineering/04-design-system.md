# Tanah Air: the design system

26 December 2026. This document fixes how the museum of Indonesia looks and moves: colour, type, shape, motion, and
each screen. It follows `01-concept.md` (the idea) and `03-information-architecture.md` (the pages). The numbers
are also in `site/design.json`, which the build and the checks read; where this document and that file differ, the
file is wrong and is corrected. The engine's charter (`docs/engineering/07-eight-designs.md` in `museum-engine`)
says what the eight museums share and what each must own.

A pile of lontar leaves: wide, low strips with softly rounded ends. The sea ties them; a voyage is a line of
harbours.

## 1. Colour

- Unbleached cotton with indigo ink (light theme); the indigo vat with pale ink (dark theme). A panel is the
  green-grey of a dried lontar leaf in the light theme (`ground2`).
- Links are indigo. Soga brown (`second`) sets small labels and the figures of distances.
- Turmeric (`accent`) marks the harbour or the island the visitor is in, and nothing else. A turmeric mark always
  has an indigo edge (`accentEdge`), because turmeric alone is too faint on cotton.
- No batik motif is used as a ground or a border.

Both themes are complete. The theme follows the visitor's system setting, and a control in the footer changes it; the
choice is kept on the visitor's device and sent nowhere.

| Token | Light | Dark |
|---|---|---|
| `ground` | `#FCF2D6` | `#10173A` |
| `ground2` | `#DEE3C0` | `#1A2350` |
| `ink` | `#1B2550` | `#F1ECDD` |
| `ink2` | `#46507A` | `#BDBACB` |
| `rule` | `#767C9C` | `#7C84AE` |
| `link` | `#2433A0` | `#BABAFF` |
| `visited` | `#5E3A8C` | `#D4B8F7` |
| `accent` | `#E0A91E` | `#F0BE3C` |
| `onAccent` | `#1B2550` | `#10173A` |
| `focus` | `#2433A0` | `#BABAFF` |
| `second` | `#6B4423` | `#D9B38C` |
| `accentEdge` | `#1B2550` | `#F1ECDD` |
| `focus_on_accent` | `#2433A0` | `#10173A` |

### 1.1 Contrast

Every colour is measured on the surface it stands on. Text needs 4.5 to 1 and a control or a mark needs 3 to 1
(WCAG 2.2, level AA). The engine's contrast check reads the surfaces from `site/design.json` and fails for a colour
in a style sheet that no surface lists.

| Theme | Surface | Colour | Value | On | Ratio | Needs |
|---|---|---|---|---|---|---|
| light | ground | ink | `#1B2550` | `#FCF2D6` | 13.18 | 4.5 |
| light | ground | ink2 | `#46507A` | `#FCF2D6` | 7.00 | 4.5 |
| light | ground | link | `#2433A0` | `#FCF2D6` | 9.15 | 4.5 |
| light | ground | visited | `#5E3A8C` | `#FCF2D6` | 7.65 | 4.5 |
| light | ground | second | `#6B4423` | `#FCF2D6` | 7.60 | 4.5 |
| light | ground | rule | `#767C9C` | `#FCF2D6` | 3.66 | 3 |
| light | ground | focus | `#2433A0` | `#FCF2D6` | 9.15 | 3 |
| light | ground | accentEdge | `#1B2550` | `#FCF2D6` | 13.18 | 3 |
| light | ground2 | ink | `#1B2550` | `#DEE3C0` | 11.11 | 4.5 |
| light | ground2 | ink2 | `#46507A` | `#DEE3C0` | 5.90 | 4.5 |
| light | ground2 | link | `#2433A0` | `#DEE3C0` | 7.71 | 4.5 |
| light | ground2 | visited | `#5E3A8C` | `#DEE3C0` | 6.45 | 4.5 |
| light | ground2 | second | `#6B4423` | `#DEE3C0` | 6.40 | 4.5 |
| light | ground2 | focus | `#2433A0` | `#DEE3C0` | 7.71 | 3 |
| light | accent | onAccent | `#1B2550` | `#E0A91E` | 6.91 | 4.5 |
| light | accent | focus | `#2433A0` | `#E0A91E` | 4.80 | 3 |
| dark | ground | ink | `#F1ECDD` | `#10173A` | 14.75 | 4.5 |
| dark | ground | ink2 | `#BDBACB` | `#10173A` | 9.16 | 4.5 |
| dark | ground | link | `#BABAFF` | `#10173A` | 9.58 | 4.5 |
| dark | ground | visited | `#D4B8F7` | `#10173A` | 9.95 | 4.5 |
| dark | ground | second | `#D9B38C` | `#10173A` | 8.94 | 4.5 |
| dark | ground | rule | `#7C84AE` | `#10173A` | 4.78 | 3 |
| dark | ground | focus | `#BABAFF` | `#10173A` | 9.58 | 3 |
| dark | ground | accentEdge | `#F1ECDD` | `#10173A` | 14.75 | 3 |
| dark | ground2 | ink | `#F1ECDD` | `#1A2350` | 12.70 | 4.5 |
| dark | ground2 | ink2 | `#BDBACB` | `#1A2350` | 7.89 | 4.5 |
| dark | ground2 | link | `#BABAFF` | `#1A2350` | 8.25 | 4.5 |
| dark | ground2 | visited | `#D4B8F7` | `#1A2350` | 8.57 | 4.5 |
| dark | ground2 | second | `#D9B38C` | `#1A2350` | 7.70 | 4.5 |
| dark | ground2 | focus | `#BABAFF` | `#1A2350` | 8.25 | 3 |
| dark | accent | onAccent | `#10173A` | `#F0BE3C` | 10.07 | 4.5 |
| dark | accent | focus | `#10173A` | `#F0BE3C` | 10.07 | 3 |

## 2. Type

| Role | Face | Use |
|---|---|---|
| Reading | Literata | All running text, and every name of a person, a place or a thing, wherever it stands |
| Interface | Plus Jakarta Sans | The museum's own words, labels and figures |
| Arabic script | Noto Sans Arabic | As the table of scripts says |

All faces are under the SIL Open Font License. The measured coverage is in the engine's
`docs/engineering/notes/font-lab.md`. Font files are files of this repository, split by Unicode range and cut to the
characters that the records use. No page fetches a font from another host.

| Step | Size at 18 px base | Use |
|---|---|---|
| -1 | 15 px | notes, captions, the colophon or foot |
| 0 | 18 px | running text |
| 1 | 21.5 px | lead sentence, headings inside a block |
| 2 | 26 px | heading of a block |
| 3 | 31 px | heading of a page on a phone |
| 4 | 37.5 px | heading of a page |
| 5 | 45 px | the name of the museum on the home page |

- Scale 1.2. Line height 1.6 for running text, 1.2 for headings. Measure 68 characters at most.
- Interface text is 14.5 px at the least. Headings have weight 700; running text 400.
- Sizes are set in `rem`, so a visitor's own text size is kept. Text can be enlarged to 200 % without loss, and the
  page reflows at 320 px width without sideways scrolling.
- Figures in tables and counts have equal width (`font-variant-numeric: tabular-nums`).
- A string in another script is one element with `lang` and `dir`. Inside a line of another direction it is
  isolated (`<bdi>` or `dir` on its own element). Arabic text in parentheses inside a Latin line is wrapped in the
  isolates U+2066 and U+2069 by the engine, so that the parentheses do not turn.
- The first screen preloads two font files at most: the reading face in weight 400 and the interface face, each
  for the basic Latin range. Every other range loads when a page uses it, with `font-display: swap` and a fallback
  of matched width so that lines do not jump.

### 2.1 Scripts

| Script or language | Face |
|---|---|
| Kawi | Noto Sans Kawi |
| Javanese | Noto Sans Javanese |
| Balinese | Noto Sans Balinese |
| Sundanese | Noto Sans Sundanese |
| Batak | Noto Sans Batak |
| Buginese | Noto Sans Buginese |
| Makasar | Noto Serif Makasar |
| Rejang | Noto Sans Rejang |
| Jawi and Pegon | Noto Sans Arabic |
| Old Javanese and Sanskrit in Latin letters | Literata |

These faces are chosen from measured coverage of their character maps; joining and shaping are tested in the thin
slice's browser check. That check uses a real name from the records for each script, and the check `fonts` then
holds the face for every built page. A script that Unicode does not hold is shown as a picture of the object, with
its reading as text. Search finds a name with and without its marks; the folds for this museum are in
`schema/search.json`.

### 2.2 Large screens

Running text (step 0) grows with the width of the screen, and every other size grows with it. The numbers are
`type.steps` in `site/design.json`.

| Step | Up to 1599 px | From 1600 px | From 1920 px | From 2560 px | From 3840 px |
|---|---|---|---|---|---|
| -1 | 15 px | 15.5 px | 16.5 px | 22.5 px | 32.5 px |
| 0 | 18 px | 18.5 px | 20 px | 27 px | 39 px |
| 1 | 21.5 px | 22 px | 24 px | 32.5 px | 47 px |
| 2 | 26 px | 26.5 px | 29 px | 39 px | 56 px |
| 3 | 31 px | 32 px | 34.5 px | 46.5 px | 67.5 px |
| 4 | 37.5 px | 38.5 px | 41.5 px | 56 px | 81 px |
| 5 | 45 px | 46 px | 50 px | 67 px | 97 px |
| interface, at the least | 14.5 px | 15 px | 16 px | 22 px | 31.5 px |

- A projector that shows 1280 × 720 gets the same layout as a laptop, with the body size one step up: 18.5 px, the
  size from 1600 px. The style sheet knows it by a page area of exactly 1280 by 720 px, so a window of exactly that
  size gets it too.
- The columns are set in `rem` and grow with the text, so a line keeps its number of letters.

## 3. Shape and space

- A strip is a panel with ends of 18 px radius and one binding dot of 8 px at its left end (at its right end in a
  right-to-left page).
- A list is a pile of strips with 6 px between them.
- A voyage is a line with a round mark for each harbour. The distance stands between two marks, in days of sailing
  where a source gives it and in kilometres otherwise.
- The script of an island stands in the leaf margin of that island's pages only.

- Corners: controls 10 px, panels 18 px, figures 6 px.
- Space is counted in steps of 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Texture: one binding dot at the left end of a strip. Textures are drawn in CSS or SVG by the build. No texture
  is a photograph, and none lies behind text.
- Layout: strips. Text column 46 rem at most. Margin: the leaf margin: a strip across the top of an island's pages
  that holds the island's script as text; a voyage is a line of harbours, across on wide screens and down on phones.

### 3.1 Addresses and words that are this museum's own

- The museum's own structures: `/voyage/<slug>/`, `/island/<slug>/`, `/script/<slug>/`.
- A class whose page stands at an own address: `period` at `/voyage/<slug>/`; `area` at `/island/<slug>/`; `place:island` at `/island/<slug>/`; `topic:script` at `/script/<slug>/`. The class address redirects to it (engine decision E16).
- Lists by name stand under `/pile/`, and the page that ties two records is `/passage/`.
- The header: Islands, Voyages, Things, People, Aksara. The field in it says "Find an island or a town". The move
  words: Sail on, Go ashore.
- The caption that says where a thing is kept: "In the collection of <holder>, <city>". It never has "From here."
  before it.
- The footer has this museum's own words: "About Tanah Air", "Sources and licences", "Open data". After them, and
  after the five words of the header, stand the ways to help: Volunteer, Shop, Donate.

### 3.2 The emblem

**What it shows.** Three golden islands over two pale bands of water, on an indigo tile: land and water, the two words of
the museum's name.

**Who drew it.** ChatGPT, in two rounds; the lead of the build chose the drawing (decision D13).

- One drawing, `site/static/emblem.svg`, on a tile of its own, so that it serves both themes. No tool and no style
  changes it.
- It stands before the name in the header (2.2 rem), beside "About Tanah Air" in the menu of a phone (1.5 rem), above
  the words of the footer (2.7 rem), large at the head of About, Volunteer and Donate (7 rem), in the browser tab,
  as the touch icon and on the preview card. The name stands beside it as text, so its `alt` is empty.
- On a narrow phone (under 30 rem) it is 1.9 rem in the header. On a phone on its side (lower than 30 rem) the large one
  is 5 rem and stands beside the title, so that it adds no height.
- In the header and the footer it stands on quiet pages too. It is never in the text of such a page.
- `tools/static.mjs` makes `favicon.svg`, `apple-touch-icon.png` and `share.jpg` from it.

## 4. Motion

| Move | Time | Curve | What moves |
|---|---|---|---|
| sailOn | 300 ms | `cubic-bezier(.25,.8,.25,1)` | the next harbour slides in from the side the route runs |

- These are the only movements of the museum. Nothing moves by itself: no carousel, no parallax, no film that starts
  alone.
- With `prefers-reduced-motion: reduce`, every movement is replaced by an immediate change.
- A movement never carries meaning alone: the page that it leads to has its own address and its own heading.

## 5. Each screen

| Screen | What changes |
|---|---|
| Phone, upright (320 to 430 wide) | A voyage runs down the page, harbours as marks on a line at the left. Strips fill the width. |
| Phone, on its side (740 × 360, 844 × 390) | A voyage runs across; the strip of the harbour in view stands under the line. |
| Tablet (768 to 1024) | A voyage runs across. Strips are 46 rem wide at most. |
| Laptop (1280 to 1440) | The chart stays beside the list of harbours (`position: sticky`) while the list is read. |
| Projector (1280 × 720) | The same layout as the laptop, with the body size one step up: 18.5 px. |
| Wide screen (1600) | As the laptop, base size 18.5 px. |
| Large screen (1920) | As the laptop, base size 20 px. |
| TV and projector (2560, 3840) | Base size 27 px and 39 px. Sail on and Go ashore are the first two stops of the remote. |

- This design is drawn for these sizes, and the thin slice tests it at them: 320 × 568, 360 × 740, 390 × 844,
  430 × 932, 740 × 360, 844 × 390, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900, 1600 × 900,
  1920 × 1080, 2560 × 1440, 3840 × 2160.
- From 1600 px up the base size grows by the steps of section 2.2, because a large screen is read from further away.
- Nothing depends on a pointer: every control can be reached and used with the keys of a keyboard or a remote,
  in the order of the page.
- A phone on its side has little height. No bar stays fixed that takes more than 48 px of it.

## 6. Controls and states

- The focus ring is 3 px in the `focus` colour, 2 px away from the control, on every control and link. It is never
  removed. On a block of the `accent` colour it takes `focus_on_accent`. It has 3 to 1 on every ground (section 1.1).
- A control is at least 44 by 44 px. A link in running text is exempt, as WCAG allows.
- A part that a script fills has three designed states: an answer, an empty answer, and the service away. The words
  of each are in `03-information-architecture.md`. In the third state the page gives a plain link that does the
  same work without the service.
- Every page is complete without scripts. A script may add a movement or a filter; it never adds content.
- No state is shown by colour alone: the current place has words ("you are here") or `aria-current`, and a mark.

## 7. A slow connection

- The text of a page is in its HTML. Style sheets, fonts and pictures come after it and never hold it back.
- Every picture has its width and height in the HTML, loads lazily below the first screen, and has a text
  alternative. A page is useful before any picture has arrived.
- The budgets for style sheets and scripts are in `museum.json`, and the built check holds them.
- The browser check loads pages over a slow connection (150 ms for each request, pictures half a second late) and
  fails when the page jumps while it arrives.

## 8. The quiet page

A page about painful history carries `data-tone="quiet"`. On it:

- The strips lose their binding dot and the turmeric mark.
- No picture as decoration; the line of a voyage is not drawn.
- The accounts stand as strips of equal type, each with its sources in the next strip.

- It never has a preview card with a picture. It uses the museum's text card.

## 9. The preview card

`/share.jpg`, a JPEG of 1200 by 630 px: Cotton ground, one strip with its binding dot, the name in Literata, the emblem
at the end of the strip, and a line of five harbours with one in turmeric. A record with a picture that may be shown uses that picture, cut by the
engine. A record under a frame, or with a caution flag, uses `/share.jpg`.

## 10. What this design does not use

- Nothing that Egypt's or Morocco's museum uses as its voice: their faces, their grounds, their header words, their
  motion.
- No ruin at sunset, no war picture as decoration, no pattern taken from a people as wallpaper.
- No picture of a prophet or a Companion, in any tradition's art. This museum shows no picture of human
  remains: they are told in words.

## 11. What the thin slice proves

- Each face of section 2 with real names, in both themes, at 320 px and at 3840 px.
- Each movement of section 4, with and without reduced motion.
- The contrast table against the rendered page, not only against the tokens.

## 12. The land map

The sea comes first: it is a deep indigo, and the islands lie in it as pale palm leaf with strong relief.

The file `site/map-styles.json` holds these colours for both themes. The engine draws the land with them
(order E-09, `tools/maps/build-basemap.py`), and the moving map takes the colour of its places from it
(`03-information-architecture.md`, section 2.31). The file is final, by decision E30 of the engine; no order changes it.

| What it is | Name in the file | Light | Dark |
|---|---|---|---|
| The ground of the page | `background` | `#FCF2D6` | `#10173A` |
| Bare land, in shadow | `land.shadow` | `#C6CC9C` | `#1B2A2A` |
| Bare land, flat | `land.flat` | `#E3E6C6` | `#2C3D35` |
| Bare land, in the light | `land.light` | `#F8F6E0` | `#475A47` |
| Farmland, in shadow | `cultivated.shadow` | `#CDD79F` | `#2C4231` |
| Farmland, flat | `cultivated.flat` | `#DAE2B4` | `#385039` |
| Farmland, in the light | `cultivated.light` | `#E6ECC8` | `#466045` |
| Scrub | `scrub` | `#D3DDAE` | `#314633` |
| Built land | `built` | `#E3C48A` | `#5A4A24` |
| Wetland | `wetland` | `#B9D3BE` | `#24494A` |
| Shallow water | `water_shallow` | `#B4C3EC` | `#1E2F74` |
| Deep water | `water_deep` | `#8FA3DE` | `#141F55` |
| Rivers | `river_line` | `#7F93D6` | `#34489A` |
| Canals | `canal_line` | `#B4C3EC` | `#1E2F74` |
| The coast | `coast_line` | `#1B2550` | `#F1ECDD` |
| A place on the map | `point` | `#2433A0` | `#F0BE3C` |
| Strength of scrub, a share of 1 | `scrub_strength` | 0.5 | 0.5 |
| Strength of built land, a share of 1 | `built_strength` | 0.8 | 0.8 |
| Strength of the coast, a share of 1 | `coast_strength` | 0.55 | 0.35 |
| Strength of the relief on farmland, a share of 1 | `relief_on_cultivated` | 0.7 | 0.7 |

- A place has at least 3 to 1 against every layer of the land, the shadows included.
- The picture of the land holds no border and no name.
