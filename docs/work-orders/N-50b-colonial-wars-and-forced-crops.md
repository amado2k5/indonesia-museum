# N-50b · Batavia in 1740, the Java War, the cultivation system, Lombok in 1894, Bali in 1906 and 1908

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `site/data/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 5 pages; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the rows of the frames, section 2, and from their sections 5 and 7 |
| Second reader | yes, two fresh readers for every page and every card, with the sources open: neither the writer nor the corrector |

## Goal

Five histories of the Company and the colonial state can be read with their orders, deeds and counts: the killing of the Chinese of Batavia, a war in Java, the crops that people were forced to plant, and the two conquests of Lombok and Bali. A reader finds beside the official paper the words of the people to whom it was done.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frames of this order:**

1. **The row “Batavia, 1740”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2, as the lead decided it on 27 December 2026; it is written into the file after the pull request 16.
   - Kind: A.
   - The agreed core is taken from: the ordinances and resolutions of the Company of October and November 1740, volume 4 of the printed ordinances; counts of the dead and of those who were left, each with who counted.
   - Perspectives, in this order: Academic consensus or debate; Official position of the Netherlands, dated, or a gap; Chinese Indonesian account.
   - The museum's own words: who gave the order, what was done, who counted, what came after; "killed"; "massacre" when the scholars cited say it.
   - Left to those who use them: "troubles"; "revolt" as the whole story.

2. **The row “Colonial violence: Banda in 1621, the Java War, the cultivation system, Lombok in 1894, Bali in 1906 and 1908, South Sulawesi in 1946 and 1947, Rawagede in 1947”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2, as the pull request 16 has it.
   - Kind: A.
   - The agreed core is taken from: Company and colonial records; court judgments in the Netherlands; counts with who counted.
   - Perspectives, in this order: Academic consensus or debate; Official position of the Netherlands, dated; account of the community concerned.
   - The museum's own words: killed, deported, enslaved, forced to plant; for Bali, "the puputan", the Balinese word, explained.
   - Left to those who use them: "expedition"; "pacification"; "punishment"; "excesses".

- **Sources, by whose account they carry:** **Batavia, 1740:** the Company's own ordinances, volume 4, printed pages 510 to 520 (`datasets/zenodo/voc-plakaatboek/xml.zip`, `PlakkaatboekDeel04.xml`, from `facs_512`): the words of the government of Valckenier in October and November 1740, and the editor's notes; volume 5 for the rules after it. These are the papers of the side that killed. A scholar's study, a dated position of the Netherlands and a publication of Chinese Indonesians on 1740: not in the harvest, asked; De Bruin (1918) and Borel (1900) write about Chinese Indonesians and are no account of theirs. **The Java War:** Louw and de Klerck, `dejavaoorlogvan100louw` and `dejavaoorlogvan104kler`, a history by officers for the colonial army; `jstor-25733822`; Carey, `oapen-20.500.12657-34573`; the prince's own chronicle, `or.-6547-d`, as Carey and others print it. **Cultivation system:** Multatuli, `texts/wikisource/nl/Max_Havelaar/`, a novel and no record; `in.ernet.dli.2015.24492`; the Colonial Reports, `UNIVERSITEITLEIDEN-DIG-KOLONIAAL-VERSLAG-1900`, for later figures alone. **Lombok and Bali:** `oapen-20.500.12657-47199` on Bali; the chronicle of Bali, `texts/wikisource/ban/`; the cloth of Lombok, `heilige-weefsele-op-lombok.-damste.-h.-t-1923`; the statement of the Dutch government on the returns, `articles/official/dutch-restitution-2023.html`. **Official position of the Netherlands:** none on these five in the harvest; the statements of 2020 to 2023 were asked of the ground work. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `site/addresses.lock`. A page without a record gets it by “Records by hand”, in `ingest/selected/colonial-wars-and-forced-crops.json` with the step `{ "name": "colonial-wars-and-forced-crops", "run": "selected", "stage": "library", "list": "colonial-wars-and-forced-crops" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-50b-colonial-wars-and-forced-crops` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read.
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/batavia-in-1740`, “Batavia, 1740” (Q1150578) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Chinese Indonesian community's own account` | `area/java-and-madura` |
   | `event/the-java-war`, “The Java War, 1825 to 1830” (Q2045508) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Javanese community's own account` | `area/java-and-madura` |
   | `topic/the-cultivation-system`, “The cultivation system” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Javanese community's own account` | `area/java-and-madura` |
   | `event/the-war-on-lombok-in-1894`, “The war on Lombok, 1894” (Q2201391) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Balinese community's own account` | `area/bali-and-nusa-tenggara` |
   | `event/bali-in-1906-and-1908`, “Bali in 1906 and 1908” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Balinese community's own account` | `area/bali-and-nusa-tenggara` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. A label whose source was not read leaves `labels` of the frame, and stands on the page in the list of gaps.
3. No tension card belongs to this order by section 5 of the frames.
4. **What binds each record to this land.** A record without `tie`, an age, an area or an edge to a place gets no page, and no check says so. Look at the record that N-04 made; if it has another id, its id stands and this table follows it. Where it is missing, write it by hand; where it has none of these, write the row:

   | Record | Carries |
   |---|---|
   | `event/batavia-in-1740` | `start` 1740, and `["occurred_at","place/jakarta"]` |
   | `event/the-java-war` | `start` 1825, `end` 1830 |
   | `topic/the-cultivation-system` | `tie`: “Villages in Java were made to plant crops for the government.” |
   | `event/the-war-on-lombok-in-1894` | `start` 1894 |
   | `event/bali-in-1906-and-1908` | `start` 1906, `end` 1908, and `["occurred_at","place/bali"]` |

   A `tie` is a sentence that a source says; `x.s.tie` names the source. If the source says it otherwise, write what the source says. The label of a record is the title in step 2, and these fields go with it:

   | Record | `kind` of the record | `desc` | `left_to_others`, as a list |
   |---|---|---|---|
   | `event/batavia-in-1740` | `event` | The killing of the Chinese of Batavia, today Jakarta, in October 1740 | `["troubles", "revolt", "rebellion"]` |
   | `event/the-java-war` | `war` | The war of 1825 to 1830 on Java | `["expedition", "pacification", "punishment", "excesses"]` |
   | `topic/the-cultivation-system` | `history` | The rule by which villages in Java had to plant crops for the colonial government | `["expedition", "pacification", "punishment", "excesses"]` |
   | `event/the-war-on-lombok-in-1894` | `war` | The war of the colonial army on Lombok | `["expedition", "pacification", "punishment", "excesses"]` |
   | `event/bali-in-1906-and-1908` | `war` | The wars of the colonial army on Bali | `["expedition", "pacification", "punishment", "excesses"]` |
5. **The eight questions of a page on violence.** They come from the readers of `event/banda-1621`. Answer them for each page in the table `docs/work-orders/proof/N-50b-violence.md`: page, question, the sentence of the page that answers it with its source, or the sentence that names the gap, and last the second reader's word.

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
- Batavia, 1740: “killed” is the museum's word. “Massacre” stands when the scholars that the page cites say it, with their names. “Troubles” and “rebellion” or “revolt” stand in quotation marks with the paper that uses them; a fight outside the town before the killing is told with its source, and never as the whole story. The label of the item in Wikidata is no title here.
- “killed, deported, enslaved, forced to plant”; for Bali “the puputan”, the Balinese word, explained in Balinese words.
- “Expedition”, “pacification”, “punishment” and “excesses” stand in quotation marks with the paper that uses them; the title of an old book that holds one is cited as it is.
- The people of Lombok were Sasak and Balinese: the Sasak have no label in the closed list. Their part stands in the core, by its sources, and the missing account stands in the gaps with that reason.
- Things taken from the palaces are named in one line, with the link to N-55's page on the treasure.
- The famine years under the forced crops have their place, year and counter, or they are not written.
- No picture on a page of this order: no camp, no dead, no detained person, no soldier in action.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- no study and no publication of Chinese Indonesians on 1740 has come: the page then has fewer than two accounts and stays a branch, and `period/spice-race-and-the-company` keeps its one dated sentence;
- a history by officers is the only source of a number of the dead: say in the sentence that the side that killed counted;
- a figure of the profit of the cultivation system comes without its calculation;
- the two readers give different answers to one of the five questions, twice in a row;

## Done when

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page or card of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `node .engine/bin/museum.ts check safety` | no hit |
| `grep -c '"saw"' content/reviews/pages.json`, before and after | more by 5 pages, or fewer with the reason for each in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/batavia-in-1740.md content/en/event/the-java-war.md content/en/topic/the-cultivation-system.md content/en/event/the-war-on-lombok-in-1894.md content/en/event/bali-in-1906-and-1908.md` | core 400 to 600 words; two accounts or more, each account with a citation. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50b-five.md 25` | 0 open: one row for each page and each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: the page on 1740 names each party that the ordinances name, and Valckenier's opponents in the council if a study tells of them. Test 1: Carey is told to the end of the argument on the causes of the war, not by one cause. Test 5: a sentence of the prince that is known through Carey is given as such. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50b-violence.md 40` | 0 open: eight rows for each page; no row says “not asked” |
| `for p in event/batavia-in-1740 event/the-java-war topic/the-cultivation-system event/the-war-on-lombok-in-1894 event/bali-in-1906-and-1908; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
