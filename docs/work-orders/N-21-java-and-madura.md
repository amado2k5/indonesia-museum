# N-21 · The island group Java and Madura

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other groups when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 90 to 130 accounts of places, from 269 of the 1,000 best-known places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Java and Madura” at `/island/java-and-madura/` tells this group in its own order of time, with its islands, waters, towns, languages and crafts, and its best-known places can be read about. A visitor finds the towns of the north coast and of the rice plains, and Madura as a land of its own beside Java.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1, 2.2, 2.8 to 2.12 and 4.1; `docs/engineering/01-concept.md`, section 5; `docs/engineering/decisions.md`, D2 and D9.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/java-and-madura` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose group it is.
- **Measured on 26 December 2026** in the check lists of `index/must-not-miss/`: 269 of the 1,000 best-known places and 421 of the 800 sites.
- **Sources, in the order in which they are opened:** Veth, `javageographisc00vethgoog`; Raffles, `historyjava02raffgoog`; the census of 1930, `datasets/github/volkstelling1930/`; Cirebon's courts and villages, `oapen-20.500.12657-33710`; the study of Pamijahan, `oapen-20.500.12657-33624`; Sunda in `oapen-20.500.12657-32266` and `afu8504.0001.001.umich.edu`; Kiliaan on Madurese, `nederlandschmad00kiligoog`; the traditional arts of Rembang, `datasets/regional/rembang-traditional-arts-2018.xlsx`; the batik of Lasem and the nitik of Yogyakarta, `datasets/mendeley/batik-lasem-motifs/` and `batik-nitik-960/`; the law on Yogyakarta, `modern/law/uu-13-2012-yogyakarta-special-region.html`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a group. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for the citations, and “A land” of this folder's README for what the text holds; `data/place/selected-first-00.jsonl` for a record.
- **Files that this order writes:** `content/en/area/java-and-madura.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-21-java-and-madura` from `main`. List the records of the group by class, voyage and importance.
2. **The text of the group,** as “A land”, step 1, says. It must tell, each with a source: the row of volcanoes and the fields under them; the north coast and its harbours, the south coast and its ocean; three lands of language: Sundanese, Javanese, Madurese; courts and villages; teak, sugar, salt; the mosques of the north coast; Jakarta from Jayakarta to today, by its names and their years; crafts: batik by town, puppets, gamelan, krisses; how many people live here, by the census; Madura's salt, cattle and sailors; what the north coast loses to the sea, by a measured source.
3. **The languages,** with a cited count and its year: Javanese Q33549, Sundanese Q34002, Madurese Q36213, Betawi Q33014, Banyumasan Q33219, Osing by its people Q240510, Indonesian Q9240; the counts are those of the census that a source of the harvest prints, or of CLEAR Global's table (`datasets/hdx/clear-indonesia-languages/`), with the year. Look at `/island/java-and-madura/`: the names stand in the order of section 4.1 of the information architecture, and the strip of scripts holds only scripts of this group.
4. **Towns, islands and nature that must have a page** (Q numbers read in the harvest): Java Q3757, Jakarta Q3630, Surabaya Q11462, Yogyakarta Q7568, Surakarta Q4803, Semarang Q11025, Bandung Q10389, Bogor Q10393, Cirebon Q10395, Demak Q10613, Kudus Q10620, Jepara Q10615, Tuban Q11141, Gresik Q11077, Malang Q11445, Banyuwangi Q11067, Sumenep Q11137, Bangkalan Q11066, Pekalongan Q11026, Lasem Q2725549, Magelang Q11017, Serang Q10126, Blitar Q11441, Garut Q10371, Kotagede Q657168, Semeru Q270158, Bromo Q679590, Kelut Q513216, Dieng Q1220857, Ujung Kulon Q4522, Karimunjawa Q1729398, Bawean Q812044, the Solo River Q2902049, the Brantas Q2570778, the Ciliwung Q645047.
5. **Sites and buildings that must have a page:** Gunung Padang Q3120910, Cipari Q3485423, Trowulan Museum Q7846697, Banten Lama Q2086056, Imogiri Q2729815, the Panjunan mosque Q19728970, the Ampel mosque Q4265576, the mosque of Sumenep Q3386677, Sunan Giri Q7638791, Taman Sari Q3135945, Fort Vredeburg Q2551916, Sunda Kelapa Q1286686, the Maritime Museum Q2030607, the National Museum Q1467125, the Sonobudoyo Museum Q4271636, the Wayang Museum Q2854954, the Textile Museum Q2800358, the Cathedral Q55519, Kim Tek Ie Q2025537, the Sion Church Q2306448, Lawang Sewu Q1704755, Gedung Sate Q2147972, the Merdeka Building Q2622475, the Heroes Monument Q2220587, the Bogor Gardens Q1123665, the Multatuli Museum Q97195136, the Museum of the Proclamation Q15260362, Cangkuang Q3517549. A place, an island or a building that has no record or no page gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. These are places alone: no person and no event is ever listed so.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: islands, places and routes. The account of a monument belongs to its voyage. The account of a harbour goes voyage by voyage.
7. **The eleven crossings** `/voyage/<voyage>/java-and-madura/`: open each, compare ten records with their sources for the right voyage and group. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The build, and the look at `/island/java-and-madura/`: Madura has its own strip under “The islands of this group”, and the last link leads to Kalimantan. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No group is a centre, an “outer island” or remote. Distances are given from a harbour of the group itself.
- Java is one of seven groups: no sentence makes it the measure of the others.
- Gunung Padang: the ages that are in dispute stand with their studies, and the museum gives none of its own.
- The Queen of the South Sea belongs to N-54a; the violence of 1965 and of May 1998 to N-50a and N-50e.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source calls Madurese or Tenggerese people by an insult: leave it out, and note the source;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/java-and-madura.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/java-and-madura.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts N-21`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-21`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/island/java-and-madura/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json schema/record-fixes.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose voyage or group was repaired, as a number by importer.
