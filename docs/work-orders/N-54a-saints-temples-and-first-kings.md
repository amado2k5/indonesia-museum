# N-54a · The nine saints, Borobudur and Prambanan, the Queen of the South Sea, the first kings of the chronicles

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 4 pages; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Four subjects of belief and story have their pages of accounts: what stands at the place and since when it is told, and beside it how each tradition tells it. A pilgrim and a historian both find their own words.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “The nine saints of Java; Borobudur and Prambanan; the Queen of the South Sea; the first kings of each island's chronicles”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2, as the pull request 16 has it.
   - Kind: E.
   - The agreed core is taken from: what stands at the place, and since when the story is attested.
   - Perspectives, in this order: Before Islam: Academic consensus on the texts and the sites; As each tradition tells it. The Islamic era, the nine saints among it: Sunni sources first; Academic consensus or debate; As each other tradition tells it.
   - The museum's own words: "is told", "the chronicle says", "pilgrims visit".
   - Left to those who use them: "myth", "really", "proved".

- **Sources, by whose account they carry:** **The nine saints:** the chronicle of Java, `texts/wikisource/jv/Babad_Tanah_Jawi/`; the study of Pamijahan, `oapen-20.500.12657-33624`, and of Cirebon, `oapen-20.500.12657-33710`, both with the words of pilgrims and keepers; an early Javanese text on the duties of a Muslim, `eenjavaanschepr00kraegoog`. **Borobudur and Prambanan:** `articles/open-access/borobudur-sewu.pdf`; `articles/brin/amerta-3400-2368.pdf`; Leemans, `broboedoerophe00leemuoft`; Buddhist and Hindu voices of today: asked. **The Queen of the South Sea:** the chronicle; the courts' own pages: asked. **First kings:** the Sejarah Melayu, `texts/wikisource/id/Sejarah_Melayu/`; the chronicles of Pasai, Kutai `oapen-20.500.12657-32204`, Banjar `pdf-20_202610`, Makassar `oapen-20.500.12657-38171`, Bali and Sumedang. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/saints-temples-and-first-kings.json` with the step `{ "name": "saints-temples-and-first-kings", "run": "selected", "stage": "library", "list": "saints-temples-and-first-kings" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-54a-saints-temples-and-first-kings` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `topic/the-nine-saints-of-java`, “The nine saints of Java” (Q2854751) | E, `islamic` | `As Sunni tradition tells it`; `Academic consensus`; `As Javanese tradition tells it` | `area/java-and-madura` |
   | `topic/borobudur-and-prambanan-in-faith-and-story`, “Borobudur and Prambanan in faith and story” | E, `ancient` | `Academic consensus` or `Academic debate`; `As Buddhist tradition tells it`; `As Hindu tradition tells it`; `As Javanese tradition tells it`, for the tale of the thousand temples | `area/java-and-madura` |
   | `topic/the-queen-of-the-south-sea`, “The Queen of the South Sea” | E, `ancient` | `Academic consensus`; `As Javanese tradition tells it`; `As Sundanese tradition tells it` | `area/java-and-madura` |
   | `topic/the-first-kings-of-the-chronicles`, “The first kings of the chronicles” | E, `ancient` | `Academic consensus`; `As Balinese tradition tells it`; `As Banjar tradition tells it`; `As Kutai tradition tells it`; `As Makassar tradition tells it`; `As Malay tradition tells it`; `As Sundanese tradition tells it`. At least three of the six, from three island groups | `period/harbour-sultanates` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. A label whose source was not read leaves `labels` of the frame, and stands on the page in the list of gaps.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/the-nine-saints-of-java` | `tie`: “Their graves are visited in Java.” |
   | `topic/borobudur-and-prambanan-in-faith-and-story` | `tie`: “Both stand in Central Java.” |
   | `topic/the-queen-of-the-south-sea` | `tie`: “She is honoured on the south coast of Java.” |
   | `topic/the-first-kings-of-the-chronicles` | `tie`: “The chronicles were written in Pasai, Kutai, Bali, Makassar and Java.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `topic/the-nine-saints-of-java` | `belief` | Nine men who are remembered as the first teachers of Islam on Java | `["myth", "really", "proved"]` |
   | `topic/borobudur-and-prambanan-in-faith-and-story` | `belief` | What believers and stories say of the two temples | `["myth", "really", "proved"]` |
   | `topic/the-queen-of-the-south-sea` | `belief` | A queen who is honoured on the south coast of Java | `["myth", "really", "proved"]` |
   | `topic/the-first-kings-of-the-chronicles` | `history` | What the chronicles of six courts tell of their first kings | `["myth", "really", "proved"]` |
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other, with the names that “A framed page”, step 10, gives. Repair, read again, and write the lines into `content/reviews/pages.json`. Then take the flag `contested` from the records that now have their page, in the settings file that N-04 wrote; import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- “is told”, “the chronicle says”, “pilgrims visit”. Never “myth”, “really”, “proved”.
- The nine saints: which nine differs by list; the page gives the lists with their sources and picks none. The dated persons keep their accounts (N-16).
- No portrait of a saint. Late paintings of them are not used, also when they are free.
- `event/banda-1621` and the other quiet pages are not linked from these.
- The queen's rites at court are not described beyond what the courts publish.
- The nine saints are a story of the Islamic era: Sunni sources stand first, then the academic view, then the Javanese chronicles, as the engine's order `islamic` has it. The other three pages have the academic view first.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a living order or court asks in its own source that a story not be printed;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 4 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/the-nine-saints-of-java.md content/en/topic/borobudur-and-prambanan-in-faith-and-story.md content/en/topic/the-queen-of-the-south-sea.md content/en/topic/the-first-kings-of-the-chronicles.md` | core 300 to 600 words; two accounts or more, each account with a citation. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-54a-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 5: what a keeper of a grave says in a study is given as “told to” the scholar, with the year. |
| `for p in topic/the-nine-saints-of-java topic/borobudur-and-prambanan-in-faith-and-story topic/the-queen-of-the-south-sea topic/the-first-kings-of-the-chronicles; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
