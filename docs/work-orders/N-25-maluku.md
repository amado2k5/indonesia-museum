# N-25 · The island group Maluku

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09 |
| May run beside | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with the other groups when it repairs a record, and `site/addresses.lock` with all (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 40 to 60 accounts of places, from 34 of the 1,000 best-known places. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | no |

## Goal

The page “Maluku” at `/island/maluku/` tells this group in its own order of time, with its islands, waters, towns, languages and crafts, and its best-known places can be read about. A visitor finds the clove and nutmeg islands, large Halmahera and Seram, and the far islands of the southeast.

## Read

- “A land”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 1, 2.2, 2.8 to 2.12 and 4.1; `docs/engineering/01-concept.md`, section 5; `docs/engineering/decisions.md`, D2 and D9.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `area/maluku` in `data/area/schema-00.jsonl`; the places, monuments, events and routes whose group it is.
- **Measured on 26 December 2026** in the check lists of `index/must-not-miss/`: 34 of the 1,000 best-known places and 24 of the 800 sites.
- **Sources, in the order in which they are opened:** Rumphius, `DAmboinscheRari00Rump`; Valentijn, `oudennieuwoostin02vale` for Ambon and Maluku; de Clercq on Ternate, `Bijdragentotdek00Cler`; Riedel on the islands between Sulawesi and New Guinea, `desluikenkroesh00riedgoog`; the GLOBALISE portal, `texts/globalise-portal/pages/`; `articles/brin/kapata-11827-9197.pdf`, `kapata-11865-9223.pdf` and `kapata-11713-9127.pdf`; the community police of Ambon, `articles/open-access/ambon-community-policing.pdf`; Wallace, `MalayArchipelag00WallA`; the census of 1930, `datasets/github/volkstelling1930/`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a group. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for the citations, and “A land” of this folder's README for what the text holds; `data/place/selected-first-00.jsonl` for a record.
- **Files that this order writes:** `content/en/area/maluku.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-25-maluku` from `main`. List the records of the group by class, voyage and importance.
2. **The text of the group,** as “A land”, step 1, says. It must tell, each with a source: a sea with islands in it: distances by water; where cloves and nutmeg grew, and grow today; Ternate and Tidore; the bond between villages (pela) in the words of a study; Christians and Muslims, and how long each has been there; Banda: one dated line and the link to `event/banda-1621`; Banda Eli and Elat in Kei, where people of Banda live; Seram and Buru; the pearls and birds of Aru; Tanimbar and Wetar; people of Maluku in the Netherlands since 1951; 1999 to 2002 in one dated line.
3. **The languages,** with a cited count and its year: Ambonese Malay Q3124354, Ternate Q3518492, Tidore Q3528199, Tobelo by its people Q47461062, the languages of Seram, Kei and Tanimbar by the table, Indonesian Q9240; the counts are those of the census that a source of the harvest prints, or of CLEAR Global's table (`datasets/hdx/clear-indonesia-languages/`), with the year. Look at `/island/maluku/`: the names stand in the order of section 4.1 of the information architecture, and the strip of scripts holds only scripts of this group.
4. **Towns, islands and nature that must have a page** (Q numbers read in the harvest): Ambon Q18970, Ambon Island Q219608, Ternate Q19151, Sofifi Q65300020, Halmahera Q201398, Tobelo Q3183036, Morotai Q19146, Makian Q587915, Moti Q3238267, Labuha Q3214552, Obi Q1061521, Sula Q47456053, Seram Q185532, Buru Q271030, Saparua Q4195369, Haruku Q24342346, Nusa Laut Q4194978, Hila Q12485676, the Banda Islands Q739411, Banda Neira Q1534265, Banda Eli Q24283637, the Kai Islands Q1323403, Tual Q18975, Dobo Q12481770, Aru Q47455969, Tanimbar Q913624, Saumlaki Q3474232, Wetar Q615657, Leti Q1447036, Gamalama Q1467910, Binaiya Q863497.
5. **Sites and buildings that must have a page:** Fort Amsterdam Q2651405, Fort Kalamata Q2320942, Fort Kastela Q17052192, Fort Tahula Q113614052, the Wapauwe mosque Q12497346, the mosque of the sultan of Ternate Q12497340, the Siwa Lima Museum Q12499669, the culture house of Banda Q109354656, the house of Hatta's exile Q65213908. A place, an island or a building that has no record or no page gets a row in `docs/work-orders/QUESTIONS.md` with its Q number and the reason; one row may hold several. These are places alone: no person and no event is ever listed so.
6. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: islands, places and routes. The account of a monument belongs to its voyage. The account of a harbour goes voyage by voyage.
7. **The eleven crossings** `/voyage/<voyage>/maluku/`: open each, compare ten records with their sources for the right voyage and group. A wrong one is repaired as “A repair of a record” of this folder's README says: the row in the settings file, the import, and the changed records in the same pull request.
8. The build, and the look at `/island/maluku/`: the page has no strip of scripts, because the group has no script of its own in the sources, and the last link leads to Papua. Read the page aloud once against its sources.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No account of a place retells an event under a frame. One dated line, and the link once the framed page is read.
- No group is a centre, an “outer island” or remote. Distances are given from a harbour of the group itself.
- Maluku is not “the Spice Islands” in the museum's voice: the name stands once, with who used it.
- The page does not retell 1621, 1950 or 1999.
- “Alfur” is a name given by others: it stands with its source.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source says who began the violence of 1999: that belongs to N-50f;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 500-800 content/en/area/maluku.md` | 500 to 800; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 8/2 content/en/area/maluku.md` | 8 citations or more, from 2 sources or more |
| `python3 -I docs/work-orders/proof.py accounts N-25`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-25`, after the build | 0 without a page and without a row in `docs/work-orders/QUESTIONS.md` |
| `test -f dist/island/maluku/index.html && echo there` | there |
| `git diff --stat main -- ingest/places.json ingest/wikidata.json schema/record-fixes.json data` | empty, or the rows of the repair and the records that they changed |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words and citations of the page; accounts written; records whose voyage or group was repaired, as a number by importer.
