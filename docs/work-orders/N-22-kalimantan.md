# N-22 · The island group Kalimantan

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other groups when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 50 to 75 accounts of places, from 82 of the 1,000 best-known places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Kalimantan” at `/island/kalimantan/` tells this group in its own order of time, with its islands, waters, towns, languages and crafts, and its best-known places can be read about. A visitor finds the river towns, the forest and the Dayak and Banjar lands under their own names.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1, 2.2, 2.8 to 2.12 and 4.1; `docs/engineering/01-concept.md`, section 5; `docs/engineering/decisions.md`, D2 and D9.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/kalimantan` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose group it is.
- **Measured on 26 December 2026** in the check lists of `index/must-not-miss/`: 82 of the 1,000 best-known places and 69 of the 800 sites.
- **Sources, in the order in which they are opened:** Nieuwenhuis, `incentraalborneo01nieuuoft` and its second volume; Bock, `headhuntersborn00bockgoog`; `oapen-20.500.12657-32191`; the dictionary of Hardeland, `dajackschdeutsc00hardgoog`; the chronicle of Kutai, `oapen-20.500.12657-32204`; the history of Banjar, `pdf-20_202610`; the pottery of Liang Abu, `datasets/zenodo/liang-abu-pottery/`; the census of 1930, `datasets/github/volkstelling1930/`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a group. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for the citations, and “A land” of this folder's README for what the text holds; `data/place/selected-first-00.jsonl` for a record.
- **Files that this order writes:** `content/en/area/kalimantan.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-22-kalimantan` from `main`. List the records of the group by class, voyage and importance.
2. **The text of the group,** as “A land”, step 1, says. It must tell, each with a source: the rivers Kapuas, Barito and Mahakam as roads; the coast of sultanates and the inland of longhouses, and the trade between them; Kutai's first stones; Banjarmasin and its floating market; diamonds, gold and the Chinese companies of the west; oil at Balikpapan and Tarakan; forest, coal and palm oil by numbers with a source; the hand stencils of Sangkulirang; Sambas and Sampit in one dated line; the new capital, by its law.
3. **The languages,** with a cited count and its year: Banjar by its people Q2350149, Ngaju Q2992872, Iban Q33424, Malay Q9237, Kutai Malay by its source, Kayan and Ma'anyan by their peoples Q926384 and Q2567621, Indonesian Q9240; the counts are those of the census that a source of the harvest prints, or of CLEAR Global's table (`datasets/hdx/clear-indonesia-languages/`), with the year. Look at `/island/kalimantan/`: the names stand in the order of section 4.1 of the information architecture, and the strip of scripts holds only scripts of this group.
4. **Towns, islands and nature that must have a page** (Q numbers read in the harvest): Kalimantan Q3795, Borneo Q36117, Pontianak Q14168, Banjarmasin Q14182, Samarinda Q14499, Balikpapan Q14492, Palangka Raya Q14409, Tarakan Q14501, Singkawang Q14169, Sambas Q14164, Martapura Q19725410, Tenggarong Q1850902, Sintang Q14167, Sampit Q3470926, Tanjung Selor Q10855339, Muara Kaman Q12499189, Nusantara Q110601629, Derawan Q987983, the Kapuas Q841359, the Barito Q979518, the Mahakam Q328396, Betung Kerihun Q1249723, Tanjung Puting Q1378379, the Kutai National Park Q1377613.
5. **Sites and buildings that must have a page:** the mosque of Sultan Suriansyah Q3393529, the Jami mosque of Pontianak Q14917384, Kyai Gede Q16187809, Banua Lawas Q4217263, Candi Agung Q2936250, Candi Laras Q2936251, the Mulawarman Museum Q6933766, the Lambung Mangkurat Museum Q3582938, the Balanga Museum Q4216835. A place, an island or a building that has no record or no page gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. These are places alone: no person and no event is ever listed so.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: islands, places and routes. The account of a monument belongs to its voyage. The account of a harbour goes voyage by voyage.
7. **The eleven crossings** `/voyage/<voyage>/kalimantan/`: open each, compare ten records with their sources for the right voyage and group. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The build, and the look at `/island/kalimantan/`: the page has no strip of scripts, because the group has no script of its own in the sources, and the last link leads to Sulawesi. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No group is a centre, an “outer island” or remote. Distances are given from a harbour of the group itself.
- Headhunting is no headline: it is told where a source of the people themselves or a study tells it, with its years, in the page of N-30b.
- “Dayak” is a name of many peoples: the text names Ngaju, Iban, Kenyah, Kayan and Ma'anyan where the source does.
- A thing or a place of Sarawak, Sabah or Brunei is no part of this group.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sentence would draw or name the border with Malaysia in a dispute;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/kalimantan.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/kalimantan.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts N-22`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-22`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/island/kalimantan/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json schema/record-fixes.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose voyage or group was repaired, as a number by importer.
