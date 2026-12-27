# N-17 · Voyage 8: The spice race and the Company

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 45 to 75 accounts, from 36 names below and the objects of `rijksmuseum` of 1600 to 1800. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes, both readers: every sentence about violence, enslavement and numbers |

## Goal

The page “The spice race and the Company” at `/voyage/spice-race-and-the-company/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is the age in which nutmeg and cloves drew ships from Europe, and the Dutch East India Company took harbours by treaty and by war.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/spice-race-and-the-company` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`.
- **Sources, in the order in which they are opened:** the texts of the GLOBALISE portal, `texts/globalise-portal/` (as the slice cites them); the ordinances and papers of the Company, `datasets/zenodo/voc-plakaatboek/`, `voc-htr/` and `voc-workforce-enriched/`; the voyages, `datasets/zenodo/ships-before-steam/`; the treaties, `corpusdiplomati00stapgoog`; the daily register of Batavia, `daghregistergeh00unkngoog`; Valentijn, `oudennieuwoostin01vale` and after; de Jonge, `deopkomstvanhet00meingoog`; the syair of the war of Makassar, `oapen-20.500.12657-32289`; the papers on Mataram, `oapen-20.500.12657-32194` and `oapen-20.500.12657-32195`; Barbosa `dli.ministry.00952`, Albuquerque's commentaries, `commentariesgre02bircgoog`; Pigafetta; Middleton, `voyageofsirhenry00middrich`; Rumphius, `DAmboinscheRari00Rump`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/spice-race-and-the-company.md` with its `.cites.json`; its own row of `schema/voyages.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-17-spice-race-and-the-company` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/spice-race-and-the-company`, as “A voyage”, step 2, says: Malacca as a harbour abroad, Ternate, Tidore, Ambon, Banda Neira, Makassar, Batavia, with what was carried from each by the source; the days of sailing from `ships-before-steam` where it has the pair of harbours.
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: nutmeg, mace and cloves and where they grew; the Portuguese at Malacca and Ternate, and the fall of Hairun and rise of Baabullah; the first Dutch ships; the Company: a trading body that waged war and ruled; one sentence and the link to `event/banda-1621`; Batavia, its people and its enslaved people, with numbers and who counted; Makassar and the treaty of Bongaja; Mataram's wars and the parting of 1755; the killing of the Chinese of Batavia in 1740, by a source, in plain words; the felling of clove trees; Nuku and Tidore; scholars such as Rumphius and the people who told him what he wrote; the end of the Company in 1799.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): the Dutch Republic Q170072, Malacca Q185221, Francisco Serrão Q554452, Enrique of Malacca Q552058, Hasanuddin of Gowa Q1616295, Saifuddin of Tidore Q90013551, Nuku Q2498929, Trunajaya Q12522411, Amangkurat I Q2270649, Amangkurat II Q47173, Untung Surapati Q2915833, Pakubuwono II Q1903767, Hamengkubuwono I Q1135417, Mangkunegara I Q669258, Coen Q470856, van Diemen Q380415, Speelman Q1133601, Tasman Q42188, Rumphius Q61439, Bontius Q726381, the fall of Jayakarta Q133521490, the sieges of Batavia Q7509865, the war of Makassar Q134780471, Bongaja Q1351039, Batavia 1740 Q1150578, the Java War of 1741 Q6165029, Giyanti Q2978493, Nuku's war Q96239046, Batavia Q1199713, Fort Belgica Q4982061, Fort Nassau Q16773101, Fort Oranje Q1954949, Fort Tolukko Q1955002, Fort Rotterdam Q29771, Fort Duurstede Q2433724, nutmeg Q83165. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own.
7. **The seven crossings** `/voyage/spice-race-and-the-company/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/spice-race-and-the-company/`: the strip of `event/banda-1621` has no picture and no dot. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- `event/banda-1621` is written and read. This order does not retell it: one dated line and the link.
- **Batavia 1740 Q1150578** is a killing of thousands of people. It has a row of its own in the frames, and N-50b writes its page, `event/batavia-in-1740`. Here stands one dated sentence with its source, the link when the page is read, no account and no picture.
- Every other act of violence is told as “Colonial violence” of the frames asks: who gave the order; what was done, torture included, in plain words; who counted each number; what came after. “Expedition”, “pacification” and “punishment” stay in the mouth of the source.
- “Enslaved people”, never “slaves” as a class; how many, by whose count.
- The Company is “the Dutch East India Company”, a company; “the Dutch” is not its name.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an act of violence has 100 dead or more and no row in the frames;
- a number of the dead has one source, and this source is the side that killed: say so in the sentence, and ask if there is no second;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/spice-race-and-the-company.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/spice-race-and-the-company.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py harbours N-17` | each harbour has a record, a sentence `why` and a source; the order of the row has its source; 3 harbours or more. Where the sources name fewer, or none, one row in `docs/work-orders/QUESTIONS.md` names `period/spice-race-and-the-company` and the reason, and the page keeps the sentence “The harbours of this voyage are not fixed yet.” |
| `python3 -I docs/work-orders/proof.py accounts N-17`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-17`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/spice-race-and-the-company/$g/index.html; then echo $g; fi; done` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; the harbours and what each source gives of days or cargo; accounts written; how many names have no record, as one number.
