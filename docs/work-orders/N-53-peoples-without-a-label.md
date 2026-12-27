# N-53 · Peoples for whom the museum has no label yet

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09b; N-30a; N-30b; N-30c; N-30d |
| May run beside | every other order of group B; it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | a list of 40 or more peoples, counted from the items below; a page only for those with a published source of their own: estimated 3 to 8, from the harvest of 27 December 2026 |
| Second reader | yes: the list by one reader; every page by two fresh readers |

## Goal

A Sasak, a Toraja or an Asmat person who looks for their people under “People” finds the name that they use. A people that has spoken in print has its page; for the others the museum says honestly that the page is not written yet.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.5, 2.18 and 2.26.

## Inputs

- **The frame of this order:**

1. **The row “Each people and faith of the islands”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others; "animist", "primitive", "tribe" as a rank; "sect".

- The closed list of labels, section 1 of the frames, has 20 communities. The data show more peoples. By island group, with the Q numbers of the harvest: **Sumatra:** Malays Q142702, Karo Q633375, Toba Batak Q2891032, Mandailing Q1758420, Alas Q1616085, Kerinci Q3034452, Rejang Q2914394, Lampung Q1801725, Nias Q2913825, Mentawai Q644427, Enggano Q26242935. **Java and Madura:** Betawi Q2900057, Baduy Q2357073, Osing Q240510. **Kalimantan:** Banjar Q2350149, Ngaju Q7021886, Ma'anyan Q2567621, Kayan Q926384. **Sulawesi:** Toraja Q290201, Mandar Q1570945, Minahasan Q1936223, Gorontalo Q12517221, Butonese Q12517193, Sangirese Q14657885, Kaili Q2651723, Pamona Q19646319, Sama-Bajau Q804127. **Bali and Nusa Tenggara:** Sasak Q1560742, Sumbawa Q18211076, Bima Q12497676, Manggarai Q2087357, Ngada Q3339252, Sikka Q1841832, Lamaholot Q6480778, Sumba Q14362628, Savu Q2342648, Rotenese Q26239509, Atoni Q757538, Bunak Q11036845. **Maluku:** Ambonese Q1250259, Ternateans Q3139967, Tobelo Q47461062, Kei Q65211354, Tanimbarese Q51333351. **Papua:** Asmat Q643103, Dani Q1159714, Lani Q1424758, Mee Q4212837, Amungme Q2844528, Marind Q16674300, Biak Q65210148, Mimika Q3192472. **Of more than one land:** Indian Indonesians Q2607796, Peranakan Q124047417, Mardijker Q2611406.
- Sources: the study of the funerals of Toraja, `articles/open-access/toraja-funerals.pdf`; the villages of Sumba, `articles/open-access/sumba-villages-fire.pdf`; Riedel and Bock for a name and a year alone; the lists of Holle, `articles/anu/holle-lists/`; `datasets/hdx/clear-indonesia-languages/`; the ondel-ondel of Betawi, `datasets/zenodo/jakarta-ondel-ondel/`. A path that begins with `articles/`, `datasets/`, `texts/`, `modern/` or `sources-raw/` stands in `$MUSEUM_RAW`. 
- **The decision of this folder:** a people with a published source of its own gets a label. A belief, a church, a school of Islam or a party gets none here: they stand by name inside an account, until a page of kind F or D names its sources.
- Record class: `group`; example in the engine's `fixture/data/group/test-00.jsonl`. Files that this order writes: `ingest/selected/peoples.json` and its step; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `content/en/group/<slug>.md`; `labels` and `frames` of `schema/perspectives.json`; `ingest/frames.json`; `ingest/reports/private-lists.json`; the line of labels in section 1 of `docs/engineering/05-editorial-frames.md`.

## Steps

1. Branch `wo/N-53-peoples-without-a-label` from `main`. Write the list into `docs/work-orders/proof/N-53-peoples.md`, one row each: every people that a source of the harvest names as living in these islands today, with the name that it uses for itself, the source of that name, number and counter where one exists, the page of the source, and last the answer of step 3 with its proof.
2. Make a `group` record for each by “Records by hand”, where N-04 made none: `kind` `people`, `label` the name that the people uses for itself, `desc` “A people of <island>”, names, places, language, sources, and **`tie`**, the sentence of its source that says where the people live (“Sasak people live on Lombok.”), with that source in `x.s.tie`. Without `tie` or an edge to a place no page is made, and no check says so. The list on `/people/` then prints “Its page is not written yet.” behind the name; look that it is there.
3. For each people answer one question, with the page that proves it: **has it a published source of its own?** That is a book, an article, a site or a recording whose author, or whose named speaker, says that they belong to the people, and which speaks about it. A grammar, a word list, a Bible of a mission or a book by an outsider is none. When a scholar prints the words of a named speaker, the page names both.
4. The second reader checks the list and each answer. Repair.
5. **For each people with yes:** add `The <people> community's own account` to `labels` of `schema/perspectives.json`, in the form that the labels there have, and the people's name to the line `<Community>'s own account` in section 1 of `docs/engineering/05-editorial-frames.md`, in the same pull request, so that both lists are one. Write the frame (kind D, own account first, then the academic view), put `"x":{"frame":"<slug>"}` into the row of the record (a record of N-04 gets its line in `ingest/frames.json` instead), and write the page, as N-30a says: 400 to 700 words, five citations. Then `node .engine/bin/museum.ts check frames`: it must pass.
6. Two fresh readers for each page, one after the other; the lines into `content/reviews/pages.json`; build, `addresses:lock`.
7. **For each people with no** the record and the sentence stay. Ask `ground-work` once for a source of their own, with the list.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- One line of a record says where the people live and which language they speak. No origin, no rank, no word of a census writer, no “tribe”.
- Nobody is put into a people by their name or their place of birth.
- Peoples of Papua and Kalimantan are listed as fully as those of Java.
- The custom of Toraja and Sumba for the dead belongs to N-55.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a group says of itself that it is no people but a branch of another: write both statements and ask;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-53-peoples.md 40` | 0 open: each has its answer, yes or no, with the page that proves it |
| `grep -c '"id": *"group/' ingest/selected/peoples.json` | the number of rows of that table without a record of N-04 |
| `node .engine/bin/museum.ts check frames`, `check own-voice` and `check second-reader` | all pass; no page of this order is unread |
| `for s in <the slugs of this order>; do if ! test -f dist/group/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`; the build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json` |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200` with the texts of this order | nothing is outside |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-53-five.md 5` with the same texts | 0 open: five rows for each page, one for each test of “A framed page”, step 13. Test 5: a speaker who is known only through a missionary is given as “told to” that person, with the page. |
| `grep -o 'Its page is not written yet' dist/people/index.html` piped to `wc -l` | the number of peoples with “no” in the table of step 1, and the communities of N-30a to N-30d that wait |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of peoples: own source or none; the labels that were added.
