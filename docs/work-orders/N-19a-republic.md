# N-19a · Voyage 11: The Republic

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 60 to 100 accounts, from 39 names below; 452 persons of the check list lie in this voyage by their years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes, both readers: every sentence about a living person and about the years since 1965 |

## Goal

The page “The Republic” at `/voyage/republic/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is the age of the Republic since 17 August 1950: elections, films, songs, migrations, disasters and the framed histories of which each has its own page.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/republic` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`.
- **Sources, in the order in which they are opened:** the constitutions and their four changes, `modern/law/constitutions/`; the laws of `modern/law/`; the papers of Bandung in Foreign Relations of the United States 1955 to 1957, volumes XXI and XXII; `oapen-20.500.12657-34574` on the years 1950 to 1965; the measured reports of the earthquakes, `modern/usgs/`; the study of the tsunami in the Sunda Strait, `articles/open-access/sunda-strait-tsunami-2018.pdf`; the open data of `modern/population/`; keroncong, `articles/brin/baca-717-2053.pdf`; the ondel-ondel of Jakarta, `datasets/zenodo/jakarta-ondel-ondel/`; `oapen-20.500.12657-43192` on music; `oapen-20.500.12657-58564` on the translation of the Qur'an. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/republic.md` with its `.cites.json`; its own row of `schema/voyages.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-19a-republic` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/republic`, as “A voyage”, step 2, says: Tanjung Priok, Belawan, Tanjung Perak, Makassar, Bitung, Ambon, Sorong, by a source for the passenger ships that call at them. If no source in the harvest gives the line, write no row, ask the ground work, and keep the sentence of the empty voyage.
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: the end of the federal state in August 1950; the elections of 1955 and Bandung; one dated line and the link for each framed history: 1965, Papua, East Timor, Aceh, May 1998, Maluku and Poso, the bombings of the 2000s; growth, forests and mines by numbers with a source; the constitution's changes of 1999 to 2002 and direct elections; the tsunami of 26 December 2004 and the earthquakes, by the measured reports; literature, film, music and sport; the languages of the islands and Indonesian; the new capital, by the law that names it; what the museum lacks.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Indonesia Q252, Indonesian Q9240, Indonesia Raya Q142260, Pancasila Q2049221, Sukarno Q76127, Suharto Q44819, Habibie Q76156, Abdurrahman Wahid Q76167, Yudhoyono Q57405, Joko Widodo Q3318231, Prabowo Q2107268, Natsir Q2327343, Hamka Q5645435, Nurcholish Madjid Q1387931, Pramoedya Ananta Toer Q326935, HB Jassin Q5629065, Rendra Q2067820, Affandi Q2826050, Lempad Q5977429, Silaban Q17411359, Munir Q1953315, Ali Sadikin Q1393182, Yap Thiam Hien Q8049092, Frans Kaisiepo Q3083011, Silas Papare Q12514760, Marthen Indey Q12497157, Tjilik Riwut Q12685130, Rudy Hartono Q2145886, Susi Susanti Q464589, Garin Nugroho Q2669336, the Asian–African Conference Q208191, the election of 1955 Q6026252, the tsunami of 2004 Q130754, the earthquake of Sulawesi 2018 Q56768333, the Istiqlal Mosque Q475379, the National Monument Q145151, Earth of Mankind Q18670097, Nusantara Q110601629, the Saman dance Q2367252. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. The cards on 1965, on the vote of 1969 and on the things taken in war belong to N-50a, N-51 and N-55.
7. **The seven crossings** `/voyage/republic/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/republic/`: the framed events are strips without picture and dot, and no name of an armed group stands on the page. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Every row of the frames after 1950 has its own page. Here stands one dated line in the words of the row, and the link once the page is read. The sentence of `ta.about.method.5` in `site/strings/en.json` is the rule for armed groups: a group is named only under its conditions, and never that one is left out.
- A living person: office, work and dates that a public source of the harvest gives; no family, no health, no charge that a final court did not decide.
- Presidents have the same shape and length of account, whatever is told on the framed pages.
- No number of today without its year.
- Papua and its people stand in this age as in every other: with their towns, writers and schools, not only with a dispute.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sentence praises or blames a government of the last twenty years;
- an event since 2009 with people killed has no row in the frames, and is no bombing or attack of N-52: it keeps `contested` and gets no page;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/republic.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/republic.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py harbours N-19a` | each harbour has a record, a sentence `why` and a source; the order of the row has its source; 3 harbours or more. Where the sources name fewer, or none, one row in `docs/work-orders/QUESTIONS.md` names `period/republic` and the reason, and the page keeps the sentence “The harbours of this voyage are not fixed yet.” |
| `python3 -I docs/work-orders/proof.py accounts N-19a`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-19a`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/republic/$g/index.html; then echo $g; fi; done` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; the harbours and what each source gives of days or cargo; accounts written; how many names have no record, as one number.
