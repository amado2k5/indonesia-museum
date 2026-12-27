# N-70 · Every screen and every reader

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | all of group B: N-10, N-11, N-12, N-13, N-14, N-15, N-16, N-17, N-18, N-19, N-19a, N-20, N-21, N-22, N-23, N-24, N-25, N-26, N-30a, N-30b, N-30c, N-30d, N-31, N-32, N-40, N-40a, N-40b, N-40c, N-50a, N-50b, N-50c, N-50d, N-50e, N-50f, N-51, N-52, N-53, N-54a, N-54b, N-54c, N-55, N-60, N-61, N-62, N-63, N-64, N-65 |
| May run beside | nothing: it reads and repairs the whole site |
| Model | Sonnet; Opus for what a screen reader hears |
| Size | 36 pages by six screens by two themes: 432 looks, and the whole site by `check:browser`. The 36 are one for each of the 33 types of the information architecture and three more |
| Second reader | no |

## Goal

The museum can be read on a small phone in the sun, on a school computer, with a keyboard, by a screen reader, on a slow line between two islands, and without scripts, in every script that it shows.

## Read

- `docs/engineering/03-information-architecture.md`, section 5; `docs/engineering/04-design-system.md`; `docs/engineering/02-journeys.md`, section 3.
- The engine's `docs/engineering/01-pitfalls.md`.

## Inputs

- The built site: `npm run build` then `node .engine/bin/museum.ts serve`; `site/check-pages.json`.
- Screens: 390×844, 844×390, 740×360, 768×1024, 1440×900, 1920×1080; themes “Indigo vat” and “Unbleached cotton”.
- **Example** of a row of the table of looks: `| /voyage/bronze-drums/ | 740×360 | Indigo vat | the chart runs beside the screen | repaired in site/styles/ |`.
- Record classes: none is changed. Repairs stand in `site/styles/`, `site/theme/` and `site/strings/en.json`.

## Steps

1. Branch `wo/N-70-every-screen-and-every-reader` from `main`. Choose for each of the 33 page types of `docs/engineering/03-information-architecture.md`, section 2, one real page, and three more: the longest text, the page with the most names, the page with the longest word. Add them to `site/check-pages.json`.
2. Look at each at the six screens in both themes, one row for each look in `docs/work-orders/proof/N-70-looks.md`: nothing is cut, nothing lies on something else, no line runs beside the screen; Javanese and Balinese letters are whole above and below their line; a name in Arabic letters does not turn its neighbour.
3. With the keyboard alone: skip link, header, field, the strips, the pile of leaves, the map's list, the theme switch. The focus is always seen.
4. The outline that a screen reader gets: one first heading, headings in order, each foreign string with its language, each picture with its text, each strip of scripts with the names of its scripts.
5. Without scripts: the eight journeys of `docs/engineering/02-journeys.md` can be walked. On a slow line (1.5 megabits, 300 milliseconds): the text stands before the pictures and nothing jumps.
6. With reduced motion, with 200% text, and printed: the page keeps its text and its sources, and a quiet page stays quiet.
7. Repair in the museum's theme. A fault of the engine goes into the pull request and into `docs/work-orders/QUESTIONS.md`, with the page, the screen and what is seen; nobody opens an issue in another repository.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A page that waits for an answer of the founder, or an order that is held by one, does not hold this order: list it in the pull request, and look at it when it comes.
- A check is never weakened, no page is taken out of `site/check-pages.json`, and no text is shortened to fit.
- A repair of a colour keeps the contrast that the design system states.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a repair would change a decision of `docs/engineering/decisions.md`;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-70-looks.md 432` | 432 rows (36 pages, 6 screens, 2 themes): page, screen, theme, what is seen, and last “right” or its repair; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-70-journeys.md 8` | the eight journeys without scripts, and last what was repaired; 0 open |
| `npm run check:browser` | passes on all pages of `site/check-pages.json` |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: the faults by screen; the faults of the engine.
