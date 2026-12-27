# N-54a · The nine saints, Borobudur and Prambanan, the Queen of the South Sea, the first kings of the chronicles

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 4 pages; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Four subjects of belief and story have their pages of accounts: what stands at the place and since when it is told, and beside it how each tradition tells it. A pilgrim and a historian both find their own words.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The nine saints of Java; Borobudur and Prambanan; the Queen of the South Sea; the first kings of each island's chronicles”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: E.
   - The agreed core is taken from: what stands at the place, and since when the story is attested.
   - Perspectives, in this order: Before Islam: Academic consensus on the texts and the sites; As each tradition tells it. The Islamic era, the nine saints among it: Sunni sources first; Academic consensus or debate; As each other tradition tells it.
   - The museum's own words: "is told", "the chronicle says", "pilgrims visit".
   - Left to those who use them: "myth", "really", "proved".

- **Sources, by whose account they carry:** **The nine saints:** the chronicle of Java, `texts/wikisource/jv/Babad_Tanah_Jawi/`; the study of Pamijahan, `oapen-20.500.12657-33624`, and of Cirebon, `oapen-20.500.12657-33710`, both with the words of pilgrims and keepers; an early Javanese text on the duties of a Muslim, `eenjavaanschepr00kraegoog`. **Borobudur and Prambanan:** `articles/open-access/borobudur-sewu.pdf`; `articles/brin/amerta-3400-2368.pdf`; Leemans, `broboedoerophe00leemuoft`; for the Buddhists of today Bhadra Ruci in BuddhaZine, opened; for the Hindus of today none is known. **The Queen of the South Sea:** the chronicle, `oapen-20.500.12657-52935`; `oapen-20.500.12657-26105` for the scholar; the courts' own pages: asked. **First kings:** the Sejarah Melayu, `texts/wikisource/id/Sejarah_Melayu/`; the chronicles of Pasai, Kutai `oapen-20.500.12657-32204`, Banjar `pdf-20_202610`, Makassar `oapen-20.500.12657-38171`, Bali and Sumedang. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | `oapen-20.500.12657-52935`, the Babad Tanah Jawi in the prose of C. F. Winter | `As Javanese tradition tells it` | yes for the chronicle of the courts of Java; Winter is named as the one who put it into prose. `texts/wikisource/jv/Babad_Tanah_Jawi/` is an index page without the text |
  | `oapen-20.500.12657-33624`, `oapen-20.500.12657-33710` | the academic label | yes for the words of keepers and pilgrims, as told to the scholar who is named |
  | `eenjavaanschepr00kraegoog` | `As Sunni tradition tells it`, on the duties of a Muslim | yes: the text of a Muslim teacher of Java, printed by H. Kraemer in 1921; it does not speak of the nine |
  | `broboedoerophe00leemuoft`; `articles/open-access/borobudur-sewu.pdf`; `articles/brin/amerta-3400-2368.pdf` | the academic label | no |
  | `texts/wikisource/id/Sejarah_Melayu/`; `biostor-283431`; `pdf-20_202610`; `oapen-20.500.12657-38171`; `texts/wikisource/su/Wawacan_Babad_Sumedang/` | the tradition of Malay, Banjar, Makassar and Sundanese courts | yes, each for its own court, named and dated |
  | `oapen-20.500.12657-32204`, on the chronicle of Kutai | `As Kutai tradition tells it`; the academic label | yes for the text of the chronicle that it prints; no for the commentary |
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`. A page without a record gets it by “Records by hand”, in `ingest/selected/saints-temples-and-first-kings.json` with the step `{ "name": "saints-temples-and-first-kings", "run": "selected", "stage": "library", "list": "saints-temples-and-first-kings" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-54a-saints-temples-and-first-kings` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. **Look first, and really, for each needed account that is not in hand** (the table “What is missing today”), before anything is written: first in `docs/work-orders/accounts-found.md`, where N-09b wrote what it found and where it looked in vain; then where it did not look, by “Where an open source is looked for” of this folder's README. Nobody is written to. A page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. **Only then does a page wait.**
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `topic/the-nine-saints-of-java`, “The nine saints of Java” (Q2854751) | E, `islamic` | `As Sunni tradition tells it`; `Academic consensus`; `As Javanese tradition tells it` | `area/java-and-madura` |
   | `topic/borobudur-and-prambanan-in-faith-and-story`, “Borobudur and Prambanan in faith and story” | E, `ancient` | `Academic consensus` or `Academic debate`; `As Buddhist tradition tells it`; `As Hindu tradition tells it`; `As Javanese tradition tells it`, for the tale of the thousand temples | `area/java-and-madura` |
   | `topic/the-queen-of-the-south-sea`, “The Queen of the South Sea” | E, `ancient` | `Academic consensus`; `As Javanese tradition tells it`; `As Sundanese tradition tells it` | `area/java-and-madura` |
   | `topic/the-first-kings-of-the-chronicles`, “The first kings of the chronicles” | E, `ancient` | `Academic consensus`; `As Balinese tradition tells it`; `As Banjar tradition tells it`; `As Kutai tradition tells it`; `As Makassar tradition tells it`; `As Malay tradition tells it`; `As Sundanese tradition tells it`. At least three of the six, from three island groups | `period/harbour-sultanates` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. `labels` has each label that has an account on the page, and the needed one whose account is a stated gap. A wished label without a source is not in it.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/the-nine-saints-of-java` | `tie`: “Their graves are visited in Java.” |
   | `topic/borobudur-and-prambanan-in-faith-and-story` | `tie`: “Both stand in Central Java.” |
   | `topic/the-queen-of-the-south-sea` | `tie`: “She is honoured on the south coast of Java.” |
   | `topic/the-first-kings-of-the-chronicles` | `tie`: “The chronicles were written in Pasai, Kutai, Bali, Makassar and Java.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `topic/the-nine-saints-of-java` | `belief` | Nine men who are remembered as the first teachers of Islam on Java | `["myth", "really", "proved"]` |
   | `topic/borobudur-and-prambanan-in-faith-and-story` | `belief` | What believers and stories say of the two temples | `["myth", "really", "proved"]` |
   | `topic/the-queen-of-the-south-sea` | `belief` | A queen who is honoured on the south coast of Java | `["myth", "really", "proved"]` |
   | `topic/the-first-kings-of-the-chronicles` | `history` | What the chronicles of six courts tell of their first kings | `["myth", "really", "proved"]` |

5. **Each account and its document.** This is the paper that the account is written from; no other wording of an official position is used. The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come”, “none known” and “not proved” are not in hand. **When this table and `accounts-found.md` both have a paper for one account,** the open one that speaks most directly on the subject comes first, and both may be cited. An academic account never rests on a book in copyright alone. The writer opens the paper after its host's robots file and reads it; a title, a number or a year that stands here for an asked paper is a help for the search, and the paper itself decides. A page of a paper that was opened is found by the writer. A paper that proves empty counts as missing. **Needed** are the academic view, the state whose act or claim the page tells, and each people that suffered it; every other label is **wished**, and never makes a page wait.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `topic/the-nine-saints-of-java` | `As Sunni tradition tells it` | wished | none known. Looked for: a text of Muslim scholars of Java on the nine | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/the-nine-saints-of-java` | `Academic consensus` | needed | “Signs of Wali”, 2008, `oapen-20.500.12657-33624`; “The Islamic Traditions of Cirebon”, 2006, `oapen-20.500.12657-33710` | opened on 27 December 2026 at archive.org |
   | `topic/the-nine-saints-of-java` | `As Javanese tradition tells it` | wished | the Babad Tanah Jawi in the prose version of C. F. Winter, `oapen-20.500.12657-52935`; the harvest's page `Babad_Tanah_Jawi` is an index page without the text | opened on 27 December 2026 at archive.org |
   | `topic/borobudur-and-prambanan-in-faith-and-story` | `Academic consensus` or `Academic debate` | needed | the study of Borobudur and Sewu, 2024, `articles/open-access/borobudur-sewu.pdf`; `articles/brin/amerta-3400-2368.pdf` | harvest |
   | `topic/borobudur-and-prambanan-in-faith-and-story` | `As Buddhist tradition tells it` | wished | Bhadra Ruci, “Candi Borobudur Tempat Suci Umat Buddha”, BuddhaZine, page dated 2 March 2021, `https://buddhazine.com/candi-borobudur-tempat-suci-umat-buddha/` | opened on 27 December 2026 |
   | `topic/borobudur-and-prambanan-in-faith-and-story` | `As Hindu tradition tells it` | wished | none known. Looked for: a text of an Indonesian Hindu association on Prambanan; not found on `phdi.or.id` | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/borobudur-and-prambanan-in-faith-and-story` | `As Javanese tradition tells it` | wished | none known. Looked for: a Javanese text of the tale of the thousand temples | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/the-queen-of-the-south-sea` | `Academic consensus` | needed | “Islamisation and Its Opponents in Java”, 2012, `oapen-20.500.12657-26105`, where it speaks of Ratu Kidul: one scholar, so `Academic debate` | opened on 27 December 2026 at archive.org |
   | `topic/the-queen-of-the-south-sea` | `As Javanese tradition tells it` | wished | the Babad Tanah Jawi in the prose version of C. F. Winter, `oapen-20.500.12657-52935`: her meeting with Senapati | opened on 27 December 2026 at archive.org |
   | `topic/the-queen-of-the-south-sea` | `As Sundanese tradition tells it` | wished | none known. Looked for: a Sundanese text of the tale | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/the-first-kings-of-the-chronicles` | `Academic consensus` | needed | the introductions of the editions: Cummings, “The Makassar Annals”, 2011, `oapen-20.500.12657-38171`; “Commentaar op de Salasilah van Koetai”, 1956, `oapen-20.500.12657-32204` | opened on 27 December 2026 at archive.org |
   | `topic/the-first-kings-of-the-chronicles` | `As Balinese tradition tells it` | wished | none known. Looked for: a Balinese chronicle; the harvest's page `Babad_Bali_Dwipa` is an index page without the text | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/the-first-kings-of-the-chronicles` | `As Banjar tradition tells it` | wished | the chronicle of Banjar, `pdf-20_202610` | opened on 27 December 2026 at archive.org |
   | `topic/the-first-kings-of-the-chronicles` | `As Kutai tradition tells it` | wished | the Salasilah of Kutai, in `oapen-20.500.12657-32204` | opened on 27 December 2026 at archive.org |
   | `topic/the-first-kings-of-the-chronicles` | `As Makassar tradition tells it` | wished | the annals, `oapen-20.500.12657-38171`; `biostor-283431` only if it prints a chronicle | harvest; the book by its number: opened on 27 December 2026 at archive.org |
   | `topic/the-first-kings-of-the-chronicles` | `As Malay tradition tells it` | wished | the Sejarah Melayu, `texts/wikisource/id/Sejarah_Melayu/` | harvest |
   | `topic/the-first-kings-of-the-chronicles` | `As Sundanese tradition tells it` | wished | `texts/wikisource/su/Wawacan_Babad_Sumedang/` | harvest |

   **What is missing today:**

   | Page | Needed, and not in hand | Wished, and not in hand | So |
   |---|---|---|---|
   | `topic/the-nine-saints-of-java` | none | `As Sunni tradition tells it` | goes on |
   | `topic/borobudur-and-prambanan-in-faith-and-story` | none | `As Hindu tradition tells it`; `As Javanese tradition tells it` | goes on |
   | `topic/the-queen-of-the-south-sea` | none | `As Sundanese tradition tells it` | goes on |
   | `topic/the-first-kings-of-the-chronicles` | none | `As Balinese tradition tells it` | goes on |

   This is a warning and no decision, counted by `python3 -I docs/work-orders/proof.py sources`: N-09b and the search of step 1 may fill a gap, and whatever has come changes the last column. Count again after it.
6. **Gaps and waiting,** by “A framed page”, step 4. **One needed account is missing:** it stands under its label with one sentence that begins exactly “The museum has found no published text of”, and the readers answer `gap-stated`. **A wished account is missing:** its label is not in the frame, and the closing part says in one sentence whose account the museum has not read; that is no gap. **Two needed accounts are missing, or fewer than two accounts have a source:** the page waits. Then nothing of it is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`, no card. Its record keeps `below-floor` and `contested`. One row in `docs/work-orders/QUESTIONS.md` has the id with its class, for example `topic/the-nine-saints-of-java`, and names the document that is wanted. The other pages of this order are merged without it.
7. **The record under the frame.** A record that you write by hand carries `"x":{"frame":"<slug of the frame>"}` in its row. A record that N-04 imported gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import (“Run an import”). Only a page that goes in gets either. While it waits for its readers it has the flag `below-floor` as well; the line of the readers takes that flag away. The flag `contested` stays for ever.
8. **Each new source is a record before it is cited.** For every paper of this order that `data/source/` does not have: its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, and all of it in the same commit (“Records by hand”: “A new source is three things in one commit”).
9. Ask `ground-work` once for the documents that are missing, with the table of this order. No page that can go on waits for the answer.
10. Two fresh readers for each page and each card, one after the other, with the names that “A framed page”, step 10, gives. Repair, read again, and write the lines into `content/reviews/pages.json`. Then import, build and `addresses:lock`, and `private:check --on <today>`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- “is told”, “the chronicle says”, “pilgrims visit”. Never “myth”, “really”, “proved”.
- The nine saints: which nine differs by list; the page gives the lists with their sources and picks none. The dated persons keep their accounts (N-16).
- No portrait of a saint. Late paintings of them are not used, also when they are free.
- `event/banda-1621` and the other quiet pages are not linked from these.
- The queen's rites at court are not described beyond what the courts publish.
- The nine saints are a story of the Islamic era: Sunni sources stand first, then the academic view, then the Javanese chronicles, as the engine's order `islamic` has it. The other three pages have the academic view first.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a living order or court asks in its own source that a story not be printed;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 4 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/the-nine-saints-of-java.md content/en/topic/borobudur-and-prambanan-in-faith-and-story.md content/en/topic/the-queen-of-the-south-sea.md content/en/topic/the-first-kings-of-the-chronicles.md` | core 300 to 600 words; two accounts or more, each with a citation or with the one sentence of the gap; a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-54a-five.md 5 content/en/topic/the-nine-saints-of-java.md content/en/topic/borobudur-and-prambanan-in-faith-and-story.md content/en/topic/the-queen-of-the-south-sea.md content/en/topic/the-first-kings-of-the-chronicles.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 5: what a keeper of a grave says in a study is given as “told to” the scholar, with the year. |
| `for p in topic/the-nine-saints-of-java topic/borobudur-and-prambanan-in-faith-and-story topic/the-queen-of-the-south-sea topic/the-first-kings-of-the-chronicles; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
