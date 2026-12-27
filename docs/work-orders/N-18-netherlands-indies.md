# N-18 · Voyage 9: The Netherlands Indies

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 70 to 120 accounts, from 55 names below; 165 persons of the check list lie in this voyage by their years. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes, both readers: every sentence about violence, forced labour and numbers |

## Goal

The page “The Netherlands Indies” at `/voyage/netherlands-indies/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is the age of the Dutch colonial state, of wars in Java, Sumatra, Bali and Aceh, of forced crops, and of the newspapers, schools and congresses in which people began to say “Indonesia”.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/netherlands-indies` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`.
- **Sources, in the order in which they are opened:** the Colonial Reports, `UNIVERSITEITLEIDEN-DIG-KOLONIAAL-VERSLAG-1900`, `-1909`, `-1919`, `-1924`, `-1929`, `-1930`; the census of 1930, `datasets/github/volkstelling1930/` (CC0); Raffles, `historyjava02raffgoog`, and `oapen-20.500.12657-32259` on the land rent; Multatuli in `texts/wikisource/`; Kartini's letters, `texts/gutenberg/kartini-door-duisternis-tot-licht-35220.txt` and `lettersajavanes00kartgoog`; the decision of the youth congress of 1928, `texts/wikisource/` (Indonesian); the study of the nyai and umi, `articles/brin/jmb-10230-7897.pdf`, of Muhammadiyah in the 1930s (`articles/brin/jmb-10341-8000.pdf`); `oapen-20.500.12657-34639` on the years of the Great War; Snouck Hurgronje, `nederlandendeisl00hurg`; `oapen-20.500.12657-32252` on Tan Malaka; the newspapers in `datasets/zenodo/gado2-indies-newspapers/`; Veth, `javageographisc00vethgoog`. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/netherlands-indies.md` with its `.cites.json`; its own row of `schema/voyages.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-18-netherlands-indies` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/netherlands-indies`, as “A voyage”, step 2, says: the harbours of the colonial mail and of the pilgrims, by the Colonial Report of 1909: Batavia, Semarang, Surabaya, Makassar, Belawan, Padang, Sabang, with what each sent out by the table of the report.
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: Daendels' road and who built it; the British years; what was grown under force and who profited, by numbers with their source; one dated sentence and the link for each war that N-50b and N-50d tell; steamers, railways and plantations in Deli, and the contract workers; Tambora 1815 and Krakatoa 1883, by the measured reports; pilgrims and scholars in Mecca; Kartini, Dewi Sartika and schools for girls; Budi Utomo, Sarekat Islam, Muhammadiyah and Nahdlatul Ulama, the parties and the camp at Boven-Digoel; Chinese, Arab and Indo-European people of the towns; the Youth Pledge; Papua, of which the reports say little.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): the Dutch East Indies Q188161, Surakarta Q2122499, Yogyakarta Q2114397, Pakualaman Q3177663, Riau-Lingga Q3503553, Deli Q2030015, Siak Q2988765, Lanfang Q3233989, Klungkung Q11299497, Daendels Q741772, Raffles Q130327, Diponegoro Q28899, Sentot Q12513668, Kyai Madja Q13094553, Nyai Ageng Serang Q3655984, Imam Bonjol Q145877, Tuanku Tambusai Q7850644, Pattimura Q2784089, Martha Christina Tiahahu Q6774364, Mahmud Badaruddin II Q14933707, Prince Antasari Q6682717, Si Singamangaraja XII Q983499, Cut Nyak Dhien Q2183970, Cut Nyak Meutia Q3656008, Teuku Umar Q2648661, Chik di Tiro Q4199231, Raja Ali Haji Q7285389, Raden Saleh Q1375979, Junghuhn Q215842, Nommensen Q20719, Sadrach Q6450655, Nawawi al-Bantani Q12500204, Ahmad Khatib Q4260016, Kartini Q1373764, Dewi Sartika Q3140305, Maria Walanda Maramis Q4201241, Rohana Kudus Q4261370, Tirto Adhi Soerjo Q12521646, Ahmad Dahlan Q4695300, Hasyim Asy'ari Q4202200, Tjokroaminoto Q2603591, Ki Hajar Dewantara Q1815982, Soetomo Q2249375, Soepratman Q1144049, Tan Malaka Q561682, Sarekat Islam Q1973503, Muhammadiyah Q1951917, Nahdlatul Ulama Q686441, Taman Siswa Q2503208, Boven-Digoel Q2056571, the Volksraad Q2359913, the Youth Pledge Q1323022, Tambora 1815 Q3591483, Krakatoa 1883 Q8094772, the Great Post Road Q4201104. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own.
7. **The seven crossings** `/voyage/netherlands-indies/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/netherlands-indies/`: every event under a frame is a strip without picture and dot. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The Java War, the cultivation system, Lombok, Bali, the Aceh War and the Padri War belong to N-50b, N-50d and N-54b: one dated line here, and the link once the page is read. A leader of such a war has a life in the account, and the war in one line.
- Every act of violence that this page itself tells follows “Colonial violence” of the frames: who gave the order; what was done, in plain words; who counted; what came after.
- “Coolie”, “native”, “inlander” and “ethical policy” stand in quotation marks with the one who used them; “the ethical policy” is named as the name that the Dutch government gave it, once it has a source.
- The Hajj is told by pilgrims' numbers and pilgrims' words, not by the fear of officials.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a hero's title is given by a decree of the Republic: “declared a national hero in <year>”, with the decree; without it, no such sentence;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/netherlands-indies.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/netherlands-indies.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py harbours N-18` | each harbour has a record, a sentence `why` and a source; the order of the row has its source; 3 harbours or more. Where the sources name fewer, or none, one row in `docs/work-orders/QUESTIONS.md` names `period/netherlands-indies` and the reason, and the page keeps the sentence “The harbours of this voyage are not fixed yet.” |
| `python3 -I docs/work-orders/proof.py accounts N-18`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-18`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/netherlands-indies/$g/index.html; then echo $g; fi; done` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; the harbours and what each source gives of days or cargo; accounts written; how many names have no record, as one number.
