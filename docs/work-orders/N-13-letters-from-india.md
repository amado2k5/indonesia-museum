# N-13 · Voyage 4: Letters from India

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 12 to 25 accounts, from 10 names below and the inscriptions of `dharma`. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: every reading of an inscription against the edition |

## Goal

The page “Letters from India” at `/voyage/letters-from-india/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is the age of the first written stones: letters from India, names of kings, and a gift of cattle.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/letters-from-india` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`.
- **Sources, in the order in which they are opened:** the editions of the inscriptions in `texts/dharma/nusantara-epigraphy/` (CC BY-SA 4.0), first those of Mulawarman and Purnawarman; Kern's collected writings with his readings of both, `in.gov.ignca.10716` to `in.gov.ignca.10725`; Santiko on the Vedic religion of the two kingdoms, `articles/brin/amerta-3282-2283.pdf` (CC BY-SA 4.0); `oapen-20.500.12657-32250`; Zhao Rugua, `chaujukuahiswork00chao`, and Groeneveldt, `notes-on-the-malay-archipelago`, for the Chinese reports of these centuries; Krom 1923 on the temples of Batujaya if a page has them, else the item Q19745571. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/letters-from-india.md` with its `.cites.json`; its own row of `schema/voyages.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-13-letters-from-india` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/letters-from-india`, as “A voyage”, step 2, says: Muara Kaman on the Mahakam (the stones of Mulawarman), the mouth of the Citarum and Tugu near Jakarta (Purnawarman), and Kedah or Funan only if an edition names a voyage from there. `order.says` names the edition from which each place comes, and says that no source gives one voyage through all of them.
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: what the letters are and where scholars look for their home; Kutai: the seven stones, the king, his father and grandfather by name, the gift to the priests; Tarumanagara: the footprints, the canal dug in 21 days if the edition has it; that the stones are in Sanskrit, and that people went on speaking their own languages; Indian gods and older beliefs beside each other; the Chinese reports of embassies; Buddhist brick temples at Batujaya; what the stones do not say: how the letters came, and with whom.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Kutai Q1794655, Tarumanagara Q2247225, Purnawarman Q12507243, the stones of Mulawarman Q12506388, Ciaruteun Q7476189, Tugu Q5247122, Kebon Kopi Q2750295, Jambu Q2567766, Cidanghiang Q12506372, Batujaya Q19745571. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. How Indian ideas came, by traders, priests or people of the islands who sailed to India, is told in the text as a debate with its scholars; it is no card.
7. **The seven crossings** `/voyage/letters-from-india/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/letters-from-india/`: the first words of a stone stand in their Latin transliteration with the name of the editor. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- “Indianisation”, “Hindu colony” and “Greater India” stand only in the mouth of the scholar who uses them, with the year.
- A reading of an inscription is quoted from the edition of `dharma` with its editor; nobody corrects one.
- The Sanskrit text is copied from the edition, never typed.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two editions read a king's name differently: both stand;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/letters-from-india.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/letters-from-india.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py harbours N-13` | each harbour has a record, a sentence `why` and a source; the order of the row has its source; 3 harbours or more. Where the sources name fewer, or none, one row in `docs/work-orders/QUESTIONS.md` names `period/letters-from-india` and the reason, and the page keeps the sentence “The harbours of this voyage are not fixed yet.” |
| `python3 -I docs/work-orders/proof.py accounts N-13`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-13`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/letters-from-india/$g/index.html; then echo $g; fi; done` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; the harbours and what each source gives of days or cargo; accounts written; how many names have no record, as one number.
