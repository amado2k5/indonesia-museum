# N-09a · The page of accounts, the cards, and the page types that the slice lacks

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-01 |
| May run beside | N-02 to N-09: it changes the theme and no record; it shares `site/strings/en.json` and `site/check-pages.json` (“Files that several orders write”) |
| Model | Opus |
| Size | 6 page types without a template of their own (2.13, 2.18, 2.19, 2.21, 2.26, 2.27), 1 list of cards, 1 sentence. Counted against `site/theme/record.ts` and the 33 types of `docs/engineering/03-information-architecture.md` |
| Second reader | no |

## Goal

Every page type of the architecture can be built before the first text for it is written. A page on a people, on a saint or on a sultanate's law shows its accounts as designed, and a tension card stands on each page to which it belongs.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.5, 2.13, 2.18, 2.19, 2.21, 2.25, 2.26, 2.27 and 2.28; `docs/engineering/04-design-system.md`, sections 2.1, 3 and 8.
- `site/theme/record.ts`, `site/theme/parts.ts`, `site/theme/voyages.ts`, `site/theme/pages.ts`, `site/theme/piles.ts`; the engine's `site/lib/frames.ts` and `site/kit/`.

## Inputs

- **What the slice has:** `quietPage` in `site/theme/record.ts` for the kinds A, B and C; on `main` of 27 December 2026 it prints the class word “Event” for every framed record, and finds a card only when the card's slug begins with the slug of its record. The pull request 18 of this museum repairs both: look first. `content/tensions/` does not exist.
- **What the slice lacks:** a page of accounts for the kinds D to G; the blocks of a route, a people, an event, an aksara and a long list; any place for a card on a page that is not quiet.
- Record classes: none is changed. The examples for the look are made-up records in the museum's test, taken from the engine's `fixture/data/group/test-00.jsonl`, `fixture/data/route/test-00.jsonl` and `fixture/data/topic/test-00.jsonl`; none of them reaches `data/`.
- **Files that this order writes:** `site/theme/`, `site/styles/`, `site/strings/en.json`, `site/data/pages.json`, `site/check-pages.json`, `site/promises.json`, the museum's tests.

## Steps

1. Branch `wo/N-09a-page-types-and-cards` from `main`.
2. **The quiet page.** The word above the title is the word of the record's class (section 1 of the architecture, “The labels of the classes”): “Event” for an event, “Subject” for a topic. The Padri War, the Ahmadis and the Shi'a stay quiet pages although their kind is F: section 2.25 names them. Write the rule as the section has it: kinds A, B, C, and the records that `site/data/pages.json` lists under `quiet`. “Go ashore” leads to the island group that the frame names in `way_out`; when `way_out` is a voyage, because the event lies in several groups or in none of the seven, it leads to `/island/`, as section 2.25 has it.
3. **The page of accounts,** section 2.26: blocks 1 to 6 of the quiet page in the same order, in the museum's usual look, then the blocks of its class without a second account, then “By water and by land”. Its family is `accounts`, its card the text card.
4. **The cards.** `site/data/pages.json` comes with the pull request 18 of this museum, with `about` and an empty `cards`; if it is not on `main`, write it. Add `quiet`, so that it reads: `{"about":"…","quiet":["event/the-padri-war","topic/ahmadis-in-indonesian-law","topic/shia-in-indonesian-law"],"cards":{}}`. `cards` gives for the full id of a record or a voyage the slugs of its cards in `content/tensions/`: `{"cards":{"state/majapahit":["was-majapahit-an-empire"]}}`. Print them on a quiet page, on a page of accounts, on a voyage and on a state, in the block “Tensions” with the blocks of section 2.25. The rule of the slice, the first words of the slug, goes: a card that stands on no page fails the museum's test.
5. **The other types,** each with the blocks of its section in their order: 2.13 a route with its stops, distances and “In these voyages”; 2.18 a people or an institution; 2.19 an event under no frame, with “Who took part”; 2.21 an aksara with the table of `x.letters`, whose rows have these four keys and no other: `[{"letter":"ꦲ","reading":"ha","src":"source/unicode","loc":"UA980, U+A9B2"}]` (N-31 writes the rows and the row of their source), its texts, and its name in its own letters; 2.27 the long lists of a voyage and of a group.
6. **A name without a page.** A row of the class `group` that has no address ends with the sentence `page.unwritten` that N-01 wrote, in the block “Peoples and communities” of `/people/` and in `/pile/group/`. N-30a to N-30d and N-53 only look that it is there.
7. Add the families `route`, `group`, `event`, `script`, `accounts` and `list` to `site/check-pages.json` as soon as a page of each is in the build, and until then test each with the made-up records. **`site/promises.json`** gets the line `"event": "/event/"` in `families` here, because the slice has a page of that family; the order that makes the first page of another family adds its line (“What the museum promises” of this folder's README).
8. Look at each new type at 390, 740 and 1440 pixels in both themes, with and without scripts: one row for each look in `docs/work-orders/proof/N-09a-looks.md`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No new idea of design: the pieces are those of `docs/engineering/04-design-system.md` and of the slice.
- The kind words of an event other than “Event” are never printed, and “tribe” is never printed (sections 2.18 and 2.19).
- A page of accounts has no turmeric mark on an account: no account is brighter than another.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- section 2.26 and section 2.25 ask for different things on one page: name the page and both sentences;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes: every file that `site/promises.json` promises is there |
| `npm test` | passes; the museum's tests build one made-up page of each of the six types and one card on a voyage |
| `grep -c "page.unwritten" site/theme/pages.ts site/theme/piles.ts` | 1 or more in each |
| `grep -c "startsWith(.*r.slug)" site/theme/record.ts` | 0 |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-09a-looks.md 72` | 6 types, 3 widths, 2 themes, with and without scripts: 72 rows, 0 open |

## Hand back

“Hand back, in every order” of this folder's README. Also: a picture of each new page type at 390 and 1440 pixels.
