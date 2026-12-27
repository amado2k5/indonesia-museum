# N-54b · How Islam came to the islands; the Padri War; traditionalists and modernists

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 3 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

How Islam came, a war among Muslims in Minangkabau that became a colonial war, and the two broad ways of Indonesian Islam in the twentieth century have their pages. Sunni sources speak first, and no account is called right.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “How Islam came to the islands; the Padri War; traditionalists and modernists; the Ahmadis and the Shi'a of Indonesia; Aceh's religious law”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: F.
   - The agreed core is taken from: dated inscriptions, gravestones, laws and decrees.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; each other view under its label.
   - The museum's own words: came, taught, ruled, banned, permitted, attacked.
   - Left to those who use them: "deviant"; "heresy"; "pure" and "mixed" Islam; "syncretic" as a judgment.

- **Sources, by whose account they carry:** **How Islam came:** the gravestones of Pasai in `biostor-283431`; the stone of Minye Tujoh; the Sejarah Melayu, `texts/wikisource/id/Sejarah_Melayu/`; Ibn Battuta, `texts/wikisource/fr/`; `oapen-20.500.12657-32225`. **The Padri War:** van der Toorn, `minangkabauschm00toorgoog`; the letters and the memoir that are printed of the time: asked; the Dutch military papers: asked. **Traditionalists and modernists:** Muhammadiyah in the 1930s, `articles/brin/jmb-10341-8000.pdf`; the association's and Nahdlatul Ulama's own statutes and pages: asked; `oapen-20.500.12657-26105`, `oapen-20.500.12657-26106` and `oapen-20.500.12657-58564`; Snouck Hurgronje, `nederlandendeisl00hurg`, a colonial adviser. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | `texts/wikisource/id/Sejarah_Melayu/`; the chronicle of Pasai in `biostor-283431` | `As Sunni tradition tells it` | yes: written by Muslims at the courts of Malacca and Pasai. The two pages `Karya_…` in `texts/wikisource/ms/` are index pages without the texts |
  | `texts/wikisource/fr/`, Ibn Battuta | `As Sunni tradition tells it` | yes: a Sunni judge who writes what he saw; he is a traveller and no voice of the people of Pasai |
  | `oapen-20.500.12657-32225`, `oapen-20.500.12657-26105`, `oapen-20.500.12657-26106`, `oapen-20.500.12657-58564` | the academic label | no |
  | `minangkabauschm00toorgoog` | words | no: a dictionary by an outsider |
  | `nederlandendeisl00hurg` | nothing but the view of a colonial adviser, dated 1915 | no |
  | `articles/brin/jmb-10341-8000.pdf` | the academic label | yes only for the papers of Muhammadiyah that it prints |
  | statutes and pages of the two associations | `As Sunni tradition tells it` | yes, each for itself; asked |
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `ingest/frames.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`. A page without a record gets it by “Records by hand”, in `ingest/selected/how-islam-came-and-the-padri-war.json` with the step `{ "name": "how-islam-came-and-the-padri-war", "run": "selected", "stage": "library", "list": "how-islam-came-and-the-padri-war" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-54b-how-islam-came-and-the-padri-war` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. **Look first, and really, for each needed account that is not in hand** (the table “What is missing today”), before anything is written: first in `docs/work-orders/accounts-found.md`, where N-09b wrote what it found and where it looked in vain; then where it did not look, by “Where an open source is looked for” of this folder's README. Nobody is written to. A page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. **Only then does a page wait.**
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `topic/how-islam-came-to-the-islands`, “How Islam came to the islands” | F | `As Sunni tradition tells it`, for the chronicles that Muslim writers of the courts wrote; `Academic debate` | `period/harbour-sultanates` |
   | `event/the-padri-war`, “The Padri War” (Q2725993): the example page of kind F, a quiet page | F | `As Sunni tradition tells it`, if a writing of the scholars of the time or of today is read; `Academic consensus` or `Academic debate`; `The Minangkabau community's own account`; `Official position of the Netherlands`, dated | `area/sumatra` |
   | `topic/traditionalists-and-modernists`, “Traditionalists and modernists in Indonesian Islam” | F | `As Sunni tradition tells it`, with both associations in their own words, at the same length; `Academic consensus` or `Academic debate` | `period/netherlands-indies` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. `labels` has each label that has an account on the page, and the needed one whose account is a stated gap. A wished label without a source is not in it.
3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, and tie each to its page in `cards` of `site/data/pages.json`, by the full id of the record: `{"cards":{"event/<slug>":["<card>"]}}` (the file is on `main`; the readings stand in the order of the accounts of the page):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `how-islam-came-to-the-islands.json`, “How Islam came: by traders, by Sufis, by rulers; from Arabia, India or China” | `As Sunni tradition tells it`: the chronicles; `Academic debate`: each position with its scholar and its evidence | the topic, `state/samudra-pasai` and `period/harbour-sultanates` |

4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/how-islam-came-to-the-islands` | `tie`: “The oldest dated Muslim gravestones of the islands stand on several coasts.” |
   | `event/the-padri-war` | `start` and `end` of the item Q2725993, and `["in_area","area/sumatra"]` |
   | `topic/traditionalists-and-modernists` | `tie`: “Both associations were founded in Java.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `topic/how-islam-came-to-the-islands` | `history` | What is known and told of the first Muslims in the islands | `["deviant", "heresy", "pure Islam", "mixed Islam", "syncretic"]` |
   | `event/the-padri-war` | `war` | A war among Muslims in Minangkabau that became a war with the Netherlands | `["deviant", "heresy", "pure Islam", "mixed Islam", "syncretic", "pacification"]` |
   | `topic/traditionalists-and-modernists` | `history` | Two broad ways of Islam in Indonesia in the twentieth century | `["deviant", "heresy", "pure Islam", "mixed Islam", "syncretic"]` |

5. **Each account and its document.** This is the paper that the account is written from; no other wording of an official position is used. The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come”, “none known” and “not proved” are not in hand. **When this table and `accounts-found.md` both have a paper for one account,** the open one that speaks most directly on the subject comes first, and both may be cited. An academic account never rests on a book in copyright alone. The writer opens the paper after its host's robots file and reads it; a title, a number or a year that stands here for an asked paper is a help for the search, and the paper itself decides. A page of a paper that was opened is found by the writer. A paper that proves empty counts as missing. **Needed** are the academic view, the state whose act or claim the page tells, and each people that suffered it; every other label is **wished**, and never makes a page wait.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `topic/how-islam-came-to-the-islands` | `As Sunni tradition tells it` | wished | the Sejarah Melayu, `texts/wikisource/id/Sejarah_Melayu/`: Marah Silu and his dream; the chronicle of the kings of Pasai as `biostor-283431` prints it | harvest |
   | `topic/how-islam-came-to-the-islands` | `Academic debate` | needed | the gravestones of Pasai in `biostor-283431`; “The Struggle of Islam in Modern Indonesia”, 1971, `oapen-20.500.12657-32225`, only where it speaks of the beginnings; “The Islamic Traditions of Cirebon”, 2006, `oapen-20.500.12657-33710` | harvest; the book by its number: opened on 27 December 2026 at archive.org |
   | `event/the-padri-war` | `As Sunni tradition tells it` | wished | the memoir of Shaykh Jalaluddin, a scholar of the time | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/the-padri-war` | `Academic consensus` or `Academic debate` | needed | an open study: none known yet; also, when it can be read, Christine Dobbin, “Islamic Revivalism in a Changing Peasant Economy”, 1983 | has to come; until one is read, the gap sentence |
   | `event/the-padri-war` | `The Minangkabau community's own account` | needed | the memoir of Tuanku Imam Bonjol | has to come; until one is read, the gap sentence |
   | `event/the-padri-war` | `Official position of the Netherlands` | needed | none known: the gap sentence. Looked for: a dated statement of the Dutch government that names this war | none known; until one is read, the gap sentence |
   | `topic/traditionalists-and-modernists` | `As Sunni tradition tells it` | wished | the statutes of Muhammadiyah and of Nahdlatul Ulama, each by its congress and year; for Muhammadiyah in the 1930s also `articles/brin/jmb-10341-8000.pdf` | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/traditionalists-and-modernists` | `Academic consensus` or `Academic debate` | needed | “Islamisation and Its Opponents in Java”, 2012, `oapen-20.500.12657-26105`; “Islam and Politics in Indonesia”, 2015, `oapen-20.500.12657-26106` | opened on 27 December 2026 at archive.org |

   **What is missing today:**

   | Page | Needed, and not in hand | Wished, and not in hand | So |
   |---|---|---|---|
   | `topic/how-islam-came-to-the-islands` | none | none | goes on |
   | `event/the-padri-war` | `Academic consensus` or `Academic debate`; `The Minangkabau community's own account`; `Official position of the Netherlands` | `As Sunni tradition tells it` | would wait today: 3 needed accounts not in hand, 0 accounts in hand |
   | `topic/traditionalists-and-modernists` | none | `As Sunni tradition tells it` | would wait today: 0 needed accounts not in hand, 1 account in hand |

   This is a warning and no decision, counted by `python3 -I docs/work-orders/proof.py sources`: N-09b and the search of step 1 may fill a gap, and whatever has come changes the last column. Count again after it.
6. **Gaps and waiting,** by “A framed page”, step 4. **One needed account is missing:** it stands under its label with one sentence that begins exactly “The museum has found no published text of”, and the readers answer `gap-stated`. **A wished account is missing:** its label is not in the frame, and the closing part says in one sentence whose account the museum has not read; that is no gap. **Two needed accounts are missing, or fewer than two accounts have a source:** the page waits. Then nothing of it is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`, no card. Its record keeps `below-floor` and `contested`. One row in `docs/work-orders/QUESTIONS.md` has the id with its class, for example `topic/how-islam-came-to-the-islands`, and names the document that is wanted. The other pages of this order are merged without it.
7. **The record under the frame.** A record that you write by hand carries `"x":{"frame":"<slug of the frame>"}` in its row. A record that N-04 imported gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import (“Run an import”). Only a page that goes in gets either. While it waits for its readers it has the flag `below-floor` as well; the line of the readers takes that flag away. The flag `contested` stays for ever.
8. **Each new source is a record before it is cited.** For every paper of this order that `data/source/` does not have: its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, and all of it in the same commit (“Records by hand”: “A new source is three things in one commit”).
9. Ask `ground-work` once for the documents that are missing, with the table of this order. No page that can go on waits for the answer.
10. Two fresh readers for each page and each card, one after the other, with the names that “A framed page”, step 10, gives. Repair, read again, and write the lines into `content/reviews/pages.json`. Then import, build and `addresses:lock`, and `private:check --on <today>`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- **The label `As Sunni tradition tells it`** is in section 1 of the frames, since the pull request 16. The first of N-54a, N-54b and N-54c that runs adds it to `labels` of `schema/perspectives.json`; the other two find it.
- “came, taught, ruled, banned, permitted, attacked”. “Deviant”, “heresy”, “pure”, “mixed” and “syncretic” are left to those who use them.
- The Padri War: who was killed and by whom is told on both sides, among them the family of Pagaruyung, by a source; the eight questions of N-50a, step 9, are answered for it.
- No sentence that Islam came “peacefully” or “by the sword”: each case has its place, its century and its source.
- Muhammadiyah and Nahdlatul Ulama have the same number of words, within a tenth.
- A prophet's name stands with respect as the engine's method says; no image.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a gravestone's date is read in two ways;
- an association's own page is closed to us by its robots file: link only, and a gap;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 3 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/how-islam-came-to-the-islands.md content/en/event/the-padri-war.md content/en/topic/traditionalists-and-modernists.md` | core 300 to 600 words; two accounts or more, each with a citation or with the one sentence of the gap; a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-54b-five.md 5 content/en/topic/how-islam-came-to-the-islands.md content/en/event/the-padri-war.md content/en/topic/traditionalists-and-modernists.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: the card gives each road of Islam the weight that its scholars give it, and says who holds more than one. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-54b-violence.md 8 content/en/event/the-padri-war.md` | 0 open: the eight questions of N-50a for the Padri War; with a row in `docs/work-orders/QUESTIONS.md` the page waits, and nothing is asked |
| `for p in topic/how-islam-came-to-the-islands event/the-padri-war topic/traditionalists-and-modernists; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
