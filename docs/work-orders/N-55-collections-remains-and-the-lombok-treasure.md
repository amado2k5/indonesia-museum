# N-55 · The Lombok treasure and its return; things taken in war; ancient human fossils; the dead in the customs of Toraja, Trunyan and Sumba

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 4 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

The Lombok treasure can be followed from the palace to Leiden and back, in the words of its keepers. Three more pages tell what is held abroad, whose the oldest human bones are, and how three peoples keep their dead, without showing one.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “Collections abroad and returns; ancient human fossils; the dead in the customs of Toraja, Trunyan and Sumba”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2, as the pull request 16 has it.
   - Kind: G.
   - The agreed core is taken from: each holder's statement; the reports of the Dutch committee on colonial collections; records of returns.
   - Perspectives, in this order: Holder's statement, in the agreed core; Academic consensus; Official positions of Indonesia and the Netherlands; for burial customs, the community's own account.
   - The museum's own words: taken as war booty at <place> in <year>, bought, excavated, returned in <year>.
   - Left to those who use them: "gift"; "collected"; "discovered" for a thing its owners knew.

- **Sources, by whose account they carry:** **The treasure and the returns:** the Dutch government's statements of 6 July 2023 and 20 September 2024, `articles/official/dutch-restitution-2023.html` and `dutch-restitution-2024.html` (CC0): 478 objects to Indonesia and Sri Lanka, 288 in the second; the reports of the Dutch committee on colonial collections: asked; the page of the Rijksmuseum and of the Wereldmuseum: links; `docs/work-orders/proof/N-05-war.md`, the list of N-05; Indonesia's own statements on the returns: asked. **Fossils:** Dubois 1894, `Pithecanthropus00Dubo`; Selenka 1911, `diepithecanthrop00sele`; the statement of 2025 or later on the Dubois collection, if there is one: asked. **Customs:** `articles/open-access/toraja-funerals.pdf`, `articles/open-access/sumba-villages-fire.pdf`, the chant of Toraja `oapen-20.500.12657-32229`, `in.ernet.dli.2015.54934`; own accounts from Toraja, Trunyan and Sumba: as far as the two articles print people's words with their name. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; the cards; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/collections-remains-and-the-lombok-treasure.json` with the step `{ "name": "collections-remains-and-the-lombok-treasure", "run": "selected", "stage": "library", "list": "collections-remains-and-the-lombok-treasure" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-55-collections-remains-and-the-lombok-treasure` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/the-lombok-treasure-and-its-return`, “The Lombok treasure and its return”: the example page of kind G | G | `Academic consensus`; `Official position of Indonesia`, `Official position of the Netherlands`, dated | `area/bali-and-nusa-tenggara` |
   | `topic/things-taken-in-war`, “Things taken in war: Bali, Aceh and other wars” | G | `Academic consensus`; `Official position of Indonesia`, `Official position of the Netherlands`, dated | `area/bali-and-nusa-tenggara` |
   | `topic/ancient-human-fossils-of-java`, “The ancient human fossils of Java” | G | `Academic consensus`; `Official position of Indonesia`, `Official position of the Netherlands`, dated | `area/java-and-madura` |
   | `topic/the-dead-in-the-customs-of-toraja-trunyan-and-sumba`, “The dead in the customs of Toraja, Trunyan and Sumba” | G | `Academic consensus`; `The Balinese community's own account`, for Trunyan; an own account of Toraja and of Sumba, by the test of N-53, step 3: with a yes its label is added as N-53, step 5, says, and with a no the page names the gap | `period/republic` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. A label whose source was not read leaves `labels` of the frame, and stands on the page in the list of gaps.
3. **Write these cards** in `content/tensions/`, each with `by`, `written`, `question`, `agreed`, `open` and `readings`, and place them in `cards` of `site/data/pages.json`:

   | Card | Readings, by the row of section 5 | Stands on |
   |---|---|---|
   | `whose-are-the-things-taken-in-war.json`, “Whose are the things taken in war: Lombok, Bali, Aceh” | the holder's statement and the committee's advice, in `agreed`; `Official position of Indonesia` and `Official position of the Netherlands`, dated | the treasure and `topic/things-taken-in-war` |
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/the-lombok-treasure-and-its-return` | `start` 1894, and `["in_area","area/bali-and-nusa-tenggara"]` |
   | `topic/things-taken-in-war` | `tie`: “The things were taken in wars on these islands.” |
   | `topic/ancient-human-fossils-of-java` | `tie`: “The fossils were dug up at Trinil and Sangiran.” |
   | `topic/the-dead-in-the-customs-of-toraja-trunyan-and-sumba` | `tie`: “The customs are kept on Sulawesi, Bali and Sumba.” |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `event/the-lombok-treasure-and-its-return` | `event` | What was taken from the palace on Lombok in 1894, and what came back | `["gift", "collected", "discovered"]` |
   | `topic/things-taken-in-war` | `history` | Things from Bali, Aceh and other places that were taken in war | `["gift", "collected", "discovered"]` |
   | `topic/ancient-human-fossils-of-java` | `history` | The bones of ancient humans that were dug up on Java | `["gift", "collected", "discovered"]` |
   | `topic/the-dead-in-the-customs-of-toraja-trunyan-and-sumba` | `custom` | How families of three places keep their dead | `["gift", "collected", "discovered"]` |
5. For every account of a row that has no source of its holder, write the sentence of “A framed page”, step 4, on the page. Ask `ground-work` once for the sources that are missing; a page does not wait for the answer when it has two accounts.
6. Two fresh readers for each page and each card, one after the other, with the names that “A framed page”, step 10, gives. Repair, read again, and write the lines into `content/reviews/pages.json`. Then take the flag `contested` from the records that now have their page, in the settings file that N-04 wrote; import, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The words of the row are the museum's words. No synonym is chosen for them.
- No organisation that the hard block covers is named, quoted or pointed to, not in a note, a citation, a file name or a commit message. A source whose title or address names one is not cited.
- **“Holder's statement”** is no label. It stands in the agreed core, attributed and dated: “The museum in <city> states: …”.
- “taken as war booty at <place> in <year>, bought, excavated, returned in <year>”, each only when a document says it. “gift”, “collected” and “discovered” are left to those who use them.
- The statement of 2023 speaks of 478 objects for two countries: the page does not write that all went to Indonesia.
- **No picture of the dead, in any form (D10):** no bone, no skull, no grave with a body, no figure of the dead (tau-tau), no link to such a picture. The page on the customs says so in one sentence.
- The customs: what the family does, in the words of the family; nothing that visitors are asked not to tell; no price and no advice to visitors.
- The fossils: “the skullcap that Dubois's workers dug up at Trinil”, with who dug. “Java Man” is a name of its time.
- A holder's page is read only after its robots file; a host that keeps us out is a link and a gap.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a thing of N-05 has a gap in its provenance: name the gap in the holder's words, and ask before calling it anything;
- the count of returned things differs between the two governments: both stand;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 4 pages and 1 card, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=300-600 account=100-200 content/en/event/the-lombok-treasure-and-its-return.md content/en/topic/things-taken-in-war.md content/en/topic/ancient-human-fossils-of-java.md content/en/topic/the-dead-in-the-customs-of-toraja-trunyan-and-sumba.md` | core 300 to 600 words; two accounts or more, each account with a citation. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-55-five.md 20` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: the Sasak and the Balinese house of Lombok stand on the page of the treasure or in its list of gaps, beside the two states. |
| `for p in event/the-lombok-treasure-and-its-return topic/things-taken-in-war topic/ancient-human-fossils-of-java topic/the-dead-in-the-customs-of-toraja-trunyan-and-sumba; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
