# N-19 · Voyage 10: Japanese rule and the war of independence

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 30 to 50 accounts, from 32 names below; 22 persons of the check list lie in this voyage by their years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes, both readers: the whole page against the frames “The Japanese occupation” and “The war of 1945 to 1949” |

## Goal

The page “Japanese rule and the war of independence” at `/voyage/japanese-rule-and-the-war-of-independence/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is a short age with much sorrow: the Japanese years, the proclamation of 17 August 1945, and the war until the end of 1949. The page is a door to the framed pages and tells what no side disputes.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/japanese-rule-and-the-war-of-independence` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`.
- **Sources, in the order in which they are opened:** the proclamation and the constitution of 1945, `modern/founding-texts/` and `modern/law/constitutions/`; the photograph of the proclamation and its keeper's words, `images/res/`; the Linggarjati agreement, `texts/wikisource/`; resolutions 27 to 67 of the Security Council, `texts/wikisource/` (English; read and cite); Foreign Relations of the United States, `modern/frus/volumes/`, the volumes of 1945 to 1949; `oapen-20.500.12657-32880` on the Japanese invasion, by the Japanese staff history; the naval handbook `in.ernet.dli.2015.70084`; `oapen-20.500.12657-53173` and `oapen-20.500.12657-61370`, the studies of the violence and of the revolution; `oapen-20.500.12657-32205` on Chairil Anwar. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/japanese-rule-and-the-war-of-independence.md` with its `.cites.json`; its own row of `schema/voyages.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-19-japanese-rule-and-the-war-of-independence` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/japanese-rule-and-the-war-of-independence`, as “A voyage”, step 2, says: Tarakan, Balikpapan, Palembang, Makassar, the coast of Java, in the order in which the Japanese staff history dates the landings; then Yogyakarta's way to the sea and the blockade, by a volume of the diplomatic papers. `order.says` names both.
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: the landings and the capitulation of March 1942; how people lived under Japanese rule, in one paragraph that the frame's page then tells; the preparation of independence, and the days of 16 to 18 August 1945; the proclamation, word for word in Indonesian with an English translation that has its source; two governments that claimed one land; talks and agreements with their dates; the federal states; the transfer of 27 December 1949; what the end of the war left open: the west of New Guinea, in the sentence of `docs/engineering/decisions.md`, D9.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Sukarno Q76127, Hatta Q29050, Sjahrir Q2470857, Amir Sjarifuddin Q1810083, Soepomo Q4201183, Yamin Q3503054, Soebardjo Q4250968, Agus Salim Q118629, Wahid Hasyim Q981398, Fatmawati Q468519, Soedirman Q2367329, Hamengkubuwono IX Q76227, Sutomo Q3181117, Supriyadi Q7645143, Ngurah Rai Q1392969, Mongisidi Q4201232, Mappanyukki Q12472020, Ratulangi Q4202141, Latuharhary Q16184899, Leimena Q2642883, Pudja Q12486168, T. M. Hasan Q4259946, Chairil Anwar Q559017, Ismail Marzuki Q2128765, the proclamation Q1661772, Rengasdengklok Q12504995, Roem and Van Roijen Q2126105, the Round Table Q519255, the State of East Indonesia Q2625496, the United States of Indonesia Q523435, the Battle of Java Q301300, the Java Sea Q263142. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. “When did Indonesia become independent: 1945 or 1949” belongs to N-50c, which puts it on this voyage.
7. **The seven crossings** `/voyage/japanese-rule-and-the-war-of-independence/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/japanese-rule-and-the-war-of-independence/`: no event under a frame has a picture or a dot, and the page names both dates of independence. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The page says “Japanese rule”, as the name of the voyage does. “Occupation” is a word that the engine refuses in the museum's own voice: it stands in the title of a cited source or inside a labelled account, although the frame's row is called “The Japanese occupation”.
- The two military operations are “the Dutch military offensives of 1947 and 1948”. The names that each side gave them stand in quotation marks with the side.
- The people of the years 1945 and 1946 who were killed for being Dutch, Indo-European, Chinese or Moluccan stand in the page of N-50c, not in a half sentence here.
- No picture of a dead, a wounded or a detained person.
- The speech of 1 June 1945 and the charter of 22 June 1945 are cited and never printed whole (the lead, 27 December 2026): at most 40 words are quoted from each on the whole site, with a link to a page of the state that has the text, opened after its host's robots file. Without such a page the citation stands and the link is missing.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sentence cannot be told without one of the accounts of N-50c or N-50d: leave it out and name it;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/japanese-rule-and-the-war-of-independence.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/japanese-rule-and-the-war-of-independence.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py harbours N-19` | each harbour has a record, a sentence `why` and a source; the order of the row has its source; 3 harbours or more. Where the sources name fewer, or none, one row in `docs/work-orders/QUESTIONS.md` names `period/japanese-rule-and-the-war-of-independence` and the reason, and the page keeps the sentence “The harbours of this voyage are not fixed yet.” |
| `python3 -I docs/work-orders/proof.py accounts N-19`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-19`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/japanese-rule-and-the-war-of-independence/$g/index.html; then echo $g; fi; done` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; the harbours and what each source gives of days or cargo; accounts written; how many names have no record, as one number.
