# N-63 · The chart, the landing pages and the crossings

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-10, N-11, N-12, N-13, N-14, N-15, N-16, N-17, N-18, N-19, N-19a; N-20, N-21, N-22, N-23, N-24, N-25, N-26; N-09a; N-30a, N-30b, N-30c, N-30d; N-31; N-40 |
| May run beside | N-50a to N-55, N-61, N-62; it shares `site/strings/en.json` with N-64 (“Files that several orders write”) |
| Model | Opus for the words; Sonnet for the templates |
| Size | the nine landing pages of `docs/engineering/03-information-architecture.md`, sections 2.1 to 2.6 and 2.28 to 2.30, and the 77 crossings of a voyage and a group (11 by 7) |
| Second reader | no; a fresh reader comes in N-71 |

## Goal

The chart and each page behind a header word show the real museum: true numbers, eleven voyages, seven groups as equals from west to east, and a way on from everywhere, by water and by land.

## Read

- `docs/engineering/03-information-architecture.md`, sections 1.1 to 2.8, 2.28 to 2.30, 3 to 6; `docs/engineering/04-design-system.md`, the chart, the strips and the two themes; `docs/engineering/02-journeys.md`, section 1.

## Inputs

- The slice's theme: `site/theme/pages.ts`, `site/theme/piles.ts`, `site/theme/finding.ts`, `site/theme/shell.ts`, `site/theme/voyages.ts`, `site/museum.ts`, `site/strings/en.json`.
- **Example:** the slice's own chart and landing pages: `npm run build`, then `dist/index.html`, `dist/voyage/index.html`, `dist/island/index.html`.
- The records and texts of groups A and B. Record classes: all; none is changed.
- Not to be touched: a text of another order. A fault in one goes to its order as a line in the pull request.

## Steps

1. Branch `wo/N-63-landing-pages-and-home` from `main`.
2. The chart, section 2.1, with its six blocks in their order: the drawing of the seven groups and the same seven as a list; the eleven voyages as strips; “Picture stories”; the figures. No picture but the drawing.
3. Islands, Voyages, Things, People and Aksara, sections 2.2 to 2.6, each with its blocks in the order written there. A voyage's strip has its first and last harbour from `schema/voyages.json`, and none where the voyage has no harbours. Each number is counted from the data and has its `data-claim`, as section 6 asks. An object without a stated holder is not counted as held abroad, and the page says how many there are.
4. The piles, the finding page and the passage page, sections 2.28 to 2.30, with real records. The map page, section 2.31, belongs to N-60: nothing of it is touched here.
5. The 77 crossings `/voyage/<voyage>/<group>/`: each exists. One with records leads on to the next group on its route; one without has the sentence “The museum holds nothing of this voyage in <group> yet.” and keeps its two links.
6. Look at the longest lists: a pile of more than a thousand strips has its letters, and no page is above the budget of `museum.json`.
7. Walk from every header word to a record and back without the browser's Back key, once by “Sail on” and once by “Go ashore”. Repair in the theme.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No number is typed. No “largest”, “oldest” or “first” without a source.
- The seven groups have the same size, weight and order everywhere.
- A page that waits for its readers is named without a link.
- No dancer, no temple at sunset, no wayang figure, no kris on the chart, and no people as a type.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a landing page has a block that no record can fill: leave it out as section 2 allows, or ask when section 2 does not say;

## Done when

| Command | Result |
|---|---|
| `npm run check:built` | passes; every `data-claim` equals its count |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-63-blocks.md 9` | one row for each landing page: address, the blocks that its section names, the blocks in the built page in their order, and last “the same” or what was left out by which rule; 0 open |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do ls -d dist/voyage/*/$g/; done` piped to `wc -l` | 77 |
| `grep -o 'href="/voyage/[a-z-]*/"' dist/voyage/index.html` piped to `sort -u` and `wc -l`; the same for `dist/index.html` | 11 or more in each: every voyage is there |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: the figures of the chart as they stand; the crossings with and without records, together 77.
