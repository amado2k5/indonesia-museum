# N-50e · May 1998; the laws on Chinese Indonesians; the transmigration

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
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

1. **The row “May 1998 in Jakarta and other cities; the anti-Chinese laws of 1959 to 1967”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2, as the pull request 16 has it.
   - Kind: A.
   - The agreed core is taken from: The report of the joint fact-finding team of 1998; laws and their repeal.
   - Perspectives, in this order: Finding of the fact-finding team; Academic consensus; Official position of Indonesia, dated; Chinese Indonesian account.
   - The museum's own words: killed, burned, raped, as the report states; "Chinese Indonesians".
   - Left to those who use them: "non-native"; the old official word for Chinese that the state withdrew in 2014.

2. **The row “The transmigration programme”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2, as the pull request 16 has it.
   - Kind: A.
   - The agreed core is taken from: Laws, World Bank and official reports; counts of the people moved.
   - Perspectives, in this order: Academic debate; Official position of Indonesia; accounts of the people who moved and of the peoples of the receiving islands.
   - The museum's own words: moved, settled, cleared.
   - Left to those who use them: "empty land"; "colonisation" as the museum's voice.

- **Sources, by whose account they carry:** **May 1998:** the witnesses and their analysis in Himawan, Louis and Pohlman, `articles/open-access/may-1998-civilian-accounts.pdf`; Widodo and Andalas 2024 on literature, `articles/open-access/may-1998-literary-memory.pdf`; the report of the joint fact-finding team of October 1998: not in the harvest, asked. **The laws of 1959 to 1967 and their repeal:** the texts by number at the state's own law pages: asked; `oapen-20.500.12657-32182` on the community before them; the presidential decision of 2014 on the word: asked. **Transmigration:** the reports of the World Bank and the state: not in the harvest, asked; the law of 1997 on transmigration: asked; `articles/open-access/papuan-women-land.pdf` for a receiving island; the census data of `modern/population/`. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/may-1998-and-the-transmigration.json` with the step `{ "name": "may-1998-and-the-transmigration", "run": "selected", "stage": "library", "list": "may-1998-and-the-transmigration" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-50e-may-1998-and-the-transmigration` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/may-1998`, “May 1998 in Jakarta and other cities” (Q2749287) | A, `modern` | `Finding of the joint fact-finding team of 1998`; `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Chinese Indonesian community's own account` | `area/java-and-madura` |
   | `topic/the-laws-on-chinese-indonesians-1959-to-1967`, “The laws on Chinese Indonesians, 1959 to 1967” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of Indonesia`, dated; `The Chinese Indonesian community's own account` | `area/java-and-madura` |
   | `topic/the-transmigration-programme`, “The transmigration programme” (Q1684572) | A, `modern` | `Academic debate`; `Official position of Indonesia`, dated; `The Javanese community's own account`, for people who moved; `The Dayak community's own account` or `The Papuan community's own account`, for a receiving island | `area/sumatra` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. A label whose source was not read leaves `labels` of the frame, and stands on the page in the list of gaps.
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
5. **The eight questions of a page on violence.** They come from the readers of `event/banda-1621`. Answer them for each page in the table `docs/work-orders/proof/N-50e-violence.md`: page, question, the sentence of the page that answers it with its source, or the sentence that names the gap, and last the second reader's word.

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
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/may-1998.md content/en/topic/the-laws-on-chinese-indonesians-1959-to-1967.md content/en/topic/the-transmigration-programme.md` | core 300 to 600 words; two accounts or more, each account with a citation. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50e-five.md 15` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: the article of three authors interviews a number of people: the page says how many, and does not write “Chinese Indonesians say”. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50e-violence.md 24` | 0 open: eight rows for each page; no row says “not asked” |
| `for p in event/may-1998 topic/the-laws-on-chinese-indonesians-1959-to-1967 topic/the-transmigration-programme; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
