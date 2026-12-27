# N-10 · Voyage 1: Before the sailors

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 20 to 35 accounts, from 12 names below and the sites of the check lists that lie before 2000 BCE. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: every age in years, and every sentence about human remains |

## Goal

The page “Before the sailors” at `/voyage/before-the-sailors/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is the age of the first people, of Java and Flores, and of the oldest dated pictures.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/before-the-sailors` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`.
- **Sources, in the order in which they are opened:** Zanolli 2013 on the human fossils of Sangiran, `articles/open-access/sangiran-erectus.pdf` (CC BY 4.0, `https://doi.org/10.1371/journal.pone.0067233`); Oktaviana 2024 on the painted caves of Sulawesi, `PMC11269172`, and Kaifu 2024 on Flores, `PMC11303730`, and the study of Liang Bua `PMC6879511`, all three below `articles/pmc/`; the rock art of East Seram, `articles/brin/kapata-11865-9223.pdf`; the pottery of Liang Abu, `datasets/zenodo/liang-abu-pottery/`; `oapen-20.500.12657-32227`, `oapen-20.500.12657-32250`, `oapen-20.500.12657-33649` and `oapen-20.500.12657-27523` on the prehistory of the islands; Dubois 1894, `Pithecanthropus00Dubo`; Selenka 1911, `diepithecanthrop00sele`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/before-the-sailors.md` with its `.cites.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-10-before-the-sailors` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/before-the-sailors`, as “A voyage”, step 2, says: this age has no harbours that a source names. Write no row. The page keeps the sentence “The harbours of this voyage are not fixed yet. What the museum holds of this age stands below.”, and the text says in one sentence that nobody knows from which shores people crossed, if a study says so.
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: the first people on Java and how old the layers are, with the span and the method; the small people of Flores, in the words of the studies; when our own species came, and what is debated; the caves of Maros and Kalimantan, what is painted there and how it was dated; tools and food; that the sea stood lower, by a study that says it; the people who lived here before the sailors and whose descendants live in the east today, in the words of a study; what is not known.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Sangiran Q842328, Trinil Q1318724, the Java Man skull Q115311088, Liang Bua Q1822737, Leang Tedongnge Q105044544, Leang Bulu' Sipong Q109339346, Karampuang Q127256239, Pettakere Q3117263, Leang-Leang Q19944351, Lubang Jeriji Saléh Q58441632, Sangkulirang Q7418029, Maros-Pangkep Q66023283. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. The dispute on whose the fossils are belongs to N-55.
7. **The seven crossings** `/voyage/before-the-sailors/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/before-the-sailors/`: the sentence on the harbours stands in its place, and the voyage “The first sailors” is linked as the next one. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A bone, a skull or a tooth has no picture, and no reconstruction of a face (D10). The places, the tools and the paintings have.
- Every age is given as a span with its method and its study: “at least 51,200 years, by dating the crust on top of the painting”, never “51,200 years old” alone.
- “Primitive”, “ape-man” and “missing link” are never the museum's words; they stand only in the title of an old book.
- A hand stencil is a hand of a person, not “graffiti”.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two studies give ages of one painting that do not overlap: both stand, with their methods, and ask which one the first sentence gives;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/before-the-sailors.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/before-the-sailors.md` | 10 citations or more, 4 sources or more |
| `grep -c 'period/before-the-sailors' schema/voyages.json` | 0: this age has no harbours |
| `python3 -I docs/work-orders/proof.py accounts N-10`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-10`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/before-the-sailors/$g/index.html; then echo $g; fi; done` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; accounts written; how many names have no record, as one number.
