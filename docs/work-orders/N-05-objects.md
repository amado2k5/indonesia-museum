# N-05 · Objects from the open collections

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-04; E-13 |
| May run beside | N-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 27 December 2026 in the manifests: `rijksmuseum` 10,348 records, `met` 1,453 with 1,453 pictures, `mia` 162, `cleveland` 143, `aic` 126, `wellcome` 91, `smithsonian` 9 files, `walters` 2 files. The engine's contract counts 410 rows of the unit `nmah` and 204 lines of the Rijksmuseum that wait for a repair of their licence words. Records estimated: 4,000 to 12,500, from these lines |
| Second reader | yes: 100 objects chosen as every n-th, each against its holder's page; every sentence about where an object came from |

## Goal

The things of these islands that stand in open collections abroad have their page, filed under the island that they come from. Each page shows the thing's own voyage: where it was made, how it left, and who keeps it, in the holder's words.

## Read

- The engine's `contracts/objects.md`, whole: sections 4 (where an object comes from), 5, 8 (what is left out), 9.2 (the coin of Aceh) and 11 (settings).
- `docs/engineering/03-information-architecture.md`, sections 2.4, 2.15 and 2.22; `docs/engineering/05-editorial-frames.md`, the row “Collections abroad and returns”.
- `/Volumes/LaCie/indonesia-museum-raw/sources-raw/indonesia-museums-report.md`, sections 1, 3 and 4.

## Inputs

- Manifest sources: `rijksmuseum`, `met`, `mia`, `cleveland`, `aic`, `wellcome`, `smithsonian`, `walters`, all `cc0` in their metadata. `penn-museum` has 1 file.
- Record classes: `object`, `media`, `holder`. Examples of the slice: `object/kris-met-69-40` in `data/object/selected-first-00.jsonl` with `made_in`, `held_by`, `in_area`; `media/met-27387` in `data/media/selected-first-00.jsonl`.
- **Files that this order writes:** `ingest/objects.json`; the step `objects` of `ingest/order.json`; `ingest/selected/first.json` and `schema/former.json` in step 5 alone; `content/en/story/three-things-from-aceh.md` and `site/check-pages.json` for the new ids alone (N-03 writes the first and N-09a the last of these files too: merge `main` before you change them).
- Not to be touched: any other text.

## Steps

1. Branch `wo/N-05-objects` from `main`. Read the state and count the lines by source.
2. Write `ingest/objects.json`: `v` 1; `holders` ["met","rijksmuseum","cleveland","mia","aic","walters","smithsonian","wellcome"]; `units` ["nmah","chndm","saam","fsg"]; `penn-museum` and `nmnhanthro` stay off: 8,244 rows of the second name things of living peoples, and human remains stand among them.
3. `home`, the contract's list and these: "indonesi*", "java", "javanese", "sumatra*", "bali", "balinese", "borneo", "kalimantan", "sulawesi", "celebes", "maluku", "moluccas", "molukken", "ambon", "ternate", "tidore", "seram", "timor", "flores", "sumba", "sumbawa", "lombok", "madura", "batavia", "jakarta", "atjeh", "aceh", "nias", "batak", "toraja", "minangkabau", "palembang", "lampung", "makassar", "cirebon", "cheribon", "yogyakarta", "djokjakarta", "rembang", "soerakarta", "surakarta", "surabaya", "soerabaja", "semarang", "borobudur", "prambanan", "majapahit", "nederlands-indi*", "asmat", "irian jaya". `elsewhere`: "sarawak", "sabah", "brunei", "malaysia", "malacca", "singapore", "philippin*", "china", "chinese", "japan*", "india", "sri lanka", "ceylon", "thailand", "vietnam*", "cambodia*", "burma*", "papua new guinea", "south africa". `not_the_country` stays empty at first: a phrase is added only when the plan's list of `both` shows it. Wereldmuseum pictures and those of the Rijksmuseum are not copied.
4. `places`: rows `{ "word", "name", "id", "line" }`; `line` is the path of the file in which the item stands, and `name` its label there. The contract gives four, all in `wikidata/entities/part-00000.jsonl.gz`: `atjeh` and `aceh` Q1823, `java` Q3757, `jakarta` and `batavia` Q3630, `surakarta` and `soerakarta` Q4803. Add in the same way: Sumatra Q3492, Bali Q3125978, Borneo Q36117, Sulawesi Q3812 (words `sulawesi`, `celebes`), Timor Q83067, Flores Q148440, Sumba Q206368, Sumbawa Q186367, Ambon Q18970, Ternate Q19151, Seram Q185532, Surabaya Q11462 (`surabaya`, `soerabaja`), Semarang Q11025, Yogyakarta Q7568 (`yogyakarta`, `djokjakarta`), Cirebon Q10395 (`cirebon`, `cheribon`), Palembang Q8131, Makassar Q14634, Borobudur Q42798, Prambanan Q47721. A file is found by the item's title: `zgrep -l '"title": "Q8131"' "$MUSEUM_RAW"/wikidata/entities/*.gz`, with the space after the colon; it reads 1,433 files, so give it some minutes, and run one search for all numbers with `-e` for each. An object whose word names an island gets the group of that island, also without a row. **The country itself has a row too:** `{ "word": "indonesia", "name": "Indonesia", "id": "Q252", "line": "wikidata/entities/part-00000.jsonl.gz" }` (read there on 27 December 2026). Without it a thing of which the holder says only “Indonesia” has no edge to a place.
5. **One thing, one record.** The importer makes new ids for the four objects of the slice, and `main` has published the old ones. Take the four out of `ingest/selected/first.json`, with their pictures, **before** the import of step 7. The import writes these four rows into `former` of `schema/former.json` itself, by holder and accession number. Look at them **after** step 7, and write by hand only one that is missing or leads elsewhere; a row of yours that stands there before the import would be lost. The new ids below follow the rule of `contracts/objects.md`: compare them with the first plan, and where the plan has another, the id of the plan holds, here and in “Done when”:

   | Old id | New id |
   |---|---|
   | `object/flintlock-blunderbuss-met-36-25-2195` | `object/met-30631` |
   | `object/kris-met-69-40` | `object/met-27387` |
   | `object/shield-met-36-25-620` | `object/met-26824` |
   | `object/mas-of-taj-ul-alam-kog-mp-1-4359` | `object/rijksmuseum-kog-mp-1-4359` |

   After the import, name the new ids in the `:: see` lines of the story `three-things-from-aceh` and in `families` and `also` of `site/check-pages.json`. The edges that the slice wrote by hand and the importer does not make (`in_reign_of`, `under_state`, `in_period` of the coin) are written again in `rels` of `schema/record-fixes.json` if the object has an item, and else named in the pull request.
6. **The voyage of a thing** comes from its middle year or from `words` of `schema/periods.json`: a holder's “Majapahit period” wins over the year. Look at twenty things of 1267 to 1527 from Java: they stand in the kingdoms of East Java where the holder names that kingdom, and by their year where it does not.
7. **One step for all holders**, after `wikidata` in `ingest/order.json`: `{"name": "objects", "run": "objects", "stage": "objects"}`. It runs them in the order of `holders`; a step for each holder does not exist. Then follow the eleven steps of the engine's `contracts/objects.md`, section 12.1, in their order: plan, compare with the counts, import, the looks at the pictures, and the import again until it ends with exit 0. If the pinned engine has no section 12.1, its version is too old: stop and ask.
8. Read the list “things from graves” and the flags. **Skulls, bones and things made of them** are records in words, never with a picture (decision D10). Read every title with a word for a prophet, 25 in the Rijksmuseum by the engine's count: puppets and paintings of prophets and of Companions keep `no-depiction`; the cycle of Amir Hamzah in the puppet theatre is among them.
9. Read the ten objects with the longest provenance, and every object whose holder names a war, a palace or the words Lombok, Bali, Banjarmasin or Aceh together with a year of war. The museum repeats the holder's words, and uses of its own only “taken as war booty at <place> in <year>”, “bought”, “excavated”, “returned in <year>”. List them in `docs/work-orders/proof/N-05-war.md` for N-55.
10. Second reader, repair, then the end of “Run an import”. The pictures wait for N-06.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No picture is copied from the Rijksmuseum or the Smithsonian.
- “gift”, “collected” and “discovered” stand only inside a holder's own words, attributed.
- A thing of Borneo from Sarawak, Sabah or Brunei is no thing of this museum.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's record calls a thing human remains and shows it;
- a holder states that a thing was asked back or returned: note it for N-55.

## Done when

| Command | Result |
|---|---|
| `wc -l data/object/*.jsonl` | at least 1,500 and at most 12,500 records; the number is named by holder |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-05-reader.md 100` | 100 rows, 0 open: object, sentence on its provenance, the holder's words, and last the answer |
| `cat data/object/*.jsonl` piped to `grep -vc held_by` | 0 |
| `cat data/object/*.jsonl` piped to `grep -c -e '"id":"object/met-26824"' -e '"id":"object/met-27387"' -e '"id":"object/met-30631"' -e '"id":"object/rijksmuseum-kog-mp-1-4359"'` | 4: one record of each |
| `node .engine/bin/museum.ts check addresses` | passes |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by holder: lines, records, `home`, `both`, `elsewhere`, `neither`, with a place, without a place; the number of rows for N-55.
