# N-65 · The lines of the seven island groups

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-05; N-09 |
| May run beside | every other order of group B; no other order of this group writes `ingest/unit-lines.json` |
| Model | Opus; the reader Sonnet |
| Size | 7 groups by 11 voyages: 77 entries, counted from `units` of `schema/admin.json` and `chapters` of `schema/periods.json`. How many are lines and how many say “none” is what the command of step 2 prints |
| Second reader | yes: every line against its source, and every line on Papua, Maluku and Aceh against the rows of the frames |

## Goal

A visitor who opens an island group sees at each of the eleven voyages one sentence on what this museum holds there, with its source, or the plain sentence that it holds nothing yet. Nothing is said that no record carries.

## Read

- The engine's contract of `ingest/unit-lines.json` and the check `places-complete` in `tools/check/launch.ts`: it asks each group for a line for every voyage, and without these lines `check:launch` never passes.
- `docs/engineering/05-editorial-frames.md`, section 2; “A text and its citations” and “Run an import” of this folder's README.

## Inputs

- The records of `data/` after N-09; the accounts that are written already; `schema/admin.json` (the keys `sumatra`, `java-and-madura`, `kalimantan`, `sulawesi`, `bali-and-nusa-tenggara`, `maluku`, `papua`); `schema/periods.json`.
- **The file that this order writes,** `ingest/unit-lines.json`: `{"v":1,"lines":{"<group>":{"<id of the voyage>":{"line":"…","src":"source/…","at":"<the place in the source>"}}}}`; a voyage of which the museum holds nothing has `{"none":true}`. Also `docs/work-orders/proof/N-65-reader.md`, and the records that the import changes.
- **Two finished lines,** from the records of the slice:

   ```json
   {"v":1,"lines":{
     "sumatra":{"period/harbour-sultanates":{"line":"The sultanate of Samudra Pasai began in about 1267 on the north coast.","src":"source/wikidata","at":"Q3284315"}},
     "maluku":{"period/before-the-sailors":{"none":true}}
   }}
   ```

- Record class: `place`, the seven records that stand for the groups (N-02, step 8); the lines come to them by the import, never by hand.

## Steps

1. Branch `wo/N-65-the-lines-of-the-groups` from `main`. Look that each of the seven records has `x.unit` with its key: without it `check:launch` says “has no record” of that group.
2. `node .engine/bin/museum.ts unit-lines` prints, for each group and each voyage, the records that the museum holds. Keep the list in `$MUSEUM_WORK/unit-lines.txt`.
3. **One line for each group and voyage that has a record.** One sentence, at most 200 signs, that says what stood, happened, was made or was found **in this group in this voyage**. Take the record with the lowest number of importance; of two, the one with more sources in `src`; of two again, the first by the alphabet. The sentence rests on one place in one source, which was opened: `src` is the id of the source, `at` the item, the page or the article with its revision.
4. A record under a frame gives no line while another record is there. If it is the only one, the line is a dated sentence of the agreed core of its page, once both readers have passed that page; until then the entry is missing, and one row in `docs/work-orders/QUESTIONS.md` has the group and the voyage in this form: `papua period/republic`.
5. `node .engine/bin/museum.ts unit-lines --fill` writes `{"none":true}` where the museum holds no record. The page then says “This museum holds nothing for this age here yet.” Write that entry nowhere by hand, and never where a record exists.
6. Print the lines on `/island/<group>/` in block 5, “Voyage by voyage”, behind the name of each voyage (`site/theme/voyages.ts`), with the source in the list of sources.
7. The second reader opens the source of every line, one row each in `docs/work-orders/proof/N-65-reader.md`: group, voyage, line, source with its place, and last the answer. Repair.
8. Run the import as the contract says, `flags:lock`, check, build. Open `/island/<group>/` of all seven: eleven voyages, each with its line or that sentence.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The sentence tells the group and the voyage, and not the museum: no “best known”, no “important”, no “only”.
- A group with many records gets one line for a voyage, as a group with one record does.
- The line does not say that a group was empty, poor or without history where the museum holds nothing.
- The line of Papua for the Republic is the sentence of D9 or a sentence on a town, never a claim on 1969.
- Lines are written once more when records come: N-71 and N-80 run the command again.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the only record of a group and a voyage is contested and has no frame;
- the command counts a record to a group that the record's own source does not name: it is a repair of the record, and not of the line;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts unit-lines` | names no group and voyage that has a record and no line, but those with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py lines` | “7 groups by 11 voyages”, 0 faults: each line has at most 200 signs, a source that the museum has, and its place; the lines, the “none” and the rows of `docs/work-orders/QUESTIONS.md` are 77 together |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-65-reader.md 1` | one row for each line, 0 open |
| `node .engine/bin/museum.ts check:launch --list` piped to `grep -c -e 'has no line for' -e 'has no record'` | 0, or the number of the rows of the step before |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: how many lines and how many “none”, by group.
