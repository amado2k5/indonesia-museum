# N-03 · islam.museum's records of the islands

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-02; E-02 |
| May run beside | N-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Haiku |
| Size | 98 records, measured in `contracts/im.md`, section 8. The sources of these records come with them |
| Second reader | no |

## Goal

The records of islam.museum that belong to these islands stand in this museum too, unchanged, with their flags and a link home. The two museums never contradict each other on a person, a mosque or a sultanate.

## Read

- The engine's `contracts/im.md`, whole: it decides which records are copied, and how.
- “Run an import” of this folder's README; the engine's `docs/engineering/03-data-and-ingest.md`, section 6a.

## Inputs

- islam.museum at the commit `dd36d8908e15967c3c6641aad2968990a322bd81`, from a clone of your own: `git clone https://github.com/amado2k5/islam-museum.git /Volumes/country-build/work/n-03/islam-museum`, and `export IM_REPO` to it.
- The outline of the country, `schema/geo/units-1.json`: N-02, step 2, wrote it. Without it the step stops and names the file, because only 82 of the 98 would be found.
- Record classes: `person`, `place`, `monument`, `event`, `state`, `work`, `topic`, `source`, all with `own: "im"`. The slice has no example of a copied record: see the engine's `contracts/im.md`, section 7.
- Not to be touched: `/Users/ahmedabdelaal/islam-museum`; the repository `amado2k5/islam-museum`.

## Steps

1. Branch `wo/N-03-islam-museum-records` from `main`. `node .engine/bin/museum.ts private:check --on <today>`. An import without the lists stops, and that is right.
2. Write `ingest/im.json`: `v` 1; `commit` as above; `review` ["published"]; `lived_in` true; `max_records` 5000; `keep` and `leave_out` empty; `expect` {"records":98,"within":0.15}.
3. Add the step `im` after `places` in `ingest/order.json`. Plan. Read the counts by class and by the relation that brought each record in. Then import.
4. Read the list of flags in `ingest/reports/im.md`. A Companion, a prophet or a member of the Prophet's household keeps `no-depiction`.
5. The slice's own records of the same subjects (`person/iskandar-muda`, `monument/baiturrahman-grand-mosque`, `state/aceh-sultanate` and others) must join by their Q number and not stand twice. Where islam.museum is the home of a subject (`registry/subjects.json` of the engine), its record wins and the slice's row leaves `ingest/selected/first.json` before the import (N-05 takes other rows out of the same file: the later one merges `main` first). After the import, look at the row that it wrote for the old id in `schema/former.json`, and set the new id there.
6. Compare ten copied records, chosen as every tenth of the report, with their page on islam.museum: label, years, relations, flags. A record that has no page there, or that is not copied, is written down nowhere: it is part of one number.
7. What looks wrong in a copied record goes into `ingest/reports/im-suggestions.md`, by its id. A copied record is never corrected here. Finish “Run an import” from step 5 on.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Nothing of `content/` and no picture is copied from islam.museum.
- The report gives one number for the private lists, never an id or a name.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a copied record stands under a frame of this museum: write its id and the frame, and leave the record as it is;
- a report of this step would have to name a removed biography.

## Done when

| Command | Result |
|---|---|
| `grep -c dd36d8908e15967c3c6641aad2968990a322bd81 ingest/reports/im.md` | 1 or more; the number of records stands beside it and is within 15% of 98, else the import stops by itself |
| `python3 -I docs/work-orders/proof.py twins` | 0 records of the slice that stand twice |
| `git -C "$IM_REPO" status --short` | empty |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; flags by kind; the one number of the private lists.
