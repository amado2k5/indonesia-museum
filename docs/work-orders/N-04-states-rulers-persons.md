# N-04 · States, rulers, persons, events and works

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-03; E-03 |
| May run beside | N-08; both write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 26 December 2026 in `index/must-not-miss/summary.json`: 235 states and dynasties, 28 state keys with 11,639 ruler rows, 1,500 persons, 444 events, 500 works: 2,679 rows to account for. `max_records` 80,000 |
| Second reader | yes: the whole join report, the dropped names, and a sample of 200 persons against their items |

## Goal

The museum knows who ruled each harbour and island, who lived here, what happened and what was written, with dates and relations. A visitor can walk from a ruler to a harbour, a daughter, a treaty or a book, and finds Majapahit in the voyage of Majapahit.

## Read

- The engine's `contracts/wikidata.md`, whole; `docs/engineering/03-data-and-ingest.md`, sections 6a and 7; `tools/ingest/lib/states.ts`, `tools/ingest/lib/leftout.ts` and `tools/ingest/lib/fixes.ts`: the shapes of `schema/states.json`, `schema/caution.json` and `schema/record-fixes.json`.
- `docs/engineering/05-editorial-frames.md`, sections 2 and 3: which events and persons stand under a frame or have no record.
- “Run an import” and “Records by hand” of this folder's README.

## Inputs

- Manifest source `wikidata`: 1,433 `entities`, 10 `entities-extra`, 4 `labels`, all `cc0`; `ground-work-index` 14; the lists of `index/must-not-miss/`.
- Schema files to write: `schema/states.json`, `schema/rulers.json`, `schema/values.json`, `schema/names-guard.json`, `schema/living.json` (the slice's `born_from` 1916 stays), `schema/record-fixes.json`, `schema/first-rank.json`, `schema/picture-links.json`; `ingest/wikidata.json`.
- Record classes made: `state`, `person`, `event`, `work`, `group`, `monument`, `holder`, `topic`. Examples of the slice: `person/iskandar-muda` in `data/person/selected-first-00.jsonl`, with `ruler_of` and `in_period`; `state/aceh-sultanate`, `event/banda-1621` with `x.frame`, `work/hikayat-tanah-hitu`, `monument/gunongan`, each in `data/<class>/selected-first-00.jsonl`.
- The slice has no example of the class `group`: see the engine's `fixture/data/group/test-00.jsonl`.
- Not to be touched: records with `own: "im"`; the page `event/banda-1621`.

## Steps

1. Branch `wo/N-04-states-rulers-persons` from `main`. `node .engine/bin/museum.ts private:check`. An import without the lists stops.
2. **`schema/states.json`: every state, dynasty and era of the harvest stands in one of five lists.** `line`, `dynasties` and `eras` have rows `[record id, Q number, label]`; `others` has rows `[record id, Q number, label, what ties it to this land]`; `out` has rows `[Q number, label, reason]`. A label of `out` is the label of the item, letter by letter, or the run stops. There are no years in the file: they come from the item. The record id is `state/` and the English label in small letters with hyphens; `state/aceh-sultanate` (Q1061057) and `state/samudra-pasai` (Q3284315) of the slice stay. **Ten ids are fixed by the registry of the family** (`registry/subjects.json` of the engine), also where the label of the item differs: `state/srivijaya` Q234197, `state/mataram-kingdom` Q402580, `state/majapahit` Q49326, `state/demak-sultanate` Q49322, `state/mataram-sultanate` Q402145, `state/netherlands-indies` Q188161, `state/banten-sultanate` Q734867, `state/gowa-sultanate` Q1408641, `state/ternate-sultanate` Q2029522, `state/tidore-sultanate` Q4118614.
   - `line`: no state ruled all the islands before 1950, and the list says so in its `about`. In this order: Srivijaya Q234197; the kingdom of Mataram Q402580; Kediri Q756895; Singhasari Q2060657; Majapahit Q49326; the sultanate of Demak Q49322; the Mataram Sultanate Q402145; the Dutch East Indies Q188161; the United States of Indonesia Q523435; Indonesia Q252.
   - `dynasties`: Isyana Q47676, Sanjaya Q7418495, Rajasa Q12524046, House of Mataram Q12524045.
   - `eras`: empty.
   - `others`: every other row of `index/must-not-miss/states-and-dynasties.json` that is a state of these islands, 140 rows at most, with the tie “Its seat was at <place>.” or “It lay on <island>.”, read in the item (`capital`, `location`). Johor Q1150344 and Sulu Q422065 had their seats abroad: the tie says which part of these islands they held. The Republic of South Maluku Q1414395, Netherlands New Guinea Q941881 and the federal states of 1946 to 1950 (East Indonesia Q2625496, East Sumatra Q1192437, Pasundan Q7143131, Madura Q2382633, South Sumatra Q12500249, East Java Q19729673) have their items' years and no word on their right to exist.
   - `out`, with the reason: South Vietnam Q180573, the Netherlands Q55 and the Malayan Union Q976099 (“no state of these islands”); Hamengkubuwono Q1050326 (“a line of rulers of the Yogyakarta Sultanate”); the families Q3530046, Q14933730, Q63384199, Q110952544, Q136505284 (“a family, no state”); the list Q12480651; the peoples Q26242348, Q28725642, Q65211360, Q109090457, Q113222289 (“a people, no state”: a `group` may come with N-53); Tawalisi Q7689209 and Salakanagara Q2673941 (“known from one tale alone”).
   - The 81 rows without an English label: write a label of `others` only where the item has an Indonesian one, and else leave the row out. The number stands in the pull request. After the plan the importer names every state that stands in no list: put each into one.
3. **The flag `contested`** comes from `contested` of `ingest/places.json` for places and of `ingest/wikidata.json` for persons, events and all others (it comes with E-03), with rows `["Q…","label as it stands in the data","reason"]`. A record made by hand has `"flags":["contested"]` in its list. `schema/caution.json` flags nobody. A flagged record has no page until its frame is written and read. At least these rows, each with the row of the frames as its reason:
   - 1965: Q1643006, Q799299. Papua: the New York Agreement Q2822794, the Act of Free Choice Q343049, Trikora Q4272542, the battle of the Arafura Sea Q2219250, the protests of 2019 Q66594425. East Timor: Q2583734, Q2665403.
   - 1945 to 1949: the Revolution Q1332160, Surabaya Q26496, Medan Q16208784, Ambarawa Q13095653, Margarana Q19752611, Bandung Sea of Fire Q2754428, Q3354066, Q7891770, Q278039, the offensive of 1 March 1949 Q5471529, Rawagede Q2755792, the South Sulawesi campaigns Q15631408 and Q19730590.
   - Colonial violence: Batavia in 1740 Q1150578, the Java War Q2045508, Lombok 1894 Q2201391, the Aceh War Q277450, the conflict in Aceh Q2670013, the operations of 2003 Q12269712, Simpang KKA Q12981987, the Padri War Q2725993.
   - The Japanese years: the occupation Q702310, the revolt at Blitar Q30672918.
   - May 1998 Q2749287; Maluku Q6744954, Poso Q4198279, Sampit Q4208419, Sambas Q16556620, Tanjung Priok Q7683431, Talangsari Q7406798; transmigration Q1684572.
   - The bombings since 2000: Q86584 and the items of N-52 (Q2869977, Q4597766, Q891884, Q12476870, Q4601059, Q569203, Q4603198, Q1759144, Q4603220, Q4604929, Q569255, Q4604745, Q2072278, Q4620745, Q56391763, Q18711518, Q22067779, Q27902511, Q109440974, Q30041275, Q53327666, Q75837402, Q106371769, Q106235302, Q106308826, Q115623724), and every later one that the import brings.
   - Belief: the nine saints Q2854751, the Ahmadiyya in Indonesia Q4695650, Shia Islam in Indonesia Q7495953.
   A person who only took part in such an event is not flagged: the frame stands on the event. Sukarno Q76127, Suharto Q44819 and Habibie Q76156 keep their pages with their offices and years; what the frames govern stands on the framed pages alone.
4. **The voyage of a person, a state and an event** (`schema/record-fixes.json`, `rels`). By its years alone `chapterForYear` gives a record to the shortest voyage that holds the year, so Majapahit (1293) falls into the harbour sultanates and Sultan Agung into the Company's voyage. Write one row for each of these that the plan puts elsewhere: `{"wikidata","label","pred":"in_period","target":"period/…","targetLabel","alone":true,"src","says"}`; `says` is the sentence that ties the person to the state (“Wikidata names Hayam Wuruk as king of Majapahit.”), `src` its item.
   - To `period/kingdoms-of-east-java`: Majapahit Q49326; Kertanegara Q47279, Raden Wijaya Q49334, Gayatri Q12483602, Jayanegara Q6167549, Tribhuwana Q3631722, Gajah Mada Q49329, Hayam Wuruk Q29085, Wikramawardhana Q12452603, Suhita Q4128812, Adityawarman Q429584, Mpu Prapanca Q49338, Mpu Tantular Q108887941; the Mongol fleet of 1293 Q2672432, Bubat Q4201090, Regreg Q12504843; the Nagarakretagama Q49335, the Sutasoma Q3631717, the Pararaton Q1293647; Padang Roco Q47679, the Amoghapasa inscription Q4747476, the Prajnaparamita Q24906386, Trowulan Q962410, Penataran Q2491478, Sukuh Q3101506, Cetho Q2735629, Jawi Q6166127, the Singhasari temple Q3517621, Bajang Ratu Q11112539.
   - To `period/harbour-sultanates`: Banten Q734867, Banjar Q1660566, Pajang Q2390716, the Mataram Sultanate Q402145, Johor Q1150344, Jambi Q1679856, Bima Q2817348, Sambas Q3109927; Iskandar Muda Q375774, Iskandar Thani Q4264509, Taj ul-Alam Q7676752, Nurul Alam Q12500116, Zakiatuddin Q12525432, Zainatuddin Q12525394, Alauddin al-Kahar Q4708856, Keumalahayati Q4264466; Trenggana Q2167432, Ratu Kalinyamat Q4262241, Sunan Gunungjati Q4201195, Kudus Q5261519, Kalijaga Q4201251, Giri Q4201082, Fatahillah Q2963287, Maulana Hasanuddin Q12497581, Maulana Yusuf Q6792439, Ageng Tirtayasa Q2914017, Sultan Agung Q1771129, Amangkurat I Q2270649; Alauddin of Gowa Q12517311, Hairun Q12491587, Baabullah Q48981459; Hamzah Fansuri Q4189184, Nuruddin ar-Raniri Q7070303, Abdurrauf of Singkil Q3958235, Yusuf al-Makassari Q775069, Burhanuddin Ulakan Q12478008.
   - Hasanuddin of Gowa Q1616295, Trunajaya Q12522411 and the treaties with the Company stay in the voyage of the Company.
5. **The four files on rule, words and names.** Their shapes stand in `fixture/schema/` of the engine.
   - `schema/rulers.json`, `offices`: these twelve offices of rule, counted in `index/must-not-miss/rulers-by-state.json`, each as `{"id":"<state>","wikidata":"<office>","label":"<label>"}`:

     | Office, as its label stands | Q number | Rule of |
     |---|---|---|
     | Governor-General of the Dutch East Indies | Q1432239 | `state/netherlands-indies` |
     | President of Indonesia | Q11755916 | the state of Q252 |
     | King of the Medang Kingdom | Q28152202 | `state/mataram-kingdom` |
     | Susuhunan | Q2356640 | `state/mataram-sultanate` |
     | Susuhunan of Surakarta | Q121408632 | the state of Q2122499 |
     | Sultan of Yogyakarta | Q4437068 | the state of Q2114397 |
     | Sultan of Banten | Q28471281 | `state/banten-sultanate` |
     | Sultan of Banjar | Q12517316 | the state of Q1660566 |
     | Sultan of Ternate | Q19587238 | `state/ternate-sultanate` |
     | Sultan of Siak | Q28472312 | the state of Q2988765 |
     | Sultan of Pontianak | Q53952251 | the state of Q3048747 |
     | king of Badung | Q122114995 | the state of Q25462868 |

     `sultan` Q43292 names no state: it counts only where the statement has a jurisdiction, and `jurisdictions` holds the states of `line` and `others` for it. `about_dates` is {"qualifier":"P1480","values":[{"wikidata":"Q5727902","label":"circa"}]}. An office of a regent, a mayor, a resident, a governor of a province or a rector is no rule and gets no row. `reigns` stays empty: the years of Aceh's and Gowa's rulers come with N-16 and N-23, each from a printed page. The word of the slice for the rule of Aceh stays in its hand list.
   - `schema/values.json`: the plan prints every word for an occupation, an office and a title that no reader has read. The rule: a plain word for a work, an art, an office or a rank goes into `known`; a second word for the same goes into `as`, with the first; a word for a crime, an accusation, a faith, a family tie or a people goes into `out`. The second reader reads the whole list of `out` and every row of `as`.
   - `schema/names-guard.json`: `salt` stays “indonesia”; `insults`, `slurs`, `reviewed` and `wrong` stay as they are for the plan. The writer reads the aliases of the 1,500 persons of the check list in the plan's report. A name that is an insult gets its word as a hash, made with `wordHash` of `tools/ingest/lib/names-guard.ts`, never in letters; a true stage name or birth name that the guard dropped goes into `reviewed`. The second reader checks both lists against the report.
   - `schema/wikidata-types.json` is not written: the engine's table is enough, and an item whose type has no row is left out and counted. A type with 50 items or more that would bring a class of this museum's documents goes as one row into `docs/work-orders/QUESTIONS.md`.
6. `schema/first-rank.json`: `person`, `event` and `monument` get the slug of every person, event and monument that stands under “Names that must have a page” in N-10 to N-19a and has 25 sitelinks or more in `index/wikidata/compact.jsonl.gz`. The engine gives importance 1 to these alone. For each write a row under `none` of `schema/picture-links.json` with `id` and `why` “No picture is imported yet; order N-06 brings the pictures.”, as `event/banda-1621` has it.
7. Write `ingest/wikidata.json`: `v` 1; `max_records` 80000; `aliases` {"en":8,"other":4}; `imp` [40,10]; `person_needs` ["enwiki","arwiki","office"]; `living_needs` ["must-not-miss","imp-1","imp-2"]; `patterns` true; `keep` and `leave_out` empty at first; `contested` with the rows of step 3. The largest types without a class are schools, about 163,000 items: they stay skipped.
8. Add the step `wikidata` after `im`. Plan, read, import, as “Run an import” says.
9. The offices of today are not the museum's subject: a holder of a present office is kept only by the test of the living. About 768 of the 1,500 persons of the check list are living or have no year; the report counts them, and nobody lifts the test.
10. Read `ingest/reports/joins.md` whole, and the list “the test of must-not-miss” of `ingest/reports/wikidata.md`. Write `docs/work-orders/proof/N-04-must-not-miss.md`: each state, person, event and work of the lists with its record, or the reason why it has none. The sample of the second reader goes into `docs/work-orders/proof/N-04-reader.md`. A name of an organisation that the hard block covers is not written into the table: its row has the Q number and “left out by the rule”.
11. Second reader, then repair, then the end of “Run an import”.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A member or a leader known only as such of an organisation that the hard block covers has no record. The report says a number.
- An event of the kinds `massacre`, `expulsion`, `famine` or `persecution` has a record and no text until its frame's order writes it.
- The label of an event uses the words of the frames: “The killings of 1965 and 1966”, “The war of independence, 1945 to 1949”, “The Dutch military offensives of 1947 and 1948”, “The Aceh War”, “The years of Indonesian rule in East Timor, 1975 to 1999”, “The vote of 1969 in Papua”. A label of Wikidata that uses a word of the last column of the frames is changed by a row in `labels` of `schema/record-fixes.json`.
- The armed movement of West Java, 1949 to 1962, and the militias of 1999 in East Timor have no record under a name.
- Relations of kin of persons who may be living are dropped.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- two rulers hold one office in the same years and both statements have a source;
- an item is an organisation that fails the naming test of the frames, section 3: write its number, not its name.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-04-must-not-miss.md 2679` | one row for each of the 235 states, 1,500 persons, 444 events and 500 works: Q number, label, class, and last the record or the reason; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-04-reader.md 200` | 200 rows, 0 open; every fault is repaired in the settings |
| `python3 -I docs/work-orders/proof.py contested` | 0 records of the two lists without the flag; each row without a record is named in the pull request |
| `python3 -I docs/work-orders/proof.py voyages N-04` | 0 of the Q numbers of step 4 with a record in another voyage than step 4 says |
| `node .engine/bin/museum.ts private:check` | 0 |
| `npm run check`, `npm run build`, `npm run check:built` | all pass |
| `node .engine/bin/museum.ts graph:plan` | at most 144,500 nodes and 289,000 relations (85% of the limits) |

## Hand back

“Hand back, in every order” of this folder's README. Also: records by class; what the name guard and the odd-facts pass dropped, as numbers; the one number of the private lists; records by voyage.
