# N-11 · Voyage 2: The first sailors

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 12 to 25 accounts, from 5 names below and the megaliths and sites of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: every sentence about where people came from |

## Goal

The page “The first sailors” at `/voyage/first-sailors/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is the age in which people came by sea, and the languages of most of these islands with them.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/first-sailors` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`.
- **Sources, in the order in which they are opened:** Grimes and Edwards 2026, `datasets/zenodo/austronesian-eastern-indonesia/526-GrimesEdwards-2026.pdf` (CC BY 4.0, `https://doi.org/10.5281/zenodo.18323007`), chapters on the arrival, page 37 and after; `oapen-20.500.12657-32227`, `oapen-20.500.12657-24974` and `oapen-20.500.12657-33649`; the grammar of Abun, a language of Papua that is not Austronesian, `articles/anu/abun-grammar.pdf`; `articles/brin/kapata-11673-9459.pdf` on the megaliths of Nias; the list of the cognate words of the Austronesian languages that Grimes and Edwards cite. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/first-sailors.md` with its `.cites.json`; its own row of `schema/voyages.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-11-first-sailors` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/first-sailors`, as “A voyage”, step 2, says: places where a study found the oldest traces of the newcomers, in the order in which the study dates them, from north to south: Sulawesi, Halmahera, Seram, Timor, Java. A place is a harbour here only if the study says that people landed or settled there. `order.says` names the study and says that the order is that of its dates.
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: where the languages of the islands come from, in the words of the study, and what is debated about it; what the sailors brought: words for boat, sail, rice, pig, by the reconstructed vocabulary that a source prints; the boats, only as far as a source has them; the people who lived here already, and what they gave; the languages of Papua, Timor and Halmahera that are not Austronesian; that this age has no written word and no named person.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Timor Q83067, Halmahera Q201398, Seram Q185532, Sulawesi Q3812, the Lapita culture Q1021436. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own.
7. **The seven crossings** `/voyage/first-sailors/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/first-sailors/`: the text names the unknown: no boat of this age has been found, if the sources say so. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- People “came”, “settled”, “traded”. No “race”, no “wave of conquest”, no “Proto-Malay” and “Deutero-Malay” but as terms of old scholarship, named so.
- No arrow on a map that a study does not draw.
- The people who were here before are never “displaced” unless a study shows it for that island.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a community tells its own coming in another way: its account stands with its people (N-30a to N-30d, N-53), not here;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/first-sailors.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/first-sailors.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py harbours N-11` | each harbour has a record, a sentence `why` and a source; the order of the row has its source; 3 harbours or more. Where the sources name fewer, or none, one row in `docs/work-orders/QUESTIONS.md` names `period/first-sailors` and the reason, and the page keeps the sentence “The harbours of this voyage are not fixed yet.” |
| `python3 -I docs/work-orders/proof.py accounts N-11`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-11`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/first-sailors/$g/index.html; then echo $g; fi; done` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; the harbours and what each source gives of days or cargo; accounts written; how many names have no record, as one number.
