# N-09 · Flags, gaps, and the sharing out of the accounts

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-03; N-04; N-05; N-06; N-07; N-08 |
| May run beside | nothing: it reads every record; N-09a and N-09b may still run, because they write no record |
| Model | Sonnet; the second reader Opus |
| Size | every record of `data/`, counted with `wc -l data/*/*.jsonl`; estimated 30,000 to 90,000 after N-05, from the ceilings of N-02, N-04 and N-05. The slice has 39 records without its lists |
| Second reader | yes: every record that is flagged never shown, human remains, modern dead or contested, and a sample of 200 that were not flagged |

## Goal

Every record carries the flags that protect it, before anybody writes about it. The museum knows what it lacks, and each later order knows exactly which records are its own to tell.

## Read

- The engine's `docs/engineering/03-data-and-ingest.md`, sections 6 and 7; `docs/engineering/08-editorial-method.md`, sections 6, 7 and 11.
- `docs/engineering/05-editorial-frames.md`, sections 2, 3 and 6.
- “The look at a picture” and “How the accounts are shared out” of this folder's README.

## Inputs

- `data/`, `ingest/reports/`, `schema/flags.lock.json`, `contested` of `ingest/places.json` and `ingest/wikidata.json`, `schema/living.json`, and the lists of `index/must-not-miss/`.
- Files to write: `ingest/selected/shared-subjects.json`, `docs/work-orders/accounts.md`, `ingest/reports/missing.json`, `docs/work-orders/missing.md`.
- Example of a record that carries a frame: `event/banda-1621` in `data/event/selected-first-00.jsonl`, with its frame in `schema/perspectives.json`.

## Steps

1. Branch `wo/N-09-flags-and-gaps` from `main`. Run the whole import once more with every step, and `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
2. List every flag with its number, and every flagged record by class. The second reader reads each of these records against its sources. A record that must not be here has no row in the table of the reader: it is counted in one sentence below the table, its id stands in `$MUSEUM_WORK` alone, and one neutral row for `engine` goes into `docs/work-orders/QUESTIONS.md`.
3. For each row of the frames, section 2, find the records that it covers, and look that each has `contested` or its frame: persons, events, places, monuments, groups, works. What is missing goes into `contested` of `ingest/places.json` (a place) or of `ingest/wikidata.json` (all others), or as `"flags":["contested"]` into the list of a record by hand; then the import runs again. `schema/caution.json` leaves people out and flags nobody: it is not touched.
4. Read 200 records that have no flag, chosen as every n-th over all classes, and look for a prophet, a Companion, remains, the modern dead, a tie to a blocked organisation, and a living private person. What you find is repaired or counted as step 2 says, and named nowhere.
5. **Look at the overlaps of the voyages:** `python3 -I docs/work-orders/proof.py voyages N-04` once more, and every state, person and monument of 1267 to 1527 that lies in Java. What stands in the wrong voyage gets its row in `rels` of `schema/record-fixes.json`.
6. Every picture that waits gets its look, and the import and the packing run again.
7. Write `docs/work-orders/accounts.md` as “How the accounts are shared out” says: one table with the columns record (the id between backticks), label, class, voyage, group, importance, order. The order is the last column, and nothing else stands in it: the proof of each later order reads it. One order for each record. A record without a voyage (a monument, a topic or a work without a date) goes to the order of its island group; one without a group either goes to N-19a, which tells it as it is today. A record of two voyages goes to the one in which it begins, a record of two groups to the first in the order from west to east.
8. **The shared subjects,** by the table “The shared subjects” of this folder's README. Look that each record whose maker is N-04 or N-07 is there under exactly that id; a wrong slug is repaired in the settings of that order. Then write the list `ingest/selected/shared-subjects.json` with its step `{ "name": "shared-subjects", "run": "selected", "stage": "library", "list": "shared-subjects" }`, four records by hand:

   | `id` | `kind` | `label` | `desc` | `tie`, to be read in a source | `own` |
   |---|---|---|---|---|---|
   | `group/dutch-east-india-company` | `company` | Dutch East India Company | A trading company of the Dutch Republic, with its seat in Asia at Batavia | “The Company had its seat in Asia at Batavia.” | none: this museum is the home |
   | `topic/spice-trade` | `history` | Spice trade of the islands | The trade in cloves, nutmeg and mace from Maluku and Banda | “Nutmeg and mace came from the Banda Islands.” | none: this museum is the home |
   | `topic/coffee-trade` | `history` | Coffee trade | The trade in coffee; Java was one of its harbours | “Coffee was shipped from Java.” | `"yemen"` |
   | `topic/hadrami-diaspora` | `history` | Hadrami families abroad | Families from the Hadramawt who live in other lands, these islands among them | “Hadrami families live in the towns of the north coast of Java.” | `"yemen"` |

   Each gets `src` from the source that its `tie` was read in: the book of ordinances, `datasets/zenodo/voc-plakaatboek/`, for the Company, with `start` and `end` as a source gives them; Barbosa `dli.ministry.00952` or `articles/brin/kapata-11827-9197.pdf` for spices, Veth `javageographisc00vethgoog` for coffee, van den Berg `lehadhramoutetle00berg` for the families. A record with `own` has no text here.
9. Write `docs/work-orders/missing.md` from `ingest/reports/missing.json`: for each class, how many records have no date, place, picture, licence or second source; for each voyage and each group, how many records there are; which **states, places, buildings and works** of `index/must-not-miss/` have no record, and why. Persons and events without a record are one number together, without a reason, a label or a number of an item. Send it to `ground-work` as one request. **What the orders name and the harvest lacked** on 27 December 2026 stands in “What was asked of the ground work” of this folder's README: ask again for what has not come.
10. Second reader, repair in the settings, import again, check, build.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A protective flag is never removed by whoever gains from its removal. A second, independent reader decides, with a line in the review file.
- The reports name no private person and no id of a private list, and nothing in them lets a reader see who was left out.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a record carries a flag that no rule explains;
- a voyage or a group has fewer than 20 record pages (`floors.chapter_pages`): name the class that is missing and the source that could fill it.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-09-reader.md 200` | one row for each flagged record and for 200 others, by id; 0 open |
| `python3 -I docs/work-orders/proof.py accounts all` | no record twice, no order that this folder lacks, the number for each order; the records of importance 1 without a row are voyages, groups, sources and records under a frame: name any other |
| `python3 -I docs/work-orders/proof.py voyages N-04` | 0 in another voyage |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of flags; the table of records by voyage and group; the table of accounts by order: it is the size of each order of group B.
