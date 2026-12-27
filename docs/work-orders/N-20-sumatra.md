# N-20 · The island group Sumatra

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other groups when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 90 to 140 accounts of places, from 373 of the 1,000 best-known places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Sumatra” at `/island/sumatra/` tells this group in its own order of time, with its islands, waters, towns, languages and crafts, and its best-known places can be read about. A visitor from Medan, Padang or Lhokseumawe finds their town, with its name in its own language and letters.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1, 2.2, 2.8 to 2.12 and 4.1; `docs/engineering/01-concept.md`, section 5; `docs/engineering/decisions.md`, D2 and D9.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/sumatra` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose group it is.
- **Measured on 26 December 2026** in the check lists of `index/must-not-miss/`: 373 of the 1,000 best-known places and 169 of the 800 sites.
- **Sources, in the order in which they are opened:** Marsden 1811, `historysumatrac00marsgoog`; the census of 1930, `datasets/github/volkstelling1930/`; van der Toorn on Minangkabau, `minangkabauschm00toorgoog`; van der Tuuk on Batak, `batakschnederdu00tuukgoog`; Mohnike on Bangka and Palembang, `bankaundpalemba00mohngoog`; `oapen-20.500.12657-32298` on Palembang; Anderson 1840 on Aceh and its harbours, `acheenandportso00andegoog`; the measured reports of 2004, 2005 and 2009, `modern/usgs/`; the law on the government of Aceh, `modern/law/uu-11-2006-aceh-government.html`; the data of East Belitung, `datasets/regional/`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a group. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for the citations, and “A land” of this folder's README for what the text holds; `data/place/selected-first-00.jsonl` for a record.
- **Files that this order writes:** `content/en/area/sumatra.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-20-sumatra` from `main`. List the records of the group by class, voyage and importance.
2. **The text of the group,** as “A land”, step 1, says. It must tell, each with a source: the long mountains and the wide rivers of the east; the two coasts, one on the ocean and one on the strait; Lake Toba and its volcano; the harbours from Barus to Palembang; pepper, gold, camphor, tin, rubber and oil, each with its age; the highland peoples and the Malay coast; the islands to the west; Riau and the islands of tin; Transmigration to Lampung in one dated line, with the link to N-50e; earthquakes and the sea.
3. **The languages,** with a cited count and its year: Acehnese Q27683, Minangkabau Q13324, Toba Batak Q33017, Karo Q33012, Malay Q9237, Rejang Q3056339, Gayo Q33286, Nias Q2407831, Pasemah Q61355252, Indonesian Q9240; the counts are those of the census that a source of the harvest prints, or of CLEAR Global's table (`datasets/hdx/clear-indonesia-languages/`), with the year. Look at `/island/sumatra/`: the names stand in the order of section 4.1 of the information architecture, and the strip of scripts holds only scripts of this group.
4. **Towns, islands and nature that must have a page** (Q numbers read in the harvest): Sumatra Q3492, Medan Q5972, Banda Aceh Q5779, Padang Q7253, Bukittinggi Q7248, Palembang Q8131, Jambi Q7578, Pekanbaru Q7786, Bandar Lampung Q8156, Bengkulu Q8042, Tanjungpinang Q10104, Batam Q10103, Barus Q2886206, Lhokseumawe Q5784, Sabang Q5787, Weh Q1048813, Sawahlunto Q7263, Lake Toba Q183360, the Mentawai Islands Q6038, Krakatoa Q82613, Kerinci Q7376, Marapi Q1960702, Singkarak Q2541128, Maninjau Q177526, the Batang Hari Q810720, the Musi Q39247, Kerinci Seblat Q1467901, Leuser Q1909348, Way Kambas Q963098, Simeulue Q5757, Natuna Q10100, Lingga Q10099.
5. **Sites and buildings that must have a page:** Muaro Jambi Q2725535, Muara Takus Q3101233, Padang Lawas Q7123230, Bukit Seguntang Q4986958, the palace of Pagaruyung Q12486845, Jam Gadang Q146009, the palace of Siak Q41925, Fort Marlborough Q5471595, Fort de Kock Q47779, the Great Mosque of Medan Q12497331, of Palembang Q14917382, the Azizi mosque Q14917383, the Ganting mosque Q3409262, the mosque of Penyengat Q2690065, Indrapuri Q18343039, Rao Rao Q6684240, Tuo Kayu Jao Q14917386, the mosque of Syekh Burhanuddin Q12497334, the Tsunami Museum Q2218604, the Adityawarman Museum Q12499632, the Balaputradeva Museum Q48728288, the mine of Ombilin Q16965955, Kota Cina Q126175713. A place, an island or a building that has no record or no page gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. These are places alone: no person and no event is ever listed so.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: islands, places and routes. The account of a monument belongs to its voyage. The account of a harbour goes voyage by voyage.
7. **The eleven crossings** `/voyage/<voyage>/sumatra/`: open each, compare ten records with their sources for the right voyage and group. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The build, and the look at `/island/sumatra/`: the last link leads to Java and Madura, and `/island/sumatra-island/` is the page of the island itself. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No group is a centre, an “outer island” or remote. Distances are given from a harbour of the group itself.
- “Aceh, 1873 to 2005” belongs to N-50d: one dated line on the place.
- Enslaved and contract workers of the plantations are named as such, with who counted.
- The Riau Islands lie on a sea border: the map draws no line there, and the text claims none.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source on the name or the borders of Aceh takes a side in the war of 1976 to 2005;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/sumatra.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/sumatra.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts N-20`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-20`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/island/sumatra/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json schema/record-fixes.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose voyage or group was repaired, as a number by importer.
