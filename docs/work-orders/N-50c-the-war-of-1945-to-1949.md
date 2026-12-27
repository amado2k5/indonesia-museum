# N-50c · The war of independence, 1945 to 1949; South Sulawesi; Rawagede

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 3 pages and 1 card; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The war of independence can be read with both governments, all the communities that were killed, and the courts that judged sixty years later. A reader learns why one state counts from 1945 and the other from 1949.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “The war of 1945 to 1949”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: The proclamation of 17 August 1945; the agreements of Linggadjati, Renville and the Round Table; the Dutch research programme published in 2022; counts with who counted.
   - Perspectives, in this order: Academic consensus; Official positions of Indonesia and the Netherlands, dated; accounts of the communities (Indonesian, Indo-European, Moluccan, Chinese Indonesian).
   - The museum's own words: "the war of independence, 1945 to 1949"; "the Dutch military offensives of 1947 and 1948".
   - Left to those who use them: "police actions"; "military aggression"; "bersiap" as a name for a period; "extremists"; "terrorists".

2. **The row “Colonial violence: Banda in 1621, the Java War, the cultivation system, Lombok in 1894, Bali in 1906 and 1908, South Sulawesi in 1946 and 1947, Rawagede in 1947”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Company and colonial records; court judgments in the Netherlands; counts with who counted.
   - Perspectives, in this order: Academic consensus or debate; Official position of the Netherlands, dated; account of the community concerned.
   - The museum's own words: killed, deported, enslaved, forced to plant; for Bali, "the puputan", the Balinese word, explained.
   - Left to those who use them: "expedition"; "pacification"; "punishment"; "excesses".

- **Sources, by whose account they carry:** **Core:** the proclamation, `modern/founding-texts/`; the agreement of Linggadjati, `texts/wikisource/id/Perjanjian_Linggarjati/`; resolutions 27 to 67 of the Security Council, `texts/wikisource/en/` (read and cite); Foreign Relations of the United States 1945 to 1949, `modern/frus/volumes/`; the agreements of the Renville and of the Round Table where a page can be read. **Scholars:** `oapen-20.500.12657-53173` (Beyond the Pale, the summary of the Dutch research programme of 2022) and `oapen-20.500.12657-61370` (Revolutionary Worlds). **Courts:** the judgment of The Hague of 14 September 2011 on Rawagede: not in the harvest, asked of the ground work. **The Netherlands:** the announcement of two ministers of 10 September 2013 and the answer of Minister Rosenthal of December 2011, both opened at the official journal; the statements of 2005, 2020 and 2022 to 2023: asked. **Indonesia:** no dated paper on the war is known. No position is made out of silence, and the proclamation is core. **The widows of Rawagede:** what two of them told two newspapers. **Communities:** what Indonesian, Indo-European, Moluccan and Chinese Indonesian witnesses published, as far as `oapen-20.500.12657-61370` prints their own words with their name; else a gap. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | `oapen-20.500.12657-53173`, Beyond the Pale, 2022 | the academic label | no; a witness whom it quotes by name is one voice, given as such |
  | `oapen-20.500.12657-61370`, Revolutionary Worlds, 2023 | the academic label | yes for a letter, a diary or an interview that it prints with a name, for the community to which that person says that he or she belongs |
  | `texts/wikisource/id/Perjanjian_Linggarjati/`; `modern/founding-texts/`; the resolutions; `modern/frus/volumes/` | the core | no |
  | the judgment of 14 September 2011; the Dutch statements of 2005 to 2023 | the finding of the court; `Official position of the Netherlands` | no; asked |
  | `modern/founding-texts/`, the proclamation of 17 August 1945 | `Official position of Indonesia`, dated 1945 | no |
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `ingest/frames.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`. A page without a record gets it by “Records by hand”, in `ingest/selected/the-war-of-1945-to-1949.json` with the step `{ "name": "the-war-of-1945-to-1949", "run": "selected", "stage": "library", "list": "the-war-of-1945-to-1949" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-50c-the-war-of-1945-to-1949` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. **Look first, and really, for each needed account that is not in hand** (the table “What is missing today”), before anything is written: first in `docs/work-orders/accounts-found.md`, where N-09b wrote what it found and where it looked in vain; then where it did not look, by “Where an open source is looked for” of this folder's README. Nobody is written to. A page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. **Only then does a page wait.**
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-war-of-independence-1945-to-1949`, “The war of independence, 1945 to 1949” (Q1332160) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of Indonesia`, `Official position of the Netherlands`, both dated; `The Bugis and Makassar communities' own account`; `The Chinese Indonesian community's own account`; `The Indo-European community's own account`; `The Javanese community's own account`; `The Moluccan community's own account`; `The Sundanese community's own account` | `period/japanese-rule-and-the-war-of-independence` |
   | `event/south-sulawesi-in-1946-and-1947`, “South Sulawesi in 1946 and 1947” (Q15631408) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Bugis and Makassar communities' own account` | `area/sulawesi` |
   | `event/rawagede-on-9-december-1947`, “Rawagede, 9 December 1947” (Q2755792) | A, `modern` | `Finding of the District Court of The Hague`; `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The widows of Rawagede's own account` | `area/java-and-madura` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. `labels` has each label that has an account on the page, and the needed one whose account is a stated gap. A wished label without a source is not in it.
3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, and tie each to its page in `cards` of `site/data/pages.json`, by the full id of the record: `{"cards":{"event/<slug>":["<card>"]}}` (the file is on `main`; the readings stand in the order of the accounts of the page):

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `when-did-indonesia-become-independent.json`, “When did Indonesia become independent: 1945 or 1949” | `Official position of Indonesia` and `Official position of the Netherlands`, each dated; the transfer of 27 December 1949 stands in `agreed` | the war, and `period/japanese-rule-and-the-war-of-independence` |

4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-war-of-independence-1945-to-1949` | `start` 17 August 1945, `end` 27 December 1949 |
   | `event/south-sulawesi-in-1946-and-1947` | `start` 1946, `end` 1947, and `["in_area","area/sulawesi"]` |
   | `event/rawagede-on-9-december-1947` | `start` 9 December 1947 |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `event/the-war-of-independence-1945-to-1949` | `war` | The war between the Republic of Indonesia and the Netherlands | `["police actions", "military aggression", "bersiap", "extremists", "terrorists"]` |
   | `event/south-sulawesi-in-1946-and-1947` | `event` | The killings by Dutch troops in South Sulawesi | `["expedition", "pacification", "punishment", "excesses", "police actions", "extremists", "terrorists"]` |
   | `event/rawagede-on-9-december-1947` | `event` | The killing of men of the village of Rawagede by Dutch troops | `["expedition", "pacification", "punishment", "excesses", "police actions", "extremists", "terrorists"]` |

5. **Each account and its document.** This is the paper that the account is written from; no other wording of an official position is used. The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come”, “none known” and “not proved” are not in hand. **When this table and `accounts-found.md` both have a paper for one account,** the open one that speaks most directly on the subject comes first, and both may be cited. An academic account never rests on a book in copyright alone. The writer opens the paper after its host's robots file and reads it; a title, a number or a year that stands here for an asked paper is a help for the search, and the paper itself decides. A page of a paper that was opened is found by the writer. A paper that proves empty counts as missing. **Needed** are the academic view, the state whose act or claim the page tells, and each people that suffered it; every other label is **wished**, and never makes a page wait.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `event/the-war-of-independence-1945-to-1949` | `Academic consensus` or `Academic debate` | needed | “Beyond the Pale”, 2022, `oapen-20.500.12657-53173`; “Revolutionary Worlds”, 2023, `oapen-20.500.12657-61370` | opened on 27 December 2026 at archive.org |
   | `event/the-war-of-independence-1945-to-1949` | `Official position of Indonesia` | needed | none known: the gap sentence. Looked for: a dated statement of Indonesia on the war; the proclamation of 17 August 1945 belongs to the core, says nothing on the war, and is no position on it | none known; until one is read, the gap sentence |
   | `event/the-war-of-independence-1945-to-1949` | `Official position of the Netherlands` | needed | the announcement of the ministers of foreign affairs and of defence, 10 September 2013, Staatscourant 2013, 25383, `https://zoek.officielebekendmakingen.nl/stcrt-2013-25383.html`: its introduction speaks of the war, of its dead on both sides and of the summary executions. Also, when they can be read: the speech of Minister Bot in Jakarta, 16 August 2005; the words of King Willem-Alexander at Bogor, 10 March 2020; the answer of Prime Minister Rutte to the research programme, 17 February 2022; his words in parliament, 14 June 2023 | opened on 27 December 2026 |
   | `event/the-war-of-independence-1945-to-1949` | `The Bugis and Makassar communities' own account`; `The Javanese community's own account`; `The Sundanese community's own account`: one of the three carries the voice “Indonesian” of the row | needed | a letter, a diary or an interview that “Revolutionary Worlds”, 2023, `oapen-20.500.12657-61370`, prints with a name; else the gap sentence | not proved: nobody has seen that it carries this account; until one is read, the gap sentence |
   | `event/the-war-of-independence-1945-to-1949` | `The Chinese Indonesian community's own account` | needed | the same book, by the same test; else the gap sentence | not proved: nobody has seen that it carries this account; until one is read, the gap sentence |
   | `event/the-war-of-independence-1945-to-1949` | `The Indo-European community's own account` | needed | the same book, by the same test; else the gap sentence | not proved: nobody has seen that it carries this account; until one is read, the gap sentence |
   | `event/the-war-of-independence-1945-to-1949` | `The Moluccan community's own account` | needed | the same book, by the same test; else the gap sentence | not proved: nobody has seen that it carries this account; until one is read, the gap sentence |
   | `event/south-sulawesi-in-1946-and-1947` | `Academic consensus` or `Academic debate` | needed | “Beyond the Pale”, 2022, `oapen-20.500.12657-53173`; “Revolutionary Worlds”, 2023, `oapen-20.500.12657-61370` | opened on 27 December 2026 at archive.org |
   | `event/south-sulawesi-in-1946-and-1947` | `Official position of the Netherlands` | needed | the announcement of the two ministers, 10 September 2013, `https://zoek.officielebekendmakingen.nl/stcrt-2013-25383.html`, which names South Sulawesi in its title. Also, when it can be read: the public apology of the ambassador of the Netherlands in Jakarta, 12 September 2013 | opened on 27 December 2026 |
   | `event/south-sulawesi-in-1946-and-1947` | `The Bugis and Makassar communities' own account` | needed | an account of a named person from South Sulawesi in `oapen-20.500.12657-61370`; else the gap sentence | not proved: nobody has seen that it carries this account; until one is read, the gap sentence |
   | `event/rawagede-on-9-december-1947` | `Finding of the District Court of The Hague` | wished | the judgment of 14 September 2011, ECLI:NL:RBSGR:2011:BS8793 | has to come; until one is read, the label is not in the frame, and the closing part names it |
   | `event/rawagede-on-9-december-1947` | `Academic consensus` or `Academic debate` | needed | “Beyond the Pale”, 2022, `oapen-20.500.12657-53173` | opened on 27 December 2026 at archive.org |
   | `event/rawagede-on-9-december-1947` | `Official position of the Netherlands` | needed | the announcement of the ministers of foreign affairs and of defence, 10 September 2013, `https://zoek.officielebekendmakingen.nl/stcrt-2013-25383.html`; the answer of Minister Rosenthal to parliament, received on 28 December 2011, `https://zoek.officielebekendmakingen.nl/ah-tk-20112012-1372.html`. No official text of the apology of 9 December 2011 was found | opened on 27 December 2026 |
   | `event/rawagede-on-9-december-1947` | `The widows of Rawagede's own account` | needed | what the widow Wanti told Republika, 12 December 2011, `https://news.republika.co.id/berita/lw2mbu/pembantaian-rawagede-1-bau-mayat-tercium-hingga-berhari-hari`, and what the widow Cawi told the Jakarta Post, 11 October 2011, `https://www.thejakartapost.com/news/2011/10/11/rawagede-survivors-recount-1947-attack.html`; each newspaper is named as the place where she spoke | opened on 27 December 2026 |

   **What is missing today:**

   | Page | Needed, and not in hand | Wished, and not in hand | So |
   |---|---|---|---|
   | `event/the-war-of-independence-1945-to-1949` | `Official position of Indonesia`; `The Bugis and Makassar communities' own account`; `The Javanese community's own account`; `The Sundanese community's own account`: one of the three carries the voice “Indonesian” of the row; `The Chinese Indonesian community's own account`; `The Indo-European community's own account`; `The Moluccan community's own account` | none | would wait today: 5 needed accounts not in hand, 2 accounts in hand |
   | `event/south-sulawesi-in-1946-and-1947` | `The Bugis and Makassar communities' own account` | none | goes on, with one stated gap |
   | `event/rawagede-on-9-december-1947` | none | `Finding of the District Court of The Hague` | goes on |

   This is a warning and no decision, counted by `python3 -I docs/work-orders/proof.py sources`: N-09b and the search of step 1 may fill a gap, and whatever has come changes the last column. Count again after it.
6. **Gaps and waiting,** by “A framed page”, step 4. **One needed account is missing:** it stands under its label with one sentence that begins exactly “The museum has found no published text of”, and the readers answer `gap-stated`. **A wished account is missing:** its label is not in the frame, and the closing part says in one sentence whose account the museum has not read; that is no gap. **Two needed accounts are missing, or fewer than two accounts have a source:** the page waits. Then nothing of it is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`, no card. Its record keeps `below-floor` and `contested`. One row in `docs/work-orders/QUESTIONS.md` has the id with its class, for example `event/the-war-of-independence-1945-to-1949`, and names the document that is wanted. The other pages of this order are merged without it.
7. **The record under the frame.** A record that you write by hand carries `"x":{"frame":"<slug of the frame>"}` in its row. A record that N-04 imported gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import (“Run an import”). Only a page that goes in gets either. While it waits for its readers it has the flag `below-floor` as well; the line of the readers takes that flag away. The flag `contested` stays for ever.
8. **Each new source is a record before it is cited.** For every paper of this order that `data/source/` does not have: its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, and all of it in the same commit (“Records by hand”: “A new source is three things in one commit”).
9. **The eight questions of a page on violence.** They come from the readers of `event/banda-1621`. Answer them for each page in the table `docs/work-orders/proof/N-50c-violence.md`: page, question, the sentence of the page that answers it with its source, or the sentence that names the gap, and last the second reader's word.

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
- “the war of independence, 1945 to 1949”; “the Dutch military offensives of 1947 and 1948”. “Police actions” and “military aggression” stand under “The words that people use”, each with the government that used it.
- The killing of Indo-European, Dutch, Moluccan and Chinese people in 1945 and 1946 is told in the core of the first page with the same plain words and the same questions as the killings by Dutch troops. “Bersiap” is a name for a period that some use: with who.
- The commander in South Sulawesi is named in the core once a source of the core names the order that he gave: a page that hides who ordered fails question 1.
- The Dutch programme's finding on “extreme violence” is told to its conclusion, with its own words for who bore responsibility, and with the government's answer to it, dated.
- The number of the dead in South Sulawesi and at Rawagede has two traditions of counting: both, with who counted.
- **`The widows of Rawagede's own account`** is a label that says who speaks (the lead, 27 December 2026). It is added letter by letter to `labels` of `schema/perspectives.json`; section 1 of the frames does not have it yet, and that is no reason to stop. No source calls the women Sundanese, so no sentence and no label does. Wanti spoke to Republika and Cawi to the Jakarta Post: each newspaper is named as the place where she spoke, never as the author of the account, and its own sentences are not given as hers.
- The Dutch announcement of 2013 is a rule on payments to widows. What it says of the war and of Rawagede is told; it is not called the apology of 2011, of which no official text was found.
- No picture on a page of this order: no camp, no dead, no detained person, no soldier in action.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the judgment is known only through a newspaper;
- a witness's words are printed without a name or a place;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 3 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/the-war-of-independence-1945-to-1949.md content/en/event/south-sulawesi-in-1946-and-1947.md content/en/event/rawagede-on-9-december-1947.md` | core 400 to 600 words; two accounts or more, each with a citation or with the one sentence of the gap; a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50c-five.md 5 content/en/event/the-war-of-independence-1945-to-1949.md content/en/event/south-sulawesi-in-1946-and-1947.md content/en/event/rawagede-on-9-december-1947.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: every community that the Dutch programme names among the killed stands on the first page or in its list of gaps. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50c-violence.md 8 content/en/event/the-war-of-independence-1945-to-1949.md content/en/event/south-sulawesi-in-1946-and-1947.md content/en/event/rawagede-on-9-december-1947.md` | 0 open: eight rows for each page that goes in; no row says “not asked” |
| `for p in event/the-war-of-independence-1945-to-1949 event/south-sulawesi-in-1946-and-1947 event/rawagede-on-9-december-1947; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
