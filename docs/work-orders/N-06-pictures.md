# N-06 · Pictures

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-05; E-14 |
| May run beside | N-07 and N-08; all three write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet for the import; Opus for every look |
| Size | Measured on 27 December 2026: pictures of `met` 1,453, `cleveland` 142, `wellcome` 87. Planned by the ground work: 210 sets of Commons with 48,490 files at most, none of them here yet |
| Second reader | yes: an independent reader for every protective flag that was removed, and for a sample of 300 pictures that passed; two readers where the rule asks for two |

## Goal

Pages have pictures with their maker, licence and a description for people who cannot see them. Before anything is uploaded, every picture that could show a prophet, a Companion, the dead or a living private person has been looked at.

## Read

- The engine's `contracts/commons.md`, whole; `contracts/objects.md`, section 7; `docs/runbook.md`, step 3.
- The code of E-14 that reads the files of this order: `tools/media/look.ts` for the looking copies.
- `docs/engineering/03-information-architecture.md`, section 2.0; `docs/engineering/01-concept.md`, section 10; `docs/engineering/decisions.md`, D7, D10 and D11.
- “The look at a picture” and “Run an import” of this folder's README.

## Inputs

- Manifest sources `met` (`image`, `cc0`), `cleveland` (`image`, `cc0`), `wellcome` (73 `pdm`, 14 `cc-by`), `usgs` where a line is a picture; `wikimedia-commons` when it has lines.
- Record class: `media`. Example: `media/met-26824` in `data/media/selected-first-00.jsonl`, a photograph that `depicts` a shield. `content/reviews/media.json` holds the looks; `schema/media-review/` the review of the slice's set.
- **Examples:** `["media/met-26824","<title of the file>","A round shield of woven cane with seven brass stars: a large one in the middle and six around it."]` for a row of `ingest/alt.json`; `{"path":"<path of the manifest line>","label":"A map of Java, 1855","credit":"<maker>, 1855, Wikimedia Commons"}` for a row of `labels` in `ingest/commons.json`.
- Work folder: `$MUSEUM_WORK/media`. No picture goes into git.

## Steps

1. Branch `wo/N-06-pictures` from `main`. Read the state. If Commons has no line yet, do the 1,682 pictures of the holders and send the request; the sets come with N-80.
2. Write `ingest/commons.json`: `v` 1; `sources` ["wikimedia-commons"]; `group_a_sets` []; `leave_out_sets` ["wayang-menak","balinese-people","sasak-people","dani","javanese-people","sundanese-people","bugis-people","acehnese-people","aceh-war","lombok-war","puputan","indonesian-revolution","japanese-occupation-of-indonesia","indonesia-in-the-1960s"]: the first shows the cycle of Amir Hamzah, the next seven show people as types, the last six show the dead, the detained or the fighting; `not_the_country` []; `depicts` empty; `labels` empty but for the maps of step 4.
3. Look at every picture that waits, as “The look at a picture” says. **Two lists, one for each road by which a picture comes:** `node docs/work-orders/waiting.mjs met` (and `cleveland`, `wellcome`) prints each record that waits after the import, with the reason and the object; their copies are made by `node .engine/tools/media/derive.ts --all met`. For Commons `ingest/reports/commons-queue.jsonl` lists the pictures that have no record yet, `node .engine/tools/media/look.ts` makes the copies, and `node docs/work-orders/waiting.mjs commons` prints those that have a record and wait. Whatever the rule lets pass, a reader also looks at every puppet, mask, painting and manuscript page with a human figure, at every picture of a grave, a cliff of the dead or a trophy, and at every picture from 1900 or later with people in it: these are the first rows of the second reader's table (step 9). For a puppet the answer names the figure (“Arjuna”, “a clown”) from the holder's title, and says that it is no prophet and no Companion.
4. The 14 sets of old maps: each map that draws a border gets a row in `labels` of `ingest/commons.json` with the maker and the year, and the words “Its borders are those of its maker and its year.” A map of New Guinea carries the sentence on Papua of `docs/engineering/decisions.md`, D9, as text beside it. A map without a maker or a year is refused at its look.
5. Write the alt text of each picture that is the first of a record of importance 1 or 2 into `ingest/alt.json`, rows `["media/<id>", "<title of the file>", "<text>"]`: what is seen, in one or two sentences, 20 to 160 signs, without a judgment. The others take the engine's line from their record.
6. Import again. `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `node .engine/tools/media/share.ts`, `node .engine/tools/media/pack.ts --family cards`. Then `node .engine/bin/museum.ts flags:lock`; commit `schema/flags.lock.json`.
7. In `schema/picture-links.json` take away each row under `none` whose record has a picture now; the check `media` finds one that is forgotten. `event/banda-1621` keeps its row.
8. Write `docs/work-orders/pictures-to-delete.md`: the files that must not be in the bucket, by file name and reason, for the founder. If there is none, the file says so with the day. It names no person, and gives “the picture rule” as the reason where the true reason would tell something about one.
9. Second reader: every protective flag that was removed, and 300 pictures that passed (all of them when there are fewer). Repair, and run step 6 again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A picture that waits is not shown. Nobody shortens the wait by changing the words of a record.
- No upload. The founder starts the media workflow.
- No picture of human remains, ever, also not behind a notice (D10). The dead of Toraja, Trunyan and Sumba are not shown; the houses, the cliffs without them, the stones and the cloths are.
- A private person who may be alive and can be known is refused; so is a photograph of a people made as a “type”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the rule and your eyes disagree: write the picture's id and what is seen;
- a licence template stands on a file that no list of the engine knows.

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check depiction` and `check licences` | both pass |
| `python3 -I docs/work-orders/proof.py pictures` | 0 waiting pictures without a row in `docs/work-orders/QUESTIONS.md`; 0 rows of `ingest/alt.json` without its three parts; 0 first pictures of importance 1 and 2 without a row |
| `grep -c '20[0-9][0-9]-[01][0-9]-[0-3][0-9]' docs/work-orders/pictures-to-delete.md` | 1 or more: the day |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-06-reader.md 300` | 300 rows or more (all pictures that passed when there are fewer), and every removed flag; 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: pictures by source: lines, passed, refused, waiting, by reason as a number; the size of the packs.
