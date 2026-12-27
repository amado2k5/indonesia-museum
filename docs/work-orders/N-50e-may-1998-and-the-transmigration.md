# N-50e · May 1998; the laws on Chinese Indonesians; the transmigration

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 3 pages; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

May 1998 can be read with what the fact-finding team stated and what Chinese Indonesians say in their own words. The laws of 1959 to 1967 and the transmigration programme have their pages, each with those whom they moved.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “May 1998 in Jakarta and other cities; the anti-Chinese laws of 1959 to 1967”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The report of the joint fact-finding team of 1998; laws and their repeal.
   - Perspectives, in this order: Finding of the fact-finding team; Academic consensus; Official position of Indonesia, dated; Chinese Indonesian account.
   - The museum's own words: killed, burned, raped, as the report states; "Chinese Indonesians".
   - Left to those who use them: "non-native"; the old official word for Chinese that the state withdrew in 2014.

2. **The row “The transmigration programme”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Laws, World Bank and official reports; counts of the people moved.
   - Perspectives, in this order: Academic debate; Official position of Indonesia; accounts of the people who moved and of the peoples of the receiving islands.
   - The museum's own words: moved, settled, cleared.
   - Left to those who use them: "empty land"; "colonisation" as the museum's voice.

- **Sources, by whose account they carry:** **May 1998:** the witnesses and their analysis in Himawan, Louis and Pohlman, `articles/open-access/may-1998-civilian-accounts.pdf`; Widodo and Andalas 2024 on literature, `articles/open-access/may-1998-literary-memory.pdf`; the report of the joint fact-finding team of October 1998: not in the harvest, asked. **The laws of 1959 to 1967 and their repeal:** the texts by number at the state's own law pages: asked; `oapen-20.500.12657-32182` on the community before them; the presidential decision of 2014 on the word: asked. **Transmigration:** the reports of the World Bank and the state: not in the harvest, asked; the law of 1997 on transmigration: asked; `articles/open-access/papuan-women-land.pdf` for a receiving island; the census data of `modern/population/`. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | `articles/open-access/may-1998-civilian-accounts.pdf`, 2022 | the academic label; `The Chinese Indonesian community's own account` | yes for the quoted answers of the Chinese Indonesians who were asked, with the number of them and with the three authors named |
  | `articles/open-access/may-1998-literary-memory.pdf`, 2024 | the academic label | no; a passage of a novel that it quotes is given as a novel, with its author |
  | `oapen-20.500.12657-32182` | the academic label, for the time before the laws | no |
  | `articles/open-access/papuan-women-land.pdf` | `The Papuan community's own account`, for a receiving island | yes for the women whom it quotes with their names, if they speak of people who were moved there |
  | the laws by number; the reports of the World Bank | `Official position of Indonesia`, dated; the core | no; asked |
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`. A page without a record gets it by “Records by hand”, in `ingest/selected/may-1998-and-the-transmigration.json` with the step `{ "name": "may-1998-and-the-transmigration", "run": "selected", "stage": "library", "list": "may-1998-and-the-transmigration" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-50e-may-1998-and-the-transmigration` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. **Look first, and really, for each needed account that is not in hand** (the table “What is missing today”), before anything is written: first in `docs/work-orders/accounts-found.md`, where N-09b wrote what it found and where it looked in vain; then where it did not look, by “Where an open source is looked for” of this folder's README. Nobody is written to. A page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. **Only then does a page wait.**
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/may-1998`, “May 1998 in Jakarta and other cities” (Q2749287) | A, `modern` | `Finding of the joint fact-finding team of 1998`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Chinese Indonesian community's own account` | `area/java-and-madura` |
   | `topic/the-laws-on-chinese-indonesians-1959-to-1967`, “The laws on Chinese Indonesians, 1959 to 1967” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Chinese Indonesian community's own account` | `area/java-and-madura` |
   | `topic/the-transmigration-programme`, “The transmigration programme” (Q1684572) | A, `modern` | `Academic debate`; `Official position of Indonesia`, dated; `The Javanese community's own account`, for people who moved; `The Dayak community's own account` or `The Papuan community's own account`, for a receiving island | `area/sumatra` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. `labels` has each label that has an account on the page, and the needed one whose account is a stated gap. A wished label without a source is not in it.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/may-1998` | `start` May 1998, and `["occurred_at","place/jakarta"]` |
   | `topic/the-laws-on-chinese-indonesians-1959-to-1967` | `tie`: “The laws were made by the Republic of Indonesia.” |
   | `topic/the-transmigration-programme` | `tie`: “People were moved from Java, Madura and Bali to other islands.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `event/may-1998` | `event` | What happened in Jakarta and other cities in May 1998 | `["non-native"]` |
   | `topic/the-laws-on-chinese-indonesians-1959-to-1967` | `law` | Laws and decisions of the state on Chinese Indonesians | `["non-native"]` |
   | `topic/the-transmigration-programme` | `history` | The programme by which the state moved people from Java, Madura and Bali to other islands | `["empty land", "colonisation"]` |

5. **Each account and its document.** This is the paper that the account is written from; no other wording of an official position is used. The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come”, “none known” and “not proved” are not in hand. **When this table and `accounts-found.md` both have a paper for one account,** the open one that speaks most directly on the subject comes first, and both may be cited. An academic account never rests on a book in copyright alone. The writer opens the paper after its host's robots file and reads it; a title, a number or a year that stands here for an asked paper is a help for the search, and the paper itself decides. A page of a paper that was opened is found by the writer. A paper that proves empty counts as missing. **Needed** are the academic view, the state whose act or claim the page tells, and each people that suffered it; every other label is **wished**, and never makes a page wait.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `event/may-1998` | `Finding of the joint fact-finding team of 1998` | wished | its final report, 23 October 1998 | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/may-1998` | `Academic consensus` or `Academic debate` | needed | Himawan, Louis and Pohlman 2022, `articles/open-access/may-1998-civilian-accounts.pdf`; Widodo and Andalas 2024, `articles/open-access/may-1998-literary-memory.pdf` | harvest |
   | `event/may-1998` | `Official position of Indonesia` | needed | the words of President Joko Widodo, 11 January 2023, which name May 1998 | has to come; until one is read, the gap sentence |
   | `event/may-1998` | `The Chinese Indonesian community's own account` | needed | the answers of the Chinese Indonesians whom the three authors asked, in the same article of 2022, `articles/open-access/may-1998-civilian-accounts.pdf` | harvest |
   | `topic/the-laws-on-chinese-indonesians-1959-to-1967` | `Academic consensus` or `Academic debate` | needed | an open study: none known yet; also, when it can be read, Charles Coppel, “Indonesian Chinese in Crisis”, 1983 | has to come; until one is read, the gap sentence |
   | `topic/the-laws-on-chinese-indonesians-1959-to-1967` | `Official position of Indonesia` | needed | Government Regulation 10 of 1959; Presidential Instruction 14 of 1967; their repeal by Presidential Decision 6 of 2000; Presidential Decision 12 of 2014 on the word | has to come; until one is read, the gap sentence |
   | `topic/the-laws-on-chinese-indonesians-1959-to-1967` | `The Chinese Indonesian community's own account` | needed | none known: the gap sentence. Looked for: a publication of Chinese Indonesians on these laws | none known; until one is read, the gap sentence |
   | `topic/the-transmigration-programme` | `Academic debate` | needed | an open study: none known yet; also, when it can be read, Patrice Levang, “La terre d'en face: la transmigration en Indonésie”, 1997 | has to come; until one is read, the gap sentence |
   | `topic/the-transmigration-programme` | `Official position of Indonesia` | needed | Law 15 of 1997 on transmigration | has to come; until one is read, the gap sentence |
   | `topic/the-transmigration-programme` | `The Javanese community's own account` | wished | none known. Looked for: a published account of people who moved | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `topic/the-transmigration-programme` | `The Dayak community's own account` or `The Papuan community's own account` | needed | the women whom Hatib Abdul Kadir quotes, `articles/open-access/papuan-women-land.pdf`, only if they themselves speak of people who were moved there: the one sentence on it that was seen is the scholar's | not proved: nobody has seen that it carries this account; until one is read, the gap sentence |

   **What is missing today:**

   | Page | Needed, and not in hand | Wished, and not in hand | So |
   |---|---|---|---|
   | `event/may-1998` | `Official position of Indonesia` | `Finding of the joint fact-finding team of 1998` | goes on, with one stated gap |
   | `topic/the-laws-on-chinese-indonesians-1959-to-1967` | `Academic consensus` or `Academic debate`; `Official position of Indonesia`; `The Chinese Indonesian community's own account` | none | would wait today: 3 needed accounts not in hand, 0 accounts in hand |
   | `topic/the-transmigration-programme` | `Academic debate`; `Official position of Indonesia`; `The Dayak community's own account` or `The Papuan community's own account` | `The Javanese community's own account` | would wait today: 3 needed accounts not in hand, 0 accounts in hand |

   This is a warning and no decision, counted by `python3 -I docs/work-orders/proof.py sources`: N-09b and the search of step 1 may fill a gap, and whatever has come changes the last column. Count again after it.
6. **Gaps and waiting,** by “A framed page”, step 4. **One needed account is missing:** it stands under its label with one sentence that begins exactly “The museum has found no published text of”, and the readers answer `gap-stated`. **A wished account is missing:** its label is not in the frame, and the closing part says in one sentence whose account the museum has not read; that is no gap. **Two needed accounts are missing, or fewer than two accounts have a source:** the page waits. Then nothing of it is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`, no card. Its record keeps `below-floor` and `contested`. One row in `docs/work-orders/QUESTIONS.md` has the id with its class, for example `event/may-1998`, and names the document that is wanted. The other pages of this order are merged without it.
7. **The record under the frame.** A record that you write by hand carries `"x":{"frame":"<slug of the frame>"}` in its row. A record that N-04 imported gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import (“Run an import”). Only a page that goes in gets either. While it waits for its readers it has the flag `below-floor` as well; the line of the readers takes that flag away. The flag `contested` stays for ever.
8. **Each new source is a record before it is cited.** For every paper of this order that `data/source/` does not have: its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, and all of it in the same commit (“Records by hand”: “A new source is three things in one commit”).
9. **The eight questions of a page on violence.** They come from the readers of `event/banda-1621`. Answer them for each page in the table `docs/work-orders/proof/N-50e-violence.md`: page, question, the sentence of the page that answers it with its source, or the sentence that names the gap, and last the second reader's word.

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
- “killed”, “burned” and “raped”, as the report states them, with the number of the report and what the state answered, dated.
- No name of a woman who was raped, no detail beyond the report's own sentence, and at the head of the page the help line that an open page of the state or of a hospital gives, if one can be read.
- “Chinese Indonesians”. The old official word stands once, under “The words that people use”, with the decision that withdrew it.
- “empty land” and “colonisation” are left to their users. “moved, settled, cleared”, with numbers by decade and who counted.
- No picture on a page of this order: no camp, no dead, no detained person, no soldier in action.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the report of the team and an official answer give opposite facts: both stand, and the page has no sentence of its own between them;
- the only own account of people who moved is a government's brochure;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 3 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/may-1998.md content/en/topic/the-laws-on-chinese-indonesians-1959-to-1967.md content/en/topic/the-transmigration-programme.md` | core 300 to 600 words; two accounts or more, each with a citation or with the one sentence of the gap; a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50e-five.md 5 content/en/event/may-1998.md content/en/topic/the-laws-on-chinese-indonesians-1959-to-1967.md content/en/topic/the-transmigration-programme.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: the article of three authors interviews a number of people: the page says how many, and does not write “Chinese Indonesians say”. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50e-violence.md 8 content/en/event/may-1998.md content/en/topic/the-laws-on-chinese-indonesians-1959-to-1967.md content/en/topic/the-transmigration-programme.md` | 0 open: eight rows for each page that goes in; no row says “not asked” |
| `for p in event/may-1998 topic/the-laws-on-chinese-indonesians-1959-to-1967 topic/the-transmigration-programme; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
