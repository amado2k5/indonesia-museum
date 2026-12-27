# N-16 · Voyage 7: The harbour sultanates

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json`, `content/reviews/pages.json` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | estimated: 70 to 110 accounts, from 62 names below. The exact number of accounts is the row count of this order in `docs/work-orders/accounts.md` |
| Second reader | yes: every sentence about faith, about a scholar's teaching and about a woman who ruled |

## Goal

The page “The harbour sultanates” at `/voyage/harbour-sultanates/` tells this age as a route, harbour by harbour, in the museum's voice and with its sources. Its best-known people, places, things and events have their accounts. It is the age of Pasai, Demak, Aceh, Banten, Makassar, Ternate and Tidore, of scholars who sailed to Mecca, and of four queens of Aceh. The slice's page has its first lines; this order writes the full text.

## Read

- “A voyage”, “A text and its citations”, “How the accounts are shared out” and “The proof of a content order” of this folder's README: they give the shape of everything that this order makes.
- `docs/engineering/03-information-architecture.md`, sections 2.0, 2.3, 2.7, 2.8 and 4.3; `docs/engineering/01-concept.md`, section 4 for the name of the voyage alone.
- This order's part of `docs/work-orders/accounts.md` and of `docs/work-orders/books-by-order.md`.

## Inputs

- The record `period/harbour-sultanates` of `schema/periods.json`; every record whose voyage it is, in the classes `state`, `person`, `event`, `monument`, `object`, `work`, `route`. The slice has its page with two harbours.
- **Sources, in the order in which they are opened:** Ibn Battuta in Arabic and French, `voyagestextearab04ibnb` and `texts/wikisource/` (French); the chronicle of Pasai, `biostor-283431`; the Sejarah Melayu, `texts/wikisource/id/Sejarah_Melayu/` and `india.history.resource.35061`; the chronicle and the customs of Aceh, `oapen-20.500.12657-32197` and `oapen-20.500.12657-32297`; the study of the women who ruled Aceh and the manuscripts of Pocut, `articles/open-access/aceh-women-helsinki.pdf` and `aceh-pocut-manuscript.pdf`; Barbosa and Pigafetta; the chronicle of Makassar and the Bugis papers, `oapen-20.500.12657-38171`, `oapen-20.500.12657-32242` and `articles/open-access/lontaraq-history.pdf`; the chronicles of Banten, `oapen-20.500.12657-32233`; the Hikayat Tanah Hitu as the slice cites it; de Clercq on Ternate, `Bijdragentotdek00Cler`; the history of Banjar, `pdf-20_202610`; `oapen-20.500.12657-32225` on the scholars; for the works of the scholars `articles/open-access/nawawi-nur-al-zalam.pdf`, `datasets/zenodo/palimbani-urwah-wuthqa/`, and the prints `tarjuman-al-mustafid` and `HidayahAlSalikin`, a citation only. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example:** the slice has no text of a voyage. Take the form of `content/en/state/aceh-sultanate.md` with its `.cites.json` for citations and accounts (143 words with its head: check the length by `proof.py words`), and the row `period/harbour-sultanates` of `schema/voyages.json` for the harbours. N-10 to N-19a share one form: “A voyage” of this folder's README.
- **Files that this order writes:** `content/en/period/harbour-sultanates.md` with its `.cites.json`; its own row of `schema/voyages.json`; the accounts; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the cards below. Nothing under `data/` by hand: a record is repaired as “A repair of a record” of this folder's README says.

## Steps

1. Branch `wo/N-16-harbour-sultanates` from `main`. List the records of the voyage by class with their importance, from `docs/work-orders/accounts.md` and `data/`.
2. **The harbours,** in `schema/voyages.json` under `period/harbour-sultanates`, as “A voyage”, step 2, says: the two of the slice, Pasai and Banda Aceh, stay first. After them, in the order in which a traveller's book names them: Malacca as a harbour abroad, Palembang or Jambi, Banten, Demak, Tuban or Gresik, Banjarmasin, Makassar, Ternate and Tidore, Hitu, Banda. `carried` and `days` come from Barbosa, Pigafetta or the instructions of the pilots, by page.
3. **The text of the voyage,** as “A voyage”, step 3, says. It must tell, each with a source: the gravestones and the first sultan of Pasai, by the inscription; what Ibn Battuta saw; Demak and the harbours of Java; Aceh and its scholars: the dispute about the teaching of Hamzah Fansuri, by both sides' own books; the four queens; Banten and its foreign quarters; Makassar's maps and free harbour; Ternate and Tidore; mosques of wood with stacked roofs; law of the sultanates beside custom; Muslims, Hindus, Buddhists and followers of older beliefs in the same harbours; enslaved people in the harbours; what this age did not see: Bali, the inland, and Papua's coast in Tidore's letters.
4. **Names that must have a page** (the Q numbers were read in the harvest on 26 December 2026): Samudra Pasai Q3284315, Aceh Q1061057, Demak Q49322, Cirebon Q2077648, Banten Q734867, Pajang Q2390716, the Mataram Sultanate Q402145, Ternate Q2029522, Tidore Q4118614, Gowa Q1408641, Tallo Q18524206, Luwu Q15243157, Wajo Q3106846, Soppeng Q20427320, Buton Q12491396, Banjar Q1660566, Kutai Sultanate Q12491399, Bima Q2817348, Gelgel Q122118517, Johor Q1150344, Jambi Q1679856, Haru Q12491026, Malikussaleh Q13408456, the stone of Minye Tujoh Q12683612, Raden Patah Q940578, Trenggana Q2167432, Ratu Kalinyamat Q4262241, Sunan Ampel Q6684511, Bonang Q7443276, Giri Q4201082, Kudus Q5261519, Kalijaga Q4201251, Gunungjati Q4201195, Fatahillah Q2963287, Maulana Hasanuddin Q12497581, Maulana Yusuf Q6792439, Ageng Tirtayasa Q2914017, Ali Mughayat Syah Q868350, Alauddin al-Kahar Q4708856, Iskandar Muda Q375774, Iskandar Thani Q4264509, Taj ul-Alam Q7676752, Nurul Alam Q12500116, Zakiatuddin Q12525432, Zainatuddin Q12525394, Keumalahayati Q4264466, Hamzah Fansuri Q4189184, Nuruddin ar-Raniri Q7070303, Abdurrauf of Singkil Q3958235, Yusuf al-Makassari Q775069, Burhanuddin Ulakan Q12478008, Alauddin of Gowa Q12517311, Hairun Q12491587, Baabullah Q48981459, Sultan Agung Q1771129, Sri Baduga Q4201860, the mosque of Demak Q2393693, the Menara mosque of Kudus Q4022388, the mosque of Banten Q3384157, the mosque of Cirebon Q2791989, Mantingan Q4263071, the chronicle of Aceh Q12485661. A record that has no page gets a row in `docs/work-orders/QUESTIONS.md` with its id. A state, a place, a building or a work without a record may stand there by its name, several in one row. **A person or an event without a record stands nowhere:** no name, no number of an item, no reason; the pull request gives one number for all of them.
5. **The accounts** of this order, all rows of `docs/work-orders/accounts.md`: 120 to 300 words, three citations, two sources.
6. **The tension cards:** none of its own. “How Islam came to the islands” belongs to N-54b, the nine saints to N-54a. This page has one sentence and the link for each, after its page is read.
7. **The seven crossings** `/voyage/harbour-sultanates/<group>/`: open each. A group without a record keeps the sentence “The museum holds nothing of this voyage in <group> yet.” Compare ten records with their sources for the right voyage and group; a wrong one is repaired as “A repair of a record” of this folder's README says.
8. Build, and look at `/voyage/harbour-sultanates/`: the harbours of the slice keep their words, and every new harbour links to `/place/<slug>/#call-harbour-sultanates`. Read the page aloud once against its sources. Then the second reader reads, and what is found is repaired.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The accounts of the nine saints as persons give what is known by a dated source; the tales belong to N-54a “As Sunni tradition tells it”.
- A scholar's teaching is told in his own words from his own book; that another scholar called it unbelief is told with that scholar's name, and the museum judges neither.
- A woman who ruled is a sultan with her title, not “a queen in place of a man”.
- “Piracy” is the word of the source that uses it, with its name.
- Prophets and Companions are never shown, also not by a manuscript of a hikayat.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a sultanate's living house tells its founder in another way than a dated source: both stand, and ask when the house is in a dispute today;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py words 600-900 content/en/period/harbour-sultanates.md` | 600 to 900; the head, the headings and the citations are not counted |
| `python3 -I docs/work-orders/proof.py cited 10/4 content/en/period/harbour-sultanates.md` | 10 citations or more, 4 sources or more |
| `python3 -I docs/work-orders/proof.py harbours N-16` | each harbour has a record, a sentence `why` and a source; the order of the row has its source; 3 harbours or more. Where the sources name fewer, or none, one row in `docs/work-orders/QUESTIONS.md` names `period/harbour-sultanates` and the reason, and the page keeps the sentence “The harbours of this voyage are not fixed yet.” |
| `python3 -I docs/work-orders/proof.py accounts N-16`, after the build | 0 missing, outside the form (120 to 300 words) or without a page |
| `python3 -I docs/work-orders/proof.py names N-16`, after the build | 0 records without a page and without a row in `docs/work-orders/QUESTIONS.md`; names without a record are one number and no fault |
| `for g in sumatra java-and-madura kalimantan sulawesi bali-and-nusa-tenggara maluku papua; do if ! test -f dist/voyage/harbour-sultanates/$g/index.html; then echo $g; fi; done` | prints nothing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the number of words and citations of the page; the harbours and what each source gives of days or cargo; accounts written; how many names have no record, as one number.
