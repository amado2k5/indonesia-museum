# N-50a · The killings of 1965 and 1966, and the years of detention

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 3 pages and 2 cards; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The killings of 1965 and 1966 can be read without a verdict of the museum: what was found and counted, and by whom, in the middle; each account beside it. A family of someone who was killed or detained finds the words of survivors.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.
- The seven sentences of section 4 of the frames, numbers 1 to 3.

## Inputs

- **The frame of this order:**

1. **The row “The killings of 1965 and 1966, and the years of detention”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The events of the night of 30 September 1965; decrees and laws; the report of the National Commission on Human Rights; counts of the dead and the detained, which differ widely, each with who counted.
   - Perspectives, in this order: Finding of the National Commission on Human Rights; Academic consensus or debate; Official position of Indonesia, dated; account of the survivors and their families; accounts of the religious and other organisations whose members took part.
   - The museum's own words: "the killings of 1965 and 1966"; killed, detained without trial, exiled to Buru; "members of the Communist Party and people accused of being members".
   - Left to those who use them: "coup" and "counter-coup" as settled facts; "crushing"; "cleansing"; "traitor"; "genocide" (the page says which scholars use it); the abbreviation that joins the party's name to the events of 30 September, which is a claim.

- **Sources, by whose account they carry:** **Core:** Foreign Relations of the United States 1964–68, vol. XXVI, `modern/frus/volumes/`; the constitution and laws of `modern/law/`; the summary of the National Commission on Human Rights of 2012 and the statement of the President of January 2023: neither is in the harvest; both were asked of the ground work, and `komnasham.go.id` is a link. **Scholars:** `oapen-20.500.12657-25735` (Forbidden Memories) and `oapen-20.500.12657-75431` (Trajectories of Memory); the study of the women who survived, `articles/open-access/women-survivors-1965.pdf`; Azzahra 2026 on the magazine and on Sekber'65, `articles/open-access/palawa-magazine-1965.pdf`. **Survivors and their families:** their own published words in `oapen-20.500.12657-25735`, each with the page and the name under which the person speaks there. **The organisations whose members took part:** none in the harvest. `cia-readingroom-document-00186624` is a paper of one government of its day: it carries no count for the core. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | `oapen-20.500.12657-25735`, Forbidden Memories, 2015 | the academic label; the survivors | yes for the words of women who speak of what they lived through, with the page and the name under which each speaks there; no for the text of the scholars |
  | `oapen-20.500.12657-75431`, Trajectories of Memory, 2023 | the academic label | yes only where a survivor or a child of one writes or speaks under a name |
  | `articles/open-access/palawa-magazine-1965.pdf`, 2026 | the academic label; the survivors | yes for the passages of the magazine Palawa, which Sekber'65, an association of survivors in Surakarta, published; the authors of the article are named as those who print them |
  | `articles/open-access/women-survivors-1965.pdf`, van Doorn-Harder 2019 | the academic label | no: a scholar's study; words of survivors that it quotes are given as told to the commission that it names |
  | `modern/frus/volumes/`; `cia-readingroom-document-00186624` | the core, as papers of the United States | no; neither gives a count for the core |
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `ingest/frames.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`. A page without a record gets it by “Records by hand”, in `ingest/selected/the-killings-of-1965.json` with the step `{ "name": "the-killings-of-1965", "run": "selected", "stage": "library", "list": "the-killings-of-1965" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-50a-the-killings-of-1965` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. **Look first, and really, for each needed account that is not in hand** (the table “What is missing today”), before anything is written: first in `docs/work-orders/accounts-found.md`, where N-09b wrote what it found and where it looked in vain; then where it did not look, by “Where an open source is looked for” of this folder's README. Nobody is written to. A page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. **Only then does a page wait.**
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-night-of-30-september-1965`, “The night of 30 September 1965” (Q1643006) | A, `modern` | `Finding of the National Commission on Human Rights`, if it speaks of the night; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated | `area/java-and-madura` |
   | `event/the-killings-of-1965-and-1966`, “The killings of 1965 and 1966” (Q799299) | A, `modern` | `Finding of the National Commission on Human Rights`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The survivors of 1965 and their families' own account` | `period/republic` |
   | `topic/the-years-of-detention-after-1965`, “The years of detention after 1965” | A, `modern` | `Finding of the National Commission on Human Rights`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The survivors of 1965 and their families' own account` | `period/republic` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. `labels` has each label that has an account on the page, and the needed one whose account is a stated gap. A wished label without a source is not in it.
3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, and tie each to its page in `cards` of `site/data/pages.json`, by the full id of the record: `{"cards":{"event/<slug>":["<card>"]}}` (the file is on `main`; the readings stand in the order of the accounts of the page):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `who-was-behind-the-night-of-30-september-1965.json`, “Who was behind the night of 30 September 1965” | `Academic debate`: several positions, each with its scholar and its evidence, inside one reading; `Official position of Indonesia`, dated | the night |
   | `how-many-were-killed-in-1965-and-1966.json`, “How many were killed in 1965 and 1966” | each count with who counted and how, under the label of its counter | the killings |

4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-night-of-30-september-1965` | `start` 30 September 1965, and `["occurred_at","place/jakarta"]` |
   | `event/the-killings-of-1965-and-1966` | `start` 1965, `end` 1966 |
   | `topic/the-years-of-detention-after-1965` | `tie`: “People were held without trial in Java, on Buru and on other islands of Indonesia.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `event/the-night-of-30-september-1965` | `event` | What happened in Jakarta in the night of 30 September 1965 | `["coup", "counter-coup", "crushing", "cleansing", "traitor", "genocide"]` |
   | `event/the-killings-of-1965-and-1966` | `event` | The killing of members of the Communist Party and of people accused of being members | `["coup", "counter-coup", "crushing", "cleansing", "traitor", "genocide"]` |
   | `topic/the-years-of-detention-after-1965` | `history` | The years in which people were held without trial after 1965 | `["coup", "counter-coup", "crushing", "cleansing", "traitor", "genocide"]` |

5. **Each account and its document.** This is the paper that the account is written from; no other wording of an official position is used. The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come”, “none known” and “not proved” are not in hand. **When this table and `accounts-found.md` both have a paper for one account,** the open one that speaks most directly on the subject comes first, and both may be cited. An academic account never rests on a book in copyright alone. The writer opens the paper after its host's robots file and reads it; a title, a number or a year that stands here for an asked paper is a help for the search, and the paper itself decides. A page of a paper that was opened is found by the writer. A paper that proves empty counts as missing. **Needed** are the academic view, the state whose act or claim the page tells, and each people that suffered it; every other label is **wished**, and never makes a page wait.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `event/the-night-of-30-september-1965` | `Finding of the National Commission on Human Rights` | wished | its statement on the inquiry into the events of 1965 and 1966, 23 July 2012, if it speaks of the night | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/the-night-of-30-september-1965` | `Academic consensus` or `Academic debate` | needed | “Forbidden Memories”, 2015, `oapen-20.500.12657-25735`, introduction; the notes of the editors in Foreign Relations of the United States 1964–68, vol. XXVI, name the scholars of the debate | opened on 27 December 2026 at archive.org |
   | `event/the-night-of-30-september-1965` | `Official position of Indonesia` | needed | Sekretariat Negara (the State Secretariat), “Presiden Hadiri Upacara Hari Kesaktian Pancasila”, 2 October 2013, `https://www.setneg.go.id/baca/index/presiden_hadiri_upacara_hari_kesaktian_pancasila`: a dated publication of the government, a news item on the ceremony and on the pictures of the monument, and cited as exactly that. Also, when they can be read: Presidential Decision 153 of 1967, which it cites; Decision XXV of the People's Consultative Assembly (MPRS), 5 July 1966; and the words of President Joko Widodo at the Merdeka Palace, 11 January 2023, on the report of the team of Presidential Decision 17 of 2022 | opened on 27 December 2026 |
   | `event/the-killings-of-1965-and-1966` | `Finding of the National Commission on Human Rights` | wished | its statement on the inquiry into the events of 1965 and 1966, 23 July 2012 | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/the-killings-of-1965-and-1966` | `Academic consensus` or `Academic debate` | needed | “Forbidden Memories”, 2015, `oapen-20.500.12657-25735`; “Trajectories of Memory”, 2023, `oapen-20.500.12657-75431`; van Doorn-Harder 2019, `articles/open-access/women-survivors-1965.pdf` | harvest; the book by its number: opened on 27 December 2026 at archive.org |
   | `event/the-killings-of-1965-and-1966` | `Official position of Indonesia` | needed | the words of President Joko Widodo at the Merdeka Palace, 11 January 2023, on the report of the team of Presidential Decision 17 of 2022 | has to come; until one is read, the gap sentence |
   | `event/the-killings-of-1965-and-1966` | `The survivors of 1965 and their families' own account` | needed | the women who speak in “Forbidden Memories”, by page and by the name used there; the magazine Palawa of Sekber'65, as Azzahra and Purwanta print it, `articles/open-access/palawa-magazine-1965.pdf` | harvest |
   | `topic/the-years-of-detention-after-1965` | `Finding of the National Commission on Human Rights` | wished | the same statement, 23 July 2012 | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/the-years-of-detention-after-1965` | `Academic consensus` or `Academic debate` | needed | “Forbidden Memories”, 2015, `oapen-20.500.12657-25735`; van Doorn-Harder 2019, `articles/open-access/women-survivors-1965.pdf` | harvest; the book by its number: opened on 27 December 2026 at archive.org |
   | `topic/the-years-of-detention-after-1965` | `Official position of Indonesia` | needed | the words of President Joko Widodo at the Merdeka Palace, 11 January 2023, on the report of the team of Presidential Decision 17 of 2022 | has to come; until one is read, the gap sentence |
   | `topic/the-years-of-detention-after-1965` | `The survivors of 1965 and their families' own account` | needed | the women in “Forbidden Memories”, `oapen-20.500.12657-25735`, and the magazine Palawa, `articles/open-access/palawa-magazine-1965.pdf`, where they speak of detention | harvest; the book by its number: opened on 27 December 2026 at archive.org |

   **What is missing today:**

   | Page | Needed, and not in hand | Wished, and not in hand | So |
   |---|---|---|---|
   | `event/the-night-of-30-september-1965` | none | `Finding of the National Commission on Human Rights` | goes on |
   | `event/the-killings-of-1965-and-1966` | `Official position of Indonesia` | `Finding of the National Commission on Human Rights` | goes on, with one stated gap |
   | `topic/the-years-of-detention-after-1965` | `Official position of Indonesia` | `Finding of the National Commission on Human Rights` | goes on, with one stated gap |

   This is a warning and no decision, counted by `python3 -I docs/work-orders/proof.py sources`: N-09b and the search of step 1 may fill a gap, and whatever has come changes the last column. Count again after it.
6. **Gaps and waiting,** by “A framed page”, step 4. **One needed account is missing:** it stands under its label with one sentence that begins exactly “The museum has found no published text of”, and the readers answer `gap-stated`. **A wished account is missing:** its label is not in the frame, and the closing part says in one sentence whose account the museum has not read; that is no gap. **Two needed accounts are missing, or fewer than two accounts have a source:** the page waits. Then nothing of it is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`, no card. Its record keeps `below-floor` and `contested`. One row in `docs/work-orders/QUESTIONS.md` has the id with its class, for example `event/the-night-of-30-september-1965`, and names the document that is wanted. The other pages of this order are merged without it.
7. **The record under the frame.** A record that you write by hand carries `"x":{"frame":"<slug of the frame>"}` in its row. A record that N-04 imported gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import (“Run an import”). Only a page that goes in gets either. While it waits for its readers it has the flag `below-floor` as well; the line of the readers takes that flag away. The flag `contested` stays for ever.
8. **Each new source is a record before it is cited.** For every paper of this order that `data/source/` does not have: its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, and all of it in the same commit (“Records by hand”: “A new source is three things in one commit”).
9. **The eight questions of a page on violence.** They come from the readers of `event/banda-1621`. Answer them for each page in the table `docs/work-orders/proof/N-50a-violence.md`: page, question, the sentence of the page that answers it with its source, or the sentence that names the gap, and last the second reader's word.

   1. Who gave the order, by name and office, and with which paper?
   2. What was done, torture and rape included, in plain words?
   3. Who counted each number, when, and for whom?
   4. How many were left, or came back?
   5. What came after: trials, sentences, land, law, memory?
   6. Where do the survivors or their descendants live, and what do they say in their own published words?
   7. Does the word “genocide” stand only in the mouth of the one who uses it, or not at all?
   8. Is each official position dated, and is a gap named where the museum has read none?
10. Ask `ground-work` once for the documents that are missing, with the table of this order. No page that can go on waits for the answer.
11. Two fresh readers for each page and each card, one after the other, with the names that “A framed page”, step 10, gives. Repair, read again, and write the lines into `content/reviews/pages.json`. Then import, build and `addresses:lock`, and `private:check --on <today>`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- The sentences 1, 2 and 3 of section 4 of the frames are written as they stand there. Only `<number>`, `<finding>`, `<source>` and `<document>` are filled, each from a document that was read.
- “members of the Communist Party and people accused of being members”, always both halves. Nobody is called a communist by the museum.
- “genocide”: the page says which scholars use it, with name and year, and the museum does not.
- The abbreviation that joins the party's name to the night is a claim: it stands once, under “The words that people use”, with who made it.
- A person who was detained and is alive is not named, unless they published under their name; a person who killed and speaks in a film or a book is not named.
- The official position is dated each time: before 1998, after 1998, and January 2023 are different statements.
- **The item of the State Secretariat of 2 October 2013** is news of a ceremony and of the pictures in a monument. The account names it so (“The State Secretariat wrote on its site on 2 October 2013 …”) and makes no position paper of it; the second reader weighs whether the account says more than the item. Its words for the night stay in quotation marks. Presidential Decision 153 of 1967 stays wanted: `peraturan.bpk.go.id` refuses us, and `peraturan.go.id` did not answer.
- No picture on a page of this order: no camp, no dead, no detained person, no soldier in action.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the finding of the commission comes only through a newspaper;
- a source gives a number without its counter;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 3 pages and 2 cards, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/the-night-of-30-september-1965.md content/en/event/the-killings-of-1965-and-1966.md content/en/topic/the-years-of-detention-after-1965.md` | core 400 to 600 words; two accounts or more, each with a citation or with the one sentence of the gap; a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50a-five.md 5 content/en/event/the-night-of-30-september-1965.md content/en/event/the-killings-of-1965-and-1966.md content/en/topic/the-years-of-detention-after-1965.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: in the card on the dead, a count by one author does not stand as “historians say”; each has its counter, its year and its weight. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50a-violence.md 8 content/en/event/the-night-of-30-september-1965.md content/en/event/the-killings-of-1965-and-1966.md content/en/topic/the-years-of-detention-after-1965.md` | 0 open: eight rows for each page that goes in; no row says “not asked” |
| `for p in event/the-night-of-30-september-1965 event/the-killings-of-1965-and-1966 topic/the-years-of-detention-after-1965; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count. The three gaps of the sentences 1 to 3, if any is still open.
