# N-26 · The island group Papua

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other groups when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 35 to 55 accounts of places, from 61 of the 1,000 best-known places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Papua” at `/island/papua/` tells this group in its own order of time, with its islands, waters, towns, languages and crafts, and its best-known places can be read about. A visitor finds the land of more than two hundred languages, its coast, its highland and its islands, with the same care as every other group.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1, 2.2, 2.8 to 2.12 and 4.1; `docs/engineering/01-concept.md`, section 5; `docs/engineering/decisions.md`, D2 and D9.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/papua` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose group it is.
- **Measured on 26 December 2026** in the check lists of `index/must-not-miss/`: 61 of the 1,000 best-known places and 4 of the 800 sites. Few records are a gap of the sources, and the page says so.
- **Sources, in the order in which they are opened:** the reports of Nova Guinea, `novaguinearsulta31907nede`; Forrest 1779, `voyagetonewguine00forr`; Riedel, `desluikenkroesh00riedgoog`; the study of the women of the Kokoda and Moi lands, `articles/open-access/papuan-women-land.pdf`; the grammar of Abun, `articles/anu/abun-grammar.pdf`; the law on special autonomy, `modern/law/uu-21-2001-papua-autonomy.html`; the measured data of `modern/population/`; the tables of `datasets/hdx/`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a group. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for the citations, and “A land” of this folder's README for what the text holds; `data/place/selected-first-00.jsonl` for a record.
- **Files that this order writes:** `content/en/area/papua.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-26-papua` from `main`. List the records of the group by class, voyage and importance.
2. **The text of the group,** as “A land”, step 1, says. It must tell, each with a source: the island of New Guinea and which part of it is meant; glaciers, rivers without roads, mangroves; gardens in the highland and sago on the coast; how many languages, by a source; the coast's trade with Tidore, Seram and Makassar: birds, bark, enslaved people; missions since 1855 at Mansinam; towns: Hollandia and its names with their years; people who write, sing, carve and play football; the six provinces and the years of their laws; the sentence of D9 on how the land became part of Indonesia, with the link.
3. **The languages,** with a cited count and its year: the count of the languages with its source; Ekari Q5350305, Abun Q56657, Biak, Dani and Asmat by their peoples Q65210148, Q1159714, Q643103, Papuan Malay by the table, Indonesian Q9240; the counts are those of the census that a source of the harvest prints, or of CLEAR Global's table (`datasets/hdx/clear-indonesia-languages/`), with the year. Look at `/island/papua/`: the names stand in the order of section 4.1 of the information architecture, and the strip of scripts holds only scripts of this group.
4. **Towns, islands and nature that must have a page** (Q numbers read in the harvest): New Guinea Q40285, Jayapura Q27860, Merauke Q388245, Sorong Q26837, Manokwari Q848672, Biak Q2680327, Wamena Q2307531, Timika Q1026405, Nabire Q4192335, Fakfak Q1393640, Kaimana Q2617466, Serui Q2058337, Agats Q7476081, Oksibil Q12699085, Tanah Merah Q7682227, the Raja Ampat Islands Q15088317, Misool Q19943800, Batanta Q810729, Yapen Q1323436, Numfor Q1632717, Mansinam Q2794039, the Bird's Head Q646290, Cenderawasih Bay Q1053381, Triton Bay Q24828121, the Baliem Valley Q804967, Lake Sentani Q59058, Puncak Jaya Q1045888, the Lorentz National Park Q4516, the Wasur National Park Q36607, the Mamberamo Q726986, the Digul Q575695, the Merauke River Q742926.
5. **Sites and buildings that must have a page:** the mosque of Patimburak Q12497341, the Asmat Museum Q4807420, the Papua State Museum Q65203960, the museum of Mansinam Q108920816. A place, an island or a building that has no record or no page gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. These are places alone: no person and no event is ever listed so.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: islands, places and routes. The account of a monument belongs to its voyage. The account of a harbour goes voyage by voyage.
7. **The eleven crossings** `/voyage/<voyage>/papua/`: open each, compare ten records with their sources for the right voyage and group. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The build, and the look at `/island/papua/`: the page has no strip of scripts, because the group has no script of its own in the sources; “Sail on” leads to the first voyage. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No group is a centre, an “outer island” or remote. Distances are given from a harbour of the group itself.
- Every sentence on how the land became part of Indonesia is the sentence of D9 and no other, until N-51 is read; then its link stands beside it.
- “Stone Age”, “primitive”, “tribal war” and “cannibal” are never the museum's words, and an old title that holds one is cited without a comment and without its picture.
- No photograph of a person as a “type”, and none of a naked person from an expedition.
- Each old name of the land and its provinces stands with its years and with who gave it. “West Papua” is the name of a province and the name that others use for the whole land: the page says which is meant.
- The armed movement is not named.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source of this order takes a side on the vote of 1969 or on the forces of today;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/papua.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/papua.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts N-26`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-26`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/island/papua/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json schema/record-fixes.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose voyage or group was repaired, as a number by importer.
