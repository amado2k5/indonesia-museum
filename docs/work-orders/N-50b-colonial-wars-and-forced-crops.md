# N-50b · Batavia in 1740, the Java War, the cultivation system, Lombok in 1894, Bali in 1906 and 1908

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b |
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

1. **The row “Batavia, 1740”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: the ordinances and resolutions of the Company of October and November 1740, volume 4 of the printed ordinances; counts of the dead and of those who were left, each with who counted.
   - Perspectives, in this order: Academic consensus or debate; Official position of the Netherlands, dated, or a gap; Chinese Indonesian account.
   - The museum's own words: who gave the order, what was done, who counted, what came after; "killed"; "massacre" when the scholars cited say it.
   - Left to those who use them: "troubles"; "revolt" as the whole story.

2. **The row “Colonial violence: Banda in 1621, the Java War, the cultivation system, Lombok in 1894, Bali in 1906 and 1908, South Sulawesi in 1946 and 1947, Rawagede in 1947”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: A.
   - The agreed core is taken from: Company and colonial records; court judgments in the Netherlands; counts with who counted.
   - Perspectives, in this order: Academic consensus or debate; Official position of the Netherlands, dated; account of the community concerned.
   - The museum's own words: killed, deported, enslaved, forced to plant; for Bali, "the puputan", the Balinese word, explained.
   - Left to those who use them: "expedition"; "pacification"; "punishment"; "excesses".

- **Sources, by whose account they carry:** **Batavia, 1740:** the Company's own ordinances, volume 4, printed pages 510 to 520 (`datasets/zenodo/voc-plakaatboek/xml.zip`, `PlakkaatboekDeel04.xml`, from `facs_512`): the words of the government of Valckenier in October and November 1740, and the editor's notes; volume 5 for the rules after it; the Babad Tanah Jawi in the prose of C. F. Winter, `oapen-20.500.12657-52935`, paragraphs 1214 and after, which tells the killing and gives a number of the dead: a Javanese chronicle, named with its number and its counter. These are the papers of the side that killed. A scholar's study, a dated position of the Netherlands and a publication of Chinese Indonesians on 1740: not in hand; `oapen-20.500.12657-32182` speaks only of the trade after it; De Bruin (1918) and Borel (1900) write about Chinese Indonesians and are no account of theirs. **The Java War:** Louw and de Klerck, `dejavaoorlogvan100louw` and `dejavaoorlogvan104kler`, a history by officers for the colonial army; `jstor-25733822`; Carey, `oapen-20.500.12657-34573`; the prince's own chronicle, the Babad Dipanegara, `or.-6547-d`, as Roorda and Carey print it: that is the Javanese account. **Cultivation system:** Multatuli, `texts/wikisource/nl/Max_Havelaar/`, a novel and no record; `in.ernet.dli.2015.24492`; the Colonial Reports, `UNIVERSITEITLEIDEN-DIG-KOLONIAAL-VERSLAG-1900`, for later figures alone. **Lombok and Bali:** `oapen-20.500.12657-47199` on Bali; a Balinese text on these wars: asked; the cloth of Lombok, `heilige-weefsele-op-lombok.-damste.-h.-t-1923`; the statement of the Dutch government on the returns, `articles/official/dutch-restitution-2023.html`. and that of 2024, `articles/official/dutch-restitution-2024.html`. **Official position of the Netherlands:** these two statements speak of Lombok in 1894 and of Bali in 1906. None is known on 1740 and on the Java War. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | volumes 4 and 5 of the ordinances | the core of 1740 | no: papers of the Company, the side that killed. They are no “Official position of the Netherlands” either |
  | `dechineezenteroo00brui`, `bub_gb_LRvcUXwg2CAC` | nothing on 1740 | no: books of Dutch authors about Chinese Indonesians |
  | `or.-6547-d`, the Babad Dipanegara | `The Javanese community's own account` of the Java War | yes: the chronicle of the prince himself. The first sentence of the account names it as his, with its date, and names the scholar whose print or translation was read |
  | `jstor-25733822`, Roorda 1860 | the same | yes for the chronicle that it retells; Taco Roorda is named as the one who prints it |
  | `oapen-20.500.12657-34573`, Carey 2008 | the academic label | no for his own text; yes for the words of the prince that he prints, with his name |
  | `dejavaoorlogvan100louw`, `dejavaoorlogvan104kler` | the core, as the counts of the side that they served | no: a history by officers for the colonial army |
  | `texts/wikisource/nl/Max_Havelaar/`, `in.ernet.dli.2015.24492` | nothing but the word of a former official | no: a novel by a Dutch author. It is not a Javanese voice |
  | `UNIVERSITEITLEIDEN-DIG-KOLONIAAL-VERSLAG-1900` | `Official position of the Netherlands`, dated 1900, on the cultivation system | no; and the label only if a page of it speaks of the system |
  | `articles/official/dutch-restitution-2023.html`, 6 July 2023 | `Official position of the Netherlands` on Lombok in 1894: it says how the treasure was taken | no |
  | `articles/official/dutch-restitution-2024.html`, 20 September 2024 | `Official position of the Netherlands` on Bali in 1906: it speaks of the war against Badung and Tabanan | no |
  | `texts/wikisource/ban/Babad_Bali_Dwipa/` | nothing | the harvest has the index page of the chronicle and not its text |
  | `heilige-weefsele-op-lombok.-damste.-h.-t-1923`; `oapen-20.500.12657-47199` | the academic label | no: a colonial official; a scholar of today |
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, the finished page of kind A (its core has 598 words and is in order; its accounts have 244 and 132 words, so `proof.py views` warns, and the page stays), its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. The slice has no card: “The readings of a tension card” of this folder's README gives the shape.
- **Files that this order writes:** the texts in `content/en/` with their `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; `ingest/frames.json`; `site/addresses.lock`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`. A page without a record gets it by “Records by hand”, in `ingest/selected/colonial-wars-and-forced-crops.json` with the step `{ "name": "colonial-wars-and-forced-crops", "run": "selected", "stage": "library", "list": "colonial-wars-and-forced-crops" }` at the end of `ingest/order.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-50b-colonial-wars-and-forced-crops` from `main`. Open every source of “Inputs” and note, for each, whose account it can carry, and the last page that was read. **Look first, and really, for each needed account that is not in hand** (the table “What is missing today”), before anything is written: first in `docs/work-orders/accounts-found.md`, where N-09b wrote what it found and where it looked in vain; then where it did not look, by “Where an open source is looked for” of this folder's README. Nobody is written to. A page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. **Only then does a page wait.**
2. **Write these pages,** each as “A framed page” says:

   | Record | Kind, `order` | Labels, in this order | Way out |
   |---|---|---|---|
   | `event/batavia-in-1740`, “Batavia, 1740” (Q1150578) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Chinese Indonesian community's own account` | `area/java-and-madura` |
   | `event/the-java-war`, “The Java War, 1825 to 1830” (Q2045508) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Javanese community's own account` | `area/java-and-madura` |
   | `topic/the-cultivation-system`, “The cultivation system” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Javanese community's own account` | `area/java-and-madura` |
   | `event/the-war-on-lombok-in-1894`, “The war on Lombok, 1894” (Q2201391) | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Balinese community's own account` | `area/bali-and-nusa-tenggara` |
   | `event/bali-in-1906-and-1908`, “Bali in 1906 and 1908” | A, `modern` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`, dated; `The Balinese community's own account` | `area/bali-and-nusa-tenggara` |

   **`Academic consensus` or `Academic debate`** in the table is no free choice: the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point; then it is `Academic consensus`, and that sentence is cited. `frame` is the slug of the record: `the-java-war` for `event/the-java-war`. `labels` has each label that has an account on the page, and the needed one whose account is a stated gap. A wished label without a source is not in it.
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

5. **Each account and its document.** This is the paper that the account is written from; no other wording of an official position is used. The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”. “Has to come”, “none known” and “not proved” are not in hand. **When this table and `accounts-found.md` both have a paper for one account,** the open one that speaks most directly on the subject comes first, and both may be cited. An academic account never rests on a book in copyright alone. The writer opens the paper after its host's robots file and reads it; a title, a number or a year that stands here for an asked paper is a help for the search, and the paper itself decides. A page of a paper that was opened is found by the writer. A paper that proves empty counts as missing. **Needed** are the academic view, the state whose act or claim the page tells, and each people that suffered it; every other label is **wished**, and never makes a page wait.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `event/batavia-in-1740` | `Academic consensus` or `Academic debate` | needed | an open study: none known yet; also, when it can be read, Leonard Blussé, “Strange Company”, 1986, or Willem Remmelink, “The Chinese War and the Collapse of the Javanese State”, 1994 | has to come; until one is read, the gap sentence |
   | `event/batavia-in-1740` | `Official position of the Netherlands` | needed | none known: the gap sentence. Looked for: a dated statement of the Dutch government that names 1740 | none known; until one is read, the gap sentence |
   | `event/batavia-in-1740` | `The Chinese Indonesian community's own account` | needed | none known: the gap sentence. Looked for: a publication of Chinese Indonesians on 1740 | none known; until one is read, the gap sentence |
   | `event/the-java-war` | `Academic consensus` or `Academic debate` | needed | Peter Carey, “The Power of Prophecy”, 2008, `oapen-20.500.12657-34573` | opened on 27 December 2026 at archive.org |
   | `event/the-java-war` | `Official position of the Netherlands` | needed | none known: the gap sentence. Looked for: a dated statement of the Dutch government that names this war | none known; until one is read, the gap sentence |
   | `event/the-java-war` | `The Javanese community's own account` | needed | the Babad Dipanegara, the chronicle that Prince Dipanegara wrote in Manado in 1831 and 1832: `or.-6547-d`, as Taco Roorda prints it, `jstor-25733822`, 1860, or as Carey does | opened on 27 December 2026 at archive.org |
   | `topic/the-cultivation-system` | `Academic consensus` or `Academic debate` | needed | “Dutch Commerce and Chinese Merchants in Java”, 2014, `oapen-20.500.12657-32182`, its part on trade under the Cultivation System; also, when they can be read, Cornelis Fasseur, “The Politics of Colonial Exploitation”, 1992, or Robert Elson, “Village Java under the Cultivation System”, 1994 | opened on 27 December 2026 at archive.org |
   | `topic/the-cultivation-system` | `Official position of the Netherlands` | needed | the Colonial Report of 1900, `UNIVERSITEITLEIDEN-DIG-KOLONIAAL-VERSLAG-1900`, only if a page of it speaks of the system; the page gives its date | not proved: nobody has seen that it carries this account; until one is read, the gap sentence |
   | `topic/the-cultivation-system` | `The Javanese community's own account` | needed | none known: the gap sentence. Looked for: a published text of Javanese authors on the forced crops | none known; until one is read, the gap sentence |
   | `event/the-war-on-lombok-in-1894` | `Academic consensus` or `Academic debate` | needed | an open study: none known yet; also, when it can be read, Alfons van der Kraan, “Lombok: Conquest, Colonization and Underdevelopment”, 1980 | has to come; until one is read, the gap sentence |
   | `event/the-war-on-lombok-in-1894` | `Official position of the Netherlands` | needed | the statement of 6 July 2023 on the return of the treasure, `articles/official/dutch-restitution-2023.html` | harvest |
   | `event/the-war-on-lombok-in-1894` | `The Balinese community's own account` | needed | none known: the gap sentence. Looked for: a published Balinese text on 1894; the harvest's page `Babad_Bali_Dwipa` is an index page without the text | none known; until one is read, the gap sentence |
   | `event/bali-in-1906-and-1908` | `Academic consensus` or `Academic debate` | needed | an open study: none known yet; also, when it can be read, Margaret Wiener, “Visible and Invisible Realms”, 1995 | has to come; until one is read, the gap sentence |
   | `event/bali-in-1906-and-1908` | `Official position of the Netherlands` | needed | the statement of 20 September 2024, `articles/official/dutch-restitution-2024.html`, which speaks of the war of 1906; nothing is held on 1908 | harvest |
   | `event/bali-in-1906-and-1908` | `The Balinese community's own account` | needed | none known: the gap sentence. Looked for: a published Balinese text on these years; the harvest's page `Babad_Bali_Dwipa` is an index page without the text | none known; until one is read, the gap sentence |

   **What is missing today:**

   | Page | Needed, and not in hand | Wished, and not in hand | So |
   |---|---|---|---|
   | `event/batavia-in-1740` | `Academic consensus` or `Academic debate`; `Official position of the Netherlands`; `The Chinese Indonesian community's own account` | none | would wait today: 3 needed accounts not in hand, 0 accounts in hand |
   | `event/the-java-war` | `Official position of the Netherlands` | none | goes on, with one stated gap |
   | `topic/the-cultivation-system` | `Official position of the Netherlands`; `The Javanese community's own account` | none | would wait today: 2 needed accounts not in hand, 1 account in hand |
   | `event/the-war-on-lombok-in-1894` | `Academic consensus` or `Academic debate`; `The Balinese community's own account` | none | would wait today: 2 needed accounts not in hand, 1 account in hand |
   | `event/bali-in-1906-and-1908` | `Academic consensus` or `Academic debate`; `The Balinese community's own account` | none | would wait today: 2 needed accounts not in hand, 1 account in hand |

   This is a warning and no decision, counted by `python3 -I docs/work-orders/proof.py sources`: N-09b and the search of step 1 may fill a gap, and whatever has come changes the last column. Count again after it.
6. **Gaps and waiting,** by “A framed page”, step 4. **One needed account is missing:** it stands under its label with one sentence that begins exactly “The museum has found no published text of”, and the readers answer `gap-stated`. **A wished account is missing:** its label is not in the frame, and the closing part says in one sentence whose account the museum has not read; that is no gap. **Two needed accounts are missing, or fewer than two accounts have a source:** the page waits. Then nothing of it is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`, no card. Its record keeps `below-floor` and `contested`. One row in `docs/work-orders/QUESTIONS.md` has the id with its class, for example `event/batavia-in-1740`, and names the document that is wanted. The other pages of this order are merged without it.
7. **The record under the frame.** A record that you write by hand carries `"x":{"frame":"<slug of the frame>"}` in its row. A record that N-04 imported gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import (“Run an import”). Only a page that goes in gets either. While it waits for its readers it has the flag `below-floor` as well; the line of the readers takes that flag away. The flag `contested` stays for ever.
8. **Each new source is a record before it is cited.** For every paper of this order that `data/source/` does not have: its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, and all of it in the same commit (“Records by hand”: “A new source is three things in one commit”).
9. **The eight questions of a page on violence.** They come from the readers of `event/banda-1621`. Answer them for each page in the table `docs/work-orders/proof/N-50b-violence.md`: page, question, the sentence of the page that answers it with its source, or the sentence that names the gap, and last the second reader's word.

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
- Batavia, 1740: “killed” is the museum's word. “Massacre” stands when the scholars that the page cites say it, with their names. “Troubles” and “rebellion” or “revolt” stand in quotation marks with the paper that uses them; a fight outside the town before the killing is told with its source, and never as the whole story. The label of the item in Wikidata is no title here.
- “killed, deported, enslaved, forced to plant”; for Bali “the puputan”, the Balinese word, explained in Balinese words.
- “Expedition”, “pacification”, “punishment” and “excesses” stand in quotation marks with the paper that uses them; the title of an old book that holds one is cited as it is.
- The people of Lombok were Sasak and Balinese: the Sasak have no label in the closed list. Their part stands in the core, by its sources, and the missing account stands in the gaps with that reason.
- Things taken from the palaces are named in one line, with the link to N-55's page on the treasure.
- The famine years under the forced crops have their place, year and counter, or they are not written.
- No picture on a page of this order: no camp, no dead, no detained person, no soldier in action.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- `period/spice-race-and-the-company` would say more on 1740 than its one dated sentence while the page waits;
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
| `python3 -I docs/work-orders/proof.py views core=400-600 account=100-200 content/en/event/batavia-in-1740.md content/en/event/the-java-war.md content/en/topic/the-cultivation-system.md content/en/event/the-war-on-lombok-in-1894.md content/en/event/bali-in-1906-and-1908.md` | core 400 to 600 words; two accounts or more, each with a citation or with the one sentence of the gap; a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50b-five.md 5 content/en/event/batavia-in-1740.md content/en/event/the-java-war.md content/en/topic/the-cultivation-system.md content/en/event/the-war-on-lombok-in-1894.md content/en/event/bali-in-1906-and-1908.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 3: the page on 1740 names each party that the ordinances name, and Valckenier's opponents in the council if a study tells of them. Test 1: Carey is told to the end of the argument on the causes of the war, not by one cause. Test 5: a sentence of the prince that is known through Carey is given as such. |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-50b-violence.md 8 content/en/event/batavia-in-1740.md content/en/event/the-java-war.md content/en/topic/the-cultivation-system.md content/en/event/the-war-on-lombok-in-1894.md content/en/event/bali-in-1906-and-1908.md` | 0 open: eight rows for each page that goes in; no row says “not asked” |
| `for p in event/batavia-in-1740 event/the-java-war topic/the-cultivation-system event/the-war-on-lombok-in-1894 event/bali-in-1906-and-1908; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines |
| `npm run check:built` | passes; it holds the pages of the kinds A, B and C to the text card and without a picture as decoration |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: for each page: its accounts, each with its source; the accounts that are missing and why; the answers of both readers; the last page read of each source that ends in a judgment or a count.
