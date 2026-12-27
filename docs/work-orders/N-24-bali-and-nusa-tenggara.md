# N-24 · The island group Bali and Nusa Tenggara

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other groups when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 50 to 80 accounts of places, from 86 of the 1,000 best-known places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Bali and Nusa Tenggara” at `/island/bali-and-nusa-tenggara/` tells this group in its own order of time, with its islands, waters, towns, languages and crafts, and its best-known places can be read about. A visitor finds Bali and Lombok, and as clearly Sumbawa, Flores, Sumba, Rote and the west of Timor.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1, 2.2, 2.8 to 2.12 and 4.1; `docs/engineering/01-concept.md`, section 5; `docs/engineering/decisions.md`, D2 and D9.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/bali-and-nusa-tenggara` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose group it is.
- **Measured on 26 December 2026** in the check lists of `index/must-not-miss/`: 86 of the 1,000 best-known places and 34 of the 800 sites.
- **Sources, in the order in which they are opened:** the chronicle of Bali, `texts/wikisource/ban/`; `oapen-20.500.12657-47199` on Bali; the law book of 1918, `kutara-agama-tr-djlantik-1918-ocr`; the women who are priests in Bali, `articles/open-access/balinese-pedandas.pdf`; the villages of Sumba and their fires, `articles/open-access/sumba-villages-fire.pdf`; the names of plants in the eastern islands, `articles/anu/lesser-sunda-plant-names.pdf`; Grimes and Edwards 2026, `datasets/zenodo/austronesian-eastern-indonesia/`; the measured report of Lombok 2018, `modern/usgs/lombok-2018-08-05/`; the cloth of Lombok, `heilige-weefsele-op-lombok.-damste.-h.-t-1923`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a group. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for the citations, and “A land” of this folder's README for what the text holds; `data/place/selected-first-00.jsonl` for a record.
- **Files that this order writes:** `content/en/area/bali-and-nusa-tenggara.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-24-bali-and-nusa-tenggara` from `main`. List the records of the group by class, voyage and importance.
2. **The text of the group,** as “A land”, step 1, says. It must tell, each with a source: a chain of islands that grows drier to the east; volcanoes, Tambora first; Bali: water, temples and the sharing of water; Lombok between Balinese and Sasak rule; Sumbawa and Bima's sultans; Flores, Solor and Larantuka with its Portuguese century; Sumba's stones and cloth; sandalwood from Timor; Rote and Savu and their palms; whales at Lamalera; the west of Timor and the border of 1859 and 1914 in the words of the treaties if the harvest has them; tourism by numbers with a source.
3. **The languages,** with a cited count and its year: Balinese Q33070, Sasak Q1294047, Bima Q2796873, Uab Meto Q3441962, Tetum Q34125, the languages of Flores and Sumba by the table, Indonesian Q9240; the counts are those of the census that a source of the harvest prints, or of CLEAR Global's table (`datasets/hdx/clear-indonesia-languages/`), with the year. Look at `/island/bali-and-nusa-tenggara/`: the names stand in the order of section 4.1 of the information architecture, and the strip of scripts holds only scripts of this group.
4. **Towns, islands and nature that must have a page** (Q numbers read in the harvest): Denpasar Q11506, Singaraja Q1013537, Semarapura Q7449126, Gianyar Q11496, Ubud Q210654, Kuta Q994499, Trunyan Q4260571, Tenganan Q1018520, Mataram Q14126, Ampenan Q2882767, Cakranegara Q1948967, Bima Q14128, Dompu Q14117, Kupang Q14155, Atambua Q753347, Ende Q1340301, Larantuka Q1805875, Maumere Q1911163, Labuan Bajo Q24881909, Waingapu Q26730975, Lamalera Q12493643, Flores Q148440, Sumbawa Q186367, Sumba Q206368, Timor Q83067, Rote Q686196, Alor Q14131, Lembata Q14142, Tambora Q168714, Agung Q158470, Batur Q43876, Rinjani Q847323, the Komodo National Park Q4520.
5. **Sites and buildings that must have a page:** Besakih Q829418, Goa Gajah Q2037360, Gunung Kawi Q2605109, Yeh Pulu Q56391504, Tirta Empul Q7809287, Jatiluwih Q14632658, the Subak Museum Q31173235, Gedong Kirtya Q3100067, the Puputan Monument Q121218344, Bajra Sandhi Q4848938, the mosque of Bayan Beleq Q12497286, the mosque of Gelgel Q106570623, Wae Rebo Q19744961, Bena Q141238016, Anakalang Q2425334, the palace of Bima Q16168623, Fort Concordia Q10283788. A name that has no record gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: islands, places and routes. The account of a monument belongs to its voyage. The account of a harbour goes voyage by voyage.
7. **The eleven crossings** `/voyage/<voyage>/bali-and-nusa-tenggara/`: open each, compare ten records with their sources for the right voyage and group. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The build, and the look at `/island/bali-and-nusa-tenggara/`: the strip of scripts holds Balinese, and the islands from Bali to Timor stand from west to east; the last link leads to Maluku. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No group is a centre, an “outer island” or remote. Distances are given from a harbour of the group itself.
- Lombok has no Q number in the search of the ground work: N-02 looks it up by its position and its article, and writes the row.
- The dead of Trunyan and the graves of Sumba in use are not shown (D10).
- Bali 1906 and 1908 and Lombok 1894 belong to N-50b; the attacks of 2002 and 2005 to N-52; East Timor to N-51.
- A temple's inner court is shown only by a picture that its keepers published or that a free licence covers and that shows no rite closed to visitors.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the sentence on the border in Timor needs a side;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/bali-and-nusa-tenggara.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/bali-and-nusa-tenggara.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts N-24`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-24`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/island/bali-and-nusa-tenggara/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json schema/record-fixes.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose voyage or group was repaired, as a number by importer.
