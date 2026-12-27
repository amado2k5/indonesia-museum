# N-50f · Maluku, Poso, Sambas and Sampit, Tanjung Priok

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 5 pages; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Five times of violence between neighbours, or between the state and people of a harbour quarter, can be read without blame on a people or a faith. Whoever fled from either side finds what their side has published, at the same size.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “Maluku and Poso, 1999 to 2002; Sambas and Sampit; Tanjung Priok in 1984”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The Malino agreements; reports of the National Commission on Human Rights; counts with who counted.
   - Perspectives, in this order: Findings of the commission; Academic consensus; Official position of Indonesia; Christian and Muslim accounts, or Dayak, Malay and Madurese accounts.
   - The museum's own words: killed, burned, fled, returned; "armed groups from outside the islands", not named.
   - Left to those who use them: "holy war"; "crusade"; "cleansing".

- **Sources, by whose account they carry:** **Core:** the two agreements of Malino of December 2001 and February 2002, and the reports of the National Commission on Human Rights: not in the harvest, asked. **Scholars:** the community police of Ambon, `articles/open-access/ambon-community-policing.pdf`; chapter 14 of `oapen-20.500.12657-57512` on Poso; the page of `oapen-20.500.12657-26105` on Tanjung Priok; an open study of Sambas and Sampit: not known. **Accounts:** Christian and Muslim people of Maluku and Poso; Dayak, Malay and Madurese people of Kalimantan: none is known. On 27 December 2026 every one of the five pages would wait (“Gaps and waiting” below). To hand back five rows in `docs/work-orders/QUESTIONS.md` and no page is a right result. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | `articles/open-access/ambon-community-policing.pdf`, 2026 | the academic label on Maluku | no: written at a college of the police |
  | whatever the ground work brings | by its author | yes only if its author or its named speaker belongs to the community and speaks for it |
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`. A page without a record gets it by “Records by hand”, in `ingest/selected/maluku-poso-kalimantan-tanjung-priok.json` with the step `{ "name": "maluku-poso-kalimantan-tanjung-priok", "run": "selected", "stage": "library", "list": "maluku-poso-kalimantan-tanjung-priok" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-50f-maluku-poso-kalimantan-tanjung-priok` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. **Look first, and really, for each needed account that is not in hand** (the table “What is missing today”), before anything is written: first in `docs/work-orders/accounts-found.md`, where N-09b wrote what it found and where it looked in vain; then where it did not look, by “Where an open source is looked for” of this folder's README. Nobody is written to. A page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. **Only then does a page wait.**
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/maluku-1999-to-2002`, “Maluku, 1999 to 2002” (Q6744954) | A, `modern` | `Finding of the National Commission on Human Rights`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Moluccan community's own account`, with a Christian and a Muslim voice inside it | `area/maluku` |
   | `event/poso-1998-to-2001`, “Poso, 1998 to 2001” (Q4198279) | A, `modern` | `Finding of the National Commission on Human Rights`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated. A Christian and a Muslim voice stand in the core: the people of Poso have no label | `area/sulawesi` |
   | `event/sambas-in-1999`, “Sambas, 1999” (Q16556620) | A, `modern` | `Finding of the National Commission on Human Rights`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Dayak community's own account`, `The Malay community's own account`, `The Madurese community's own account` | `area/kalimantan` |
   | `event/sampit-in-2001`, “Sampit, 2001” (Q4208419) | A, `modern` | `Finding of the National Commission on Human Rights`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Dayak community's own account`, `The Madurese community's own account` | `area/kalimantan` |
   | `event/tanjung-priok-in-1984`, “Tanjung Priok, 12 September 1984” (Q7683431) | A, `modern` | `Finding of the National Commission on Human Rights`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated | `area/java-and-madura` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. `labels` has each label that has an account on the page, and the needed one whose account is a stated gap. A wished label without a source is not in it.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/maluku-1999-to-2002` | `start` 1999, `end` 2002 |
   | `event/poso-1998-to-2001` | `start` and `end` as the source gives them, and `["occurred_at","place/poso"]` |
   | `event/sambas-in-1999` | `start` 1999, and `["in_area","area/kalimantan"]` |
   | `event/sampit-in-2001` | `start` 2001, and `["occurred_at","place/sampit"]` |
   | `event/tanjung-priok-in-1984` | `start` 12 September 1984 |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `event/maluku-1999-to-2002` | `event` | The conflict in Maluku | `["holy war", "crusade", "cleansing"]` |
   | `event/poso-1998-to-2001` | `event` | The conflict in Poso, Central Sulawesi | `["holy war", "crusade", "cleansing"]` |
   | `event/sambas-in-1999` | `event` | The violence in Sambas, West Kalimantan | `["holy war", "crusade", "cleansing"]` |
   | `event/sampit-in-2001` | `event` | The violence in Sampit, Central Kalimantan | `["holy war", "crusade", "cleansing"]` |
   | `event/tanjung-priok-in-1984` | `event` | The shooting in the harbour quarter of Jakarta on 12 September 1984 | `["holy war", "crusade", "cleansing"]` |

5. **Each account and its document.** This is the paper that the account is written from; no other wording of an official position is used. The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come”, “none known” and “not proved” are not in hand. **When this table and `accounts-found.md` both have a paper for one account,** the open one that speaks most directly on the subject comes first, and both may be cited. An academic account never rests on a book in copyright alone. The writer opens the paper after its host's robots file and reads it; a title, a number or a year that stands here for an asked paper is a help for the search, and the paper itself decides. A page of a paper that was opened is found by the writer. A paper that proves empty counts as missing. **Needed** are the academic view, the state whose act or claim the page tells, and each people that suffered it; every other label is **wished**, and never makes a page wait.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `event/maluku-1999-to-2002` | `Finding of the National Commission on Human Rights` | wished | its report on Maluku | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/maluku-1999-to-2002` | `Academic consensus` or `Academic debate` | needed | the study of the community police of Ambon, 2026, `articles/open-access/ambon-community-policing.pdf`, on what came after | harvest |
   | `event/maluku-1999-to-2002` | `Official position of Indonesia` | needed | none known: the gap sentence. Looked for: the agreement of Malino on Maluku, 12 February 2002, is core and no statement of position; a dated statement of the government on Maluku | none known; until one is read, the gap sentence |
   | `event/maluku-1999-to-2002` | `The Moluccan community's own account` | needed | none known: the gap sentence. Looked for: one Christian and one Muslim publication from Maluku | none known; until one is read, the gap sentence |
   | `event/poso-1998-to-2001` | `Finding of the National Commission on Human Rights` | wished | its report on Poso | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/poso-1998-to-2001` | `Academic consensus` or `Academic debate` | needed | “Flowers in the Wall”, 2018, `oapen-20.500.12657-57512`, its chapter 14, “All about the Poor: An alternative Explanation of the Violence in Poso”: one scholar, so `Academic debate` | opened on 27 December 2026 at archive.org |
   | `event/poso-1998-to-2001` | `Official position of Indonesia` | needed | none known: the gap sentence. Looked for: a dated statement of the government on Poso; the agreement of Malino, 20 December 2001, is core | none known; until one is read, the gap sentence |
   | `event/sambas-in-1999` | `Finding of the National Commission on Human Rights` | wished | its report on Sambas | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/sambas-in-1999` | `Academic consensus` or `Academic debate` | needed | an open study: none known yet; also, when it can be read, Jamie Davidson, “From Rebellion to Riots: Collective Violence on Indonesian Borneo”, 2008 | has to come; until one is read, the gap sentence |
   | `event/sambas-in-1999` | `Official position of Indonesia` | needed | none known: the gap sentence. Looked for: a dated statement of the government on Sambas | none known; until one is read, the gap sentence |
   | `event/sambas-in-1999` | `The Dayak community's own account` | wished; needed when the page names them as victims | none known. Looked for: a publication of Dayak authors on Sambas | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `event/sambas-in-1999` | `The Malay community's own account` | wished; needed when the page names them as victims | none known. Looked for: a publication of Malay authors of Sambas on 1999 | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `event/sambas-in-1999` | `The Madurese community's own account` | needed | none known: the gap sentence. Looked for: a publication of Madurese authors on Sambas | none known; until one is read, the gap sentence |
   | `event/sampit-in-2001` | `Finding of the National Commission on Human Rights` | wished | its report on Sampit | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/sampit-in-2001` | `Academic consensus` or `Academic debate` | needed | an open study: none known yet; also, when it can be read, Jamie Davidson, “From Rebellion to Riots: Collective Violence on Indonesian Borneo”, 2008 | has to come; until one is read, the gap sentence |
   | `event/sampit-in-2001` | `Official position of Indonesia` | needed | none known: the gap sentence. Looked for: a dated statement of the government on Sampit | none known; until one is read, the gap sentence |
   | `event/sampit-in-2001` | `The Dayak community's own account` | wished; needed when the page names them as victims | none known. Looked for: a publication of Dayak authors on Sampit | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `event/sampit-in-2001` | `The Madurese community's own account` | needed | none known: the gap sentence. Looked for: a publication of Madurese authors on Sampit | none known; until one is read, the gap sentence |
   | `event/tanjung-priok-in-1984` | `Finding of the National Commission on Human Rights` | wished | the report of its inquiry into Tanjung Priok, 2000 | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/tanjung-priok-in-1984` | `Academic consensus` or `Academic debate` | needed | “Islamisation and Its Opponents in Java”, 2012, `oapen-20.500.12657-26105`, its page on September 1984 | opened on 27 December 2026 at archive.org |
   | `event/tanjung-priok-in-1984` | `Official position of Indonesia` | needed | none known: the gap sentence. Looked for: a dated statement of the government on Tanjung Priok | none known; until one is read, the gap sentence |

   **What is missing today:**

   | Page | Needed, and not in hand | Wished, and not in hand | So |
   |---|---|---|---|
   | `event/maluku-1999-to-2002` | `Official position of Indonesia`; `The Moluccan community's own account` | `Finding of the National Commission on Human Rights` | would wait today: 2 needed accounts not in hand, 1 account in hand |
   | `event/poso-1998-to-2001` | `Official position of Indonesia` | `Finding of the National Commission on Human Rights` | would wait today: 1 needed account not in hand, 1 account in hand |
   | `event/sambas-in-1999` | `Academic consensus` or `Academic debate`; `Official position of Indonesia`; `The Madurese community's own account` | `Finding of the National Commission on Human Rights`; `The Dayak community's own account`; `The Malay community's own account` | would wait today: 3 needed accounts not in hand, 0 accounts in hand |
   | `event/sampit-in-2001` | `Academic consensus` or `Academic debate`; `Official position of Indonesia`; `The Madurese community's own account` | `Finding of the National Commission on Human Rights`; `The Dayak community's own account` | would wait today: 3 needed accounts not in hand, 0 accounts in hand |
   | `event/tanjung-priok-in-1984` | `Official position of Indonesia` | `Finding of the National Commission on Human Rights` | would wait today: 1 needed account not in hand, 1 account in hand |

   This is a warning and no decision, counted by `python3 -I docs/work-orders/proof.py sources`: N-09b and the search of step 1 may fill a gap, and whatever has come changes the last column. Count again after it.
6. **Gaps and waiting,** by “A framed page”, step 4. **One needed account is missing:** it stands under its label with one sentence that begins exactly “The museum has found no published text of”, and the readers answer `gap-stated`. **A wished account is missing:** its label is not in the frame, and the closing part says in one sentence whose account the museum has not read; that is no gap. **Two needed accounts are missing, or fewer than two accounts have a source:** the page waits. Then nothing of it is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`, no card. Its record keeps `below-floor` and `contested`. One row in `docs/work-orders/QUESTIONS.md` has the id with its class, for example `event/maluku-1999-to-2002`, and names the document that is wanted. The other pages of this order are merged without it.
7. **The record under the frame.** A record that you write by hand carries `"x":{"frame":"<slug of the frame>"}` in its row. A record that N-04 imported gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import (“Run an import”). Only a page that goes in gets either. While it waits for its readers it has the flag `below-floor` as well; the line of the readers takes that flag away. The flag `contested` stays for ever.
8. **Each new source is a record before it is cited.** For every paper of this order that `data/source/` does not have: its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, and all of it in the same commit (“Records by hand”: “A new source is three things in one commit”).
9. **The eight questions of a page on violence.** They come from the readers of `event/banda-1621`. Answer them for each page in the table `docs/work-orders/proof/N-50f-violence.md`: page, question, the sentence of the page that answers it with its source, or the sentence that names the gap, and last the second reader's word.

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
- “killed, burned, fled, returned”; “armed groups from outside the islands”, never named, and not said that a name is left out.
- No page says which side began. If the sources differ on the first day, each stands with its source.
- A people or a faith did not kill: people did. “Christian villagers”, “armed men”, as the source has it.
- The way a body was treated is not told.
- The years in the titles are those of the row; if a source gives others for Poso, the title follows the source.
- **Whose account is needed** at Sambas and at Sampit: the Madurese one, because the page names Madurese people as victims. The Dayak one, and at Sambas the Malay one, are wished; each becomes needed when the page names that people as victims too, by its sources. Write the core first, then answer this for each people in the pull request.
- **`The Malay community's own account`** comes from the row of the frames, which asks for “Dayak, Malay and Madurese accounts”. When a text of Malays of Sambas is read, the label is added to `labels` of `schema/perspectives.json`; until then it stands in no file.
- No picture on a page of this order: no camp, no dead, no detained person, no soldier in action.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source of an own account calls the other side by an insult or calls for war: it is not used;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 5 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/maluku-1999-to-2002.md content/en/event/poso-1998-to-2001.md content/en/event/sambas-in-1999.md content/en/event/sampit-in-2001.md content/en/event/tanjung-priok-in-1984.md` | core 300 to 600 words; two accounts or more, each with a citation or with the one sentence of the gap; a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50f-five.md 5 content/en/event/maluku-1999-to-2002.md content/en/event/poso-1998-to-2001.md content/en/event/sambas-in-1999.md content/en/event/sampit-in-2001.md content/en/event/tanjung-priok-in-1984.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: in Sambas the Malays are a party: they stand in the core, and in the closing part when their account was not read. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50f-violence.md 8 content/en/event/maluku-1999-to-2002.md content/en/event/poso-1998-to-2001.md content/en/event/sambas-in-1999.md content/en/event/sampit-in-2001.md content/en/event/tanjung-priok-in-1984.md` | 0 open: eight rows for each page that goes in; no row says “not asked” |
| `for p in event/maluku-1999-to-2002 event/poso-1998-to-2001 event/sambas-in-1999 event/sampit-in-2001 event/tanjung-priok-in-1984; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count. If no page could be published: the request, and what came of it.
