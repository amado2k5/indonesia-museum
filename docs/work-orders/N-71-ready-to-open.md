# N-71 · Ready to open

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-70, which needs all of group B: N-10, N-11, N-12, N-13, N-14, N-15, N-16, N-17, N-18, N-19, N-19a fill the floors of the voyages; these, N-20, N-21, N-22, N-23, N-24, N-25, N-26, N-30a, N-30b, N-30c, N-30d, N-31, N-50a, N-50b, N-50c, N-50d, N-50e, N-50f, N-51, N-52, N-53, N-54a, N-54b, N-54c, N-55 the accounts and the read pages; N-40, N-40a, N-40b, N-40c the stories; N-61 the guides, the people and the typed queries; N-65 the lines of the groups |
| May run beside | nothing |
| Model | Sonnet; the reader Opus |
| Size | 8 journeys, 5 workflows, one list of launch checks |
| Second reader | yes: a fresh reader who has seen nothing of this folder walks the eight journeys of `docs/engineering/02-journeys.md` and reports where it got lost |

## Goal

The founder gets one message with everything that is needed to open the museum: what is ready, what to start in which order, with which fields, and what to look at afterwards.

## Read

- The engine's `docs/runbook.md`, from “Before anything” to “Roll back”; `docs/engineering/02-journeys.md`, section 2: eight journeys.
- The engine's `docs/engineering/06-registry.md`: the head of the page and the registry.

## Inputs

- `museum.json` with its floors; `docs/work-orders/pictures-to-delete.md`; `docs/work-orders/QUESTIONS.md`; `.github/workflows/` of the museum.
- The clean-up script of islam.museum, `scripts/r2-cleanup.mjs` in `amado2k5/islam-museum`: read on GitHub, never edited.
- **Example** of the table of the fields: the engine's `docs/runbook.md`, “The fields of each workflow”; this order writes the row of Indonesia into `docs/work-orders/launch.md`.
- Record classes: all, counted. Files that this order writes: `museum.json`; `docs/work-orders/launch.md`; `ingest/unit-lines.json` and `data/`, when a group has a new line; `ingest/reports/private-lists.json`.

## Steps

1. Branch `wo/N-71-ready-to-open` from `main`. `node .engine/bin/museum.ts unit-lines` once more: where a group has a record of a voyage now and its entry still says `{"none":true}`, write the line as N-65 says, and run the import. The other orders of group B made records after N-65.
2. Run `node .engine/bin/museum.ts check:launch` once, after a build: it writes `derived/coverage.json`, which the next step reads. That it fails now is right.
3. **The floors.** The floors in `museum.json` are those of the slice. **A floor is raised here and never lowered.** `min_nodes` 19 is right for the slice, whose plan has 24 nodes: with 40 its first sync would be refused. **This order sets the real floors, from real counts.** Set these seven, each at 80% to 90% of what is there, and give the count beside each in the pull request; if that is lower than the number of today, leave the number and ask: `min_nodes` (the proposal of N-62, compared with a new `graph:plan`), `min_pages`, `chapter_pages` (80% to 90% of the pages of the **thinnest** voyage, as `derived/coverage.json` counts them), `stories` 20, `guides`, `start_people`, `typed_queries`. The others stay: `major_accounts` 0.5 and `cornerstone_accounts` 1 are shares, `connections`, `chapter_words` and `chapter_citations` are the least that one page needs, and `same_point` is a most.
4. **`max_writes` is a ceiling and no floor:** above it a deploy stops. It is 20000 today, for the slice. Take the number of files of the build, `find dist -type f -not -path 'dist/_meta/*' | wc -l`, and set `max_writes` to it, rounded up to the next thousand: a first deploy writes every file once. The pictures and the tiles have their own runs, whose number the founder reads from the plan and types into the field. Compare the sum of all (the pages twice, for UAT and production) with “R2 writes are shared” of the runbook. `node .engine/bin/museum.ts publish:plan` gives the first publish without the network.
5. `node .engine/bin/museum.ts check:launch` once more. Repair each finding, or name the order that owes it and stop. What its checks read, and which order writes it:

   | Check | Asks for | Written by |
   |---|---|---|
   | `coverage` | words, citations and record pages of each voyage; accounts of the records of importance 1 and 2 | N-10 to N-19a; every order that `docs/work-orders/accounts.md` names |
   | `places-complete` | the seven groups: page, name in a script of the land, position, a line for each of the eleven voyages | N-02, N-20 to N-26, N-65 |
   | `ready` | stories; guides, people to start with, typed queries; `derived/media/packs.json`; nodes of the graph; the card of the first page | N-40 to N-40c; N-61; N-06; N-62; N-63 |
   | `second-reader` | the line of each framed page and each card | N-15, N-30a to N-30d, N-50a to N-55 |
   | `verified`, `own-voice` | no open note of a writer, no word of judgment | the order of the text |
   | the flags and the registry | the lock of the flags; the entry of this museum | N-09; the lead |

6. The fresh reader walks the eight journeys on the built site, one by one, as the person that each describes, and writes where it was lost, what it did not understand and what it missed. Repair, and let the reader walk the failed ones again.
7. Look that the folder `indonesia` is on the protected list (`SEPARATE`) of islam.museum's clean-up script, `scripts/r2-cleanup.mjs` in `amado2k5/islam-museum`: `gh api repos/amado2k5/islam-museum/contents/scripts/r2-cleanup.mjs -H 'Accept: application/vnd.github.raw' | grep -n indonesia`. `check:launch` asks the same. If it is not there, write the line for the founder; do not edit.
8. Write `docs/work-orders/launch.md`: the steps of the runbook with their order for this museum; the table of “The fields of each workflow” with every field that is known, and **“the founder reads it from the plan-only run”** where the runbook asks for one, because plan-only runs are the founder's too; the pictures to delete; the estimate of writes (new files of pages, pictures and tiles, counted from the build) against the budget that the museums share; the secrets **by name only**.
9. The open rows of `docs/work-orders/QUESTIONS.md` with what the site does until each is answered.
10. Write the message to the founder as the first part of `docs/work-orders/launch.md`, under “To the founder”, at most 300 words, and copy it into the pull request. The session that leads this folder reads the pull request and hands the message on. Start nothing.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No workflow, no deploy, no upload and no dry run is started.
- No secret is asked for, read, printed or written down.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a count lies below a floor of `museum.json`: name the floor, the count and what the harvest lacks;
- `check:launch` fails for a reason that no order owns;
- the sum of all writes does not fit into what is left of the month's free million, less the fifth that the runbook keeps for repairs;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check:launch` | passes |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-71-journeys.md 8` | eight journeys: who, the way that was walked, where the reader was lost, and last what was repaired; 0 open |
| `grep -c 'the founder reads it from the plan-only run' docs/work-orders/launch.md` | 3 or more: `max_writes` of the runs for UAT, production and media, as the runbook's table has them |
| `find dist -type f -not -path 'dist/_meta/*'` piped to `wc -l`, and `grep max_writes museum.json` | the second is the first, rounded up to the next thousand |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes: every file that `site/promises.json` promises is there |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: the message for the founder, as it was sent.
