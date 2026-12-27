# N-52 · The bombings of the 2000s

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 2 pages; the core of each page 150 to 400 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The bombings from 2000 to the present can be read as what was done, where, when and to whom, with the words of the courts. The people who were killed are the subject, and no attacker is made known.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The bombings of the 2000s”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2, as the pull request 16 has it.
   - Kind: C.
   - The agreed core is taken from: Court judgments; counts from official sources.
   - Perspectives, in this order: Finding of the court; Official position of Indonesia.
   - The museum's own words: "militants" or "an armed group" set off bombs in <place> on <date> and killed <number> people.
   - Left to those who use them: every name of the group, its leaders and its school.

- **Sources, by whose account they carry:** **Core:** the judgments of the courts and official counts of the dead: none in the harvest, asked. The resolution of the Security Council on the bombing of 12 October 2002 (S/RES/1438) is not in the harvest: a link from the list `modern/un/indonesia-un-read-and-cite.json`, and a paper that the founder saves by hand. Without it the core says the day, the place and the count from the judgment, and the gaps name the resolution (“Papers of the United Nations” of this folder's README). **Official position of Indonesia:** a dated statement or the law that followed: asked. Whatever comes is read first for names that the hard block covers: a document whose title holds one is not cited. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/the-bombings-of-the-2000s.json` with the step `{ "name": "the-bombings-of-the-2000s", "run": "selected", "stage": "library", "list": "the-bombings-of-the-2000s" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-52-the-bombings-of-the-2000s` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-bombing-at-kuta-on-12-october-2002`, “The bombing at Kuta, 12 October 2002” (Q86584) | C, `modern` | `Finding of the District Court of Denpasar`; `Official position of Indonesia`, dated | `area/bali-and-nusa-tenggara` |
   | `topic/bombings-since-2000`, “Bombings since 2000” | C, `modern` | `Finding of the District Court of South Jakarta`; `Finding of the District Court of Denpasar`; `Official position of Indonesia`, dated | `period/republic` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. A label whose source was not read leaves `labels` of the frame, and stands on the page in the list of gaps.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-bombing-at-kuta-on-12-october-2002` | `start` 12 October 2002, and `["occurred_at","place/kuta"]` |
   | `topic/bombings-since-2000` | `tie`: “The places that this page names lie in Indonesia.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `event/the-bombing-at-kuta-on-12-october-2002` | `event` | The bombing at Kuta on Bali | `["terrorist", "terrorism"]` |
   | `topic/bombings-since-2000` | `history` | Bombings and other attacks in Indonesia since 2000 | `["terrorist", "terrorism"]` |
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other, with the names that “A framed page”, step 10, gives. Repair, read again, and write the lines into `content/reviews/pages.json`. Then take the flag `contested` from the records that now have their page, in the settings file that N-04 wrote; import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- The names of the courts in the labels are what the museum expects and has read nowhere: the label is the name of the court on the judgment that was read. If it is another, write that name, and say so in the pull request.
- Sentence 6 of section 4 of the frames is written as it stands. The frame covers the bombings from 2000 to the present (the lead, 27 December 2026).
- The second page has one row for each attack, in the order of time: date, place, what was done, number killed, who counted, source, in the form “On <date> militants set off bombs in <place> and killed <number> people”; “an armed group” may stand for “militants”. A row stands only when a judgment or an official count was read. The items to begin with, by number alone, because a label may hold a name: Q2869977, Q4597766, Q891884, Q12476870, Q4601059, Q569203, Q4603198, Q1759144, Q4603220, Q4604929, Q569255, Q4604745, Q2072278, Q4620745, Q56391763, Q18711518, Q22067779, Q27902511, Q109440974, Q30041275, Q53327666, Q75837402, Q106371769, Q106235302, Q106308826, Q115623724. A newer one joins when its court has judged. The bombing at Kuta has its own page, and one line here with the link.
- The attacks of the list have no page of their own and keep the flag. An attack in Papua belongs to N-51, and one that a source counts to the conflict in Poso to N-50f; the page has a line with the link and does not count it twice.
- No name of a group, of a leader or of its media; its school, its claim and its reasons stand nowhere, and the page does not say that something is left out.
- The dead are counted by country if an official list does so. No list of names. The memorial at Kuta is told in words.
- No picture, no map of the place, no detail of how a bomb was built.
- File names, commit messages and the pull request follow the same rules.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- an attack has no judgment and no official count: it has no row, and its number goes into the pull request;
- the check of the hard block stops a word that you hold for harmless: give the number of the entry and the line, change nothing in the list;
- a page would have one account alone;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 2 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=150-400 account=100-200 content/en/event/the-bombing-at-kuta-on-12-october-2002.md content/en/topic/bombings-since-2000.md` | core 150 to 400 words; two accounts or more, each account with a citation. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-52-five.md 10` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 2: a law of 2002 or 2003 is tied to the bombing only by a source that ties them. |
| `for p in event/the-bombing-at-kuta-on-12-october-2002 topic/bombings-since-2000; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count. No name in the pull request that the page does not have.
