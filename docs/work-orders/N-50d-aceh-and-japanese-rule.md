# N-50d · Aceh, 1873 to 2005; Japanese rule, 1942 to 1945

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 3 pages; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The Aceh War, the later conflict in Aceh and the years of Japanese rule have their pages. Each says who ordered, who counted, and what the people who lived through it published.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “Aceh, 1873 to 2005”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Dutch and Indonesian official records; the agreement signed at Helsinki in August 2005; counts with who counted.
   - Perspectives, in this order: Findings of the National Commission on Human Rights; Academic consensus; Official positions of Indonesia and the Netherlands; Acehnese account.
   - The museum's own words: "the Aceh War" for 1873 to the 1910s; "the conflict in Aceh, 1976 to 2005"; the Free Aceh Movement is named, because the state signed the agreement of 2005 with it and it became a legal party.
   - Left to those who use them: "separatist"; "rebel"; "holy war" in the museum's voice; "pacification".

2. **The row “The Japanese occupation, 1942 to 1945”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Japanese, Dutch and Indonesian records; counts of forced labourers and of the camps, with who counted.
   - Perspectives, in this order: Academic consensus; Official positions of Indonesia, Japan and the Netherlands; accounts of the forced labourers, of the women forced into military brothels, and of the internees.
   - The museum's own words: "forced labourers (romusha)"; "women forced into military brothels".
   - Left to those who use them: "comfort women" outside quotation; "liberation from the Dutch" as the museum's voice.

- **Sources, by whose account they carry:** **The Aceh War:** `DLP-DLP-114-De_Atjeh_oorlog`; Veth, `atchinenzijnebe00vethgoog`; Snouck Hurgronje, `achehnese00wilkgoog`: he advised the army; the Colonial Report of 1900 and 1909 for the counts; the frames' own caution: these are the papers of one side. **The conflict of 1976 to 2005:** the law of 2006, `modern/law/uu-11-2006-aceh-government.html`; the agreement of Helsinki, `texts/wikisource/id/` (`Nota_Kesepahaman…`, official text); `oapen-20.500.12657-46711` (Scraps of Hope); the findings of the National Commission on Human Rights: not in the harvest, asked. **Acehnese:** the family manuscript, `articles/open-access/aceh-pocut-manuscript.pdf`; the study of women activists by Hamdina Wahyuni, `articles/open-access/aceh-women-helsinki.pdf`; what people in Aceh say in `oapen-20.500.12657-46711`, with name and page. **Japanese rule:** the Japanese staff history, `oapen-20.500.12657-32880`; the naval handbook, `in.ernet.dli.2015.70084` and `in.ernet.dli.2015.70085`; `oapen-20.500.12657-61370` where it goes back to 1942; the statement of Chief Cabinet Secretary Kono of 1993 as the Asian Women's Fund prints it; what Karso Suwito told the Jakarta Post in 2007; the statement of Jan Ruff-O'Herne of 2007: all three opened, none in the harvest. The statement of 1995 was asked; `www.mofa.go.jp` refuses even its robots file and is a link. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | `articles/open-access/aceh-pocut-manuscript.pdf` | `The Acehnese community's own account` of the Aceh War | yes: poems of Pocut di Beutong from the years of the war, as Munawiah Abdullah and others print them |
  | `oapen-20.500.12657-46711`, 2020 | the academic label; `The Acehnese community's own account` of the later conflict | yes for people of Aceh whom it quotes with a name; no for the text of the scholar |
  | `texts/wikisource/id/`, the agreement of Helsinki, 2005; `modern/law/uu-11-2006-aceh-government.html` | the core; `Official position of Indonesia`, dated 2005 and 2006 | no |
  | `DLP-DLP-114-De_Atjeh_oorlog`; `atchinenzijnebe00vethgoog`; `achehnese00wilkgoog` | the core, as papers of one side | no: an officer, a professor in the Netherlands, an adviser of the army |
  | `oapen-20.500.12657-32880`; `in.ernet.dli.2015.70084`, `in.ernet.dli.2015.70085` | the core of 1942 | no: a history by the Japanese staff; a handbook of the British navy |
  | `oapen-20.500.12657-61370` | the academic label on 1942 to 1945, where it goes back to them | yes for a person of the three groups whom it prints under a name |
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`. A page without a record gets it by “Records by hand”, in `ingest/selected/aceh-and-japanese-rule.json` with the step `{ "name": "aceh-and-japanese-rule", "run": "selected", "stage": "library", "list": "aceh-and-japanese-rule" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-50d-aceh-and-japanese-rule` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. **Look first, and really, for each needed account that is not in hand** (the table “What is missing today”), before anything is written: first in `docs/work-orders/accounts-found.md`, where N-09b wrote what it found and where it looked in vain; then where it did not look, by “Where an open source is looked for” of this folder's README. Nobody is written to. A page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. **Only then does a page wait.**
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-aceh-war`, “The Aceh War” (Q277450) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Acehnese community's own account` | `area/sumatra` |
   | `event/the-conflict-in-aceh-1976-to-2005`, “The conflict in Aceh, 1976 to 2005” (Q2670013) | A, `modern` | `Finding of the National Commission on Human Rights`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Acehnese community's own account` | `area/sumatra` |
   | `event/japanese-rule-1942-to-1945`, “Japanese rule, 1942 to 1945” (Q702310) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of Indonesia`, `Official position of Japan`, `Official position of the Netherlands`, each dated; `The forced labourers' own account`; `The internees' own account`; `The own account of women forced into military brothels` | `period/japanese-rule-and-the-war-of-independence` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. `labels` has each label that has an account on the page, and the needed one whose account is a stated gap. A wished label without a source is not in it.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-aceh-war` | `start` 1873, and `["in_area","area/sumatra"]`; the last year as the row has it: “the 1910s”, with the source |
   | `event/the-conflict-in-aceh-1976-to-2005` | `start` 1976, `end` 2005 |
   | `event/japanese-rule-1942-to-1945` | `start` 1942, `end` 1945 |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `event/the-aceh-war` | `war` | The war of the Netherlands on Aceh, from 1873 to the 1910s | `["separatist", "rebel", "holy war", "pacification"]` |
   | `event/the-conflict-in-aceh-1976-to-2005` | `event` | The conflict between the state and the Free Aceh Movement | `["separatist", "rebel", "holy war", "pacification"]` |
   | `event/japanese-rule-1942-to-1945` | `event` | The years in which Japan ruled the islands | `["comfort women", "romusha", "occupation", "liberation from the Dutch"]` |

5. **Each account and its document.** This is the paper that the account is written from; no other wording of an official position is used. The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come”, “none known” and “not proved” are not in hand. **When this table and `accounts-found.md` both have a paper for one account,** the open one that speaks most directly on the subject comes first, and both may be cited. An academic account never rests on a book in copyright alone. The writer opens the paper after its host's robots file and reads it; a title, a number or a year that stands here for an asked paper is a help for the search, and the paper itself decides. A page of a paper that was opened is found by the writer. A paper that proves empty counts as missing. **Needed** are the academic view, the state whose act or claim the page tells, and each people that suffered it; every other label is **wished**, and never makes a page wait.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `event/the-aceh-war` | `Academic consensus` or `Academic debate` | needed | David Kloos, “Dis/connection: Violence, Religion, and Geographic Imaginings in Aceh and Colonial Indonesia, 1890s–1920s”, Itinerario, December 2021, pages 389 to 412, CC BY 4.0, `https://doi.org/10.1017/S0165115321000255`. Also, when it can be read: Anthony Reid, “The Contest for North Sumatra”, 1969 | opened on 27 December 2026 |
   | `event/the-aceh-war` | `Official position of the Netherlands` | needed | none known: the gap sentence. Looked for: a dated statement of the Dutch government that names this war | none known; until one is read, the gap sentence |
   | `event/the-aceh-war` | `The Acehnese community's own account` | needed | the poems of Pocut di Beutong, in Munawiah Abdullah and others 2023, `articles/open-access/aceh-pocut-manuscript.pdf` | harvest |
   | `event/the-conflict-in-aceh-1976-to-2005` | `Finding of the National Commission on Human Rights` | wished | its findings on Aceh: Simpang KKA (1999), Jambo Keupok (2003), Rumah Geudong (1989 to 1998) | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/the-conflict-in-aceh-1976-to-2005` | `Academic consensus` or `Academic debate` | needed | “Scraps of Hope in Banda Aceh”, 2020, `oapen-20.500.12657-46711` | opened on 27 December 2026 at archive.org |
   | `event/the-conflict-in-aceh-1976-to-2005` | `Official position of Indonesia` | needed | the memorandum of Helsinki, 15 August 2005, which the government signed, `texts/wikisource/id/`; Law 11 of 2006, `modern/law/uu-11-2006-aceh-government.html` | harvest |
   | `event/the-conflict-in-aceh-1976-to-2005` | `The Acehnese community's own account` | needed | the people of Aceh whom `oapen-20.500.12657-46711` quotes; Hamdina Wahyuni of Ar-Raniry University, Banda Aceh, 2024, `articles/open-access/aceh-women-helsinki.pdf`, yes only where the article shows that its speakers are Acehnese | harvest; the book by its number: opened on 27 December 2026 at archive.org |
   | `event/japanese-rule-1942-to-1945` | `Academic consensus` or `Academic debate` | needed | “Islamisation and Its Opponents in Java”, 2012, `oapen-20.500.12657-26105`, its part on the Japanese years; “Revolutionary Worlds”, 2023, `oapen-20.500.12657-61370`, where a chapter goes back to 1942 | opened on 27 December 2026 at archive.org |
   | `event/japanese-rule-1942-to-1945` | `Official position of Indonesia` | wished | none known. Looked for: a dated statement of Indonesia on these years | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `event/japanese-rule-1942-to-1945` | `Official position of Japan` | needed | the statement of Chief Cabinet Secretary Kono, 4 August 1993, as the Asian Women's Fund prints it, `https://www.awf.or.jp/e6/statement-02.html`; the Fund is cited as its printer. It speaks of the women alone, and the account says so. The ministry's own host refuses us: a link. Also, when an open print is found: the statement of Prime Minister Murayama, 15 August 1995 | opened on 27 December 2026 |
   | `event/japanese-rule-1942-to-1945` | `Official position of the Netherlands` | wished | none known. Looked for: a dated statement of the Dutch government on these years | none known; until one is read, the label is not in the frame, and the closing part names it |
   | `event/japanese-rule-1942-to-1945` | `The forced labourers' own account` | needed | the words of Karso Suwito, once a forced laborer, in the Jakarta Post, 20 August 2007, as `https://www.asia-pacific-solidarity.net/news/2007-08-20/forced-workers-sadly-recall-their-lives-pre-independence.html` reprints it | opened on 27 December 2026 |
   | `event/japanese-rule-1942-to-1945` | `The internees' own account` | needed | the statement of Jan Ruff-O'Herne to a subcommittee of the House of Representatives of the United States, 15 February 2007, printed pages 23 to 28, as `https://speakingwhilefemale.co/violence-ruff-oherne/` reprints it: what she says of the camp | opened on 27 December 2026 |
   | `event/japanese-rule-1942-to-1945` | `The own account of women forced into military brothels` | needed | the statement of Jan Ruff-O'Herne to a subcommittee of the House of Representatives of the United States, 15 February 2007, printed pages 23 to 28, as `https://speakingwhilefemale.co/violence-ruff-oherne/` reprints it: she speaks under her name, and nothing is told beyond her own words | opened on 27 December 2026 |

   **What is missing today:**

   | Page | Needed, and not in hand | Wished, and not in hand | So |
   |---|---|---|---|
   | `event/the-aceh-war` | `Official position of the Netherlands` | none | goes on, with one stated gap |
   | `event/the-conflict-in-aceh-1976-to-2005` | none | `Finding of the National Commission on Human Rights` | goes on |
   | `event/japanese-rule-1942-to-1945` | none | `Official position of Indonesia`; `Official position of the Netherlands` | goes on |

   This is a warning and no decision, counted by `python3 -I docs/work-orders/proof.py sources`: N-09b and the search of step 1 may fill a gap, and whatever has come changes the last column. Count again after it.
6. **Gaps and waiting,** by “A framed page”, step 4. **One needed account is missing:** it stands under its label with one sentence that begins exactly “The museum has found no published text of”, and the readers answer `gap-stated`. **A wished account is missing:** its label is not in the frame, and the closing part says in one sentence whose account the museum has not read; that is no gap. **Two needed accounts are missing, or fewer than two accounts have a source:** the page waits. Then nothing of it is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`, no card. Its record keeps `below-floor` and `contested`. One row in `docs/work-orders/QUESTIONS.md` has the id with its class, for example `event/the-aceh-war`, and names the document that is wanted. The other pages of this order are merged without it.
7. **The record under the frame.** A record that you write by hand carries `"x":{"frame":"<slug of the frame>"}` in its row. A record that N-04 imported gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import (“Run an import”). Only a page that goes in gets either. While it waits for its readers it has the flag `below-floor` as well; the line of the readers takes that flag away. The flag `contested` stays for ever.
8. **Each new source is a record before it is cited.** For every paper of this order that `data/source/` does not have: its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, and all of it in the same commit (“Records by hand”: “A new source is three things in one commit”).
9. **The eight questions of a page on violence.** They come from the readers of `event/banda-1621`. Answer them for each page in the table `docs/work-orders/proof/N-50d-violence.md`: page, question, the sentence of the page that answers it with its source, or the sentence that names the gap, and last the second reader's word.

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
- “the Aceh War” for 1873 to the 1910s, “the conflict in Aceh, 1976 to 2005” for the later one. The Free Aceh Movement is named, because the state signed the agreement of 2005 with it and it became a legal party.
- “Holy war” stands in the Acehnese account, in the words of the poem or the letter that uses it, never in the museum's voice.
- **Each of the three speaks under a label of its own** (the lead, 27 December 2026), from words that its people published. `The forced labourers' own account` and `The internees' own account` have the engine's form for a community (`{0}' own account` in its `schema/perspectives.json`). `The own account of women forced into military brothels` has the form `The own account of {0}`, which the engine takes from its first version on. The three stand in section 1 of the frames.
- “Romusha” and “comfort women” stand only with the one who uses them, and each is explained once, where it first stands; the brackets in the row, “forced labourers (romusha)”, are that one explanation. After it the museum's own words are “forced labourers” and “women forced into military brothels”.
- **The title.** The row of the frames is called “The Japanese occupation”. That word is one of those that the engine refuses in the museum's own voice, also in a label (`check own-voice`). So the page is called “Japanese rule, 1942 to 1945”; “occupation” stands in the title of a cited source and inside an account.
- No name of a woman who did not publish under it. Jan Ruff-O'Herne spoke under her name before a parliament: she is named, and one woman's words are not given as those of all.
- The Kono statement speaks of the women alone: the account of Japan says so in a sentence, and nothing is added for the forced labourers or the camps. The words that it uses for the women stand in quotation marks.
- One statement carries two accounts: under `The internees' own account` only what she says of the camp, under the other label only what she says of the house. No sentence stands twice.
- The tsunami of 2004 and the agreement of 2005 are tied only by a source that ties them.
- A photograph of the dead of Aceh, however well known, is not shown, not linked and not described.
- No picture on a page of this order: no camp, no dead, no detained person, no soldier in action.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an own account of Acehnese people is by one party to the conflict: the page says so;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 3 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/the-aceh-war.md content/en/event/the-conflict-in-aceh-1976-to-2005.md content/en/event/japanese-rule-1942-to-1945.md` | core 400 to 600 words; two accounts or more, each with a citation or with the one sentence of the gap; a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50d-five.md 5 content/en/event/the-aceh-war.md content/en/event/the-conflict-in-aceh-1976-to-2005.md content/en/event/japanese-rule-1942-to-1945.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: the agreement of Helsinki is tied to the tsunami only by a source that says so. Test 5: an Acehnese voice known through Snouck Hurgronje is given as such. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50d-violence.md 8 content/en/event/the-aceh-war.md content/en/event/the-conflict-in-aceh-1976-to-2005.md content/en/event/japanese-rule-1942-to-1945.md` | 0 open: eight rows for each page that goes in; no row says “not asked” |
| `for p in event/the-aceh-war event/the-conflict-in-aceh-1976-to-2005 event/japanese-rule-1942-to-1945; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
