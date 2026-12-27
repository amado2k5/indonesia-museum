# The work orders of Tanah Air, the museum of Indonesia

This folder holds 63 work orders that turn the thin slice into the whole museum: 11 for its foundation (A), 47 for its content (B)
and 5 for the opening and after it (C). Whoever takes an order needs that order, this file, and the documents that the order names, and nothing else.

The rules of `docs/work-orders/README.md` of the engine apply to every order. `docs/engineering/05-editorial-frames.md` stands above every order:
its words are used to the letter. An order that begins writes its line in `STATE.md`; a question goes into `QUESTIONS.md`.

**What binds an order is its own text and this file.** A year, a name or a title that stands in an order without a source beside it is a help for the search, not a
fact: it goes onto a page only from a source that was read.

**The rows of the frames in these orders** are copied from `docs/engineering/05-editorial-frames.md` as this folder was merged with it. Where the file has another word on the day of the work, the file's word holds. Where a row has two
kinds, the first letter is the kind of the record.

## All orders, in the order of work

“Needs” names orders of this folder (N) and orders of the engine (E). The full wording stands in the head of each order.

| ID | Title | Needs | May run beside | Model | Second reader | Size |
|---|---|---|---|---|---|---|
| N-01 | [The base lists](N-01-base-lists.md) | the thin slice (merged as pull request 14) | nothing: every other order of this folder waits for it | Sonnet | no | 11 voyages, 7 island groups, 15 holders, 30 sources; 6 web sources of the slice whose pages were not saved … |
| N-02 | [Places: the gazetteer](N-02-places.md) | N-01; E-01; E-09 | N-08; both write `ingest/order.json` | Sonnet | no | Measured on 26 December 2026 in `index/wikidata/`: 720,684 items, 87,612 of them places, 82,677 with a … |
| N-03 | [islam.museum's records of the islands](N-03-islam-museum-records.md) | N-02; E-02 | N-08; both write `ingest/order.json` | Haiku | no | 98 records, measured in `contracts/im.md`, section 8. The sources of these records come with them |
| N-04 | [States, rulers, persons, events and works](N-04-states-rulers-persons.md) | N-03; E-03 | N-08; both write `ingest/order.json` | Sonnet | yes: the whole join report, the dropped names, and a sample of 200 … | Measured on 26 December 2026 in `index/must-not-miss/summary.json`: 235 states and dynasties, 28 state keys … |
| N-05 | [Objects from the open collections](N-05-objects.md) | N-04; E-13 | N-08; both write `ingest/order.json` | Sonnet | yes: 100 objects chosen as every n-th, each against its holder's … | Measured on 27 December 2026 in the manifests: `rijksmuseum` 10,348 records, `met` 1,453 with 1,453 pictures … |
| N-06 | [Pictures](N-06-pictures.md) | N-05; E-14 | N-07 and N-08; all three write `ingest/order.json` | Sonnet for the import; Opus for every look | yes: an independent reader for every protective flag that was … | Measured on 27 December 2026: pictures of `met` 1,453, `cleveland` 142, `wellcome` 87. Planned by the ground … |
| N-07 | [Sea routes and roads](N-07-routes.md) | N-02; E-12 | N-03 to N-06; all write `ingest/order.json` | Sonnet | no | 9 routes by hand (the list of “Steps”); the engine's contract names three of them, and says that the harvest … |
| N-08 | [The library: books, articles, inscriptions](N-08-library.md) | N-01; E-10; E-11 | N-02 to N-07; all write `ingest/order.json` | Sonnet | no | Measured on 27 December 2026: `dharma` 511 files, `wikisource` 370 and `id-wikisource` 26, `zenodo` 109 … |
| N-09 | [Flags, gaps, and the sharing out of the accounts](N-09-flags-and-gaps.md) | N-03; N-04; N-05; N-06; N-07; N-08 | nothing: it reads every record; N-09a and N-09b may still run, because they write no … | Sonnet; the second reader Opus | yes: every record that is flagged never shown, human remains, modern … | every record of `data/`, counted with `wc -l data/*/*.jsonl`; estimated 30,000 to 90,000 after N-05, from the … |
| N-09a | [The page of accounts, the cards, and the page types that the slice lacks](N-09a-page-types-and-cards.md) | N-01 | N-02 to N-09 and N-09b: it changes the theme and no record; it shares … | Opus | no | 6 page types without a template of their own (2.13, 2.18, 2.19, 2.21, 2.26, 2.27), 1 list of cards, 1 … |
| N-09b | [Open sources for the framed pages](N-09b-open-sources-for-the-framed-pages.md) | N-01 | every other order of group A: it reads the harvest and the web, and changes no record. It … | Opus | yes: a fresh Sonnet opens every fifth row | 38 pages with 65 needed accounts that are not in hand; at most 20 minutes a page, so 13 hours at the most. … |
| N-10 | [Voyage 1: Before the sailors](N-10-before-the-sailors.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes: every age in years, and every sentence about human remains | estimated: 20 to 35 accounts, from 12 names below and the sites of the check lists that lie before 2000 BCE. … |
| N-11 | [Voyage 2: The first sailors](N-11-first-sailors.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes: every sentence about where people came from | estimated: 12 to 25 accounts, from 5 names below and the megaliths and sites of the check lists. The exact … |
| N-12 | [Voyage 3: Bronze drums](N-12-bronze-drums.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes: every date, and every sentence about what a drum was for | estimated: 12 to 25 accounts, from 6 names below, the objects of the open collections and the sites of the … |
| N-13 | [Voyage 4: Letters from India](N-13-letters-from-india.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes: every reading of an inscription against the edition | estimated: 12 to 25 accounts, from 10 names below and the inscriptions of `dharma`. The exact number of … |
| N-14 | [Voyage 5: Srivijaya and the temple builders of Java](N-14-srivijaya-and-the-temple-builders-of-java.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes: every sentence about religion, and every date of a temple | estimated: 35 to 60 accounts, from 28 names below and the objects of `met`, `rijksmuseum` and `cleveland` … |
| N-15 | [Voyage 6: The kingdoms of East Java](N-15-kingdoms-of-east-java.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes: the card, and every sentence about how far Majapahit reached | estimated: 45 to 70 accounts, from 41 names below and the objects of `met` and `rijksmuseum` from East Java. … |
| N-16 | [Voyage 7: The harbour sultanates](N-16-harbour-sultanates.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes: every sentence about faith, about a scholar's teaching and about … | estimated: 70 to 110 accounts, from 62 names below. The exact number of accounts is the row count of this … |
| N-17 | [Voyage 8: The spice race and the Company](N-17-spice-race-and-the-company.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes, both readers: every sentence about violence, enslavement and … | estimated: 45 to 75 accounts, from 36 names below and the objects of `rijksmuseum` of 1600 to 1800. The exact … |
| N-18 | [Voyage 9: The Netherlands Indies](N-18-netherlands-indies.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes, both readers: every sentence about violence, forced labour and … | estimated: 70 to 120 accounts, from 55 names below; 165 persons of the check list lie in this voyage by their … |
| N-19 | [Voyage 10: Japanese rule and the war of independence](N-19-japanese-rule-and-the-war-of-independence.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes, both readers: the whole page against the frames “The Japanese … | estimated: 30 to 50 accounts, from 32 names below; 22 persons of the check list lie in this voyage by their … |
| N-19a | [Voyage 11: The Republic](N-19a-republic.md) | N-09; N-09a | every other order of group B; it shares `schema/voyages.json`, `site/data/pages.json` … | Opus | yes, both readers: every sentence about a living person and about the … | estimated: 60 to 100 accounts, from 39 names below; 452 persons of the check list lie in this voyage by their … |
| N-20 | [The island group Sumatra](N-20-sumatra.md) | N-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 90 to 140 accounts of places, from 373 of the 1,000 best-known places. The exact number of … |
| N-21 | [The island group Java and Madura](N-21-java-and-madura.md) | N-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 90 to 130 accounts of places, from 269 of the 1,000 best-known places. The exact number of … |
| N-22 | [The island group Kalimantan](N-22-kalimantan.md) | N-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 50 to 75 accounts of places, from 82 of the 1,000 best-known places. The exact number of accounts … |
| N-23 | [The island group Sulawesi](N-23-sulawesi.md) | N-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 50 to 80 accounts of places, from 82 of the 1,000 best-known places. The exact number of accounts … |
| N-24 | [The island group Bali and Nusa Tenggara](N-24-bali-and-nusa-tenggara.md) | N-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 50 to 80 accounts of places, from 86 of the 1,000 best-known places. The exact number of accounts … |
| N-25 | [The island group Maluku](N-25-maluku.md) | N-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 40 to 60 accounts of places, from 34 of the 1,000 best-known places. The exact number of accounts … |
| N-26 | [The island group Papua](N-26-papua.md) | N-09 | every other order of group B; it shares `ingest/places.json` and `ingest/order.json` with … | Opus | no | estimated: 35 to 55 accounts of places, from 61 of the 1,000 best-known places. The exact number of accounts … |
| N-30a | [Peoples of Sumatra and Java: Acehnese, Batak, Minangkabau, Javanese, Sundanese](N-30a-peoples-of-sumatra-and-java.md) | N-09; N-09a; N-09b | every other order of group B but N-30a to N-30d: these four run one after the other … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page, with the sources open: neither … | 5 pages, each of 400 to 700 words and at least 5 citations. Counted from the labels in section 1 of the … |
| N-30b | [Peoples from Madura to Makassar: Madurese, Balinese, Dayak, Bugis, Makassar](N-30b-peoples-from-madura-to-makassar.md) | N-09; N-09a; N-09b; N-30a | every other order of group B but N-30a to N-30d: these four run one after the other … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page, with the sources open: neither … | 5 pages, each of 400 to 700 words and at least 5 citations. Counted from the labels in section 1 of the … |
| N-30c | [Peoples of the east and of the towns: Moluccan, Wandan, Papuan, Chinese Indonesian, Hadrami Arab, Indo-European](N-30c-peoples-of-the-east-and-of-the-towns.md) | N-09; N-09a; N-09b; N-30b | every other order of group B but N-30a to N-30d: these four run one after the other … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page, with the sources open: neither … | 6 pages, each of 400 to 700 words and at least 5 citations. Counted from the labels in section 1 of the … |
| N-30d | [Followers of the indigenous beliefs, Ahmadi, Shi'i](N-30d-beliefs-and-communities-of-faith.md) | N-09; N-09a; N-09b; N-30c | every other order of group B but N-30a to N-30d: these four run one after the other … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page, with the sources open: neither … | 3 pages, each of 400 to 700 words and at least 5 citations. Counted from the labels in section 1 of the … |
| N-31 | [Scripts and languages](N-31-scripts-and-languages.md) | N-08; N-09; N-09a | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl` … | Opus for the texts; Sonnet for the records | no; each text in a script is compared with its source letter by … | 10 scripts and 14 languages: 24 new pages. The scripts are counted from `docs/engineering/01-concept.md` … |
| N-32 | [Verse](N-32-verse.md) | N-08; N-31 | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl` … | Opus; the reader Opus | yes: every poem against both printed pages, letter by letter | the number of rows of `docs/work-orders/free-verse.md`, which N-08 makes. Four pairs of text and translation … |
| N-40 | [Picture stories: the choice of the next nineteen](N-40-stories.md) | N-09; N-07 for the routes | every other order of group B; it shares `site/addresses.lock` | Opus | no: no story touches a subject of the frames | a list of 30 candidates; 19 are chosen, because the plan asks for 20 stories and the slice has one (`grep -n … |
| N-40a | [Picture stories 1 to 6](N-40a-stories-1-to-6.md) | N-40; N-06 for the pictures | every other order of group B, the other two orders of stories among them; it shares … | Opus | no: no story touches a subject of the frames | Six stories of 350 to 900 words, each with four to eight leaves of at most 120 words |
| N-40b | [Picture stories 7 to 12](N-40b-stories-7-to-12.md) | N-40; N-06 for the pictures | every other order of group B, the other two orders of stories among them; it shares … | Opus | no: no story touches a subject of the frames | Six stories of 350 to 900 words, each with four to eight leaves of at most 120 words |
| N-40c | [Picture stories 13 to 19](N-40c-stories-13-to-19.md) | N-40; N-06 for the pictures | every other order of group B, the other two orders of stories among them; it shares … | Opus | no: no story touches a subject of the frames | Seven stories of 350 to 900 words, each with four to eight leaves of at most 120 words |
| N-50a | [The killings of 1965 and 1966, and the years of detention](N-50a-the-killings-of-1965.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 3 pages and 2 cards; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the … |
| N-50b | [Batavia in 1740, the Java War, the cultivation system, Lombok in 1894, Bali in 1906 and 1908](N-50b-colonial-wars-and-forced-crops.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 5 pages; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the rows of the … |
| N-50c | [The war of independence, 1945 to 1949; South Sulawesi; Rawagede](N-50c-the-war-of-1945-to-1949.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 3 pages and 1 card; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the … |
| N-50d | [Aceh, 1873 to 2005; Japanese rule, 1942 to 1945](N-50d-aceh-and-japanese-rule.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 3 pages; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the rows of the … |
| N-50e | [May 1998; the laws on Chinese Indonesians; the transmigration](N-50e-may-1998-and-the-transmigration.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 3 pages; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the … |
| N-50f | [Maluku, Poso, Sambas and Sampit, Tanjung Priok](N-50f-maluku-poso-kalimantan-tanjung-priok.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 5 pages; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the … |
| N-51 | [Papua since 1962, the vote of 1969; East Timor, 1975 to 2002, the vote of 1999](N-51-papua-and-east-timor.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 4 pages and 1 card; the core of each page 400 to 600 words, each account 100 to 200 words. Counted from the … |
| N-52 | [The bombings of the 2000s](N-52-the-bombings-of-the-2000s.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 2 pages; the core of each page 150 to 400 words, each account 100 to 200 words. Counted from the rows of the … |
| N-53 | [Peoples for whom the museum has no label yet](N-53-peoples-without-a-label.md) | N-09b; N-30a; N-30b; N-30c; N-30d | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes: the list by one reader; every page by two fresh readers | a list of 40 or more peoples, counted from the items below; a page only for those with a published source of … |
| N-54a | [The nine saints, Borobudur and Prambanan, the Queen of the South Sea, the first kings of the chronicles](N-54a-saints-temples-and-first-kings.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 4 pages; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the … |
| N-54b | [How Islam came to the islands; the Padri War; traditionalists and modernists](N-54b-how-islam-came-and-the-padri-war.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 3 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the … |
| N-54c | [The Ahmadis and the Shi'a in the law of Indonesia; Aceh's religious law](N-54c-ahmadis-shia-and-religious-law.md) | N-09; N-09a; N-09b; N-30d | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 3 pages; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the rows of the … |
| N-55 | [The Lombok treasure and its return; things taken in war; ancient human fossils; the dead in the customs of Toraja, Trunyan and Sumba](N-55-collections-remains-and-the-lombok-treasure.md) | N-09; N-09a; N-09b | every other order of group B; it shares `schema/perspectives.json` … | Opus; reader A Opus, reader B Sonnet | yes, two fresh readers for every page and every card, with the … | 4 pages and 1 card; the core of each page 300 to 600 words, each account 100 to 200 words. Counted from the … |
| N-60 | [Maps of land and water](N-60-maps.md) | N-02; N-07; E-09; E-15 | every order of groups A and B after N-07; it changes `geop` of a few records of the slice … | Sonnet; Opus for the page | yes: a fresh reader looks at the moving map at four places, and uses … | the frame `[94.5,-11.5,141.5,6.5]` of `museum.json` with an edge of 2° and 1.5°, zooms 4 to 12: 11,778 tiles … |
| N-61 | [The finding page: names, spellings, guides](N-61-search.md) | N-09; N-31 for the names of languages and scripts | every other order of group B; it changes `schema/search.json` and … | Sonnet | no | 45 guides, 20 typed queries, 40 known people (the plan of this museum; the floors of the slice are 1, 20 and … |
| N-62 | [The passage service and its limits](N-62-graph.md) | N-09 | every other order of group B; it writes no file that they share but … | Haiku | no | the number of records after N-09; limits 170,000 nodes and 340,000 relations (85% is 144,500 and 289,000). … |
| N-63 | [The chart, the landing pages and the crossings](N-63-landing-pages-and-home.md) | N-10, N-11, N-12, N-13, N-14, N-15, N-16, N-17, N-18, N-19, N-19a; N-20, N-21, N-22, N-23, N-24, N-25, N-26; N-09a; N-30a, N-30b, N-30c, N-30d; N-31 … | N-50a to N-55, N-61, N-62; it shares `site/strings/en.json` with N-64 | Opus for the words; Sonnet for the templates | no; a fresh reader comes in N-71 | the nine landing pages of `docs/engineering/03-information-architecture.md`, sections 2.1 to 2.6 and 2.28 to … |
| N-64 | [The pages about the museum](N-64-pages-about-the-museum.md) | N-09; N-08; N-06; N-60 for the credits of the maps | every other order of group B; it shares `site/strings/en.json` with N-63 | Opus; the reader Opus | yes: every claim against a count or a file, every credit against its … | 9 pages, whose words stand in `site/strings/en.json` as `ta.about.<page>.<n>`: 31 paragraphs or labels today … |
| N-65 | [The lines of the seven island groups](N-65-the-lines-of-the-groups.md) | N-05; N-09 | every other order of group B; no other order of this group writes `ingest/unit-lines.json` | Opus; the reader Sonnet | yes: every line against its source, and every line on Papua, Maluku … | 7 groups by 11 voyages: 77 entries, counted from `units` of `schema/admin.json` and `chapters` of … |
| N-70 | [Every screen and every reader](N-70-every-screen-and-every-reader.md) | all of group B: N-10, N-11, N-12, N-13, N-14, N-15, N-16, N-17, N-18, N-19, N-19a, N-20, N-21, N-22, N-23, N-24, N-25, N-26, N-30a, N-30b, N-30c … | nothing: it reads and repairs the whole site | Sonnet; Opus for what a screen reader hears | no | 36 pages by six screens by two themes: 432 looks, and the whole site by `check:browser`. The 36 are one for … |
| N-71 | [Ready to open](N-71-ready-to-open.md) | N-70, which needs all of group B: N-10, N-11, N-12, N-13, N-14, N-15, N-16, N-17, N-18, N-19, N-19a fill the floors of the voyages; these, N-20 … | nothing | Sonnet; the reader Opus | yes: a fresh reader who has seen nothing of this folder walks the … | 8 journeys, 5 workflows, one list of launch checks |
| N-72 | [After the first deploy](N-72-after-the-first-deploy.md) | N-71; the founder's first deploy to production | N-81 | Sonnet | no | one deploy; a second one of at most 50 changed files; 36 pages on two screens: 72 looks |
| N-80 | [The final import](N-80-final-import.md) | N-09; N-65; `HARVEST-STATUS.md` gives Indonesia as FINAL. Its last step, `check:launch`, needs the orders that fill the floors: N-02, N-06, N-10 … | N-70 to N-72 wait for it when it starts first; else nothing | Sonnet; Opus for the looks and the reader | yes: the report of removed records, and every new picture that waits … | the difference between the count of that day and the counts in the pull requests of N-02 to N-08. On 27 … |
| N-81 | [The second language: Indonesian, ten pages](N-81-second-language.md) | N-63 | N-72; N-80 | Opus; the reader Opus, and a person who speaks Indonesian if the founder names one | yes: a reader of Indonesian, with the English page beside it | 10 pages and the strings of `site/strings/en.json` (counted with `grep -c '": "' site/strings/en.json` on the … |

## What can run at the same time

- **First N-01, alone.** Then **N-02**, and beside it **N-08**, **N-09a** and **N-09b**. **N-09b needs N-01 alone and runs beside all the others of group A:** it searches, and touches no record. The orders with framed pages (N-30a to N-30d, N-50a to N-55) wait for its table. **N-07** follows N-02 and may run beside N-03 to N-06.
- **N-03, N-04, N-05 and N-06 run one after the other,** because each reads the records of the one before. They and N-02, N-07 and N-08 all write
  `ingest/order.json`, `ingest/stamps.json` and `ingest/state.json`: whoever merges second runs the import again on the new `main`.
- **N-09 stands alone** but for N-09a and N-09b. Nobody writes an account before it is merged.
- **After N-09, N-09a and, for a framed page, N-09b the orders of voyages, island groups, communities, scripts and frames may run beside each other.** Each touches only its own texts.
  Some files are shared: “Files that several orders write” names them and says who waits. Merge `main` before the pull request.
- **N-30a, N-30b, N-30c and N-30d run one after the other:** all four write `ingest/selected/communities.json`.
- **Good first orders of group B:** N-16 (the slice is its base), N-25 (Banda is finished), N-20 and N-21 (the most records), N-31, N-51 (its words stand
  beside every map with Papua in view).
- **Best after others:** N-14 after N-54a, N-16 after N-54b, N-18 after N-50b, N-19 after N-50c and N-50d, N-19a after N-50a, N-50e, N-50f, N-51 and N-52, N-54c after
  N-30d, N-40a to N-40c after N-40, N-63 after all voyages, groups and communities, N-31 and N-40, N-64 after N-60, and N-65 as late as it can, because every record that comes after it can turn a
  “none” into a line.
- **N-70, N-71 and N-72 stand at the end, one after the other.** N-80 runs when the harvest is FINAL and N-65 is merged, but not while N-70 or N-71 is open; its
  last step, `check:launch`, waits for every order that fills a floor (the table in N-71).
- **The machine is shared:** one full build or one import at a time on it. Writing and reading can go on beside.

## Open for the founder

Two questions, 1 and 3. The founder's decisions of 26 December 2026 (E25 in the engine) are not asked again; the seven sentences of section 4 of the frames are among them.
Until an answer is there, the stricter reading holds, as each row says.

| No. | Question | Answers to choose from | Waits | Until the answer |
|---|---|---|---|---|
| 1 | From which source are the lines drawn that states dispute, on land in Papua, Timor and Borneo and on the sea? | (a) From geodata of the United Nations, after its terms are cleared in writing. (b) From the public-domain boundary data of the United States Department of State, named beside the map. (c) No line, for good: the sentence alone. | N-60, for the lines only | No line is drawn. The sentence of N-60 stands beside the map. |
| 3 | Does the founder write to the holders whose collections are closed to programs, or free only with a permission: the National Archives (ANRI), DREAMSEA, the Wereldmuseum, the courts of Java, the heritage registers? And does a person download by hand the data of GLOBALISE and of Dutch-Asiatic Shipping, which their hosts give to browsers alone? | (a) Both. (b) The downloads, and no letters. (c) Neither. | nothing | All of them are links only. Nobody writes to anybody. |

**Decided by the lead on 27 December 2026, and written into the orders** (the numbers 2, 4, 5 and 6 of the first list):

- **2.** The frame “The bombings of the 2000s” covers the bombings from 2000 to the present, in one neutral form (N-52).
- **4.** The speech of 1 June 1945 and the charter of 22 June 1945 are not published whole: cited, at most 40 words quoted from each, with a link to a page of the state (N-08, N-19).
- **5.** The killing of the Chinese of Batavia in 1740 gets a row in the frames, kind A, by the pattern of Banda 1621. N-50b writes the page.
- **6.** The forced labourers, the women forced into military brothels and the internees of 1942 to 1945 each speak under a label of their own (N-50d).

The row of 5 and the labels of 6 stand in `docs/engineering/05-editorial-frames.md`, sections 1 and 2.

**Settled before, and written into the orders:** the first language after English is Indonesian (the founder's decision 3; N-81); the armed Papuan independence movement is described and not
named (the founder, 26 December 2026); the order of the accounts follows the rows of the frames; the stories are chosen by count (N-40); a people with a published
source of its own gets a label (N-53); the articles from the host of the journals of BRIN may be cited (N-01, and each order that uses them); “CC BY-IGO” without a version is a link only; an Arabic book printed in 1931 or later is cited, and no
page of it is shown.

## Passages that several orders share

An order points to a passage by its heading. The passage then belongs to the order, word for word.

### How a website is opened

The founder decided on 27 December 2026 that every website is opened in Chrome on their Mac, single pages and large collections alike.

- **In Chrome, with the browser tools.** No API of a website, no `curl`, no `wget`, no script that asks a website for pages, and no header of our own: Chrome sends its own.
- **`https://<host>/robots.txt` first,** in Chrome too, and written down with its day. **It no longer closes a site to a visit in Chrome:** the founder decided on 27 December 2026, in this project's own chat, that sites whose `robots.txt` turns AI readers or programs away may be visited in Chrome on their Mac, and files downloaded from them, under their authority. It still binds every script and program, without exception. Where an order says that a host is "closed to us" because of its `robots.txt` or names `schema/closed-sites.json`, this line goes before it. Go gently there: one page at a time, only the pages that a named account needs, never a whole collection.
- **No login, no paywall, no bot check, no CAPTCHA.** Where one appears, or the site refuses the page (403), the page is closed to us, and no other way in is tried: write it down and go on. The licence of a file still decides whether it is published or only cited.
- **An AI is never denied.** If a site or a person asks whether an AI is at work, the answer is yes.
- **Tabs of your own,** closed when you are done. One session at a time works in the browser: ask for it by the mailbox. Never sign out, never change an account.
- **A download goes through Chrome too,** books included: the founder agreed to it on 27 December 2026. Only a work that is free to download and that its licence or its age lets us keep; no pirate copy; nothing that the manifests, the catalogue or the queues of the ground work already hold. The file goes from the download folder to `MUSEUM_OWN_RAW`, with its line in the manifest.
- **A scan without a text layer is read with Apple Vision** on the Mac, with `country-museums/tools/ocr_book.py`, one book at a time. The ground work reads its books on the same Mac: ask it by the mailbox before you start.
- **A large collection is the ground work's.** Its own downloads go on by script (the founder, 27 December 2026: "Keep downloads running"). Ask it by the mailbox for what is missing, write the request into `QUESTIONS.md`, and go on with what the harvest already holds.

This passage stands above every other line of these orders that speaks of opening a page.

### The engine

Phase B starts when the engine has its first version and `museum.json` names it. Then:

```sh
npm run engine
```

It puts the engine that `museum.json` names into `.engine`, which git ignores. If it stops, stop too, and tell. No order changes the pin in `museum.json`: the
lead moves it for all museums together. `museum <command>` in an order means `node .engine/bin/museum.ts <command>`, from the root of the museum.

### Work folders

Every command that imports needs these. `<id>` is the order's id in small letters, for example `n-02`.

```sh
export MUSEUM_WORK=/Volumes/country-build/work/<id>/indonesia
export MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw
export MUSEUM_OWN_RAW=/Volumes/country-build/work/indonesia/own
export MUSEUM_PRIVATE=/Volumes/LaCie/country-museums/private
export PLAYWRIGHT_SKIP_BROWSER_GC=1
mkdir -p "$MUSEUM_WORK"
```

- `MUSEUM_RAW` is read only. Nothing is ever written, moved or deleted there.
- `MUSEUM_OWN_RAW` holds the pages that were opened outside the harvest, one line each in `ingest/own-manifest.jsonl`. On 27 December 2026 neither the folder nor the
  manifest was there: N-01 makes both.
- `MUSEUM_PRIVATE` is read by the engine's tools alone. Never open, print or copy a file of it.

### Count the harvest

The later line of a path wins. The command prints number, source, kind and licence class, and then the sum.

```sh
timeout 60 python3 -I -c '
import json,glob,os,collections,sys
last={}
for f in sorted(glob.glob(sys.argv[1]+"/manifests/harvest_manifest*.jsonl")):
    if os.path.basename(f).startswith("._"): continue
    for l in open(f,encoding="utf-8"):
        if l.strip():
            d=json.loads(l); last[d.get("local_path")]=d
c=collections.Counter((d.get("source"),d.get("kind"),d.get("license_class")) for d in last.values())
for k,n in sorted(c.items(),key=lambda x:str(x[0])): print(n,*k,sep="\t")
print(len(last),"paths")' /Volumes/LaCie/indonesia-museum-raw
```

Counted on 27 December 2026 at 01:15 UTC, in 34 manifest files, while the harvest was growing: **32,973 paths.** It is a snapshot: count again.

| `source` | Paths | What |
|---|---|---|
| `mendeley` | 12,132 | 12,127 `dataset-file` (batik of Lasem and Nitik, carvings of Toraja, textiles of Gorontalo, a dictionary), 5 `metadata`; `cc-by` |
| `rijksmuseum` | 10,348 | `metadata`, `cc0`; no pictures yet |
| `met` | 2,907 | 1,453 `metadata`, 1,453 `image`, one list; `cc0` |
| `usgs` | 1,686 | earthquakes; `pd` |
| `wikidata` | 1,447 | 1,433 `entities`, 10 `entities-extra`, 4 `labels`; `cc0` |
| `pcl-maps`, `frus` | 776, 762 | old maps, 766 `us-gov` and 10 `pd`; the papers of the United States on foreign relations, `cc0` |
| `copernicus-dem-glo30`, `copernicus-dem`, `esa-worldcover` | 419, 122, 74 | for the map; `copernicus`, `cc-by` |
| `dharma` | 511 | inscriptions and texts; 313 `cc-by-sa`, 198 `cc-by` |
| `wikisource`, `id-wikisource` | 370, 26 | texts; `cc-by-sa`; 24 `official`, 2 `read-only` |
| `cleveland`, `wellcome`, `mia`, `aic`, `smithsonian`, `walters`, `penn-museum` | 285, 178, 162, 126, 9, 2, 1 | records, and pictures of Cleveland (142) and Wellcome (87) |
| `noaa-ghcn`, `noaa-ncei-hazards` | 110, 20 | weather, tsunamis, volcanoes; `us-gov` |
| `zenodo`, `globalise`, `hdx`, `nusax` | 109, 94, 84, 54 | data sets; each item states its licence |
| `article`, `brin`, `anu`, `pmc-oa` | 17, 15, 24, 9 | articles and books that were read; `cc-by`, `cc-by-sa` |
| `google-fonts`, `unicode` | 22, 20 | typefaces, `ofl`; charts of the scripts |
| `natural-earth`, `geoboundaries` | 9, 3 | for the map; `pd`; 2 `odbl`, 1 `cc-by` |
| `jdih-kemenkeu`, `wipolex`, `un`, `government.nl`, `world-bank` | 5, 2, 5, 2, 2 | laws and official papers; the five of `un` are `read-only` |

| `openstreetmap` | 1 | the extract of Indonesia, `/Volumes/LaCie/country-museums/osm/extracts/indonesia.osm.pbf`, 2,367,359,975 bytes, planet of 21 December 2026; `odbl`. Its line came an hour after the count above |

No line yet for `archive-org` (426 books are queued), Wikimedia Commons, or any scanned book.

### Read the state first

```sh
grep -n -i indonesia /Volumes/LaCie/country-museums/HARVEST-STATUS.md
```

On 27 December 2026 the row said **GROWING**. An order of group A runs when the row says GROWING, FINAL or HANDED OVER.
Write the state, the day and the count of paths at the head of the pull request. When a source that the order names has
no line yet, import what is there, list the source under "Not here yet" in the pull request, and send the request of the
order to `ground-work`. The rest comes with N-80.

### A book that is queued

On 27 December 2026 no scanned book was in the harvest: 426 books of archive.org stood in the queue of the ground work (349 and 77), and
`sources-raw/indonesia-books-report.md` says what each gives. A number such as `sjairkntamboeha00mustgoog` or `oapen-20.500.12657-32234` is the item's name at
archive.org. So:

1. Look first whether the book has come: `grep -l <number> "$MUSEUM_RAW"/manifests/*.jsonl`.
2. If not, **read the single pages that the text needs** at `https://archive.org/details/<number>`, after `https://archive.org/robots.txt`, and cite
   them by their printed page. The page that was opened gets its line in `ingest/own-manifest.jsonl` and its file in `MUSEUM_OWN_RAW`, as
   “Records by hand” says. Never fetch a whole book.
3. A **whole** book, for a table, an index or many pages, is asked of `ground-work` (“Ask the ground work”).
4. **No order waits for one book alone.** A sentence that only that book carries is left out, and the pull request names it.

### Where an open source is looked for

N-09b goes this way for every framed page, and each framed order after it for what is still missing. The places, in this order:

1. The harvest and `own/`: `grep -il <word> "$MUSEUM_RAW"/manifests/*.jsonl`, `ls "$MUSEUM_OWN_RAW"`; then the open books of archive.org that the orders name.
2. **Open studies:** DOAJ, OAPEN, DOAB, OpenEdition, the repositories and theses of universities in Indonesia, the Netherlands and Australia, and the open issues of a journal. Search the subject in Indonesian, English and Dutch.
3. The community's own associations, churches, mosques, foundations, archives and newspapers, in its own language too.
4. Ministries, the State Secretariat, the official journals and the debates of parliaments. The Dutch official journal, `zoek.officielebekendmakingen.nl`, let us in on 27 December 2026; its pages of results are closed to programs, single papers are not.
5. Wikisource and the Internet Archive, for texts out of copyright and for books that their publisher opened (“A book that is queued”).

The rules, for each of them:

- **`robots.txt` first,** in a command of its own; look at the answer; the page comes in a later command, and with a pause between two pages. “A text and its citations” says when a host is closed: then its address is a link, and nothing is taken from it.
- No login, no form, no way around a bot check or a pay wall, no mirror of a book in copyright. The hosts of `schema/closed-sites.json` and every host of the United Nations stay closed.
- **What was found on 26 and 27 December 2026:** `www.setneg.go.id`, `zoek.officielebekendmakingen.nl`, `www.thejakartapost.com`, `buddhazine.com`, `www.cambridge.org`, `speakingwhilefemale.co` and `www.asia-pacific-solidarity.net` let us in; `news.republika.co.id` and `www.awf.or.jp` have no
  robots file. OAPEN asks for ten seconds between two pages and closes its search. `www.mofa.go.jp` and `peraturan.bpk.go.id` refuse us; `peraturan.go.id` did not answer. As the orders of Syria's museum found, **Persée**, **HAL** and **eScholarship** are closed to our programs; the same article often stands on
  OpenEdition or on the journal's own site. Read each file again: it can change.
- **A page that is read is saved** to `MUSEUM_OWN_RAW`, with its line in `ingest/own-manifest.jsonl`, only when it is out of copyright or its licence is CC0, CC BY or CC BY-SA. Everything else, NC and ND among it, is read and cited: the address, the day and the place in the text are noted, and no copy is kept.
- **The academic account never rests on a book in copyright alone.** The first document is one that anyone can open; a book in copyright stands after it as “also, when it can be read”.
- A summary by a search engine or by another program is no reading. Whoever writes a row has opened the text and stands at the place.
- A source whose title or address the hard block catches is not cited, and it is not written down anywhere.

### What was asked of the ground work

The list goes to the ground work with the pull request that brought this folder; no order waits for a row of it. An order asks again, by “Ask the ground
work”, for what has not come. The orders of the frames name each document with its author or office, its title and its date, in the table “Each account and its document”; for a paper that was asked, these come from
general knowledge and are a help for the search: the paper itself decides. By subject:

| Subject | What the harvest lacked on 27 December 2026 | Orders |
|---|---|---|
| 1965 and 1966 | the report of the National Commission on Human Rights, 2012; the President's words of January 2023; Presidential Decision 153 of 1967; the laws on the ban and its repeal | N-50a |
| The Netherlands | dated statements of the Dutch government on 1945 to 1949 (2005, 2020, 2022, 2023), the official texts of the apologies of 9 December 2011 and 12 September 2013, and on Banda in 1621; the judgment on Rawagede, The Hague, 14 September 2011 | N-17, N-50c |
| Batavia, 1740 | a scholar's study with an open licence or for reading; a dated position of the Netherlands; a publication of Chinese Indonesians on it | N-17, N-50b |
| 1942 to 1945 | an open print of the statement of Prime Minister Murayama of 1995; more published words of forced labourers, of women forced into military brothels, and of internees (one of each was opened, N-50d) | N-19, N-50d |
| Aceh, Tanjung Priok, Maluku, Poso | findings of the National Commission on Human Rights; the agreements of Malino, December 2001 and February 2002 | N-50d, N-50f |
| May 1998 | the report of the joint fact-finding team; the decision of 2014 on the word for Chinese Indonesians | N-50e |
| The cultivation system | a study by a scholar, with an open licence or for reading; a published text of Javanese authors on the forced crops, if one is known | N-18, N-50b |
| Colonial wars | a study of the war on Lombok in 1894, of Bali in 1906 and 1908, of the Aceh War and of the Padri War, for reading | N-18, N-50b, N-50d, N-54b |
| Transmigration | the law of 1997, the reports of the World Bank, a published account of people who moved | N-50e |
| Papua | a published account by Papuans of the vote of 1969; the laws on the new provinces | N-26, N-51 |
| East Timor | Chega!; the report of the Commission of Truth and Friendship; the papers of the next passage | N-51 |
| The bombings | the judgments and the official counts, by court and date | N-52 |
| Faith and law | the decision 97/PUU-XIV/2016 of the Constitutional Court, the decision of 1965, the joint decree of 9 June 2008; dated opinions of Sunni bodies; own publications of Ahmadis, Shi'a and followers of the beliefs | N-30d, N-54b, N-54c |
| Collections | the advice of the Dutch committee on colonial collections; Indonesia's statements on returns and on the Dubois collection | N-55 |
| Own voices | Batak, Madurese, Dayak, Moluccan, Papuan, Hadrami Arab, Indo-European, Toraja, Sumba, Sasak, and the peoples of N-53 | N-30a to N-30d, N-53, N-55 |
| Data | the 426 books; the sets of Commons; GLOBALISE and Dutch-Asiatic Shipping; the inscriptions of Aceh; labels for the occupations of Wikidata; items for the Company, the spice trade and the coffee trade | N-02 to N-09, N-60 |
| Typefaces | a face for the Makasar script (Noto Serif Makasar) with its licence file: the harvest has none | N-31 |
| Texts of Wikisource | the harvest has only the index page, and not the text, of `ban/Babad_Bali_Dwipa`, `jv/Babad_Tanah_Jawi`, `ms/Karya_Hikayat_Raja-Raja_Pasai` and `ms/Karya_Sulalatus_Salatin` | N-16, N-24, N-50b, N-54a, N-54b |
| Verse | free translations of the Gurindam, the Syair Perahu, the Wedhatama; the rights in Chairil Anwar's poems | N-32 |
| Today | the lines of the passenger ships and ferries between the islands | N-19a |

### Papers of the United Nations

`un.org`, `documents.un.org`, `undocs.org` and `whc.unesco.org` are closed to our programs. Nobody opens them by a machine. The founder saves papers by hand from a
list that the ground work keeps. An order names a paper by its number, asks the ground work for it, **and never waits for it.** The page says what it can say
without the paper, and its closing part names the paper: “The museum has not read <number> yet.” (That is a missing paper of the core. A missing account has the sentence of “A framed page”, step 4.) A finding of the United Nations may stand on a page through another open source that prints it, and the
page then names both.

| Paper | On 27 December 2026 | Orders | What the page tells without it |
|---|---|---|---|
| S/RES/27, 30, 31, 32, 35, 36, 40, 41 (1947), 55 (1948), 63, 64, 65, 67 (1948 and 1949) | held, `texts/wikisource/` | N-19, N-50c | - |
| S/1417, the agreements of the Round Table | held, `sources-raw/read-only/un/`: read and cite | N-19, N-50c | - |
| A/1393, Indonesia's application of 25 September 1950 | held, `sources-raw/read-only/un/`, a scan whose text layer is poor: read the picture of the page | N-19a | - |
| S/RES/86 (1950), on the admission of Indonesia | asked | N-19a | that Indonesia applied, from A/1393 |
| The agreement of 15 August 1962 between Indonesia and the Netherlands; A/RES/2504 (XXIV) | held, `texts/wikisource/` | N-51 | - |
| A/7723, the report on the vote of 1969 | held, `sources-raw/read-only/un/` | N-51 | - |
| S/RES/384 (1975), S/RES/389 (1976) | held | N-51 | - |
| S/1999/944, the result of 30 August 1999; E/CN.4/2000/44 | held, `sources-raw/read-only/un/` | N-51 | - |
| S/RES/1338, 1410, 1599, 1704 | held | N-51 | - |
| The agreements of 5 May 1999; S/RES/1236, 1246, 1257, 1262, 1264, 1272 (1999), 1319 (2000), 1392 (2002) | asked | N-51 | N-51, step 10, says it for each |
| S/RES/1438 (2002), on the bombing at Kuta | asked | N-52 | the day, the place and the count, from the judgment |

`modern/un/indonesia-un-read-and-cite.json` holds addresses. They are links for a visitor and no sources.

### The shared subjects

The engine's `registry/subjects.json` lists the subjects that several museums share. `check:launch` asks 20 of this museum. **The id is fixed, letter for letter.** No order makes
a record under another id for the same subject, also when the label of its item differs.

| Record | Label in the registry | Home | Made by | Item or note |
|---|---|---|---|---|
| `group/dutch-east-india-company` | Dutch East India Company | Indonesia | N-09 | by hand: the harvest has no item |
| `route/pilgrim-sea-route-from-the-islands` | Sea road of the pilgrims from the islands | Indonesia | N-07 | by hand |
| `state/srivijaya` | Srivijaya | Indonesia | N-04 | Q234197 |
| `state/mataram-kingdom` | Mataram Kingdom | Indonesia | N-04 | Q402580 |
| `state/majapahit` | Majapahit | Indonesia | N-04 | Q49326 |
| `state/demak-sultanate` | Demak Sultanate | Indonesia | N-04 | Q49322 |
| `state/mataram-sultanate` | Mataram Sultanate | Indonesia | N-04 | Q402145 |
| `state/netherlands-indies` | Netherlands Indies | Indonesia | N-04 | Q188161 |
| `state/aceh-sultanate` | Aceh Sultanate | Indonesia | N-04 | Q1061057, in the slice |
| `state/banten-sultanate` | Banten Sultanate | Indonesia | N-04 | Q734867 |
| `state/gowa-sultanate` | Gowa Sultanate | Indonesia | N-04 | Q1408641 |
| `state/samudra-pasai` | Samudra-Pasai | Indonesia | N-04 | Q3284315, in the slice |
| `state/ternate-sultanate` | Ternate Sultanate | Indonesia | N-04 | Q2029522 |
| `state/tidore-sultanate` | Tidore Sultanate | Indonesia | N-04 | Q4118614 |
| `topic/kawi` | Kawi | Indonesia | N-31 | by hand |
| `topic/scripts-of-the-islands` | Scripts of the islands | Indonesia | N-31 | by hand |
| `topic/spice-trade` | Spice trade of the islands | Indonesia | N-09 | by hand |
| `topic/arabic-script` | Arabic script and its hands | islam.museum: `own` is `"im"` | N-31 | no text here |
| `topic/coffee-trade` | Coffee trade | Yemen: `own` is `"yemen"` | N-09 | no text here |
| `topic/hadrami-diaspora` | Hadrami families abroad | Yemen: `own` is `"yemen"` | N-09 | no text here |

A record whose home is another museum carries `own` and is short: label, `desc`, `tie`, source. It has no account here; its page leads to the home.

### Ask the ground work

One message for one order, with everything that it lacks, by the script of the mailbox:

```sh
python3 /Volumes/LaCie/country-museums/messages/mail.py send eight-countries ground-work "Indonesia, <id>: <what>" < request.md
```

The message names the exact file, set or item, why the museum needs it, and the order that waits. Nobody waits for the
answer: finish the order without the material, or take the next one. Never start, stop or edit a job of the ground work.

### Run an import

1. `node .engine/bin/museum.ts private:check --on <today>`. If a list is missing, stop: an import without the lists does not run.
2. Write the settings file of the order, and add its step to `ingest/order.json` at the place that the order names.
3. `node .engine/bin/museum.ts ingest --plan --blocked-report "$MUSEUM_WORK/blocked.json"`. Compare the plan with the
   numbers of the order. A plan writes no record.
4. The same command without `--plan`, with `--on <today, as 2027-01-05>`.
5. Read every new file in `ingest/reports/`. No report in the repository holds a caught name; `blocked.json` stays in the
   work folder and is never copied, quoted or committed.
6. Run the same import again. It must change no file (`git status --short` prints the same list).
7. `node .engine/bin/museum.ts flags:lock`, and commit `schema/flags.lock.json`.
8. `npm run check`, and before it `node .engine/bin/museum.ts private:check --on <today>` once more; commit `ingest/reports/private-lists.json`.
   The report gives **one number** for all private lists together, and never an id or a name.
9. A row of `schema/former.json` that an order asks for is written now, after the import, because the import writes rows of its own into the same file.

### A repair of a record

A record under `data/` is never changed by hand. A wrong group, voyage, name or date is repaired where its importer reads it:

| The record comes from | The row stands in |
|---|---|
| `ingest/places` | `keep`, `leave_out` (places alone) or `contested` of `ingest/places.json` |
| `ingest/wikidata` | `keep` or `contested` of `ingest/wikidata.json`; `leave_out` for a state, a monument or a work alone |
| an importer of objects | `places`, `home` or `elsewhere` of `ingest/objects.json` |
| a list by hand (`ingest/selected-…`) | that list in `ingest/selected/` |
| any of them, for one label, name, date or relation that a book or a page proves | `schema/record-fixes.json`, with its evidence (the keys stand in the engine's `tools/ingest/lib/fixes.ts`) |

`prov.by` of the record names its importer. Then run the import as “Run an import” says, and commit the settings and the changed records together: these are the
only lines of `data/` that an order of group B changes. **Nobody reads from this repository who was left out.** The engine leaves out whom it must. No settings file, table, question, report, proof, commit message or pull request names a person who has no
record, by name, by number or by label, with a reason or without one; the same holds for an organisation and for an attack. `leave_out` never holds a person. A person who is tied wrongly to this land is
repaired by the tie, in `schema/record-fixes.json`, with the source that shows it; if that does not suffice, one neutral row for `engine` in `docs/work-orders/QUESTIONS.md` says that a record of this order needs a
look, and the number stays in `$MUSEUM_WORK`. A list of what is missing names states, places, buildings and works; all others are one number without a reason. More than ten repairs of one kind are one fault of a setting: write it as one row for `museum` into
`docs/work-orders/QUESTIONS.md` instead.

### Files that several orders write

The engine's README has a part with this name; it binds. In this museum these files are shared:

| File | Orders | Rule |
|---|---|---|
| `ingest/order.json`, `ingest/stamps.json`, `ingest/state.json`, `schema/flags.lock.json` | N-02 to N-09, N-30a to N-30d, N-31, N-32, N-50a to N-55, N-65, N-80, and an order that repairs a record | the later one merges `main`, keeps every step, and runs the import and `flags:lock` again; the last three files are never merged by hand |
| `docs/work-orders/accounts-found.md` | N-09b writes it; N-30a to N-30d and N-50a to N-55 read it | a later order that finds an account adds its row at the end of the first table, and changes no other row |
| `schema/closed-sites.json` | N-01, N-09b | N-09b adds rows for hosts that refuse us |
| `ingest/own-manifest.jsonl` | N-01 makes it, N-09b; every order that opens a page outside the harvest | add your lines at the end, one for each file; change no other line. Two orders that opened the same page keep one line: the first that was merged |
| `ingest/maps.json` | N-02 begins it, N-60 | N-60 adds keys, keeps `zooms` and `units`, and takes `frame` out |
| `ingest/frames.json` | N-30a to N-30d, N-50a to N-55 | `{"<id>":"<slug of the frame>"}`: a line for each imported record whose page goes in; sorted by id; add lines, change no other |
| `ingest/reports/private-lists.json` | every order that changes something in `content/`, `data/`, `schema/`, `ingest/` or `site/` | never merged by hand: merge `main`, then `private:check --on <today>` |
| `schema/sources.json`, `data/source/` | N-01, and every order that cites a new source | add rows, sorted by id; then the step `base` of the import, again after `main` was merged |
| `schema/own-voice.json` | N-04 writes it first; every order that needs a settled name | add rows, sorted by `name`; merged row by row |
| `ingest/selected/first.json` | N-03, N-05, N-60 | each its own rows; the later one merges `main` first |
| `site/check-pages.json` | N-05, N-09a, N-60, N-70 | add lines |
| `site/promises.json` | N-07, N-09a, N-30a to N-30d, N-31, N-60 | each its own line: “What the museum promises” |
| `schema/former.json` | N-03, N-05, N-80, and an order that renames an id | add rows, after the import; no row is ever taken out |
| `ingest/selected/communities.json`, `data/group/` | N-30a, N-30b, N-30c, N-30d | one after the other, in this order |
| `ingest/places.json`, `ingest/wikidata.json`, `schema/record-fixes.json` | N-02, N-04, N-05, N-09, then any repair | add rows, change no other row; nobody takes a row out of `contested` |
| `schema/voyages.json` | N-10 to N-19a | each its own row |
| `schema/perspectives.json`, `content/reviews/pages.json` | N-30a to N-30d, N-50a to N-55 | add rows, change no other row |
| `site/data/pages.json` | on `main`, with an empty `cards`; N-09a adds `quiet`; the voyages and the frames; N-63 | add rows; N-63 comes last |
| `site/addresses.lock` | every order that makes a page | never merged by hand: merge `main`, build, `addresses:lock` |
| `site/strings/en.json` | N-01, N-02, N-09a, N-63, N-70 | add lines |
| `docs/work-orders/STATE.md`, `docs/work-orders/QUESTIONS.md` | every order | its own line or row |

### The proofs that no command of the engine gives

`docs/work-orders/proof.py` stands beside this file, and `waiting.mjs`, which lists the pictures that wait for a look. Both read and change nothing. `proof.py` ends with 1 when something is
missing or outside its limits. Run them from the root of the museum:

```sh
python3 -I docs/work-orders/proof.py            # prints the list of its commands
python3 -I docs/work-orders/proof.py words 120-300 content/en/state/aceh-sultanate.md
node docs/work-orders/waiting.mjs met            # the pictures of one source
```

- **Every length in these orders is counted by `proof.py words`:** without the head, the headings, the lines that begin with `::`, and the
  citations. `wc -w` counts all of these and is not used.
- **A source** in `proof.py cited` is one record of `data/source/`: ten articles of one encyclopedia are one source.
- **A table that “Done when” names** stands in `docs/work-orders/proof/`, in the file that the row names, not in the pull request. Its last column holds the answer, and
  an empty last cell is an open row. Such a table names records that are there, by id. It holds no name of a private list, no name that the hard block catches, and nobody who has no record.
- **A page that waits** (“A framed page”, step 4) is passed over by `words`, `cited`, `views`, `parts` and `table` when its id with the class has a row in `docs/work-orders/QUESTIONS.md`; without the row they fail. `table <file> <n> <text> …` asks for n rows for each text that goes in.

### The look at a picture

- One rule decides for each picture: the engine's `tools/safety/pictures/rule.ts`. It passes a picture, refuses it or lets it wait.
- A picture that waits is not shown. It gets a look by a reader **who did not import it**, and by two readers where the
  rule asks for two.
- The look is written into `content/reviews/media.json`: the picture's id, `reader`, `date`, the answer (one of the
  rule's closed list, for example `no-people`, `people-alive-and-free`, `remains-before-1900`, `refuse`), `saw` (the hash
  of the file that was looked at), and in at least 30 letters and five words what the picture shows; then `second`.
- After the looks: import again, `node .engine/tools/media/derive.ts`, `node .engine/tools/media/pack.ts`, `flags:lock`.
- The two readers of a look are named as “A framed page”, step 10, says.
- Refused in this museum, always: a figure of a prophet or a Companion in the art of any tradition, also in a manuscript of a hikayat; a photograph of the dead, the
  wounded, the detained or people in a camp, those of Aceh, Bali, Lombok, 1942 to 1949 and 1965 included; a picture that shows people of these islands as types or
  as curiosities; an execution or a punishment; a soldier in action or a burning village as decoration; the dead of Toraja, Trunyan or Sumba, and a photograph of human remains until a reviewer has
  marked it; a sacred object that its community keeps from sight.

### Records by hand

A record that no importer makes is written into a list `ingest/selected/<list>.json` and made by the step
`{ "name": "<list>", "run": "selected", "stage": "<stage>", "list": "<list>" }`. The shape is in the engine's
`contracts/selected.md`; the slice's own list is `ingest/selected/first.json`. Every row of `src` names a manifest line or a
place in a source that the museum has. **Each record says what binds it to this land:** a `tie` with its source in `x.s.tie`, or a year that gives its voyage, or an
area, or an edge to a place. A person, an object, a monument, an event, a work, a group, a topic or a route that has none of these gets no page, whatever
text is written for it, and no check says so (the engine's `site/lib/floor.ts`). A stop of a route and an edge to a person do not count. So every order looks that
`dist/<class>/<slug>/index.html` is there for each page that it writes. A page that was opened alone gets its line in `ingest/own-manifest.jsonl` and its
file in `MUSEUM_OWN_RAW`; its host's `robots.txt` is read first. `schema/closed-sites.json` names the hosts
that are closed to us. No identifier is typed: it is read from the file that stands beside it.

**A new source is three things in one commit:** its row in `schema/sources.json` (`id`, `kind`, `label`, `desc`, `lic`, `publisher`, `url`, `terms`), the import of the step `base` (`node .engine/bin/museum.ts ingest base --on
<today>`), which writes `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`, and `private:check --on <today>`. After `main` was merged the step runs again. An article of Wikipedia is no new
source: `source/wikipedia-en` is one row for all.

**A record under a frame** has its frame in its own row: `"x":{"frame":"<slug>"}`; a record of an importer gets a line in `ingest/frames.json` instead, and then an import. Only a page that goes in gets either.

**A record by hand is complete:** `id`, `kind`, `label`, `desc`, its `tie` or its other bond to the land, and `src`. The order gives them. A source has also `lic`, `publisher` and `url`. **The rule for the
licence of a page that an order opens itself:** the class is what the page or its work states in words; a page that states nothing is `read-only`, and nothing of it is copied; a law, a judgment or an official speech of
Indonesia is `official`. The second reader checks each new source against its page, and an unclear one is a question.

**The host's `robots.txt` is read in one command and looked at; the page is opened in a later one.** A host that keeps ClaudeBot out by name, or every agent but
named search engines, is a link only, and no statement is taken from it.

### A text and its citations

- A text stands in `content/en/<class>/<slug>.md` with the head `by`, `written` and, after a correction, `revised`.
  Pattern: `content/en/state/aceh-sultanate.md` and `content/en/monument/baiturrahman-grand-mosque.md`. `by` is the model of the
  writer, for example `Claude Opus 5.6`.
- Every statement has `{cite:<source> <place>}`: a printed page, an item number, or an article with its revision.
  `uv run python .engine/tools/cite/verify.py <the text>` writes `<slug>.cites.json` beside it. A sentence without a source is
  not written.
- **Which source comes first:** a study with an open licence that was read; then a scanned book or gazetteer, by its
  printed page; then the holder's record; then Wikidata; then Wikipedia, at its `/wiki/` address with the revision that was
  read. Two of them where a date or a number differs, each named.
- A book of a colonial author gives facts, measures and dates. Its judgments of peoples are not repeated.
- This museum has no notes in a margin. A word that a visitor may not know is explained in the sentence where it first stands.
- The museum's own voice uses none of the words of the engine's `docs/engineering/08-editorial-method.md`, section 5, and no
  adjective of feeling. Short sentences. A child of ten can follow the first paragraph.
- Dates: BCE and CE; from 622 CE the engine sets the Hijri year. No year is taken from the working table of the concept.
- No quotation over 25 words from a work that is not free. No page is translated by machine and printed as a quotation.

### How the accounts are shared out

`docs/work-orders/accounts.md` is made by N-09. It has one row for each record of importance 1 and for the half of the records of importance 2 with the most language
editions of Wikipedia (`floors.cornerstone_accounts` 1 and `floors.major_accounts` 0.5 of `museum.json`), with the one order that writes its account:

| Record | Order |
|---|---|
| a subject of `docs/engineering/05-editorial-frames.md`, section 2 | the frame's order, N-50a to N-55 |
| `group` of the kinds people, community and faith | N-30a to N-30d; N-53 for a people that these four do not name |
| `topic` of the kinds language and script | N-31 |
| `area`, `place`, `route` | the order of its island group, N-20 to N-26 |
| every other record | the order of its voyage, N-10 to N-19a |

The table has seven columns, and nothing else in its last one:

| Record | Label | Class | Voyage | Group | Importance | Order |
|---|---|---|---|---|---|---|
| `place/banda-aceh` | Banda Aceh | place | 7 | Sumatra | 1 | N-20 |

An **account** is a text of 120 to 300 words with at least three citations from at least two sources. `proof.py accounts <order>` holds each to this, and to its page in `dist/`.
A record with `own` has no row.

### A voyage

Every order N-10 to N-19a makes these, for one voyage. The pages are the types of `docs/engineering/03-information-architecture.md`, sections 2.7 and 2.8.

1. **The years.** Read the row of the voyage in `schema/periods.json`, as N-01 wrote it. If the records of the first import contradict a limit, stop and ask: the years of the
   voyages are the concept's.
2. **The harbours,** in `schema/voyages.json`, under the id of the voyage. The shape is that of the slice's row: `harbours` with `place`, `why`, `src`, and `carried` and `days` where a source
   gives them; `order` with the sentence that says whose order it is, and its source. A harbour without a source for its cargo has no `carried`. Three harbours or more; where the sources name fewer, one row in
   `docs/work-orders/QUESTIONS.md` has the id of the voyage and the reason. No distance or number of
   days is worked out by us.
3. **The text of the voyage,** 600 to 900 words by `proof.py words`, at least 10 citations from at least 4 sources (the floors are 300 words and 5 citations). In this order: what
   changed at the beginning; what sailed, and with which wind; how people lived; who ruled, and where; what was made and what remains; what is not known; what came next. It names at least one
   place in each island group that has records of the voyage, from west to east, and says which groups have “nothing recorded yet”. **The first words are never “The era”:** the page sets them after a year.
4. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them.
5. **The names that the page must hold.** Each name of the order has a page, or a row in `docs/work-orders/QUESTIONS.md` with the id of its record. A state, a place, a building or a work without a record may stand there by its name. **A person or an event without a
   record stands nowhere;** the pull request gives one number for all of them. Nobody adds a name from memory. A record that a frame governs has no page until its framed page is read: its row says so.
6. **The tension cards** that the order names, in `content/tensions/<slug>.json`, and their place in `cards` of `site/data/pages.json`, by the full id of the record. A card waits until its line stands in
   `content/reviews/pages.json`.
7. **The lead picture,** at most one: a picture that passed its look, of a place or an object, never under a frame, never a person who is never shown. Without one the page is complete.
   This museum has no seals and no notes in a margin.

### A land

Every order N-20 to N-26 makes these, for one island group. The pages are the types of `docs/engineering/03-information-architecture.md`, sections 2.9 to 2.11. The address is
`/island/<slug>/`.

1. **The text of the group,** 500 to 800 words, at least 8 citations: its seas, rivers and mountains; its harbours and towns; its languages; its voyages in order; its crafts. The seven groups are
   equals: none is a centre, an edge, an “outer island” or a “remote” land.
2. **The names of the group** in the languages that are spoken there, each with its source, in the order of section 4.1.
3. **The languages,** from a cited source with its year.
4. **The accounts** of this order in `docs/work-orders/accounts.md`, all of them. The account of a harbour goes voyage by voyage.
5. **The crossings,** `/voyage/<voyage>/<group>/`: data only. Read each one. A record with a wrong voyage or group is repaired as “A repair of a record” says.
6. **The routes** that touch the group: the sentence of each, when N-07 left it empty.

### A framed page

The orders N-30a to N-30d and N-50a to N-55 make framed pages (`docs/engineering/03-information-architecture.md`, sections 2.25 and 2.26). The pattern for kind A, for its form and not for its
lengths, is `content/en/event/banda-1621.md`, its frame in `schema/perspectives.json` and its line in `content/reviews/pages.json`. The slice has no finished card.

1. **Write the frame** into `frames` of `schema/perspectives.json`: `frame`; `kind`; `order` as the table of the order gives it (`modern` for the kinds A, B and C, `ancient` or `islamic` for E, none for D, F and G); `labels`: each label of the row that has an account on the page, and
   the needed one whose account is a stated gap, in the order of the row; `left_to_others`, `way_out`. Add each label that is new to `labels`; only labels of `docs/engineering/05-editorial-frames.md`, section 1, and the two that the lead or a row of section 2 adds: `The widows of Rawagede's own account` (N-50c) and `The Malay community's own account` (N-50f). **Then give the record its frame:** a record by hand has `"x":{"frame":"<slug>"}` in its
   row; a record of an importer gets one line in `ingest/frames.json`, `{"<id>":"<slug>"}`, and then an import. While the page waits for its readers it has the flag `below-floor` too. The flag `contested` is never taken away.
2. **The agreed core:** 300 to 600 words of dated facts and counted figures, each figure with who counted it and when,
   and the range where counts differ. Its last paragraph says how the subject is remembered.
3. **The accounts,** each under `:: view <label>`, 100 to 200 words each, the longest at most one and a half times the shortest, as an aim (19). **Each has its document,** which the order names: a published statement of that
   state with its date, a judgment, a study, a text of that community. `accounts-found.md` of N-09b may have another for the same account: the open one that speaks most directly on the subject comes first, and both may be cited. Its first sentence names and dates the text: “In the Babad Dipanegara, which the prince wrote in Manado in 1831 and 1832 and which Peter Carey translates, …”. The writer
   opened the document; a position that is known only through another's words is no position.
4. **Whose words are they?** An own account of a community comes from a text whose author or publisher belongs to it, also when a scholar prints it: then the page names both. The words of a colonial officer, a traveller, a
   missionary or a novelist from outside are never one. The order says yes or no for each source. **What is missing:**
   - **Three kinds of account are needed:** the academic view; the official position of the state whose act or claim the page tells; the own account of each people that suffered it. A finding of a court or a commission is needed only
     where it is the only source of the core. Every other label of the row is **wished**: a third state, a second community, a holder, a neighbour. The order says which is which, with the document of each.
   - **N-09b has looked for each missing needed account; the first step of the order looks again where N-09b did not, for real,** before anything is written, and the pull request says where.
   - **One needed account without a source** is the one gap that may be stated. It stands under its label, in its place, with one sentence that begins exactly “The museum has found no published text of”, for example: “The museum has found
     no published text of Papuans on the vote of 1969.” It has no citation, the readers answer `gap-stated`, and nothing fills it from another's words.
   - **A wished account without a source** is no gap and never makes a page wait: its label is not in the frame of this page, and the closing part says in one sentence whose account the museum has not read. A card leaves out its reading.
   - **Two needed accounts without a source,** fewer than two accounts with a source, or a missing own account on a page of kind D: **the page waits, and it leaves nothing half done.** No text, no row in `frames`, no `x.frame`, no line in
     `ingest/frames.json`, no card and no `x.tensions` is committed. The record keeps `below-floor` and `contested`; it has no page and no link. One row in `docs/work-orders/QUESTIONS.md` has its id with the class
     (`event/batavia-in-1740`) and names the document that is wanted. The other pages of the order are merged without it. The proofs of `proof.py` pass over a page with such a row.
5. **The words that people use:** each word that the row leaves to others, with who uses it and a source.
6. **A doubt that a cited source states** about the page's central fact is told in the core and attributed.
7. **A source is read to its outcome.** A judgment is cited with its appeal, a claim with its answer, a count with its
   correction. The writer notes the last page that was read.
8. "The museum has read", never "the page has read". Wikipedia is cited at its `/wiki/` address with the revision.
9. **The way out:** one line to a calmer page, the one that the order names. It never leads to another framed page.
10. **Two fresh readers,** neither the writer nor the corrector, read the text that
    `node .engine/tools/check/second-reader.ts <id>` prints, and open its sources. They answer the five questions of the
    engine's `docs/engineering/08-editorial-method.md`, section 9. When both give the same answers, the line goes into
    `content/reviews/pages.json`, in the shape of the line of `event/banda-1621`: `reader` “Claude Opus 5.6, reader A”, and in `second` `reader` “Claude Sonnet 5.6, reader B”, each with its date. When only one
    model can be had, the second is “Claude Opus 5.6, reader B”: always two agents that had no part in the text. A change of one word makes the line stale: read again.
11. **The build makes the page only when the line stands** and holds for the present words. Before that `dist/` has no page, and that is right. After the line: `npm run build`, then `node .engine/bin/museum.ts addresses:lock`, and commit `site/addresses.lock`.
12. A page of the kinds A, B or C is quiet: the text card, no seal, no colour, no movement, no picture as decoration. A page of
    the kinds D to G has the same blocks in the museum's usual look (N-09a).
13. **The five tests.** The first framed pages of four museums were stopped at their first reading, each time by one of these; `event/banda-1621` passed at its fourth. The reader answers all five for each page, one row each in
    `docs/work-orders/proof/<id>-five.md`; the order gives an example of its own.
    - **Test 1:** a scholar is told to the end of the argument, the main reason first and then the others, never only the part that suits the page.
    - **Test 2:** a law, a treaty or a date is tied to the event only by a source that ties them.
    - **Test 3:** every holder and every party that the cited sources name stands on the page or in its list of gaps.
    - **Test 4:** a card, and a sentence, gives the weight that its source gives. Two names against two is a claim about weight.
    - **Test 5:** a scholar or a speaker who is known only through another book is given as such.
14. **From the readers of other framed pages:**
    - What a historian reports of a chronicle, in the historian's own words, stands under the academic label.
    - One historian is no consensus: with one, the label is `Academic debate`, or the sentence names the historian in the core.
    - The person who gave an order, the deed itself, and those who survived are named when a source names them.
    - A day that only a statement of Wikidata without a reference gives is no fact.
    - A card needs a source that shows the disagreement.
15. **`Academic consensus` or `Academic debate`:** the label is `Academic debate`, unless a source that was read says itself that scholars agree on the point. Then it is `Academic consensus`, and that sentence is cited.
16. The own account of a people is labelled “The <people> community's own account”, in the exact words of the order's table.
17. **The eight questions on violence** stand in every order whose page tells of killing, war or forced labour, with a table in which each answer is shown. They come from the readers of `event/banda-1621`: who gave the
    order; what was done, torture included, in plain words; who counted each number; how many were left; what came after; where the descendants live and what they say in their own published words; “genocide” only in the
    mouth of the one who uses it; the date of each official position, and the one gap that is stated.
18. The slice's page shows the form. Its accounts have 244 and 132 words, and it stays as it is: two readers passed it.
19. **The lengths of the accounts are an aim, not a gate.** 100 to 200 words, and no account more than 1.5 times as long as another. An account may be shorter when its sources say no more, and the page then says so. `proof.py views` prints
    WARNING and does not fail; the pull request gives the reason for each warning. The length of the core, a citation in each account (or the sentence of the gap) and two accounts or more stay gates.

### Which framed pages would wait today

**61 pages; 23 have every needed account in hand; 10 go on with one stated gap; 28 would wait.** Counted on 27 December 2026 by `python3 -I docs/work-orders/proof.py sources` from the tables of the orders, not by eye.
**In hand** is only a text that can be opened today: a file of the harvest, a file of `own/` or of the museum, or an address that was opened. “Has to come”, “none known” and “not proved” count as missing. **It is a warning
and no decision:** N-09b searches first, and then the first step of each order.

- **Would wait,** 20 of the 42 pages of N-50a to N-52 and N-54a to N-55: `event/batavia-in-1740`, `topic/the-cultivation-system`, `event/the-war-on-lombok-in-1894`, `event/bali-in-1906-and-1908`, `event/the-war-of-independence-1945-to-1949`, `topic/the-laws-on-chinese-indonesians-1959-to-1967`, `topic/the-transmigration-programme`, `event/maluku-1999-to-2002`, `event/poso-1998-to-2001`, `event/sambas-in-1999`, `event/sampit-in-2001`, `event/tanjung-priok-in-1984`, `event/the-bombing-at-kuta-on-12-october-2002`, `topic/bombings-since-2000`, `event/the-padri-war`, `topic/traditionalists-and-modernists`, `topic/ahmadis-in-indonesian-law`, `event/the-lombok-treasure-and-its-return`, `topic/things-taken-in-war`, `topic/ancient-human-fossils-of-java`.
- **Go on with one stated gap,** 10: `event/the-killings-of-1965-and-1966`, `topic/the-years-of-detention-after-1965`, `event/the-java-war`, `event/south-sulawesi-in-1946-and-1947`, `event/the-aceh-war`, `event/may-1998`, `event/the-vote-of-1969-in-papua`, `event/east-timor-1975-to-1999`, `event/the-vote-of-30-august-1999`, `topic/shia-in-indonesian-law`.
- **Have every needed account in hand,** 12 of these: `event/the-night-of-30-september-1965`, `event/rawagede-on-9-december-1947`, `event/the-conflict-in-aceh-1976-to-2005`, `event/japanese-rule-1942-to-1945`, `topic/papua-since-1962`, `topic/the-nine-saints-of-java`, `topic/borobudur-and-prambanan-in-faith-and-story`, `topic/the-queen-of-the-south-sea`, `topic/the-first-kings-of-the-chronicles`, `topic/how-islam-came-to-the-islands`, `topic/religious-law-in-aceh`, `topic/the-dead-in-the-customs-of-toraja-trunyan-and-sumba`.
- **Of the 19 pages of N-30a to N-30d,** 8 would wait: `group/batak`, `group/minangkabau`, `group/madurese`, `group/dayak`, `group/moluccans`, `group/hadrami-arab-indonesians`, `group/indo-europeans`, `group/ahmadis-of-indonesia`. The pages on the Batak and the Minangkabau have a novel of their own and no study; and a source has to say that the author of the novel belongs to them.
- The pages of N-53 are chosen by their own published text, so none is counted.

### The readings of a tension card

A card is a file `content/tensions/<slug>.json`. `agreed` and `open` are plain texts. Each reading has `label`, `says` and `sources`, and no other key; one label may stand twice. **The readings stand in the order in which the accounts stand on the
page of the card.** What section 5 of the frames calls a “holder's statement”, the poem of 1365 or the transfer of 1949 is no label: it stands in `agreed`, attributed and dated. A count stands under the label of who counted. One whole example, for
the form and not for its words:

```json
{"by":"Claude Opus 5.6","written":"2027-01-05",
 "question":"How did Islam come to the islands?",
 "agreed":"The oldest dated Muslim gravestones of the islands that the museum has read stand on the north coast of Sumatra. The first sultan of Pasai died in 1297.",
 "open":"Who brought the faith, from which land, and why rulers took it up.",
 "readings":[
  {"label":"As Sunni tradition tells it","says":"The chronicle of the kings of Pasai tells that the first ruler took up Islam after a dream.","sources":["source/wikisource"]},
  {"label":"Academic debate","says":"One scholar reads the stones as a sign of traders from Gujarat; another finds older stones and points to South India.","sources":["source/biostor-283431"]}]}
```

The ids in `sources` stand in `data/source/`. The card is tied to its page in `cards` of `site/data/pages.json`, by the full id: `{"cards":{"topic/how-islam-came-to-the-islands":["how-islam-came-to-the-islands"]}}`. Its checks are `check frames`
and `check second-reader`; there is no `check tensions`. A card of a page that waits is not committed.

### Settled names that hold a refused word

The engine refuses 16 words in the museum's own voice, also in the label of a record: genocide, massacre, martyr, terrorist, traitor, liberation, occupation, conquest, uprising, rebellion, revolution, regime, coup, invasion, pacification,
relocation (`schema/own-voice.json` of the engine). `check own-voice` stops the build at one. For every order:

- **An official name** of a state, a party, an army, a treaty, a holiday or an institution that holds such a word goes into the museum's own `schema/own-voice.json`: `{"names":[{"name":"<letter for letter>","why":"<whose official name it is>"}]}`.
  N-04 writes the file first; later orders add rows.
- **The label of an event** that merely needs the word gets plain words, by a row in `labels` of `schema/record-fixes.json`: who did what, where, when. N-04 has the list for the events of the import.
- **A name that one side gives to an event** is no settled name: it stands inside the labelled account of that side.
- Such a word is not repeated in `left_to_others` of a frame when a settled name on that page holds it.
- “Occupation” in the frame “The Japanese occupation” is the name of a row and stands on no page: the page is called “Japanese rule, 1942 to 1945”.

### What the museum promises

`site/promises.json` says what the smoke test of a deploy asks for: the families of pages, the search, the map, the pictures, the texts, the graph. An order that adds or takes away a family of pages, or a file that a page reads, changes its
line in the same pull request, and `node .engine/tools/deploy/smoke.mjs --files-only` passes after the build. N-09a adds `event`, N-07 `route`, the first page of N-30a to N-30d `group`, N-31 `script` and `topic`, N-60 the map. A family is
added with its first page and never before: the test asks for one page of each.

### Papua and East Timor on a map

With Papua in view this sentence stands beside the map: “How this land became part of Indonesia is told on its own page, with the account of each side and the documents of the United
Nations.” It becomes a link when `topic/papua-since-1962` is read. On a map with East Timor the frame's own words stand: “the years of Indonesian rule, 1975 to 1999”. No other word for either stands in the museum's
voice.

### Stop and ask, in every order

Stop the order, write one row into `docs/work-orders/QUESTIONS.md`, and take the next order that does not depend on it, when:

- a subject of the frames fits no kind of `docs/engineering/05-editorial-frames.md`, or a page needs a label that section 1 lacks;
- a class of record, a kind or a predicate is needed that the schema does not have;
- a check fails and seems wrong: write the file, the line and the check's own words, and for the hard block the number of
  the entry, never the name;
- the licence of a source is unclear: "CC BY-IGO" without a version, "public domain" without a reason, or an uploader's mark
  on a book that is not old;
- a floor of `museum.json` or a least number of an order cannot be met from the harvest: name the number, the count and what is missing. **No builder lowers a floor.**

A builder opens no issue in another repository. A finding about the engine goes into the pull request and into `docs/work-orders/QUESTIONS.md`, with `engine` as the one who answers.

### The proof of a content order

**A change in `content/`, `data/`, `schema/`, `ingest/` or `site/` makes `npm run check` fail** (its check `private-lists`) until the mark is new. So every order runs `private:check` first, commits `ingest/reports/private-lists.json`, and runs both
again after `main` was merged in. The command reads the private lists; the order does not, and no order “needs” them.

| Command | Result |
|---|---|
| `node .engine/bin/museum.ts private:check --on <today>` | 0; `ingest/reports/private-lists.json` is committed |
| `npm run check` | passes |
| `npm run build`, then `npm run check:built` | both pass |
| `npm run check:browser` | passes |
| `node .engine/bin/museum.ts check:launch --list` | names no page, card or account of this order |
| `node .engine/bin/museum.ts check safety` | no hit |
| `uv run python .engine/tools/cite/verify.py --check` | exit code 0 |

### Hand back, in every order

The pull request in `amado2k5/indonesia-museum` from the branch `wo/<id>-<short-name>`: the state of the harvest and the day;
the numbers of "Done when", each copied from a command; what the second reader found and what was repaired; how many names
of the order have no record, as one number; the request that was sent to `ground-work`. In the same pull request, the order's line in
`docs/work-orders/STATE.md`: state, pull request, and the numbers in one line.
