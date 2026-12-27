# N-23 · The island group Sulawesi

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other groups when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 50 to 80 accounts of places, from 82 of the 1,000 best-known places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Sulawesi” at `/island/sulawesi/` tells this group in its own order of time, with its islands, waters, towns, languages and crafts, and its best-known places can be read about. A visitor finds Makassar and Manado, the Bugis coast and the Toraja highland, each under its own name.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1, 2.2, 2.8 to 2.12 and 4.1; `docs/engineering/01-concept.md`, section 5; `docs/engineering/decisions.md`, D2 and D9.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/sulawesi` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose group it is.
- **Measured on 26 December 2026** in the check lists of `index/must-not-miss/`: 82 of the 1,000 best-known places and 31 of the 800 sites.
- **Sources, in the order in which they are opened:** the Sarasins and their time, `cu31924090283775`; Grubauer, `unterkopfjgern00grub`; Matthes, `b30095967`; `oapen-20.500.12657-31129` and `oapen-20.500.12657-34651`; the feast of the Maudu', `oapen-20.500.12657-32923`; the dialects of Bugis, `articles/anu/bugis-dialect-geography.pdf`; the study of the funerals of Toraja, `articles/open-access/toraja-funerals.pdf`, for the houses and the ricefields alone; the pictures of carvings, `datasets/mendeley/toraja-carvings/`, and of textiles, `datasets/mendeley/gorontalo-textiles/`, came after the first count: their records say what they show; the trepang fishers, `articles/brin/jmb-10389-8045.pdf`; the measured report of 2018, `modern/usgs/palu-sulawesi-2018-09-28/`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a group. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for the citations, and “A land” of this folder's README for what the text holds; `data/place/selected-first-00.jsonl` for a record.
- **Files that this order writes:** `content/en/area/sulawesi.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-23-sulawesi` from `main`. List the records of the group by class, voyage and importance.
2. **The text of the group,** as “A land”, step 1, says. It must tell, each with a source: an island of four arms and deep gulfs; Bugis, Makassar and Mandar sailors and their ships; the highland of Toraja and its houses; Minahasa and its churches; Gorontalo and Buton; iron from Luwu, cloves in the north, coffee and cocoa; the caves of Maros in one line, with the link to the first voyage; the Bajau who live on the sea; the earthquake and the wave of 2018; Poso in one dated line.
3. **The languages,** with a cited count and its year: Bugis Q33190, Makassar Q33643, Mandar Q35995, Toraja Q36673, Gorontalo Q2501174, Manado Malay Q1068112, Cia-Cia Q35284, Indonesian Q9240; the counts are those of the census that a source of the harvest prints, or of CLEAR Global's table (`datasets/hdx/clear-indonesia-languages/`), with the year. Look at `/island/sulawesi/`: the names stand in the order of section 4.1 of the information architecture, and the strip of scripts holds only scripts of this group.
4. **Towns, islands and nature that must have a page** (Q numbers read in the harvest): Sulawesi Q3812, Makassar Q14634, Maros Q14611, Manado Q15847, Palu Q15826, Kendari Q15379, Gorontalo Q14525, Bitung Q15845, Rantepao Q2131182, Makale Q1886233, Tana Toraja Q14632, Palopo Q14635, Watampone Q984451, Sengkang Q3478554, Majene Q15344, Mamuju Q1070920, Poso Q12492354, Tentena Q12520861, Donggala Q15814, Luwuk Q2152993, Tomohon Q15848, Bulukumba Q14596, Bira Q864969, Buton Q15357, the Selayar Islands Q3289762, Wakatobi Q15375, Sangihe Q14630786, Talaud Q15844, the Togian Islands Q1499683, Lore Lindu Q1517521, Lake Tondano Q1159279, Lake Poso Q29503, Lake Tempe Q3178248, Lake Matano Q2417904, Bantimurung-Bulusaraung Q929856.
5. **Sites and buildings that must have a page:** Somba Opu Q113861919, the Katangka mosque Q13094989, the old mosque of Palopo Q13095009, Otanaha Q277210, Pokekea Q30627435, the Bada Valley Q959717, Kete Kesu Q15905339, Ban Hin Kiong Q28163907, the La Galigo Museum Q12499645, the palace museum of Buton Q12475822, Balla Lompoa Q65203916. A place, an island or a building that has no record or no page gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. These are places alone: no person and no event is ever listed so.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: islands, places and routes. The account of a monument belongs to its voyage. The account of a harbour goes voyage by voyage.
7. **The eleven crossings** `/voyage/<voyage>/sulawesi/`: open each, compare ten records with their sources for the right voyage and group. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The build, and the look at `/island/sulawesi/`: the strip of scripts holds Bugis and Makassar letters only, and the last link leads to Bali and Nusa Tenggara. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No group is a centre, an “outer island” or remote. Distances are given from a harbour of the group itself.
- The dead of Toraja are not shown and not described (D10): houses, carvings, ricefields and stones are. The custom itself belongs to N-55 and N-53.
- The violence of 1946 and 1947 belongs to N-50c, Poso to N-50f.
- “Pirates” is a word of the sources that use it.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a photograph of a Toraja house shows figures of the dead (tau-tau): it is refused, and named;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/sulawesi.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/sulawesi.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts N-23`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-23`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/island/sulawesi/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json schema/record-fixes.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose voyage or group was repaired, as a number by importer.
