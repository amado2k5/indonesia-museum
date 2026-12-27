# indonesia.islam.museum: the ground work, folder by folder

Gathered on 26 and 27 December 2026 by Claude Code (Opus 5.5 and 5.6) and its helpers. Every downloaded file has one line in `manifests/harvest_manifest-<harvester>.jsonl` with its source, address, licence, checksum, size and time. `manifests/harvest_manifest.classified.jsonl` holds all lines together, each with a class of licence. `START-HERE.md` says what is still waiting.

**Scope (founder, 26 December 2026).** Today's Indonesia in every era, from the first people to today, with every people, language and faith of the islands. East Timor is told as history up to 2002. Contested history is told with labelled perspectives.

| Folder | What it holds | Made by | Licence | How to use it |
|---|---|---|---|---|
| `index/wikidata/compact.jsonl.gz` | 720,684 items, one line each: names, statements, dates, coordinates | `scripts/wikidata.py`, `wikidata_extra.py`, `wikidata_compact.py` | CC0 | The backbone for facts, never for prose. It still holds items the lists leave out |
| `wikidata/` | The full Wikidata files behind it | the same | CC0 | Read the compact file instead |
| `index/must-not-miss/` | States, rulers, people, places, buildings, events and works | `scripts/must_not_miss.py indonesia` | CC0 | Every row gets a record or a written reason. The order follows fame on Wikipedia: weigh the eras yourself. Rows with `linked_by` are leads |
| `index/gazetteer/` | 132,807 places | `scripts/gazetteer.py indonesia`, `gazetteer_join.py` | CC0 (Wikidata), ODbL (OpenStreetMap) | Credit the OpenStreetMap contributors |
| `places/` | Outlines from the country down to the village, with the codes of the statistics office; settlements and cultural places; Natural Earth | `scripts/files.py`, `hdx.py` | One licence for each file, in the manifest | The file of Who's On First was withdrawn, because its host is closed (decision 4) |
| `land/` | Copernicus heights, ESA land cover, HydroATLAS rivers, climate stations, coastal floods, tsunamis and volcanoes | `scripts/big_files.py`, `files.py`, `hdx.py` | Copernicus licence; CC BY 4.0; US government | Credit DLR and Airbus for the heights |
| `maps/pcl/` | 776 maps of the Perry-Castañeda collection | `scripts/files.py` | US government, public domain | Historical and modern maps |
| `texts/dharma/` | Inscriptions and manuscripts of the islands with editions | `scripts/git_snapshot.py` | CC BY-SA or CC BY, for each file | The best source of Old Javanese, Old Malay and Old Sundanese as text |
| `texts/wikisource/`, `gutenberg/`, `globalise-portal/` | Primary texts in many languages; Kartini's letters (Dutch); pages on the archives of the Dutch company | `scripts/wikisource.py`, `files.py` | CC BY-SA; public domain (Kartini); CC BY (the company) | Cite the edition |
| `datasets/` | The census of 1930, archives of the Dutch company, dictionaries, local scripts, batik, carvings, the pottery of Liang Abu | `scripts/zenodo.py`, `mendeley.py`, `git_snapshot.py`, `hdx.py` | CC BY mostly; some CC BY-SA or CC0 | Cite the record |
| `articles/` | Open articles | `scripts/articles.py`, `files.py` | Read on each page | Cite |
| `modern/` | Texts of 1945, constitutions and laws, population, indicators, disasters and earthquakes, American diplomatic papers | `scripts/files.py`, `hdx.py`, `usgs.py`, `frus.py` | Official texts; US government; one licence for each file | Read each diplomatic paper before use. UN papers are links only |
| `met-open-access/`, `cleveland-open-access/`, `museums/` | Objects. Pictures were saved for the Met (1,453), Cleveland (142) and Wellcome (87) only. Look at each Wellcome picture before use: medical collections hold patients | the museum scripts, `scripts/run/indonesia-open-museums-*.sh` | CC0 mostly; one licence for each line | Read `sources-raw/indonesia-museums-report.md` first: Borneo, New Guinea and "Malay" alone do not prove a place in Indonesia |
| `images/res/`, `video/res/` | Single pictures and films found by the source search | the `res` scripts | One licence for each line | Look at each before use |
| `existing-museum/` | The records of islam.museum that touch Indonesia | `scripts/existing_museum.py` | the museum's own | Link to islam.museum, do not copy |
| `scripts-and-languages/` | Typefaces and Unicode charts | `scripts/files.py` | OFL; Unicode terms | Javanese, Balinese, Sundanese, Batak and other scripts |
| `_withdrawn/` | Files taken back because their host is closed | by hand | — | Never use |
| `scripts/countries/indonesia-*` | The lists: 438 books, 210 Commons sets, files and data | the helpers | — | Add to a list, then run its script again |
| `catalogue/`, `sources-raw/`, `docs/` | 242 web sources, what became of each, decisions and reports | the ground work | — | Read `decisions.md` first |

Not taken, with the reasons: `sources-raw/decisions.md` and `sources-raw/indonesia-data-link-only.json`.
