# N-12 · Voyage 3: Bronze drums

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 12 to 25 accounts, from 6 names below, the objects of the open collections and the sites of the check lists. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: every date, and every sentence about what a drum was for |

## Goal

The page “Bronze drums” at `/voyage/bronze-drums/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is the age of the great drums, which travelled from the mainland to the islands off New Guinea.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/bronze-drums` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`.
- **Sources, in the order in which they are opened:** Triwurjani on the kettledrums of the islands and their find-spots, `articles/brin/amerta-3399-2366.pdf` (CC BY-SA 4.0); Grimes and Edwards 2026, page 51 (the age of metal in the east; CC BY 4.0); Rumphius 1705 on the drum of Pejeng, `DAmboinscheRari00Rump`; `oapen-20.500.12657-32250`; `articles/brin/kapata-11827-9197.pdf` on the first traces of spices; the holders' records of drums and axes in the open collections. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/bronze-drums.md` with its `.cites.json`; its own row of `schema/voyages.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-12-bronze-drums` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/bronze-drums`, as “A voyage”, step 2, says: find-spots of drums from west to east, those that Triwurjani gives with an island: Sumatra, Java, Bali (Pejeng), Sumbawa (Sangeang), Selayar, Rote, Alor, the Kai Islands. `order.says`: “From west to east, by the find-spots that Triwurjani lists; no source gives the road of one drum.”
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: where the drums were cast, in the words of the study; what is on them: frogs, boats, people with feathers, as a holder describes them; the drum of Pejeng and its mould; the small drums of Alor, which are used until today, by a source on Alor; graves and gifts of this age; the first sign of cloves and nutmeg far from Maluku, if the study has it; what nobody knows: who brought them, and for what.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): the Moon of Pejeng Q4269382, Pejeng Q4619133, Gilimanuk Q3106013, Pasemah Q3391908, Alor Q14131, the Selayar Islands Q3289762. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own.
7. **The seven crossings** `/voyage/bronze-drums/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/bronze-drums/`: each find-spot on the chart is a point without a line. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- “Prehistoric art” of a people of today is not dated into this age. A drum of Alor from 1900 belongs to the age in which it was made.
- What a frog or a star “means” is said only by a named scholar or community.
- Graves: things from them are shown when a holder shows them; the dead are not (D10).
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a holder's record calls a drum of the mainland Indonesian;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/bronze-drums.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/bronze-drums.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py harbours N-12` | each harbour has a record, a sentence `why` and a source; the order of the row has its source; 3 harbours or more. Where the sources name fewer, or none, one row in `docs/work-orders/QUESTIONS.md` names `period/bronze-drums` and the reason, and the page keeps the sentence “The harbours of this voyage are not fixed yet.” |
| `python3 -I docs/work-orders/proof.py accounts N-12`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-12`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/bronze-drums/$g/index.html; then echo $g; fi; done` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; the harbours and what each source gives of days or cargo; accounts written; how many names have no record, as one number.
