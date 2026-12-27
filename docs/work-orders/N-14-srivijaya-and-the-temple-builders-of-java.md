# N-14 · Voyage 5: Srivijaya and the temple builders of Java

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 35 to 60 accounts, from 28 names below and the objects of `met`, `rijksmuseum` and `cleveland` from Central Java. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: every sentence about religion, and every date of a temple |

## Goal

The page “Srivijaya and the temple builders of Java” at `/voyage/srivijaya-and-the-temple-builders-of-java/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is the age of a kingdom of harbours on the straits and of Borobudur and Prambanan in Java.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/srivijaya-and-the-temple-builders-of-java` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`.
- **Sources, in the order in which they are opened:** the editions in `texts/dharma/nusantara-epigraphy/`, first Kedukan Bukit, Talang Tuwo, Kota Kapur, Canggal and Kalasan; Yijing in Takakusu's translation 1896, `arecordbuddhist00takagoog`; Zhao Rugua, `chaujukuahiswork00chao`; Krom 1919 on the time of Srivijaya in Sumatra, `desumatraansche00kromgoog`; the Arab reports, `relationsdevoyag1a2ferruoft`; the study of the reliefs of cause and effect at Borobudur, `articles/brin/amerta-3400-2368.pdf`, and of the Kalang in the inscriptions of Mataram (`articles/brin/amerta-5549-10201.pdf`); Copplestone on Borobudur and Sewu, `articles/open-access/borobudur-sewu.pdf`; Leemans on Borobudur, `broboedoerophe00leemuoft`; Groneman, `hinduruins00gronrich`; the reports of the archaeological service, `dli.csl.8725`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/srivijaya-and-the-temple-builders-of-java.md` with its `.cites.json`; its own row of `schema/voyages.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-14-srivijaya-and-the-temple-builders-of-java` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/srivijaya-and-the-temple-builders-of-java`, as “A voyage”, step 2, says: Palembang, Kota Kapur on Bangka, Jambi, and the coast of Central Java, in the order in which Yijing or an inscription names them; Yijing's days of sailing from Canton to Srivijaya and on to Malayu stand under `days` if Takakusu has them on a page.
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: Srivijaya: the dated stones, the oath, the garden for all beings, and what Yijing saw; that its extent is debated; why its harbours mattered; the kings of Mataram by their inscriptions; Borobudur: what the pilgrim walks past, who may have built it, and that its first name is not sure; Prambanan and the Ramayana on its walls; villages, taxes and craftspeople in the charters; the gold of Wonoboyo; why the court left for the east, as a debate; which lands have “nothing recorded yet”.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Srivijaya Q234197, the kingdom of Mataram Q402580, Melayu Q3112053, Heling Q11237141, Dapunta Hyang Sri Jayanasa Q12480888, Samaratungga Q3176110, Panangkaran Q7130030, Kedukan Bukit Q6382635, Talang Tuwo Q7312150, Telaga Batu Q5247001, Kota Kapur Q4199467, Canggal Q1874533, Kalasan inscription Q6350752, Plumpungan Q4251759, Borobudur Q42798, Prambanan Q47721, Sewu Q2936254, Pawon Q3056346, Kalasan temple Q3517565, Sari Q4264437, Sambisari Q3029610, Ratu Boko Q3111557, Dieng Q1220857, Gedong Songo Q2574009, Badut Q3517536, Muaro Jambi Q2725535, the Wonoboyo hoard Q3541341, the ship of Borobudur Q4946200. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. The page of accounts on Borobudur and Prambanan belongs to N-54a.
7. **The seven crossings** `/voyage/srivijaya-and-the-temple-builders-of-java/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/srivijaya-and-the-temple-builders-of-java/`: Borobudur has its lead picture without a living visitor who can be known. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Borobudur is not “rediscovered” or “discovered” in 1814: people nearby knew it. The museum says who wrote about it, and when.
- What a relief shows is told “as Buddhist tradition tells it” or “as the Ramayana tells it”.
- A “thalassocracy” or “empire” is the word of a scholar with a name; the museum says “kingdom” and names the harbours that a source gives.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source ties a temple to a living religious claim of today: that belongs to N-54a;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/srivijaya-and-the-temple-builders-of-java.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/srivijaya-and-the-temple-builders-of-java.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py harbours N-14` | each harbour has a record, a sentence `why` and a source; the order of the row has its source; 3 harbours or more. Where the sources name fewer, or none, one row in `docs/work-orders/QUESTIONS.md` names `period/srivijaya-and-the-temple-builders-of-java` and the reason, and the page keeps the sentence “The harbours of this voyage are not fixed yet.” |
| `python3 -I docs/work-orders/proof.py accounts N-14`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-14`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/srivijaya-and-the-temple-builders-of-java/$g/index.html; then echo $g; fi; done` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; the harbours and what each source gives of days or cargo; accounts written; how many names have no record, as one number.
