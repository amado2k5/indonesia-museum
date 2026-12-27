# N-50d · Aceh, 1873 to 2005; the Japanese occupation, 1942 to 1945

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 3 pages; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The Aceh War, the later conflict in Aceh and the Japanese occupation have their pages. Each says who ordered, who counted, and what the people who lived through it published.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “Aceh, 1873 to 2005”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2, as the pull request 16 has it.
   - Kind: A.
   - The agreed core is taken from: Dutch and Indonesian official records; the agreement signed at Helsinki in August 2005; counts with who counted.
   - Perspectives, in this order: Findings of the National Commission on Human Rights; Academic consensus; Official positions of Indonesia and the Netherlands; Acehnese account.
   - The museum's own words: "the Aceh War" for 1873 to the 1910s; "the conflict in Aceh, 1976 to 2005"; the Free Aceh Movement is named, because the state signed the agreement of 2005 with it and it became a legal party.
   - Left to those who use them: "separatist"; "rebel"; "holy war" in the museum's voice; "pacification".

2. **The row “The Japanese occupation, 1942 to 1945”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2, as the pull request 16 has it.
   - Kind: A.
   - The agreed core is taken from: Japanese, Dutch and Indonesian records; counts of forced labourers and of the camps, with who counted.
   - Perspectives, in this order: Academic consensus; Official positions of Indonesia, Japan and the Netherlands; accounts of the forced labourers, of the women forced into military brothels, and of the internees.
   - The museum's own words: "forced labourers (romusha)"; "women forced into military brothels".
   - Left to those who use them: "comfort women" outside quotation; "liberation from the Dutch" as the museum's voice.

- **Sources, by whose account they carry:** **The Aceh War:** `DLP-DLP-114-De_Atjeh_oorlog`; Veth, `atchinenzijnebe00vethgoog`; Snouck Hurgronje, `achehnese00wilkgoog`: he advised the army; the Colonial Report of 1900 and 1909 for the counts; the frames' own caution: these are the papers of one side. **The conflict of 1976 to 2005:** the law of 2006, `modern/law/uu-11-2006-aceh-government.html`; the agreement of Helsinki, `texts/wikisource/id/` (`Nota_Kesepahaman…`, official text); `oapen-20.500.12657-46711` (Scraps of Hope); the findings of the National Commission on Human Rights: not in the harvest, asked. **Acehnese:** the family manuscript, `articles/open-access/aceh-pocut-manuscript.pdf`; what people in Aceh say in `oapen-20.500.12657-46711`, with name and page. **Japanese occupation:** the Japanese staff history, `oapen-20.500.12657-32880`; the naval handbook, `in.ernet.dli.2015.70084` and `in.ernet.dli.2015.70085`; `oapen-20.500.12657-61370` where it goes back to 1942; statements of Japan (1993 and 1995) and accounts of forced labourers, of the women and of the internees: not in the harvest, asked. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/aceh-and-the-japanese-occupation.json` with the step `{ "name": "aceh-and-the-japanese-occupation", "run": "selected", "stage": "library", "list": "aceh-and-the-japanese-occupation" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-50d-aceh-and-the-japanese-occupation` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-aceh-war`, “The Aceh War” (Q277450) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Acehnese community's own account` | `area/sumatra` |
   | `event/the-conflict-in-aceh-1976-to-2005`, “The conflict in Aceh, 1976 to 2005” (Q2670013) | A, `modern` | `Finding of the National Commission on Human Rights`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Acehnese community's own account` | `area/sumatra` |
   | `event/the-japanese-occupation-1942-to-1945`, “The Japanese occupation, 1942 to 1945” (Q702310) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of Indonesia`, `Official position of Japan`, `Official position of the Netherlands`, each dated; `The forced labourers' own account`; `The internees' own account`; `The own account of women forced into military brothels` | `period/japanese-rule-and-the-war-of-independence` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. A label whose source was not read leaves `labels` of the frame, and stands on the page in the list of gaps.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-aceh-war` | `start` 1873, and `["in_area","area/sumatra"]`; the last year as the row has it: “the 1910s”, with the source |
   | `event/the-conflict-in-aceh-1976-to-2005` | `start` 1976, `end` 2005 |
   | `event/the-japanese-occupation-1942-to-1945` | `start` 1942, `end` 1945 |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `event/the-aceh-war` | `war` | The war of the Netherlands on Aceh, from 1873 to the 1910s | `["separatist", "rebel", "holy war", "pacification"]` |
   | `event/the-conflict-in-aceh-1976-to-2005` | `event` | The conflict between the state and the Free Aceh Movement | `["separatist", "rebel", "holy war", "pacification"]` |
   | `event/the-japanese-occupation-1942-to-1945` | `event` | The years in which Japan ruled the islands | `["comfort women", "romusha", "liberation from the Dutch"]` |
5. **The eight questions of a page on violence.** They come from the readers of `event/banda-1621`. Answer them for each page in the table `docs/work-orders/proof/N-50d-violence.md`: page, question, the sentence of the page that answers it with its source, or the sentence that names the gap, and last the second reader's word.

   1. Who gave the order, by name and office, and with which paper?
   2. What was done, torture and rape included, in plain words?
   3. Who counted each number, when, and for whom?
   4. How many were left, or came back?
   5. What came after: trials, sentences, land, law, memory?
   6. Where do the survivors or their descendants live, and what do they say in their own published words?
   7. Does the word “genocide” stand only in the mouth of the one who uses it, or not at all?
   8. Is each official position dated, and is a gap named where the museum has read none?
6. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
7. Two fresh readers for each page and each card, one after the other, with the names that “A framed page”, step 10, gives. Repair, read again, and write the lines into `content/reviews/pages.json`. Then take the flag `contested` from the records that now have their page, in the settings file that N-04 wrote; import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- “the Aceh War” for 1873 to the 1910s, “the conflict in Aceh, 1976 to 2005” for the later one. The Free Aceh Movement is named, because the state signed the agreement of 2005 with it and it became a legal party.
- “Holy war” stands in the Acehnese account, in the words of the poem or the letter that uses it, never in the museum's voice.
- **Each of the three speaks under a label of its own** (the lead, 27 December 2026), from words that its people published. `The forced labourers' own account` and `The internees' own account` have the engine's form for a community (`{0}' own account` in its `schema/perspectives.json`). `The own account of women forced into military brothels` has no form there yet: `docs/work-orders/QUESTIONS.md` asks the engine for it. If `check frames` still refuses it, that account waits, the page names the gap, and no other wording is made up.
- “Romusha” and “comfort women” stand only with the one who uses them, and each is explained once, where it first stands: the museum's own words are “forced labourers” and “women forced into military brothels”.
- No name of a woman who did not publish under it.
- The tsunami of 2004 and the agreement of 2005 are tied only by a source that ties them.
- A photograph of the dead of Aceh, however well known, is not shown, not linked and not described.
- No picture on a page of this order: no camp, no dead, no detained person, no soldier in action.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a page on 1942 to 1945 would have one account alone;
- an own account of Acehnese people is by one party to the conflict: the page says so;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 3 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/the-aceh-war.md content/en/event/the-conflict-in-aceh-1976-to-2005.md content/en/event/the-japanese-occupation-1942-to-1945.md` | core 400 to 600 words; two accounts or more, each account with a citation. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50d-five.md 15` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: the agreement of Helsinki is tied to the tsunami only by a source that says so. Test 5: an Acehnese voice known through Snouck Hurgronje is given as such. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50d-violence.md 24` | 0 open: eight rows for each page; no row says “not asked” |
| `for p in event/the-aceh-war event/the-conflict-in-aceh-1976-to-2005 event/the-japanese-occupation-1942-to-1945; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
