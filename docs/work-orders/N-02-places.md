# N-02 · Places: the gazetteer

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-01; E-01; E-09 |
| May run beside | N-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026 in `index/wikidata/`: 720,684 items, 87,612 of them places, 82,677 with a position. The engine expects 10,018 records (`contracts/places.md`, section 8); `max_records` is 20,000 |
| Second reader | no |

## Goal

The museum has the islands, provinces, regencies, towns, seas, straits, mountains and ancient sites of Indonesia, each with its position, its island group and its names in its own letters. A visitor who types the name of a home town finds it.

## Read

- The engine's `contracts/places.md`, whole: rules, type rows (section 3), settings (section 8), report (section 9).
- `docs/engineering/03-information-architecture.md`, sections 1, 2.9 to 2.12 and 4; `docs/engineering/01-concept.md`, sections 5 and 6.
- “Read the state first” and “Run an import” of this folder's README.
- `/Volumes/LaCie/indonesia-museum-raw/sources-raw/decisions.md`: the ground work's decisions on names that are no place in Indonesia.

## Inputs

- Manifest source `wikidata`: 1,433 paths `entities`, 10 `entities-extra`, 4 `labels`, all `cc0`; `ground-work-index`: 14 paths, the files of `index/`; `geoboundaries` 3: the country and the 34 provinces of 2017 (ODbL 1.0, from OpenStreetMap), and 519 regencies of 2020 (CC BY 3.0 IGO).
- The check lists `index/must-not-miss/places-top-1000.json`, 1,000 rows (by group: Sumatra 373, Java and Madura 269, Bali and Nusa Tenggara 86, Kalimantan 82, Sulawesi 82, Papua 61, Maluku 34, no group 13), and `buildings-and-sites-top-800.json`, 800 rows.
- Record class made: `place`. Example, `data/place/selected-first-00.jsonl`: `place/aceh`, kind `province`, with the edge `["in_area","area/sumatra",{"s":1}]` and `ext.wikidata` Q1823.
- **Files that this order writes:** `ingest/places.json`; `ingest/maps.json` (three keys) and `schema/geo/units-1.json`; one step of `ingest/order.json`; `schema/areas.json` (`units` alone) and `schema/admin.json`; `schema/wikidata-types.json`; `ingest/selected/groups.json`; `ingest/reports/places-by-hand.md`; `site/strings/en.json` for the words of the kinds; `data/place/` by the import.
- Not to be touched: `ingest/selected/first.json`; the ids `place/aceh`, `place/banda-aceh`, `place/banda-besar`, `place/banda-islands`, `place/banda-neira`, `place/pasai` and `place/strait-of-malacca`, which the importer must join and not make twice.

## Steps

1. Branch `wo/N-02-places` from `main`. Read the state of the harvest and count its lines. Look that your engine holds E-01 and E-09.
2. **The outline of the country comes first,** because the tests of E-01 read it, and N-03 stops without it. Write `ingest/maps.json` with three keys: `frame` [94.5,-11.5,141.5,6.5] (N-60 takes it out again), `zooms` [4,12], and `units` with the one file `places/admin-divisions/geoBoundaries-IDN-ADM1-all.zip` (34 provinces of 2017, ODbL 1.0). The key `osm` is not written here: the extract of OpenStreetMap is in the harvest, and N-60 uses it. Then `node .engine/tools/maps/inputs.ts --work "$MUSEUM_WORK"` and `uv run .engine/tools/maps/build-geo.py --work "$MUSEUM_WORK"`: they write `schema/geo/units-1.json`, below 900 KB, with source, licence, credit and year at its head. The file is ODbL and is joined with no file of another licence. The keys for the drawn map are N-60's.
3. Write `ingest/places.json`: `v` 1; `floor` "A"; `max_records` 20000; `expect` {"records":10018,"within":0.15}; `nature_wikipedias` 5; `pleiades_only` false (the harvest has no Pleiades); `join_km` {"pleiades":25,"thurayya":10,"same_name":3}; `units` null; `name_languages` as in step 4; `hold_types`, `keep`, `leave_out` and `contested` empty.
4. `name_languages`, the contract's list for Indonesia and one row more: `en`, `id`, `bug`, `mad`, `ban`, `nl`, `bbc`, `btk`, `rej`, `mak`, `kaw`, `jv`, `su`, `min` with `["Latn"]`, `ms` and `ace` with `["Latn","Arab"]`; to `jv` add "Java", to `ban` "Bali", to `su` "Sund", to `bug` and `mak` "Bugi", to `rej` "Rjng", to `btk` and `bbc` "Batk", to `kaw` "Kawi"; and `ar` with `["Arab"]`, because the slice has Arabic names. The five further languages of the contract (`gor`, `bjn`, `map-bms`, `bew`, `nia`) are added too, Latin only: they are the names that people of Gorontalo, Banjar, Banyumas, Jakarta and Nias use. Write this as the next decision of `docs/engineering/decisions.md`: the contract asks for one.
5. **The type rows.** The engine's table has none of the seven types of Indonesia, and without them the plan is far from its number. Write the museum's own file `schema/wikidata-types.json`, which the engine adds to its table (`contracts/places.md`, section 3); compare each label with the label of the item, letter by letter:

   ```json
   {"map":[
     ["Q5098","province of Indonesia","place","province"],
     ["Q3191695","regency of Indonesia","place","regency"],
     ["Q3700011","kecamatan","place","subdistrict"],
     ["Q26211545","desa","place","village"],
     ["Q965568","kelurahan","place","quarter"],
     ["Q12488913","kampung","place","village"],
     ["Q4285979","gampong","place","village"]
   ]}
   ```

   In `site/strings/en.json` the kind `subdistrict` prints “district (kecamatan)”.
6. Add the step `{ "name": "places", "run": "places", "stage": "places" }` to `ingest/order.json`, after `base` and before `first-records`. Plan, read the plan, then import.
7. **The island group of a place** comes from its province. The importer goes up from a place to a unit of `areas[].units`. Write the 38 provinces there by Q number, as `contracts/places.md` has it for `areas[].units`:

   | Group | Provinces |
   |---|---|
   | Sumatra | Aceh Q1823, North Sumatra Q2140, West Sumatra Q2772, Riau Q2175, Riau Islands Q2223, Jambi Q2051, Bengkulu Q1890, South Sumatra Q2271, Bangka Belitung Q1866, Lampung Q2110 |
   | Java and Madura | Banten Q3540, Jakarta Q3630, West Java Q3724, Central Java Q3557, Yogyakarta Q3741, East Java Q3586 |
   | Kalimantan | West Q3916, Central Q3891, South Q3906, East Q3899, North Q3903 |
   | Sulawesi | North Q5068, Gorontalo Q5067, Central Q5065, West Q5082, South Q5078, Southeast Q5075 |
   | Bali and Nusa Tenggara | Bali Q3125978, West Nusa Tenggara Q5062, East Nusa Tenggara Q5061 |
   | Maluku | Maluku Q5093, North Maluku Q5094 |
   | Papua | Papua Q5095, West Papua Q5096, Southwest Papua Q115253263, Central Papua Q12486766, Highland Papua Q112810104, South Papua Q61439296 |

   A first plan in which no place has a group means that this step is not done. The nearest unit wins. A single place whose province is not its group in this museum says so by a row in `rels` of `schema/record-fixes.json`: `pred` `in_area`, `alone` true, and in `says` the words of its source.
8. **The seven units of `check:launch`.** `places-complete` asks each row of `units` in `schema/admin.json` for a place record with a page, a name in a script of the country, a position and a line for each voyage. The groups are areas and no places, so make seven places by hand in `ingest/selected/groups.json` (kind `region`), with the step `{ "name": "groups", "run": "selected", "stage": "places", "list": "groups" }` behind `places`: `place/sumatra-group`, `place/java-and-madura-group`, `place/kalimantan-group`, `place/sulawesi-group`, `place/bali-and-nusa-tenggara-group`, `place/maluku-group`, `place/papua-group`. Each has the label of its area, `in_area` to it, the position of its largest island (Sumatra Q3492, Java Q3757, Borneo Q36117, Sulawesi Q3812, Flores Q148440, Seram Q185532, New Guinea Q40285), and one name of that island in Javanese, Balinese, Sundanese or Arabic letters, read from the item. Then the rows `{"unit":"sumatra","kind":"region","name":"Sumatra","record":"place/sumatra-group"}` and so on (they need no `item`, because `areas[].units` names the provinces by Q number), with the keys `sumatra`, `java-and-madura`, `kalimantan`, `sulawesi`, `bali-and-nusa-tenggara`, `maluku`, `papua`. Its page says in one sentence that it stands for the group, and leads to `/island/<slug>/`. Each of the seven places also carries `"kind":"region"`, `"desc":"One of the seven island groups of this museum"` and `"src":[{"id":"source/indonesia-museum","loc":"schema/areas.json"}]`.
9. **Islands.** An island whose slug is that of a group adds `-island` in its **address** (`site/museum.ts`, `GROUPS`): Sumatra and Sulawesi. Its id stays `place/sumatra` and `place/sulawesi`. Borneo and New Guinea keep their own names: the land of Indonesia on them is Kalimantan and Papua. The province Papua is `place/papua`, of the kind `province`, at `/place/papua/`.
10. Check the first 100 rows of `places-top-1000.json` by hand, one row each in the table of `ingest/reports/places-by-hand.md`: Q number, group, position, name in a second script or “none in the item”, and last the record, or the reason why this place has none. Repair by a row in `keep`, `leave_out` or `contested`, never in `data/`.
11. East Timor's places are abroad: they come only as neighbours or as stops, never with a group. Malacca Q185221, Canton, Gujarat and the Hadramawt come the same way, when a voyage or a route calls there.
12. Run the import a second time, then the checks, the build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Dutch and Portuguese names of a place are names with their years, never its title.
- The old names of Papua and its provinces stand each with its years (frames, row “Papua since 1962”).
- No name is written from memory, in any script.
- The six provinces of Papua are equals of the others; “East Timor” is never a province in the museum's voice.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the plan is more than 15% away from 10,018 records;
- a place has two groups by two sources and both state a province;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table ingest/reports/places-by-hand.md 100` | 100 rows or more, 0 open |
| `cat data/place/*.jsonl` piped to `grep -vc '"in_area"'`, and to `wc -l` | the first is at most 2% of the second; each such place is a sea, a strait or a place abroad, or stands in `ingest/reports/places.md` |
| `python3 -I -c "import json;print(len([u for u in json.load(open('schema/admin.json'))['units'] if u.get('record')]))"` | 7 |
| `python3 -I docs/work-orders/proof.py twins` | 0 places of the slice that stand twice |
| `node .engine/bin/museum.ts ingest --on <today>` a second time, then `git status --short` | no new change |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by kind and by group beside the count of the check list; how many places have a name in jv, ban, su, bug, ace and ms.
