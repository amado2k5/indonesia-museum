# N-51 · Papua since 1962, the vote of 1969; East Timor, 1975 to 2002, the vote of 1999

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 4 pages and 1 card; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Two histories that states still tell differently have their pages: how the western half of New Guinea became part of Indonesia, and the years of Indonesian rule in East Timor. United Nations papers carry the core, and Papuans and East Timorese speak beside the states.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “Papua since 1962”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: B and A.
   - The agreed core is taken from: The New York Agreement of 1962; the Act of Free Choice of 1969 and resolution 2504 of the General Assembly; laws on special autonomy and on the new provinces; counts with who counted.
   - Perspectives, in this order: Findings of UN bodies; Academic consensus or debate; Official position of Indonesia; Official position of the Netherlands for the years to 1962; Papuan account.
   - The museum's own words: "the western half of New Guinea, today six provinces of Indonesia"; each name with its years (Netherlands New Guinea, West Irian, Irian Jaya, Papua); "an armed Papuan independence movement", not named.
   - Left to those who use them: "integration" and "annexation" as settled facts; "separatist"; "terrorist"; "liberation"; "West Papua" as the name of a state.

2. **The row “East Timor, 1975 to 2002”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A and B.
   - The agreed core is taken from: UN Security Council resolutions 384 and 389; the vote of 30 August 1999; the reports of the two commissions; counts with who counted.
   - Perspectives, in this order: Findings of Timor-Leste's commission and of the joint commission; Findings of UN bodies; Academic consensus; Official positions of Indonesia, Portugal and Timor-Leste; East Timorese account.
   - The museum's own words: "Indonesian forces entered East Timor in December 1975" (the Security Council's resolutions called on Indonesia to withdraw its forces); "the years of Indonesian rule, 1975 to 1999"; told to 2002 and no further; the party and the army that became Timor-Leste's are named.
   - Left to those who use them: "integration" and "occupation" as the museum's own words (each stands under the label of who uses it); "the twenty-seventh province" as a settled fact; "liberation"; the names of the militias of 1999.

- **Sources, by whose account they carry:** **United Nations** (read and cite, no copy; step 6 says what the pages tell without a paper): the agreement of 1962, `texts/wikisource/en/New_York_Agreement/`; the report on the vote of 1969, A/7723, and the other papers in `sources-raw/read-only/un/` (A/1393, E/CN.4/2000/44, S/1417, S/1999/944); resolution 2504 of the General Assembly and the resolutions 384, 389, 1338, 1410, 1599 and 1704 of the Security Council, `texts/wikisource/en/`; the list with their addresses, `modern/un/indonesia-un-read-and-cite.json`. **Indonesia:** the law of 2001, `modern/law/uu-21-2001-papua-autonomy.html`; the laws on the new provinces: asked; dated statements at the United Nations, by document. **The Netherlands to 1962 and the United States:** Foreign Relations of the United States 1961–63, vol. XXIII, 1964–68, vol. XXVI, and the volumes of 1969 to 1980. **Papuan:** `articles/open-access/papuan-women-land.pdf` on land today; an account of 1969 by Papuans: asked. **Scholars and East Timor:** `oapen-20.500.12657-57512`, `oapen-20.500.12657-25919` and `oapen-20.500.12657-33671`; Sakti 2023 on the families in West Timor, `articles/open-access/timorese-displaced-families.pdf`; the reports of the two commissions (Chega!, and the Commission of Truth and Friendship): asked, a link until then. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | A/RES/2504 (XXIV), A/7723 | `Finding of the UN General Assembly` | no |
  | Annex II of A/7723, the report of the government of Indonesia | `Official position of Indonesia`, dated 1969 | no |
  | `modern/frus/volumes/` | the core; words of Dutch and Indonesian ministers as the United States noted them | no; a position known only through another's note is given as such |
  | `articles/open-access/papuan-women-land.pdf` | `The Papuan community's own account` of the land today, on `topic/papua-since-1962` | yes for the women and film makers whom it quotes with their names; it says nothing on 1969, so it is no account of the vote |
  | `oapen-20.500.12657-57512`, Flowers in the Wall, 2018 | the academic label | yes for a chapter whose author the book itself calls East Timorese or Papuan |
  | `oapen-20.500.12657-25919`, `oapen-20.500.12657-33671` | the academic label | no |
  | `articles/open-access/timorese-displaced-families.pdf`, Sakti 2023 | the academic label; `The East Timorese community's own account` | yes for the old people from East Timor in West Timor whom it quotes; Victoria Sakti is named as the one to whom they spoke |
  | S/RES/384, S/RES/389, S/RES/1338, S/RES/1410 | `Finding of the UN Security Council` | no |
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `ingest/frames.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`. A page without a record gets it by “Records by hand”, in `ingest/selected/papua-and-east-timor.json` with the step `{ "name": "papua-and-east-timor", "run": "selected", "stage": "library", "list": "papua-and-east-timor" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-51-papua-and-east-timor` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. **Look first, and really, for each needed account that is not in hand** (the table “What is missing today”), before anything is written: first in `docs/work-orders/accounts-found.md`, where N-09b wrote what it found and where it looked in vain; then where it did not look, by “Where an open source is looked for” of this folder's README. Nobody is written to. A page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. **Only then does a page wait.**
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-vote-of-1969-in-papua`, “The vote of 1969 in Papua” (Q343049) | B, `modern` | `Finding of the UN General Assembly`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Papuan community's own account` | `area/papua` |
   | `topic/papua-since-1962`, “Papua since 1962” | B, `modern` | `Finding of the UN General Assembly`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`; `Official position of the Netherlands`, for the years to 1962; `The Papuan community's own account` | `area/papua` |
   | `event/east-timor-1975-to-1999`, “East Timor, 1975 to 1999” (Q2665403) | A, `modern` | `Finding of Timor-Leste's Commission for Reception, Truth and Reconciliation`; `Finding of the Commission of Truth and Friendship`; `Finding of the UN Security Council`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, `Official position of Portugal`, `Official position of Timor-Leste`; `The East Timorese community's own account` | `period/republic` |
   | `event/the-vote-of-30-august-1999`, “The vote of 30 August 1999 in East Timor” | B, `modern` | `Finding of the Commission of Truth and Friendship`; `Finding of the UN Security Council`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, `Official position of Portugal`; `The East Timorese community's own account` | `period/republic` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. `labels` has each label that has an account on the page, and the needed one whose account is a stated gap. A wished label without a source is not in it.
3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, and tie each to its page in `cards` of `site/data/pages.json`, by the full id of the record: `{"cards":{"event/<slug>":["<card>"]}}` (the file is on `main`; the readings stand in the order of the accounts of the page):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `was-the-vote-of-1969-free.json`, “Was the vote of 1969 free” | `Finding of the UN General Assembly` for the representative's report, `Academic consensus` or `Academic debate`, `Official position of Indonesia`, `The Papuan community's own account` | the vote, `topic/papua-since-1962` and `area/papua` |

4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-vote-of-1969-in-papua` | `start` 14 July 1969, `end` 2 August 1969 |
   | `topic/papua-since-1962` | `tie`: “Six provinces of Indonesia lie in the western half of New Guinea.” |
   | `event/east-timor-1975-to-1999` | `start` December 1975, `end` 1999, and `["occurred_at","place/timor"]` |
   | `event/the-vote-of-30-august-1999` | `start` 30 August 1999, and `["occurred_at","place/timor"]` |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `event/the-vote-of-1969-in-papua` | `event` | The vote held in the western half of New Guinea in July and August 1969 | `["integration", "annexation", "separatist", "terrorist", "liberation"]` |
   | `topic/papua-since-1962` | `history` | The western half of New Guinea, today six provinces of Indonesia, since 1962 | `["integration", "annexation", "separatist", "terrorist", "liberation"]` |
   | `event/east-timor-1975-to-1999` | `event` | The years of Indonesian rule, 1975 to 1999 | `["integration", "occupation", "the twenty-seventh province", "liberation"]` |
   | `event/the-vote-of-30-august-1999` | `event` | The vote on the future of East Timor | `["integration", "occupation", "the twenty-seventh province", "liberation"]` |

5. **Each account and its document.** This is the paper that the account is written from; no other wording of an official position is used. The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come”, “none known” and “not proved” are not in hand. **When this table and `accounts-found.md` both have a paper for one account,** the open one that speaks most directly on the subject comes first, and both may be cited. An academic account never rests on a book in copyright alone. The writer opens the paper after its host's robots file and reads it; a title, a number or a year that stands here for an asked paper is a help for the search, and the paper itself decides. A page of a paper that was opened is found by the writer. A paper that proves empty counts as missing. **Needed** are the academic view, the state whose act or claim the page tells, and each people that suffered it; every other label is **wished**, and never makes a page wait.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `event/the-vote-of-1969-in-papua` | `Finding of the UN General Assembly` | wished | A/RES/2504 (XXIV), 19 November 1969, `texts/wikisource/en/`; for the core A/7723, the report of the representative of the Secretary-General, 6 November 1969, `sources-raw/read-only/un/A-7723.pdf` | harvest |
   | `event/the-vote-of-1969-in-papua` | `Academic consensus` or `Academic debate` | needed | Hatib Abdul Kadir 2022, `articles/open-access/papuan-women-land.pdf`, its passage on the Act of Free Choice, and “Flowers in the Wall”, 2018, `oapen-20.500.12657-57512`, its page on the 1,022 electors: `Academic debate`. Also, when it can be read: John Saltford, “The United Nations and the Indonesian Takeover of West Papua”, 2003 | harvest; the book by its number: opened on 27 December 2026 at archive.org |
   | `event/the-vote-of-1969-in-papua` | `Official position of Indonesia` | needed | “Report of the Indonesian Government to the Secretary-General” on the vote, Annex II of A/7723, 6 November 1969, `sources-raw/read-only/un/A-7723.pdf` | harvest |
   | `event/the-vote-of-1969-in-papua` | `The Papuan community's own account` | needed | none known: the gap sentence. Looked for: a published text of Papuans on the vote | none known; until one is read, the gap sentence |
   | `topic/papua-since-1962` | `Finding of the UN General Assembly` | wished | A/RES/2504 (XXIV), 19 November 1969, `texts/wikisource/en/` | harvest |
   | `topic/papua-since-1962` | `Academic consensus` or `Academic debate` | needed | “Flowers in the Wall”, 2018, `oapen-20.500.12657-57512`, its chapters on Papua | opened on 27 December 2026 at archive.org |
   | `topic/papua-since-1962` | `Official position of Indonesia` | needed | Law 21 of 2001, `modern/law/uu-21-2001-papua-autonomy.html`; Law 2 of 2021 and the laws of 2022 on the new provinces were asked | harvest |
   | `topic/papua-since-1962` | `Official position of the Netherlands` | wished | the agreement of 15 August 1962, which the Netherlands signed, `texts/wikisource/en/New_York_Agreement/`; the notes of Dutch ministers in Foreign Relations of the United States 1961–63, vol. XXIII, are the notes of another | harvest |
   | `topic/papua-since-1962` | `The Papuan community's own account` | needed | the women and the film makers of Papuan Voices whom Hatib Abdul Kadir quotes, 2022, `articles/open-access/papuan-women-land.pdf`, on the land today | harvest |
   | `event/east-timor-1975-to-1999` | `Finding of Timor-Leste's Commission for Reception, Truth and Reconciliation` | wished | “Chega!”, its final report, 2005 | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/east-timor-1975-to-1999` | `Finding of the Commission of Truth and Friendship` | wished | “Per Memoriam ad Spem”, its final report, 2008 | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/east-timor-1975-to-1999` | `Finding of the UN Security Council` | wished | S/RES/384, 22 December 1975; S/RES/389, 22 April 1976, `texts/wikisource/en/` | harvest |
   | `event/east-timor-1975-to-1999` | `Academic consensus` or `Academic debate` | needed | “Three Centuries of Conflict in East Timor”, 2015, `oapen-20.500.12657-25919`; “Flowers in the Wall”, 2018, `oapen-20.500.12657-57512` | opened on 27 December 2026 at archive.org |
   | `event/east-timor-1975-to-1999` | `Official position of Indonesia` | needed | the law of 1976 that made East Timor a province, Law 7 of 1976, and Decision V of 1999 of the People's Consultative Assembly | has to come; until one is read, the gap sentence |
   | `event/east-timor-1975-to-1999` | `Official position of Portugal` | wished | none known. Looked for: a dated statement of Portugal on East Timor, on a host that lets us in | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `event/east-timor-1975-to-1999` | `Official position of Timor-Leste` | wished | the preamble of its constitution, 2002 | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/east-timor-1975-to-1999` | `The East Timorese community's own account` | needed | the old people whom Victoria Sakti quotes, 2023, `articles/open-access/timorese-displaced-families.pdf`; an East Timorese author of `oapen-20.500.12657-57512` | harvest; the book by its number: opened on 27 December 2026 at archive.org |
   | `event/the-vote-of-30-august-1999` | `Finding of the Commission of Truth and Friendship` | wished | “Per Memoriam ad Spem”, its final report, 2008 | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/the-vote-of-30-august-1999` | `Finding of the UN Security Council` | wished | S/RES/1338, 31 January 2001; for the core S/1999/944, the result of 3 September 1999; all in the harvest (“Papers of the United Nations”) | harvest |
   | `event/the-vote-of-30-august-1999` | `Academic consensus` or `Academic debate` | needed | “Out of the Ashes”, 2003, `oapen-20.500.12657-33671` | opened on 27 December 2026 at archive.org |
   | `event/the-vote-of-30-august-1999` | `Official position of Indonesia` | needed | Decision V of 1999 of the People's Consultative Assembly, on the vote | has to come; until one is read, the gap sentence |
   | `event/the-vote-of-30-august-1999` | `Official position of Portugal` | wished | the agreements of 5 May 1999, which Portugal signed | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/the-vote-of-30-august-1999` | `The East Timorese community's own account` | needed | the old people whom Victoria Sakti quotes, 2023, `articles/open-access/timorese-displaced-families.pdf`; an East Timorese author of `oapen-20.500.12657-57512` | harvest; the book by its number: opened on 27 December 2026 at archive.org |

   **What is missing today:**

   | Page | Needed, and not in hand | Wished, and not in hand | So |
   |---|---|---|---|
   | `event/the-vote-of-1969-in-papua` | `The Papuan community's own account` | none | goes on, with one stated gap |
   | `topic/papua-since-1962` | none | none | goes on |
   | `event/east-timor-1975-to-1999` | `Official position of Indonesia` | `Finding of Timor-Leste's Commission for Reception, Truth and Reconciliation`; `Finding of the Commission of Truth and Friendship`; `Official position of Portugal`; `Official position of Timor-Leste` | goes on, with one stated gap |
   | `event/the-vote-of-30-august-1999` | `Official position of Indonesia` | `Finding of the Commission of Truth and Friendship`; `Official position of Portugal` | goes on, with one stated gap |

   This is a warning and no decision, counted by `python3 -I docs/work-orders/proof.py sources`: N-09b and the search of step 1 may fill a gap, and whatever has come changes the last column. Count again after it.
6. **Gaps and waiting,** by “A framed page”, step 4. **One needed account is missing:** it stands under its label with one sentence that begins exactly “The museum has found no published text of”, and the readers answer `gap-stated`. **A wished account is missing:** its label is not in the frame, and the closing part says in one sentence whose account the museum has not read; that is no gap. **Two needed accounts are missing, or fewer than two accounts have a source:** the page waits. Then nothing of it is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`, no card. Its record keeps `below-floor` and `contested`. One row in `docs/work-orders/QUESTIONS.md` has the id with its class, for example `event/the-vote-of-1969-in-papua`, and names the document that is wanted. The other pages of this order are merged without it.
7. **The record under the frame.** A record that you write by hand carries `"x":{"frame":"<slug of the frame>"}` in its row. A record that N-04 imported gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import (“Run an import”). Only a page that goes in gets either. While it waits for its readers it has the flag `below-floor` as well; the line of the readers takes that flag away. The flag `contested` stays for ever.
8. **Each new source is a record before it is cited.** For every paper of this order that `data/source/` does not have: its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, and all of it in the same commit (“Records by hand”: “A new source is three things in one commit”).
9. **The eight questions of a page on violence.** They come from the readers of `event/banda-1621`. Answer them for each page in the table `docs/work-orders/proof/N-51-violence.md`: page, question, the sentence of the page that answers it with its source, or the sentence that names the gap, and last the second reader's word.

   1. Who gave the order, by name and office, and with which paper?
   2. What was done, torture and rape included, in plain words?
   3. Who counted each number, when, and for whom?
   4. How many were left, or came back?
   5. What came after: trials, sentences, land, law, memory?
   6. Where do the survivors or their descendants live, and what do they say in their own published words?
   7. Does the word “genocide” stand only in the mouth of the one who uses it, or not at all?
   8. Is each official position dated, and is a gap named where the museum has read none?
10. **The papers of the United Nations.** “Papers of the United Nations” of this folder's README binds: nobody opens `un.org`, `documents.un.org` or `undocs.org` by a machine, and **no page of this order waits for a paper.** What the pages tell with what is held, and without what is not:

   | Paper | On 27 December 2026 | What the page tells without it |
   |---|---|---|
   | The agreement of 15 August 1962; A/7723; A/RES/2504 (XXIV) | held | the core of both pages on Papua rests on them |
   | A statement of Papuans on 1969 in a paper of the United Nations | asked, no number known | the account of Papuans stands on a publication of their own; with none it is a gap, in one sentence that begins “The museum has found no published text of Papuans on the vote of 1969” |
   | S/RES/384, S/RES/389 | held | the core of the page on East Timor rests on them |
   | S/1999/944; E/CN.4/2000/44; S/RES/1338, 1410, 1599, 1704 | held | the vote, its result and the years to 2002, as far as these papers say them |
   | The agreements of 5 May 1999 between Indonesia, Portugal and the United Nations | asked; a link | the core says that the vote was held under agreements of 5 May 1999, if S/1999/944 or a book of the harvest says it; the articles are not quoted, and the gap is named |
   | S/RES/1236, 1246, 1257, 1262, 1264, 1272, 1319, 1392 | asked; links | one sentence at most, from S/RES/1338 or S/RES/1410, which are held; what the eight say is not told, and the gap names them by number |
   | Chega! and the report of the Commission of Truth and Friendship | asked; links; no papers of the United Nations | both labels are wished: they are not in the frame until the report is read, and the closing part names them |

   A finding of the United Nations may stand on a page through another open source that prints it, for example a volume of the Foreign Relations of the United States or a book of the harvest. The sentence then names both: “The report A/7723, as <the source> prints it, …”.
11. Ask `ground-work` once for the documents that are missing, with the table of this order. No page that can go on waits for the answer.
12. Two fresh readers for each page and each card, one after the other, with the names that “A framed page”, step 10, gives. Repair, read again, and write the lines into `content/reviews/pages.json`. Then import, build and `addresses:lock`, and `private:check --on <today>`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- Write the vote of 1969 first: it is the example page of kind B (section 7 of the frames). Its core gives the articles of the agreement on the vote word for word, the number selected and who selected them, the days, the result, the reservations of the representative as the report states them, and what the General Assembly did.
- The sentences 4 and 5 of section 4 of the frames are written as they stand there, with the numbers from documents that were read. “Took note”, not “approved” or “accepted”.
- Indonesia's own report on the vote is Annex II of A/7723, “Report of the Indonesian Government to the Secretary-General”: it is the document of `Official position of Indonesia`. The scan's text layer has faults: read the picture of the page before you quote.
- **The armed Papuan independence movement is described and not named** (the founder, 26 December 2026), in all languages, in no abbreviation, also not in a source's title.
- “integration”, “annexation”, “occupation” and “liberation” stand under the label of who uses them. “the western half of New Guinea, today six provinces of Indonesia”; each old name with its years.
- “the years of Indonesian rule, 1975 to 1999”; the page ends in 2002. The names of the militias of 1999 stand nowhere; the party and the army that became Timor-Leste's are named.
- `Finding of <body>` is a finding, not a speech of a delegate. A report of the Secretary-General is named as such.
- East Timor's places are no part of an island group of this museum.
- No map on these pages with a line on the sea or on the land border.
- No picture on a page of this order: no camp, no dead, no detained person, no soldier in action.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a number of the displaced in Papua comes only from a party to the conflict;
- Indonesia's position is known only through another's report of it;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 4 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/the-vote-of-1969-in-papua.md content/en/topic/papua-since-1962.md content/en/event/east-timor-1975-to-1999.md content/en/event/the-vote-of-30-august-1999.md` | core 400 to 600 words; two accounts or more, each with a citation or with the one sentence of the gap; a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-51-five.md 5 content/en/event/the-vote-of-1969-in-papua.md content/en/topic/papua-since-1962.md content/en/event/east-timor-1975-to-1999.md content/en/event/the-vote-of-30-august-1999.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: the representative's report is told with its reservations and with its conclusion. Test 3: Portugal, Australia and the United States stand on the page on East Timor or in its list of gaps. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-51-violence.md 8 content/en/event/the-vote-of-1969-in-papua.md content/en/topic/papua-since-1962.md content/en/event/east-timor-1975-to-1999.md content/en/event/the-vote-of-30-august-1999.md` | 0 open: eight rows for each page that goes in; no row says “not asked” |
| `for p in event/the-vote-of-1969-in-papua topic/papua-since-1962 event/east-timor-1975-to-1999 event/the-vote-of-30-august-1999; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count. The six numbers of the sentences 4 and 5 with their documents.
