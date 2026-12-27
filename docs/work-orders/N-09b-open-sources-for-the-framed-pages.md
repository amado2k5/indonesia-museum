# N-09b · Open sources for the framed pages

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-01 |
| May run beside | every other order of group A: it reads the harvest and the web, and changes no record. It shares `ingest/own-manifest.jsonl` (“Files that several orders write”) |
| Model | Opus |
| Size | 38 pages with 65 needed accounts that are not in hand; at most 20 minutes a page, so 13 hours at the most. Counted from the tables of the orders by `proof.py sources` |
| Second reader | yes: a fresh Sonnet opens every fifth row |

## Goal

Every page under a frame gets its accounts from texts that anyone can open. Whoever writes such a page finds a list that says which text speaks for whom, where it stands and what it says; and what nobody could find is known before the writing begins.

## Read

- “Where an open source is looked for”, “A framed page” (steps 1, 3, 4, 14 and 16), “A text and its citations”, “Papers of the United Nations” and “Work folders” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, sections 1, 2 and 3.
- The table “Each account and its document” in N-30a to N-30d, N-50a to N-52 and N-54a to N-55. Nothing else of these orders is needed.

## Inputs

- The harvest, by its manifests, and `MUSEUM_OWN_RAW` with `ingest/own-manifest.jsonl` of N-01.
- **The count today:** 61 pages; 23 have every needed account in hand, 10 go on with one gap, 28 would wait. `python3 -I docs/work-orders/proof.py sources` prints it page by page. The pages of N-53 are chosen by their own published text, so none is counted.
- **Files that this order writes:** `docs/work-orders/accounts-found.md` (new); `docs/work-orders/proof/N-09b-reader.md` (new); files in `MUSEUM_OWN_RAW`; lines in `ingest/own-manifest.jsonl`; rows in `schema/closed-sites.json` for a host that refuses us; `ingest/reports/private-lists.json`; one row in `docs/work-orders/QUESTIONS.md`.
- **Not to be touched:** `data/`, `content/`, `schema/perspectives.json`, `schema/sources.json`, the harvest, and the orders themselves. No page is written here: a source gets its record from the order that cites it.
- **Example of a row of the first table,** which N-50d has already and which is not copied:

  ```
  | `event/the-aceh-war` | `Academic debate` | needed | David Kloos, Dis/connection: Violence, Religion, and Geographic Imaginings in Aceh and Colonial Indonesia, 1890s–1920s, Itinerario, December 2021 | https://doi.org/10.1017/S0165115321000255 | CC BY 4.0 | a scholar; published in Itinerario | pages 389 to 412: the violence did not have one form in all years and places, and the coast of west Aceh shows it | 2026-12-27 |
  ```

## Steps

1. Branch `wo/N-09b-open-sources` from `main`. Run `python3 -I docs/work-orders/proof.py sources` and keep its last three lines: they are “before”.
2. Write `docs/work-orders/accounts-found.md` with its title, one sentence on what it is, and two tables under the headings `## Found` and `## Searched for and not found`. The heads, letter by letter, because `proof.py` and the framed orders read them:

   ```
   | Page | Label | Needed or wished | Document | Address | Licence | Whose account, and why | What it says on the subject | Day |
   |---|---|---|---|---|---|---|---|---|

   | Page | Label | Needed or wished | Where it was looked for | Day |
   |---|---|---|---|---|
   ```

   - **Page:** the id with its class between backticks, as step 3 prints it. **Label:** one label between backticks, letter by letter as in the table of the order; two labels are two rows.
   - **Document:** author, title, year; for an article also its journal and number; for a text that another prints, both.
   - **Address:** the page that was opened, or the path in the harvest or in `own/`.
   - **Licence:** as the page itself prints it. Without a word on it: “no licence printed: read and cited, no copy”.
   - **Whose account, and why:** for an own account “yes”, and what proves that its author, publisher or speaker belongs to the community (“A framed page”, step 4); for a state the office that speaks; for a scholar the place where they teach or published.
   - **What it says on the subject:** the page or paragraph, then one plain sentence in your own words, 40 words at the most. No quotation, and none of the words that section 2 of the frames leaves to those who use them.
   - **Day:** the day on which you opened it, as `2027-01-05`.
   - No cell holds the sign `|`, and none is empty.

3. **Search, page by page,** in the order of this table and for the accounts of its third column. 20 minutes a page, and then the next one, also when nothing was found. The way and its rules are “Where an open source is looked for” of the README; the last column says where to look besides. A title there is a help for the search and no fact.

   | Page | Order | Needed, and not in hand | Look also at |
   |---|---|---|---|
   | `event/the-killings-of-1965-and-1966` | N-50a | `Official position of Indonesia` | the site of the State Secretariat and of the Cabinet Secretariat for 11 January 2023; the sites of the ministries for the same day |
   | `topic/the-years-of-detention-after-1965` | N-50a | `Official position of Indonesia` | the same words of January 2023, only where they speak of detention; a decree on the release of the detained, by its date |
   | `event/batavia-in-1740` | N-50b | `Academic consensus` or `Academic debate`, `Official position of the Netherlands`, `The Chinese Indonesian community's own account` | open journals on the Company and on the Chinese of Batavia, and theses at Leiden; the Chinese Annals of Batavia (Kai Ba Lidai Shiji), if an open edition prints it: ask first whose account it is; associations and museums of Chinese Indonesians |
   | `event/the-java-war` | N-50b | `Official position of the Netherlands` | the official journal and the debates of the Dutch parliament; the site of the Dutch government for the return of the prince's kris in March 2020 |
   | `topic/the-cultivation-system` | N-50b | `Official position of the Netherlands`, `The Javanese community's own account` | the Colonial Reports and the debates of the Dutch parliament of 1848 to 1870, out of copyright; Javanese newspapers and memoirs of the nineteenth century |
   | `event/the-war-on-lombok-in-1894` | N-50b | `Academic consensus` or `Academic debate`, `The Balinese community's own account` | open journals and theses on Lombok; the advice of the Dutch committee of 2023 as a scholar's study; Balinese and Sasak texts of Lombok in an open edition |
   | `event/bali-in-1906-and-1908` | N-50b | `Academic consensus` or `Academic debate`, `The Balinese community's own account` | open journals and theses on the puputan; the poem Bhuwanawinasa and other Balinese texts of those years in an open edition; the courts and museums of Badung and Klungkung |
   | `event/the-war-of-independence-1945-to-1949` | N-50c | `Official position of Indonesia`, `The Bugis and Makassar communities' own account`; `The Javanese community's own account`; `The Sundanese community's own account`: one of the three carries the voice “Indonesian” of the row, `The Chinese Indonesian community's own account`, `The Indo-European community's own account`, `The Moluccan community's own account` | the foreign ministry of Indonesia and the presidents' speeches of 17 August; first “Revolutionary Worlds”, `oapen-20.500.12657-61370`, for letters, diaries and interviews with a name; the oral histories and the magazines of the four communities in the Netherlands and in Indonesia |
   | `event/south-sulawesi-in-1946-and-1947` | N-50c | `The Bugis and Makassar communities' own account` | first the interviews in `oapen-20.500.12657-61370`; theses of the universities of Makassar; words of widows and survivors in the newspapers of 2013 and later |
   | `event/the-aceh-war` | N-50d | `Official position of the Netherlands` | the official journal and the debates of the Dutch parliament; the statements on returns of things from Aceh |
   | `event/may-1998` | N-50e | `Official position of Indonesia` | the sites of the State Secretariat and of the Cabinet Secretariat for 11 January 2023, which name May 1998; the government's answer to the report of October 1998 |
   | `topic/the-laws-on-chinese-indonesians-1959-to-1967` | N-50e | `Academic consensus` or `Academic debate`, `Official position of Indonesia`, `The Chinese Indonesian community's own account` | open journals and theses on the laws of 1959 to 1967 and their repeal; the state's own law pages and the official journal, by number and year; associations and magazines of Chinese Indonesians |
   | `topic/the-transmigration-programme` | N-50e | `Academic debate`, `Official position of Indonesia`, `The Dayak community's own account` or `The Papuan community's own account` | the repository of the French institute for research on development, and theses; Law 15 of 1997 at the state's own law pages and the official journal, by number and year; Dayak and Papuan associations and churches on land |
   | `event/maluku-1999-to-2002` | N-50f | `Official position of Indonesia`, `The Moluccan community's own account` | the State Secretariat and the ministry of the interior for February 2002; the Protestant church of the Moluccas, the diocese of Amboina, and the Muslim council of Maluku; writers of Ambon who collected both voices |
   | `event/poso-1998-to-2001` | N-50f | `Official position of Indonesia` | the State Secretariat and the coordinating ministry for people's welfare for December 2001; the province's own site |
   | `event/sambas-in-1999` | N-50f | `Academic consensus` or `Academic debate`, `Official position of Indonesia`, `The Madurese community's own account` | open journals and theses of the universities of Pontianak; the government's words in the state's news agency of March and April 1999; associations of Madurese in Kalimantan and on Madura; on the way, Malay and Dayak institutes |
   | `event/sampit-in-2001` | N-50f | `Academic consensus` or `Academic debate`, `Official position of Indonesia`, `The Madurese community's own account` | open journals and theses of the university of Palangka Raya; the government's words of February and March 2001; associations of Madurese; on the way, the council of Dayak custom |
   | `event/tanjung-priok-in-1984` | N-50f | `Official position of Indonesia` | the government's words of September 1984 in the state's news agency; the judgments of the human rights court of 2004 and after, as the state's papers |
   | `event/the-vote-of-1969-in-papua` | N-51 | `The Papuan community's own account` | Papuan churches and councils of custom, and Papuan authors of theses; no paper of the United Nations, and no text of an armed movement |
   | `event/east-timor-1975-to-1999` | N-51 | `Official position of Indonesia` | Law 7 of 1976 at the state's own law pages and the official journal, by number and year; the foreign ministry of Indonesia |
   | `event/the-vote-of-30-august-1999` | N-51 | `Official position of Indonesia` | Decision V of 1999 of the People's Consultative Assembly on its own site and at the state's own law pages and the official journal, by number and year |
   | `event/the-bombing-at-kuta-on-12-october-2002` | N-52 | `Finding of the District Court of Denpasar`, `Official position of Indonesia` | the directory of judgments of the Supreme Court, by court and year; the two regulations of 18 October 2002 at the state's own law pages and the official journal, by number and year |
   | `topic/bombings-since-2000` | N-52 | `Finding of the District Court of South Jakarta`, `Finding of the District Court of Denpasar`, `Official position of Indonesia` | the same directory; Laws 15 of 2003 and 5 of 2018 at the state's own law pages and the official journal, by number and year |
   | `event/the-padri-war` | N-54b | `Academic consensus` or `Academic debate`, `The Minangkabau community's own account`, `Official position of the Netherlands` | open journals and theses on Minangkabau; the memoirs of Tuanku Imam Bonjol and of Shaykh Jalaluddin in a print out of copyright or in an open edition; the official journal and the debates of the Dutch parliament |
   | `topic/traditionalists-and-modernists` | N-54b | a second account of the row | the statutes of Muhammadiyah and of Nahdlatul Ulama on the two associations' own sites, both or neither |
   | `topic/ahmadis-in-indonesian-law` | N-54c | `Official position of Indonesia`, `The Ahmadi community's own account` | the joint decree of 9 June 2008 on the sites of the three ministries; the community's own site and magazine in Indonesia |
   | `topic/shia-in-indonesian-law` | N-54c | `Official position of Indonesia` | Law 1/PNPS/1965 at the state's own law pages and the official journal, by number and year; the judgment 140/PUU-VII/2009 on the site of the Constitutional Court |
   | `event/the-lombok-treasure-and-its-return` | N-55 | `Academic consensus`, `Official position of Indonesia` | the advice and the study of provenance on the site of the Dutch committee; the ministry of education and culture for July 2023 |
   | `topic/things-taken-in-war` | N-55 | `Academic consensus`, `Official position of Indonesia` | the same committee for 2024; the ministry of culture for September 2024 |
   | `topic/ancient-human-fossils-of-java` | N-55 | `Official position of Indonesia`, `Official position of the Netherlands` | the Dutch government's site and the committee's for the Dubois collection; the ministry of culture of Indonesia for the same |
   | `group/batak` | N-30a | `Academic debate` | open journals and theses on the Batak peoples; university presses with open books |
   | `group/minangkabau` | N-30a | `Academic debate` | open journals and theses on Minangkabau custom and inheritance; university presses with open books |
   | `group/madurese` | N-30b | `The Madurese community's own account`, `Academic debate` | associations, boarding schools and newspapers of Madura; open journals and theses of the university on Madura |
   | `group/dayak` | N-30b | `The Dayak community's own account` | institutes and associations of Dayak people in Pontianak and Palangka Raya, and their magazines |
   | `group/moluccans` | N-30c | `The Moluccan community's own account` | the Moluccan museum and associations in the Netherlands; churches and newspapers of Ambon; Rijali's chronicle in an open edition |
   | `group/hadrami-arab-indonesians` | N-30c | `The Hadrami Arab community's own account` | the associations and schools that Hadrami families founded in Java, and their magazines out of copyright |
   | `group/indo-europeans` | N-30c | `The Indo-European community's own account` | associations and magazines of Indo-European people in the Netherlands; oral histories with a name |
   | `group/ahmadis-of-indonesia` | N-30d | `The Ahmadi community's own account` | the community's own site and magazine in Indonesia |

   **Begin with the leads:** `/Volumes/country-build/work/design/leads/indonesia-chatgpt.md`. ChatGPT and Gemini named them on 27 December 2026; nobody has opened them. A lead is no source: titles, authors and addresses can be wrong, and a row marked `closed` is a link at most. Each one passes the same test as every other text.

   **Then the rows that already count as in hand,** in every framed order of this folder, files of the harvest included: open each one, and write into `## Found` with page or paragraph what it says on the subject. A document that does not speak of its subject, that nobody can read, or that speaks for somebody else counts as missing from then on, and is looked for like the others. An official position never rests on a text that is silent on the matter. One study alone is no consensus.

4. **A text counts as found** when all four are true. Otherwise go on searching, and name it in the second table with what it lacks.
   - You opened it and stand at the place that speaks on the subject of the page. A text with one sentence on it is too little: an account has 100 words or more.
   - Its holder is the holder of the label: a scholar for the academic account; the state itself, with a day, for an official position; a member or a body of the community for an own account. Words that a scholar or a newspaper prints under the speaker's name count, and the row names both; what a historian or a journalist reports of them does not. A dictionary is no academic account of a people.
   - Anyone can open it, without a login and without paying.
   - Neither its title nor its address names an organisation of the hard block, and its author does not speak for an armed group.

   Two texts for one account are two rows; more than three are not written down. A wished account gets a row when you meet its text on the way; nobody searches for one.
5. **When the 20 minutes are over and an account is not found,** write its row into the second table: the places by name, in the order in which you went; the words that you searched for, and in which languages; what came nearest. For a label with “or” one row with one of its labels is enough. An account that was found has no row there.
6. **Keep what may be kept,** as “Where an open source is looked for” says: a file in `MUSEUM_OWN_RAW` and its line in the manifest, in the shape of the lines of N-01. The name of the file is the slug of the page, a hyphen, and a short word for the text.
7. **The second reader,** a fresh Sonnet that has not seen the search, gets `accounts-found.md` alone and opens the rows 1, 6, 11 and so on of the first table: `python3 -I docs/work-orders/proof.py sources fifth` prints them. For each it writes one row into `docs/work-orders/proof/N-09b-reader.md`: number, page, label, address, what the text says at that place in the reader's own words, and last “right” or what is wrong. It asks four things: does the address open; are author, title, year and licence as printed there; is the text the voice of its holder; does it say what the row says. **One wrong row:** repair it, and the reader opens the four rows after it too. **Three wrong rows or more:** the writer goes through the whole table again, and another fresh reader reads every fifth row, from row 2 on.
8. Run `python3 -I docs/work-orders/proof.py sources` again: its last three lines are now “after”. Write both, before and after, under the title of `accounts-found.md`. Ask `ground-work` once for what is missing (“Ask the ground work”): one row in `docs/work-orders/QUESTIONS.md` that points to the second table **and names no page,** because `proof.py` takes a page that is named there as one that waits, and only the order of the page may say that.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- Nobody writes a sentence of a page here, and nobody decides that a page waits: the order of the page does, after its own look.
- A blocked organisation is never written down, not as an author, not as a place where you looked, and not to say that it is blocked: “a source that the hard block stops” is enough, without its address.
- A living private person who is no author and did not speak in public under their name is not named.
- No book is asked for or bought, nobody writes to an author, and no account is made at any site.
- The same text may serve several pages: each page has its own row, with the place that speaks on its own subject.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a text seems right and you cannot tell whether its author or publisher speaks for an armed group;
- two bodies of one community each say that they alone speak for it: write both rows, and ask;
- a state's statement stands only on a host that is closed to us: write the link into the second table, and ask `ground-work` for a print.

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py sources` | “no fault”: every needed account that is not in hand by the tables of the orders (65 on 38 pages today) has a row in one of the two tables; every row has all its cells, a known page, a label of its order, and a day. It prints pages, in hand and waiting, before and after |
| `python3 -I docs/work-orders/proof.py sources fifth` | “no fault”: the reader's table has a row for each fifth row, and each ends with its answer |
| `node .engine/bin/museum.ts private:check --on <today>`, and then `npm run check` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: the three lines before and after; the accounts found and not found, by label; the hosts that refused us.
