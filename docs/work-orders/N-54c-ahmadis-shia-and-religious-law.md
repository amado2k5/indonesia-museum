# N-54c · The Ahmadis and the Shi'a in the law of Indonesia; Aceh's religious law

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b; N-30d |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 3 pages; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Three questions of law and belief have their pages: what the state wrote on the Ahmadis and the Shi'a, and what the religious law of Aceh orders. Sunni sources speak first, then scholars, then those whom it concerns, each in their own words.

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

- **Sources, by whose account they carry:** **Laws and decrees:** the law on the government of Aceh, `modern/law/uu-11-2006-aceh-government.html`; the constitution, `modern/law/constitutions/`; the decision of 1965 on the misuse of religion, the joint decree of three ministers of 9 June 2008, the judgments of the Constitutional Court on both, and Aceh's regulations: asked, by number and date. **Sunni:** the published opinions of the Council of Scholars and of the two large associations, dated: asked. **Scholars:** `oapen-20.500.12657-33517` on the Shi'a; `oapen-20.500.12657-32288` and `oapen-20.500.12657-32199` where their pages have the subject. **Ahmadi and Shi'i:** the sources that N-30d found for its pages. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | `oapen-20.500.12657-33517` | the academic label; `The Shi'i community's own account` | yes for the Indonesian Shi'is whom it quotes with their names |
  | `oapen-20.500.12657-46711` | the academic label on Aceh; `The Acehnese community's own account` | yes for people of Aceh whom it quotes on the law |
  | `modern/law/uu-11-2006-aceh-government.html` | `Official position of Indonesia`, dated 2006 | no |
  | `oapen-20.500.12657-32288`, `oapen-20.500.12657-32199` | the academic label | no |
  | opinions of Sunni bodies; the decree of 2008; the judgments | the Sunni label; the core | yes for each body in its own opinion; asked |
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`. A page without a record gets it by “Records by hand”, in `ingest/selected/ahmadis-shia-and-religious-law.json` with the step `{ "name": "ahmadis-shia-and-religious-law", "run": "selected", "stage": "library", "list": "ahmadis-shia-and-religious-law" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-54c-ahmadis-shia-and-religious-law` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. **Look first, and really, for each needed account that is not in hand** (the table “What is missing today”), before anything is written: first in `docs/work-orders/accounts-found.md`, where N-09b wrote what it found and where it looked in vain; then where it did not look, by “Where an open source is looked for” of this folder's README. Nobody is written to. A page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. **Only then does a page wait.**
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `topic/ahmadis-in-indonesian-law`, “The Ahmadis in the law of Indonesia”: a quiet page | F | `As Sunni tradition tells it`, for the dated opinions of Sunni bodies; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Ahmadi community's own account` | `area/java-and-madura` |
   | `topic/shia-in-indonesian-law`, “The Shi'a in the law of Indonesia”: a quiet page | F | `As Sunni tradition tells it`, for the dated opinions of Sunni bodies; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Shi'i community's own account` | `area/java-and-madura` |
   | `topic/religious-law-in-aceh`, “Religious law in Aceh” | F | `As Sunni tradition tells it`, for the scholars of Aceh who wrote it; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Acehnese community's own account` | `area/sumatra` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. `labels` has each label that has an account on the page, and the needed one whose account is a stated gap. A wished label without a source is not in it.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/ahmadis-in-indonesian-law` | `tie`: “The decree of 2008 was made by three ministers of Indonesia.” |
   | `topic/shia-in-indonesian-law` | `tie`: “Shi'i communities live in Indonesia.” |
   | `topic/religious-law-in-aceh` | `tie`: “The law of 2006 gives Aceh courts of religious law.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `topic/ahmadis-in-indonesian-law` | `law` | What the state has written on the Ahmadis | `["deviant", "heresy", "pure Islam", "mixed Islam", "syncretic"]` |
   | `topic/shia-in-indonesian-law` | `law` | What the state has written on the Shi'a | `["deviant", "heresy", "pure Islam", "mixed Islam", "syncretic"]` |
   | `topic/religious-law-in-aceh` | `law` | The religious law of the province of Aceh | `["deviant", "heresy", "pure Islam", "mixed Islam", "syncretic"]` |

5. **Each account and its document.** This is the paper that the account is written from; no other wording of an official position is used. The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come”, “none known” and “not proved” are not in hand. **When this table and `accounts-found.md` both have a paper for one account,** the open one that speaks most directly on the subject comes first, and both may be cited. An academic account never rests on a book in copyright alone. The writer opens the paper after its host's robots file and reads it; a title, a number or a year that stands here for an asked paper is a help for the search, and the paper itself decides. A page of a paper that was opened is found by the writer. A paper that proves empty counts as missing. **Needed** are the academic view, the state whose act or claim the page tells, and each people that suffered it; every other label is **wished**, and never makes a page wait.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `topic/ahmadis-in-indonesian-law` | `As Sunni tradition tells it` | wished | the opinion of the Council of Scholars on the Ahmadis, number 11 of its seventh congress, July 2005; dated statements of the two large associations | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/ahmadis-in-indonesian-law` | `Academic consensus` or `Academic debate` | needed | “Islamisation and Its Opponents in Java”, 2012, `oapen-20.500.12657-26105`, where it speaks of the Ahmadis and of the Council of Scholars | opened on 27 December 2026 at archive.org |
   | `topic/ahmadis-in-indonesian-law` | `Official position of Indonesia` | needed | the joint decree of three ministers, 9 June 2008 | has to come; until one is read, the gap sentence |
   | `topic/ahmadis-in-indonesian-law` | `The Ahmadi community's own account` | needed | the publication that N-30d found | has to come; until one is read, the gap sentence |
   | `topic/shia-in-indonesian-law` | `As Sunni tradition tells it` | wished | the recommendation of the Council of Scholars on the Shi'a, 7 March 1984; dated statements of the two large associations | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/shia-in-indonesian-law` | `Academic consensus` or `Academic debate` | needed | “The Struggle of the Shi'is in Indonesia”, 2013, `oapen-20.500.12657-33517` | opened on 27 December 2026 at archive.org |
   | `topic/shia-in-indonesian-law` | `Official position of Indonesia` | needed | Law 1/PNPS/1965 and the decision 140/PUU-VII/2009 of the Constitutional Court, 19 April 2010 | has to come; until one is read, the gap sentence |
   | `topic/shia-in-indonesian-law` | `The Shi'i community's own account` | needed | the Indonesian Shi'is whom `oapen-20.500.12657-33517` quotes with their names | opened on 27 December 2026 at archive.org |
   | `topic/religious-law-in-aceh` | `As Sunni tradition tells it` | wished | a text of the Council of Scholars of Aceh on the regulation 6 of 2014 | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/religious-law-in-aceh` | `Academic consensus` or `Academic debate` | needed | “Scraps of Hope in Banda Aceh”, 2020, `oapen-20.500.12657-46711` | opened on 27 December 2026 at archive.org |
   | `topic/religious-law-in-aceh` | `Official position of Indonesia` | needed | Law 11 of 2006, `modern/law/uu-11-2006-aceh-government.html`, its chapters on Islamic law and its court | harvest |
   | `topic/religious-law-in-aceh` | `The Acehnese community's own account` | needed | the people of Aceh whom `oapen-20.500.12657-46711` quotes on the law | opened on 27 December 2026 at archive.org |

   **What is missing today:**

   | Page | Needed, and not in hand | Wished, and not in hand | So |
   |---|---|---|---|
   | `topic/ahmadis-in-indonesian-law` | `Official position of Indonesia`; `The Ahmadi community's own account` | `As Sunni tradition tells it` | would wait today: 2 needed accounts not in hand, 1 account in hand |
   | `topic/shia-in-indonesian-law` | `Official position of Indonesia` | `As Sunni tradition tells it` | goes on, with one stated gap |
   | `topic/religious-law-in-aceh` | none | `As Sunni tradition tells it` | goes on |

   This is a warning and no decision, counted by `python3 -I docs/work-orders/proof.py sources`: N-09b and the search of step 1 may fill a gap, and whatever has come changes the last column. Count again after it.
6. **Gaps and waiting,** by “A framed page”, step 4. **One needed account is missing:** it stands under its label with one sentence that begins exactly “The museum has found no published text of”, and the readers answer `gap-stated`. **A wished account is missing:** its label is not in the frame, and the closing part says in one sentence whose account the museum has not read; that is no gap. **Two needed accounts are missing, or fewer than two accounts have a source:** the page waits. Then nothing of it is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`, no card. Its record keeps `below-floor` and `contested`. One row in `docs/work-orders/QUESTIONS.md` has the id with its class, for example `topic/ahmadis-in-indonesian-law`, and names the document that is wanted. The other pages of this order are merged without it.
7. **The record under the frame.** A record that you write by hand carries `"x":{"frame":"<slug of the frame>"}` in its row. A record that N-04 imported gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import (“Run an import”). Only a page that goes in gets either. While it waits for its readers it has the flag `below-floor` as well; the line of the readers takes that flag away. The flag `contested` stays for ever.
8. **Each new source is a record before it is cited.** For every paper of this order that `data/source/` does not have: its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, and all of it in the same commit (“Records by hand”: “A new source is three things in one commit”).
9. Ask `ground-work` once for the documents that are missing, with the table of this order. No page that can go on waits for the answer.
10. Two fresh readers for each page and each card, one after the other, with the names that “A framed page”, step 10, gives. Repair, read again, and write the lines into `content/reviews/pages.json`. Then import, build and `addresses:lock`, and `private:check --on <today>`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- The core is the text of the law: article, date, what it orders and what it forbids, and what a court decided on it, to the last instance.
- What a body says about the faith of the Ahmadis is said by that body, dated. The museum writes “Ahmadis say that they are Muslims” in their account, and never decides.
- The attacks of February 2011 at Cikeusik and of 2011 and 2012 at Sampang stand in the core with date, place and number killed, by a court or the National Commission; no name of a killed person, no picture, and no film is described.
- Punishments under the law of Aceh are told by the article and by an official count, without a scene.
- No address of a house of prayer or of a shelter.
- No sentence compares Aceh with another country.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a decree is known only through its opponents or only through its supporters;
- N-30d could not write the page of a community: then that needed account is missing here too;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 3 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/ahmadis-in-indonesian-law.md content/en/topic/shia-in-indonesian-law.md content/en/topic/religious-law-in-aceh.md` | core 300 to 600 words; two accounts or more, each with a citation or with the one sentence of the gap; a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-54c-five.md 5 content/en/topic/ahmadis-in-indonesian-law.md content/en/topic/shia-in-indonesian-law.md content/en/topic/religious-law-in-aceh.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: a judgment of the Constitutional Court is told with its reasons and with the judge who dissented, if one did. |
| `for p in topic/ahmadis-in-indonesian-law topic/shia-in-indonesian-law topic/religious-law-in-aceh; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
