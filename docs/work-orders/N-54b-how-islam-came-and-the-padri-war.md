# N-54b · How Islam came to the islands; the Padri War; traditionalists and modernists

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 3 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

How Islam came, a war among Muslims in Minangkabau that became a colonial war, and the two broad ways of Indonesian Islam in the twentieth century have their pages. Sunni sources speak first, and no account is called right.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “How Islam came to the islands; the Padri War; traditionalists and modernists; the Ahmadis and the Shi'a of Indonesia; Aceh's religious law”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2, as the pull request 16 has it.
   - Kind: F.
   - The agreed core is taken from: dated inscriptions, gravestones, laws and decrees.
   - Perspectives, in this order: Sunni sources first; Academic consensus or debate; each other view under its label.
   - The museum's own words: came, taught, ruled, banned, permitted, attacked.
   - Left to those who use them: "deviant"; "heresy"; "pure" and "mixed" Islam; "syncretic" as a judgment.

- **Sources, by whose account they carry:** **How Islam came:** the gravestones of Pasai in `biostor-283431`; the stone of Minye Tujoh; the chronicles, `texts/wikisource/ms/Karya_Hikayat_Raja-Raja_Pasai/` and `Karya_Sulalatus_Salatin/`; Ibn Battuta, `texts/wikisource/fr/`; `oapen-20.500.12657-32225`. **The Padri War:** van der Toorn, `minangkabauschm00toorgoog`; the letters and the memoir that are printed of the time: asked; the Dutch military papers: asked. **Traditionalists and modernists:** Muhammadiyah in the 1930s, `articles/brin/jmb-10341-8000.pdf`; the association's and Nahdlatul Ulama's own statutes and pages: asked; `oapen-20.500.12657-26105`, `oapen-20.500.12657-26106` and `oapen-20.500.12657-58564`; Snouck Hurgronje, `nederlandendeisl00hurg`, a colonial adviser. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/how-islam-came-and-the-padri-war.json` with the step `{ "name": "how-islam-came-and-the-padri-war", "run": "selected", "stage": "library", "list": "how-islam-came-and-the-padri-war" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-54b-how-islam-came-and-the-padri-war` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `topic/how-islam-came-to-the-islands`, “How Islam came to the islands” | F | `As Sunni tradition tells it`, for the chronicles that Muslim writers of the courts wrote; `Academic debate` | `period/harbour-sultanates` |
   | `event/the-padri-war`, “The Padri War” (Q2725993): the example page of kind F, a quiet page | F | `As Sunni tradition tells it`, if a writing of the scholars of the time or of today is read; `Academic consensus` or `Academic debate`; `The Minangkabau community's own account`; `Official position of the Netherlands`, dated | `area/sumatra` |
   | `topic/traditionalists-and-modernists`, “Traditionalists and modernists in Indonesian Islam” | F | `As Sunni tradition tells it`, with both associations in their own words, at the same length; `Academic consensus` or `Academic debate` | `period/netherlands-indies` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. A label whose source was not read leaves `labels` of the frame, and stands on the page in the list of gaps.
3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, and place them in `cards` of `site/data/pages.json`:

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `how-islam-came-to-the-islands.json`, “How Islam came: by traders, by Sufis, by rulers; from Arabia, India or China” | `Academic debate`: each position with its scholar and its evidence; `As Sunni tradition tells it`: the chronicles | the topic, `state/samudra-pasai` and `period/harbour-sultanates` |
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `topic/how-islam-came-to-the-islands` | `tie`: “The oldest dated Muslim gravestones of the islands stand on several coasts.” |
   | `event/the-padri-war` | `start` and `end` of the item Q2725993, and `["in_area","area/sumatra"]` |
   | `topic/traditionalists-and-modernists` | `tie`: “Both associations were founded in Java.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `topic/how-islam-came-to-the-islands` | `history` | What is known and told of the first Muslims in the islands | `["deviant", "heresy", "pure Islam", "mixed Islam", "syncretic"]` |
   | `event/the-padri-war` | `war` | A war among Muslims in Minangkabau that became a war with the Netherlands | `["deviant", "heresy", "pure Islam", "mixed Islam", "syncretic", "pacification"]` |
   | `topic/traditionalists-and-modernists` | `history` | Two broad ways of Islam in Indonesia in the twentieth century | `["deviant", "heresy", "pure Islam", "mixed Islam", "syncretic"]` |
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other, with the names that “A framed page”, step 10, gives. Repair, read again, and write the lines into `content/reviews/pages.json`. Then take the flag `contested` from the records that now have their page, in the settings file that N-04 wrote; import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- **The label `As Sunni tradition tells it`** is in section 1 of the frames, since the pull request 16. The first of N-54a, N-54b and N-54c that runs adds it to `labels` of `schema/perspectives.json`; the other two find it.
- “came, taught, ruled, banned, permitted, attacked”. “Deviant”, “heresy”, “pure”, “mixed” and “syncretic” are left to those who use them.
- The Padri War: who was killed and by whom is told on both sides, among them the family of Pagaruyung, by a source; the eight questions of N-50a, step 5, are answered for it.
- No sentence that Islam came “peacefully” or “by the sword”: each case has its place, its century and its source.
- Muhammadiyah and Nahdlatul Ulama have the same number of words, within a tenth.
- A prophet's name stands with respect as the engine's method says; no image.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a gravestone's date is read in two ways;
- an association's own page is closed to us by its robots file: link only, and a gap;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 3 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/topic/how-islam-came-to-the-islands.md content/en/event/the-padri-war.md content/en/topic/traditionalists-and-modernists.md` | core 300 to 600 words; two accounts or more, each account with a citation. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-54b-five.md 15` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 4: the card gives each road of Islam the weight that its scholars give it, and says who holds more than one. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-54b-violence.md 8` | 0 open: the eight questions of N-50a for the Padri War |
| `for p in topic/how-islam-came-to-the-islands event/the-padri-war topic/traditionalists-and-modernists; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
