# N-80 · The final import

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-65; `HARVEST-STATUS.md` gives Indonesia as FINAL. Its last step, `check:launch`, needs the orders that fill the floors: N-02, N-06, N-10, N-11, N-12, N-13, N-14, N-15, N-16, N-17, N-18, N-19, N-19a, N-20, N-21, N-22, N-23, N-24, N-25, N-26, N-30a, N-30b, N-30c, N-30d, N-31, N-40, N-40a, N-40b, N-40c, N-50a, N-50b, N-50c, N-50d, N-50e, N-50f, N-51, N-52, N-53, N-54a, N-54b, N-54c, N-55, N-61, N-62, N-63 |
| May run beside | N-70 to N-72 wait for it when it starts first; else nothing |
| Model | Sonnet; Opus for the looks and the reader |
| Size | the difference between the count of that day and the counts in the pull requests of N-02 to N-08. On 27 December 2026 the state was GROWING, with 32,973 paths |
| Second reader | yes: the report of removed records, and every new picture that waits or lost a flag |

## Goal

The museum holds what the ground work has gathered in the end, and nothing that a source has withdrawn.

## Read

- “Read the state first”, “Run an import” and “The look at a picture” of this folder's README.
- The orders N-02 to N-09: this order runs them again and changes none of their rules.

## Inputs

- `/Volumes/LaCie/country-museums/HARVEST-STATUS.md`; every manifest; the ledgers in `ingest/ledger/`; the settings files of N-02 to N-08.
- Sources that had no line on 27 December 2026: Wikimedia Commons (196 sets, and 14 of maps), and the 426 books. The Smithsonian unit `nmnhanthro` and `penn-museum` had lines and stayed off.
- **Example:** the pull requests of N-02 to N-08: the plan, the numbers and the reports stand there in the form that is wanted here.
- Record classes: all of them.

## Steps

1. `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops.
2. Count the harvest, and put the table beside that of this folder's README: new sources, new paths, withdrawn paths.
3. For each source that is new, look into the order that names it (N-05 holders, N-06 sets, N-08 books) and switch it on in its settings file as that order says. A holder or a source that N-01 left out gets its row first, with the id of `contracts/objects.md`, section 5: `holder/penn-museum` with `source/penn-museum`, `holder/national-museum-of-natural-history`.
4. Plan the whole import. Read the list of records that would be removed. A record that has an account, a story stop or a framed page is not removed in silence: find why its source went, then repair or take the text out with it. The report `docs/work-orders/proof/N-80-reader.md` lists by id only removed states, places, buildings, works, things and pictures. **Removed persons and events are one number in one sentence, without an id, a name or a reason.**
5. Import. Picture looks as in N-06, flags and gaps as in N-09, with `flags:lock`. The rows of `schema/former.json` are written after the import. Renew `docs/work-orders/pictures-to-delete.md`, `docs/work-orders/missing.md` and `docs/work-orders/accounts.md`.
6. The accounts that are new in `docs/work-orders/accounts.md`: list them by order. If there are more than 30, the session that leads this folder writes follow-up orders; else write them here.
7. The pages with a stated gap (`grep -rl "The museum has found no published text of" content/en`) and the pages that wait (the rows of `docs/work-orders/QUESTIONS.md`): look whether the document is there now. If it is, the page's order is opened again, with two fresh readers. The five pages of N-50f are the first to look at.
8. **The lines of the groups:** `node .engine/bin/museum.ts unit-lines`. For each group and voyage that has its first record now, write the line as N-65 says; for each that has lost its last one, take the line out; then `node .engine/bin/museum.ts unit-lines --fill`.
9. Second reader, checks, build, `addresses:lock`. An address that was public and is gone gets its row in `former` or `gone` of `schema/former.json`: `node .engine/tools/ingest/former.ts` writes those whose heir it finds.
10. **`check:launch` runs only when all the orders are merged that fill the floors:** those of the head, “Needs”. If one of them is open, run `node .engine/bin/museum.ts check:launch --list` instead, copy its points into the pull request, and compare: none may come from this import. N-71 then runs `check:launch` itself.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The report gives one number for all private lists together, and nothing says whom an import left out.
- A picture that must go is named for the founder by file, and deleted by the founder.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- more than 2% of the records would be removed;
- a withdrawn source is the only one under a framed page;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-80-reader.md` | one row for each removed state, place, building, work and thing and for each new picture that waited, and last the answer; 0 open |
| `python3 -I docs/work-orders/proof.py base` | 0 faults |
| `python3 -I docs/work-orders/proof.py pictures` and `python3 -I docs/work-orders/proof.py accounts all` | 0 waiting without a row in `docs/work-orders/QUESTIONS.md`; no record twice |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |
| `python3 -I docs/work-orders/proof.py lines` | 0 faults |
| `node .engine/bin/museum.ts check:launch`, when every order of step 10 is merged; else `check:launch --list` | passes; else the list stands in the pull request, and no point of it comes from this import |

## Hand back

“Hand back, in every order” of this folder's README. Also: the two tables of counts; records added, changed and removed by class.
