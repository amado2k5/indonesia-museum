# N-01 · The base lists

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | the thin slice (merged as pull request 14) |
| May run beside | nothing: every other order of this folder waits for it |
| Model | Sonnet |
| Size | 11 voyages, 7 island groups, 15 holders, 30 sources; 6 web sources of the slice whose pages were not saved (counted with `python3 -I -c "import json;print(len(json.load(open('schema/sources.json'))['sources']))"`: 10 sources in all today). |
| Second reader | no |

## Goal

The museum has its eleven voyages with their years, its seven island groups, its holders and its first sources, each row with a source. Every later order files its records under these lists, so a visitor finds the same voyages and islands on every page.

## Read

- `docs/engineering/01-concept.md`, sections 4 and 5: the names of the voyages and the fixed order of the groups, from west to east. Its years are working spans; no page takes a year from them.
- `docs/engineering/03-information-architecture.md`, sections 1, 2.3, 2.7 and 4; `docs/engineering/decisions.md`, D2: a voyage stands at `/voyage/<slug>/`, a group at `/island/<slug>/`.
- `schema/periods.json`, `schema/areas.json`, `schema/holders.json`, `schema/sources.json`, `schema/voyages.json`: the slice's rows, which stay but for what step 3 changes.
- “The engine”, “Work folders” and “Count the harvest” of this folder's README. This order needs no engine order.
- The engine's `tools/ingest/lib/chronology.ts` (the shape of `schema/periods.json`), `tools/ingest/base.ts`, `tools/ingest/lib/states.ts` and `tools/ingest/lib/leftout.ts`: the code that reads the files of this order.

## Inputs

- Record classes made by the step `base`: `period`, `area`, `holder`, `source`.
- Example of a voyage, `schema/periods.json`: the row `period/harbour-sultanates`, with `n`, `label`, `long`, `start`, `end` and `src.start` {`wikidata`, `label`, `note`}.
- Example of a holder, `schema/holders.json`: `{"id":"holder/rijksmuseum","label":"Rijksmuseum","short":"Rijksmuseum","city":"Amsterdam","country":"Netherlands","url":"https://www.rijksmuseum.nl/","source":"source/rijksmuseum"}`.
- Example of a source, `schema/sources.json`: the row `source/wikidata`, with `kind` “dataset”, `lic` “cc0”, `url`, `publisher` and `terms`.
- **Files that this order writes:** the five schema files above and `schema/states.json`; `schema/caution.json`; `schema/closed-sites.json`; `ingest/own-manifest.jsonl`; one line of `site/strings/en.json`; `data/` by the import alone.
- Not to be touched: `ingest/selected/first.json`, `content/`, the harvest.

## Steps

1. Branch `wo/N-01-base-lists` from `main`. Get the engine as “The engine” of the README says. **Run `npm run check` before the first change.** On 27 December 2026 the newer engine found faults that lie in the slice and not in this order: three pictures (`media/met-26824`, `media/met-27387`, `media/met-30631`) waited for a new look, and four preview cards were old. Whoever moves the pin in `museum.json` repairs these. If the check still fails before your first change, stop and tell; repair nothing of it here.
2. **The pages behind the slice.** Six of its sources are web pages that no manifest names: `source/globalise-portal`, `source/nationaalarchief-banda`, `source/miske-nutmeg`, `source/pala-1621`, `source/mostert-spice-war`, `source/borut-wandan`. `ingest/own-manifest.jsonl` and the folder `/Volumes/country-build/work/indonesia/own/` do not exist yet: make both. For each of the six read the host's robots file; if it lets us in, save the page or the file that `url` names, one time, into that folder, and write its line: `source`, `source_id`, `local_path`, `source_url`, `license`, `license_class`, `sha256`, `file_size_bytes`, `timestamp_utc`, `kind`, `title`. (`source/globalise-portal` is in the harvest, `texts/globalise-portal/`: look there first, and fetch nothing if the page is there.) If the host keeps us out, write no line; name the source in the pull request, and nobody opens its page by a machine again.
3. **Write the eleven rows of `chapters`** in `schema/periods.json`, `n` 1 to 11, letter by letter as they stand here. Every year, line and note is final; nothing is added from memory. Each was read on 26 December 2026 in the source that its `note` names. The step `base` prints the note behind the sentence “The first year of the chapter is taken from …”. A voyage without an end has `"end":null`: a missing `end` gives the record an end without a year.

   ```json
   {"n": 1, "id": "period/before-the-sailors", "label": "Before the sailors", "long": "The age in which the first people lived in these islands, hunted and gathered, and painted the walls of caves.", "start": -1500000, "end": -2000, "deep": true, "shown_start": "the first people", "src": {"start": {"wikidata": "Q842328", "label": "Sangiran", "note": "Zanolli 2013 (https://doi.org/10.1371/journal.pone.0067233) writes that the zone in which the first human fossils of Sangiran lie is usually said to be older than 1.5 million years, and its upper end about 0.9 million; that other dating gives younger ages; and that the question is open. The museum takes 1.5 million years as a round year of the usual report."}, "end": {"wikidata": "Q83067", "label": "Timor", "note": "Grimes and Edwards 2026 (https://doi.org/10.5281/zenodo.18323007), page 37, write of eastern Indonesia and Timor that the speakers of Austronesian languages arrived around 2,000 to 1,500 BC, after Bellwood 2007. The museum takes the first of the two years; it is no date for one island."}}}
   {"n": 2, "id": "period/first-sailors", "label": "The first sailors", "long": "The age in which people who spoke Austronesian languages came by sea and settled beside those who lived here already.", "start": -2000, "end": -500, "src": {"start": {"wikidata": "Q83067", "label": "Timor", "note": "Grimes and Edwards 2026 (https://doi.org/10.5281/zenodo.18323007), page 37, write of eastern Indonesia and Timor that the speakers of Austronesian languages arrived around 2,000 to 1,500 BC, after Bellwood 2007. The museum takes the first of the two years; it is no date for one island."}, "end": {"wikidata": "Q4269382", "label": "Moon of Pejeng", "note": "The drum of Pejeng is one bronze drum of the islands; its own year is not known. Grimes and Edwards 2026 (https://doi.org/10.5281/zenodo.18323007), page 51, put the age of metal in eastern Indonesia and Timor from about 3,000 to 1,500 years ago. The museum takes 500 BCE, a round year inside that span."}}}
   {"n": 3, "id": "period/bronze-drums", "label": "Bronze drums", "long": "The age in which bronze drums and axes travelled from harbour to harbour, from Sumatra to the islands off New Guinea.", "start": -500, "end": 400, "src": {"start": {"wikidata": "Q4269382", "label": "Moon of Pejeng", "note": "The drum of Pejeng is one bronze drum of the islands; its own year is not known. Grimes and Edwards 2026 (https://doi.org/10.5281/zenodo.18323007), page 51, put the age of metal in eastern Indonesia and Timor from about 3,000 to 1,500 years ago. The museum takes 500 BCE, a round year inside that span."}, "end": {"wikidata": "Q1794655", "label": "Kutai", "note": "Wikidata gives 400 as the year in which the kingdom of Kutai began. The oldest inscriptions of the islands were set up for one of its kings, Mulawarman; they bear no year."}}}
   {"n": 4, "id": "period/letters-from-india", "label": "Letters from India", "long": "The age of the first inscriptions of the islands, cut in letters that came from India, in Kutai and in Tarumanagara.", "start": 400, "end": 683, "src": {"start": {"wikidata": "Q1794655", "label": "Kutai", "note": "Wikidata gives 400 as the year in which the kingdom of Kutai began. The oldest inscriptions of the islands were set up for one of its kings, Mulawarman; they bear no year."}, "end": {"wikidata": "Q6382635", "label": "Kedukan Bukit inscription", "note": "The article “Kedukan Bukit inscription” of the English Wikipedia gives 1 May 683 as its day. It is the oldest dated inscription of the voyage."}}}
   {"n": 5, "id": "period/srivijaya-and-the-temple-builders-of-java", "label": "Srivijaya and the temple builders of Java", "long": "The age in which Srivijaya held harbours on the straits, and Borobudur and Prambanan were built in Java.", "start": 683, "end": 1019, "src": {"start": {"wikidata": "Q6382635", "label": "Kedukan Bukit inscription", "note": "The article “Kedukan Bukit inscription” of the English Wikipedia gives 1 May 683 as its day. It is the oldest dated inscription of the voyage."}, "end": {"wikidata": "Q12491034", "label": "Kahuripan", "note": "Wikidata gives 1019 to 1045 for the kingdom of Airlangga in East Java. The article “Kahuripan” of the English Wikipedia (revision 1357530535) has the same first year."}}}
   {"n": 6, "id": "period/kingdoms-of-east-java", "label": "The kingdoms of East Java", "long": "The age of the kingdoms of Kediri, Singhasari and Majapahit and of their harbours on the Java Sea.", "start": 1019, "end": 1527, "src": {"start": {"wikidata": "Q12491034", "label": "Kahuripan", "note": "Wikidata gives 1019 to 1045 for the kingdom of Airlangga in East Java. The article “Kahuripan” of the English Wikipedia (revision 1357530535) has the same first year."}, "end": {"wikidata": "Q49326", "label": "Majapahit", "note": "Wikidata gives 1293 to 1527 for Majapahit."}}}
   … the slice's row of `period/harbour-sultanates`: see below …
   … the slice's row of `period/spice-race-and-the-company`: see below …
   … the slice's row of `period/netherlands-indies`: see below …
   {"n": 10, "id": "period/japanese-rule-and-the-war-of-independence", "label": "Japanese rule and the war of independence", "long": "The age in which Japan ruled the islands, and in which the republic that was proclaimed in 1945 fought for its independence.", "start": 1942, "end": 1950, "src": {"start": {"wikidata": "Q301300", "label": "Battle of Java", "note": "Wikidata gives 28 February to 12 March 1942. The Japanese army landed on Java on the first of these days."}, "end": {"wikidata": "Q523435", "label": "United States of Indonesia", "note": "Wikidata gives 27 December 1949 to 17 August 1950. On the last of these days the federal state became the Republic of Indonesia."}}}
   {"n": 11, "id": "period/republic", "label": "The Republic", "long": "The age of the Republic of Indonesia, from 17 August 1950 to the present.", "start": 1950, "end": null, "src": {"start": {"wikidata": "Q523435", "label": "United States of Indonesia", "note": "Wikidata gives 27 December 1949 to 17 August 1950. On the last of these days the federal state became the Republic of Indonesia."}}}
   ```

   The three rows of the slice keep `id`, `label`, `long`, `start` and `end`, and change this:
   - `period/harbour-sultanates`: `n` 7; `src` is `{"start": {"wikidata": "Q3284315", "label": "Samudra Pasai", "note": "Wikidata gives 1267 as the year in which the sultanate of Samudra Pasai began. The voyage begins before the one before it ends: Pasai and the kings of East Java lived in the same centuries. The last year, 1700, is a round year of the museum's own."}}`.
   - `period/spice-race-and-the-company`: `n` 8; `src` is `{"start": {"wikidata": "Q185221", "label": "Malacca", "note": "The article “Capture of Malacca (1511)” of the English Wikipedia (revision 1393031040) says that Afonso de Albuquerque took the city for Portugal in 1511. The voyage begins before the one before it ends: the sultanates went on beside the Company."}, "end": {"wikidata": "Q188161", "label": "Dutch East Indies", "note": "Wikidata dates the rule of the Dutch state over the colony from 1 January 1800."}}`. The words “the museum's own working year from its concept” go: no year comes from the concept.
   - `period/netherlands-indies`: `n` 9; `src` is `{"start": {"wikidata": "Q188161", "label": "Dutch East Indies", "note": "Wikidata dates the rule of the Dutch state over the colony from 1 January 1800."}, "end": {"wikidata": "Q301300", "label": "Battle of Java", "note": "Wikidata gives 28 February to 12 March 1942. The Japanese army landed on Java on the first of these days."}}`.

4. **The other keys of the file,** also final:
   - `first_sure_year` 1297, the year on the gravestone of the first sultan of Samudra Pasai. A limit of a voyage before it prints with “c.”; so the harbour sultanates begin “c. 1267”.
   - `first_dated_year` 682, the year of the stone of Kedukan Bukit by the reading Saka 604. A bare year before it prints with “c.”. (The article that the voyages 4 and 5 rest on reads Saka 605 and counts 1 May 683: the note of the voyage keeps its year. The two readings are one year apart, and both print with “c.” as a limit.) The pull request 18 of this museum touches these two keys: on the day of the work these values stand.
   - `first_days` {"1950":[8,17]}: the day of the note on the United States of Indonesia. An event of January to July 1950 so stays in voyage 10.
   - `about`: say in it what these three keys mean here; that the cut into voyages is the museum's own; that 1267 to 1526 lie in voyages 6 and 7, and 1511 to 1699 in 7 and 8, because the routes overlapped.
   - **What the overlap does** (`chapterForYear`, engine): a bare year goes to the **shorter** voyage. Voyage 7 has 433 years, voyage 6 has 508, voyage 8 has 289. So by its year alone a thing of Majapahit falls into the harbour sultanates, and a sultan of 1511 or later into the Company's voyage. Say this in `about`, and that N-04 and N-05 repair it with the edge `in_period` and with `words`.
   - `words`:

   ```json
   [["pal(a)?eolithic|pleistocene", "period/before-the-sailors"], ["neolithic|austronesian settlement", "period/first-sailors"], ["dong ?son|metal age|bronze age|bronze-iron age", "period/bronze-drums"], ["tarumanagara", "period/letters-from-india"], ["srivijaya|[sś]ailendra|shailendra|central javanese period", "period/srivijaya-and-the-temple-builders-of-java"], ["majapahit|sing(h)?asari|kediri|kadiri|east(ern)? javanese period", "period/kingdoms-of-east-java"], ["sultanate period", "period/harbour-sultanates"], ["dutch east india company|\\bvoc\\b", "period/spice-race-and-the-company"], ["dutch east indies|netherlands (east )?indies", "period/netherlands-indies"], ["japanese occupation", "period/japanese-rule-and-the-war-of-independence"]]
   ```

5. `schema/areas.json`: seven groups, in the order Sumatra, Java and Madura, Kalimantan, Sulawesi, Bali and Nusa Tenggara, Maluku, Papua. They stay as they are; `units` is filled by N-02, step 6.
6. **`schema/admin.json`** does not exist. Write it with the seven groups as the units that `check:launch` asks for: `{"about":"The seven island groups are the units of this museum; the provinces and regencies are places inside them.","unit_key":"unit","levels":[{"kind":"country","rank":6},{"kind":"region","rank":5},{"kind":"province","rank":4,"words":["Province"]},{"kind":"regency","rank":3,"words":["Regency"]},{"kind":"city","rank":3},{"kind":"subdistrict","rank":2}],"units":[]}`. N-02 writes the seven rows of `units`, because each needs a place record.
7. `schema/holders.json`: these fifteen rows, and no other. The ids of the first eleven are those of the engine's `contracts/objects.md`, section 5: the importer of N-05 stops when one is missing or differs. Open each address once, after the host's robots file; when it leads on to another, write the last one. “Official website” is the value of P856 in the item's file: `zgrep -l '"title": "Q1467125"' "$MUSEUM_RAW"/wikidata/entities/*.gz` finds it, with `-e` for each of the four numbers in one run. An item without the value gets `https://www.wikidata.org/wiki/<its number>`.

   | `id` | `label` | `short` | `city`, `country` | `url` | `source` |
   |---|---|---|---|---|---|
   | `holder/metropolitan-museum-of-art` | The Metropolitan Museum of Art | the slice's row | New York, United States | the slice's row | `source/met` |
   | `holder/rijksmuseum` | Rijksmuseum | the slice's row | Amsterdam, Netherlands | the slice's row | `source/rijksmuseum` |
   | `holder/cleveland-museum-of-art` | The Cleveland Museum of Art | Cleveland | Cleveland, United States | https://www.clevelandart.org/ | `source/cleveland` |
   | `holder/walters-art-museum` | The Walters Art Museum | Walters | Baltimore, United States | https://thewalters.org/ | `source/walters` |
   | `holder/art-institute-of-chicago` | Art Institute of Chicago | Chicago | Chicago, United States | https://www.artic.edu/ | `source/aic` |
   | `holder/minneapolis-institute-of-art` | Minneapolis Institute of Art | Minneapolis | Minneapolis, United States | https://new.artsmia.org/ | `source/mia` |
   | `holder/national-museum-of-american-history` | National Museum of American History | American History | Washington, United States | https://americanhistory.si.edu/ | `source/smithsonian` |
   | `holder/cooper-hewitt` | Cooper Hewitt, Smithsonian Design Museum | Cooper Hewitt | New York, United States | https://www.cooperhewitt.org/ | `source/smithsonian` |
   | `holder/smithsonian-american-art-museum` | Smithsonian American Art Museum | American Art | Washington, United States | https://americanart.si.edu/ | `source/smithsonian` |
   | `holder/national-museum-of-asian-art` | National Museum of Asian Art | Asian Art | Washington, United States | https://asia.si.edu/ | `source/smithsonian` |
   | `holder/wellcome-collection` | Wellcome Collection | Wellcome | London, United Kingdom | https://wellcomecollection.org/ | `source/wellcome` |
   | `holder/national-museum-of-indonesia` | National Museum of Indonesia | Museum Nasional | Jakarta, Indonesia | “official website” of Q1467125 | `source/wikidata` |
   | `holder/national-library-of-indonesia` | National Library of Indonesia | Perpusnas | Jakarta, Indonesia | “official website” of Q627102 | `source/wikidata` |
   | `holder/sonobudoyo-museum` | Sonobudoyo Museum | Sonobudoyo | Yogyakarta, Indonesia | “official website” of Q4271636 | `source/wikidata` |
   | `holder/bali-museum` | Bali Museum | Bali Museum | Denpasar, Indonesia | “official website” of Q1992789 | `source/wikidata` |

   `holder/aceh-museum` is a sixteenth holder; it comes from `ingest/selected/first.json` and gets no row. The Penn Museum and the National Museum of Natural History get a row on the day on which an order switches them on (N-80).
8. `schema/sources.json`: 30 rows. The slice's ten stay as they are. These twenty are new, complete as they stand; `lic` and `terms` were read in the lines of the harvest on 27 December 2026 and, for the map, in the engine's `contracts/maps.md`, section 3.2. The second column is `kind`.

   | `id` | `kind` | `label` | `desc` | `lic` | `publisher` | `url` | `terms` |
   |---|---|---|---|---|---|---|---|
   | `source/cleveland` | museum-collection | Cleveland Museum of Art Open Access | The open records of the Cleveland Museum of Art | cc0 | The Cleveland Museum of Art | https://www.clevelandart.org/ | CC0 1.0 (Cleveland Museum of Art Open Access) |
   | `source/walters` | museum-collection | Walters Art Museum open data | The open records of the Walters Art Museum, Baltimore | cc0 | The Walters Art Museum | https://thewalters.org/ | CC0 1.0 (The Walters Art Museum open data) |
   | `source/aic` | museum-collection | Art Institute of Chicago open data | The open records of the Art Institute of Chicago | cc0 | Art Institute of Chicago | https://www.artic.edu/ | CC0 1.0 (Art Institute of Chicago, is_public_domain=true) |
   | `source/mia` | museum-collection | Minneapolis Institute of Art collection data | The open records of the Minneapolis Institute of Art | cc0 | Minneapolis Institute of Art | https://new.artsmia.org/ | metadata CC0 1.0; a picture only where it is in the public domain |
   | `source/smithsonian` | museum-collection | Smithsonian Open Access | The open records of the museums of the Smithsonian Institution | cc0 | Smithsonian Institution | https://www.si.edu/openaccess | CC0 1.0 (Smithsonian Open Access, metadata_usage.access=CC0) |
   | `source/wellcome` | museum-collection | Wellcome Collection catalogue | The open catalogue of the Wellcome Collection, London | cc0 | Wellcome Collection | https://wellcomecollection.org/ | CC0 1.0 (Wellcome catalogue data); each picture has a licence of its own |
   | `source/wikimedia-commons` | media-collection | Wikimedia Commons | Free pictures; each file states its own maker and licence | read-only | Wikimedia Foundation | https://commons.wikimedia.org/ | The licence stands on each file and in each picture's own record; none holds for all |
   | `source/usgs` | dataset | U.S. Geological Survey | Data on earthquakes and volcanoes of the islands | pd | U.S. Geological Survey | https://www.usgs.gov/ | Public domain (USGS-authored or produced data and information) |
   | `source/copernicus-dem` | dataset | Copernicus DEM GLO-30 | The heights of the land, for the map | copernicus | European Union and ESA | https://dataspace.copernicus.eu/ | the first two sentences of the credit in contracts/maps.md, section 3.2, word for word |
   | `source/esa-worldcover` | dataset | ESA WorldCover 2021 | What covers the land, for the map | cc-by | ESA WorldCover consortium | https://esa-worldcover.org/ | © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium; CC BY 4.0 |
   | `source/openstreetmap` | dataset | OpenStreetMap | Rivers and coast, for the map | odbl | OpenStreetMap contributors | https://www.openstreetmap.org/copyright | © OpenStreetMap contributors, ODbL 1.0 |
   | `source/natural-earth` | dataset | Natural Earth | Seas and the land abroad, for the map | pd | Natural Earth | https://www.naturalearthdata.com/ | All versions of Natural Earth raster + vector map data found on this website are in the public domain. |
   | `source/geoboundaries` | dataset | geoBoundaries | The outlines of provinces (2017) and regencies (2020) | odbl | geoBoundaries | https://www.geoboundaries.org/ | Provinces, 2017: ODbL 1.0 (OpenStreetMap, Wambacher). Regencies, 2020: CC BY 3.0 IGO (BPS Statistics Indonesia, WFP, OCHA ROAP) |
   | `source/dharma-nusantara` | dataset | DHARMA: Nusantara epigraphy | Editions of inscriptions of the islands | cc-by-sa | DHARMA project | https://dharmalekha.info/ | CC BY-SA 4.0: the licence element of the files |
   | `source/dharma-nusantara-philology` | dataset | DHARMA: Nusantara philology | Editions of texts of the islands | cc-by | DHARMA project | https://github.com/erc-dharma | CC BY 4.0: the licence element of the files |
   | `source/wikisource` | reference | Wikisource | Old texts, typed by volunteers | cc-by-sa | Wikimedia Foundation | https://wikisource.org/ | CC BY-SA 4.0 for the transcription; the text below it is free or official, as its page says |
   | `source/hdx` | dataset | Humanitarian Data Exchange | Tables on people, languages and places of Indonesia | read-only | OCHA, for the makers of each table | https://data.humdata.org/ | The licence stands at each table; none holds for all |
   | `source/wikipedia-en` | encyclopedia | Wikipedia, the English edition | Single articles. A text that cites one names its title and the number of the revision that was read | cc-by-sa | Wikimedia Foundation | https://en.wikipedia.org/ | CC BY-SA 4.0 |
   | `source/zenodo` | dataset | Zenodo | Research data and articles; each item states its makers | cc-by | CERN, for the makers of each item | https://zenodo.org/ | CC BY 4.0 in the items that are used; each item has its DOI and its licence |
   | `source/mendeley` | dataset | Mendeley Data | Research data; each item states its makers | cc-by | Elsevier, for the makers of each item | https://data.mendeley.com/ | CC BY 4.0 in the items that are used; each item has its DOI and its licence |

   Open each `url` once, after the host's robots file. When it leads on, write the last address. When the holder's page states a stricter licence than this table, stop and ask; a freer one changes nothing. `read-only` at Wikimedia Commons and at the Humanitarian Data Exchange says only that no licence holds for the whole: each picture and each table has its own, and a table without a version of its licence is a link only. These rows were run through `check schema` on 27 December 2026. `source/wikipedia-en` is one row for all articles: the citation names the title and the revision, at its `/wiki/` address. Books, articles, laws and documents of the United Nations get their records from N-08.
9. **Write the lists that the importers read, in the shape of the code.**
   - `schema/states.json`: `about` and five empty lists, `line`, `dynasties`, `eras`, `others`, `out`. N-04 fills them.
   - `schema/caution.json` (the pull request 18 of this museum writes the same three patterns; if they stand there, change nothing): this file leaves people and events **out**; it flags nobody. The slice's patterns would leave out events that the frames ask for, because their descriptions speak of a killing, and persons who were tried by a colonial court. Three patterns are needed, because a missing one matches everybody. Write: `{"about":"This museum leaves no person and no event out by the words of a description. “(?!)” matches nothing. Who is left out is decided by the engine and its lists alone.","keep":[],"person_desc":"(?!)","person_occupation":"(?!)","event_desc":"(?!)"}`.
   - `schema/closed-sites.json`: the row of `ejournal.brin.go.id` goes. The founder freed the host's articles on 26 December 2026 (`HARVEST-STATUS.md`, the paragraph on entries 72 and 33), and the harvest holds 15 files of it. Its place is taken by the rows of the hosts that keep us out: `volcano.si.edu`, whose robots file names our agent, and `documents.un.org`, `un.org`, `undocs.org` and `whc.unesco.org`, which are closed to our programs (the coordinator's rule of 27 December 2026: a person saves these papers by hand), each with the day.
   - **One sentence for names without a page.** Add `"page.unwritten": "Its page is not written yet."` to `site/strings/en.json`. N-09a prints it.

10. Run the step `base`: `node .engine/bin/museum.ts ingest --plan`, then `node .engine/bin/museum.ts ingest --on <today>`. Then `npm run check`, `npm run build`, `node .engine/bin/museum.ts addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No year is written without its source in `src`. The step `base` writes “c.” for each limit before `first_sure_year`.
- The label of a voyage is that of the concept, letter by letter.
- The text of each voyage, its harbours and its records belong to N-10 to N-19a. Until then its page says “The harbours of this voyage are not fixed yet. What the museum holds of this age stands below.”
- No source gets a record here because an order may want it one day.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source that you open states another year than the `note` that names it: write both into the question, and leave the year of this order;
- the engine cannot be fetched (README, “The engine”).

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py base` | 11 voyages in order, the last without an end, each touching the next but for the overlaps 6/7 and 7/8; 15 holders and 30 sources, and the `source` of each holder has its row; five empty lists in `schema/states.json`; three patterns that match nothing; every line of `ingest/own-manifest.jsonl` has its file with its `sha256`; 0 faults |
| `wc -l data/period/schema-00.jsonl data/area/schema-00.jsonl data/holder/schema-00.jsonl data/source/schema-00.jsonl` | 11, 7, 15 and 30 lines |
| `grep -c "working year from its concept" schema/periods.json` | 0 |
| `grep -c "Its page is not written yet" site/strings/en.json` | 1 |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |
| `for v in before-the-sailors first-sailors bronze-drums letters-from-india srivijaya-and-the-temple-builders-of-java kingdoms-of-east-java harbour-sultanates spice-race-and-the-company netherlands-indies japanese-rule-and-the-war-of-independence republic; do if ! test -f dist/voyage/$v/index.html; then echo $v; fi; done` | prints nothing |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each of the six pages of step 2: saved, found in the harvest, or closed to us.
