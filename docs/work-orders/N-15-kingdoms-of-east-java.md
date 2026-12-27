# N-15 · Voyage 6: The kingdoms of East Java

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 45 to 70 accounts, from 41 names below and the objects of `met` and `rijksmuseum` from East Java. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: the card, and every sentence about how far Majapahit reached |

## Goal

The page “The kingdoms of East Java” at `/voyage/kingdoms-of-east-java/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is the age of Kediri, Singhasari and Majapahit, of poets at court and harbours on the Java Sea.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/kingdoms-of-east-java` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`.
- **Sources, in the order in which they are opened:** the Nagarakretagama in `texts/wikisource/` (Indonesian, CC BY-SA) and in the edition of `oapen-20.500.12657-32196` if its pages have it; the Pararaton, `texts/wikisource/` (Javanese) and Brandes 1897, `verhandelinge49189697bata`; the editions of `texts/dharma/nusantara-epigraphy/` and the old Javanese texts of `texts/dharma/nusantara-philology/`; Kern, `in.gov.ignca.10716` and after; the anthology of Old Javanese, `oapen-20.500.12657-41870`; the Ming history and Ma Huan's report in `texts/wikisource/` (Chinese) with Groeneveldt's translation, `notes-on-the-malay-archipelago`; Zhao Rugua, `chaujukuahiswork00chao`; Barbosa and Pigafetta for the last years. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/kingdoms-of-east-java.md` with its `.cites.json`; its own row of `schema/voyages.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-15-kingdoms-of-east-java` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/kingdoms-of-east-java`, as “A voyage”, step 2, says: Tuban, Gresik, Surabaya and Trowulan on the river, then the harbours overseas that the Nagarakretagama names on a voyage; what was carried comes from Zhao Rugua and Ma Huan. `order.says` names the text and the canto.
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: Airlangga and the parting of his land; Kediri and its poets; Singhasari and Kertanegara; the fleet of 1293 and the founding of Majapahit; Gajah Mada and Hayam Wuruk, with the text that tells each deed; how people lived in Trowulan by its brick, terracotta and coins; Shiva, Buddha and older powers side by side; women who ruled: Tribhuwana and Suhita; Muslims at Majapahit by their gravestones, in the words of a study; the last years and the debate on 1478 and 1527; Sunda, Bali and the lands without a record.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Kahuripan Q12491034, Kediri Q756895, Janggala Q13093931, Singhasari Q2060657, Majapahit Q49326, Sunda Q1469742, Dharmasraya Q5269336, Pagaruyung Q3177715, Airlangga Q47179, Dharmawangsa Q3276813, Mpu Sindok Q47684, Ken Dedes Q4199397, Anusapati Q2366490, Kertanegara Q47279, Raden Wijaya Q49334, Gayatri Q12483602, Jayanegara Q6167549, Tribhuwana Q3631722, Gajah Mada Q49329, Hayam Wuruk Q29085, Wikramawardhana Q12452603, Suhita Q4128812, Adityawarman Q429584, Mpu Prapanca Q49338, Mpu Tantular Q108887941, the Nagarakretagama Q49335, the Pararaton Q1293647, the Bharatayudha Q2376521, the Sutasoma Q3631717, the Arjuna Wiwaha Q2750442, the Mongol fleet Q2672432, Bubat Q4201090, Regreg Q12504843, the Trowulan site Q962410, Penataran Q2491478, Sukuh Q3101506, Cetho Q2735629, Bajang Ratu Q11112539, Jawi temple Q6166127, the Prajnaparamita Q24906386, Goa Gajah Q2037360. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** one: `was-majapahit-an-empire` “Was Majapahit an empire of the whole archipelago”, from section 5 of the frames, as “The readings of a tension card” says: what the poem of 1365 lists; what scholars conclude who read the list as a claim; what scholars conclude who read it as rule or tribute; and the use of Majapahit in the speeches of the Republic, with the speaker and the year. The Academic debate is the only label here unless a dated official text is read. It stands on this voyage, on `state/majapahit` and on `person/gajah-mada`.
7. **The seven crossings** `/voyage/kingdoms-of-east-java/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/kingdoms-of-east-java/`: the card stands on the voyage, on the state and on the person. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Majapahit “ruled”, “received envoys from” or “is named in the poem as”: each verb follows its source. “Colonised” is not used.
- The oath of Gajah Mada stands as the Pararaton tells it.
- Bubat is told from the texts that have it, Sundanese and Javanese, each by name.
- The end of Majapahit is not told as a victory of one religion.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sentence would need the word “Nusantara” for the state of today;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/kingdoms-of-east-java.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/kingdoms-of-east-java.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py harbours N-15` | each harbour has a record, a sentence `why` and a source; the order of the row has its source; 3 harbours or more. Where the sources name fewer, or none, one row in `docs/work-orders/QUESTIONS.md` names `period/kingdoms-of-east-java` and the reason, and the page keeps the sentence “The harbours of this voyage are not fixed yet.” |
| `python3 -I docs/work-orders/proof.py accounts N-15`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-15`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/kingdoms-of-east-java/$g/index.html; then echo $g; fi; done` | prints nothing |
| `node .engine/bin/museum.ts check frames` and `check second-reader` | both pass; the card `was-majapahit-an-empire` has two readings or more, and the line of its readers |
| `grep -c was-majapahit-an-empire site/data/pages.json` | 3, or one line that names it three times: the card stands on the voyage, the state and the person |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; the harbours and what each source gives of days or cargo; accounts written; how many names have no record, as one number.
