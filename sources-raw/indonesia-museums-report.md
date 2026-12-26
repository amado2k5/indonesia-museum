# Indonesia: museum objects and open pictures (helper report, 26 December 2026)

Helper topic: museum objects and open pictures of Indonesia in every era, for indonesia.islam.museum. This was done under
`docs/helper-brief.md` and follows Syria's work (`/Volumes/LaCie/syria-museum-raw/sources-raw/syria-open-museums-report.md`).
Nothing was committed, pushed or deployed. Every harvester runs with `MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw` and a
manifest of its own (`manifests/harvest_manifest-<name>.jsonl`).

**State at hand-back (about 13:20 UTC).** The settings, the Indonesia test and the screens are written and tested. Four
chains are started: two are running (the Smithsonian and the small museums) and two are queued behind other countries'
jobs on the same hosts (the Met and Commons). The counts below are the state at hand-back, not final totals.

## 1. The settings and the Indonesia test

### `scripts/countries/indonesia.json`: the `museum_filters` block (filled)

- `met_search`: 83 Met searches, all `hasImages=true`: 72 word searches (Indonesia, Java, Bali, Sumatra, Borneo,
  Kalimantan, Sulawesi/Celebes, Maluku/Moluccas, Ambon, Ternate, Banda, Lombok, Sumbawa, Flores, Sumba, Timor, Nias,
  Madura, Aceh, Batak, Dayak/Dyak, Toraja, Asmat, Papua, Irian Jaya, Minangkabau, Bugis, Makassar, Majapahit, Srivijaya,
  Borobudur, Prambanan, Batavia, Jakarta, Yogyakarta, Surakarta, Cirebon, Palembang, Lampung, kris/keris, batik, wayang,
  gamelan, songket, ikat, lontar and others) and 11 `geoLocation` searches (Indonesia, Java, Bali, Sumatra, Borneo,
  Sulawesi, Papua, Timor, Lombok, Sumba, Moluccas).
- `cleveland_search`: 39 terms. `culture_words`: 61 (Walters and Penn sieves). `text_words`: 85 (Smithsonian sieve).
  `wellcome_queries`: 24. `note_open_museums`: the choices.
- Craft words (kris, batik, wayang, gamelan, songket, ikat) are search words only. Ikat, batik and the kris are also made in
  Malaysia, the Philippines, India, Central Asia, Japan, Africa and Latin America, so every hit must pass the place test.

### `scripts/countries/indonesia-match.json`: the Indonesia test (new)

Built by `/private/tmp/claude-501/s/465699114328/scratchpad/idn/build_match.py` (rerun after any edit); tested by
`t_match.py` beside it: **62 of 62 cases pass**. Tiers, in Syria's shape:

- **Place**: the country and the Dutch East Indies in English, Dutch, French and German, Nusantara; the islands, the
  Indonesian half of Borneo (Kalimantan), Papua/Irian Jaya and the Asmat coast, Timor (East Timor counts: told as history
  up to 2002); the cities, courts, temples, fossil sites, sultanates and kingdoms; ruler names in titles (Diponegoro, the
  Hamengkubuwono and Pakubuwono rulers, Sultan Agung, Gajah Mada, Kartini, Sukarno...). Short names (Solo, Bima, Ende,
  Bone, Banda, Bantam, Flores, Padang, Tuban, Ceram, Kei, Aru, Lio, Deli, Mandar, Palu, Poso, Sikka, Belu, Babar, Tallo)
  count only as a whole place field.
- **Region only**: Borneo, New Guinea, Papua alone, the East Indies, the Malay Archipelago, the Straits of Malacca,
  Melanesia (shared with Malaysia, Brunei, Papua New Guinea, the Philippines); withdrawn when another country is named.
- **Culture**: Javanese, Balinese, Sundanese, Madurese, Acehnese, Minangkabau, Bugis, Makassarese, Toraja, Asmat, Batak,
  Nias/Ono Niha, Sasak and others. Dayak, Iban, Kenyah, Kayan, Bidayuh, Maloh, Malay, Papuan, Peranakan, Bornean and Dong
  Son need an Indonesian place when the object is placed elsewhere; Iban, Kenyah, Kayan, Malay, Papuan, Peranakan and
  Dong Son are withdrawn with no place at all.
- **False friends scrubbed** (all tested): Java sparrows, Java prints, Java coffee, JavaScript, the Java towns of the
  United States; Batavia in New York, Illinois, Ohio and Iowa, the Batavi, the Batavian Republic and Lugdunum Batavorum;
  Sumatra wrapper tobacco; Macassar oil and ebony, antimacassars, amboyna veneers; Max Ernst's *Elephant Celebes*; Madura
  as Madurai and Tuban near Aden; Papua New Guinea and its colonial names; Flores in Guatemala, the Azores and Uruguay;
  Bali the monkey king and Mahabali (in Indian, Nepalese, Tibetan, Khmer, Thai and Burmese settings); Java in Japanese
  prints; Toba Sojo and the Toba of the Gran Chaco; BHP Billiton; bantam chickens; Kudus as the Turkish name of
  Jerusalem; Achin in Afghanistan; Jawi (the script) and Babar (the elephant, the Mughal) are not places.
- Trade textiles made in India "for the Indonesian market" keep the place tier: they are part of the story.

Check against the Met's full dump: on Egypt's CC0 copy of `MetObjects.csv`, 4,265 rows were sieved, and 3,135 passed the
test (3,078 place, 43 culture, 14 region tier); 1,401 of those are public domain in the CSV. Withdrawn: Malaysian Borneo
(Sarawak, Sabah, Iban textiles), Papua New Guinea (Sepik and others), the American Wing and others with no tie.

### Script changes (originals in `/private/tmp/claude-501/s/465699114328/scratchpad/idn/orig/`)

- `scripts/openmuseum.py`:
  - `BLOCKED` extended with the Indonesian and Malay spellings of the listed groups active in Indonesia and their
    Indonesian branches of listed organisations (names not repeated here). Tested: they are caught; Nahdlatul Ulama, Muhammadiyah, Sarekat
    Islam, Masyumi, Darul Islam, pesantren, *jamaah haji*, *Laskar Pelangi* and the earlier non-matches pass.
  - `NOT_BLOCKED`: the Indonesian PKK, the family-welfare movement (Tim Penggerak PKK, PKK Desa...), so it is not taken
    for the Kurdish group; the Kurdish group is still blocked.
  - `withhold_extra` for Indonesia: the Menak cycle (wayang menak and golek menak, Amir Hamzah/Ambyah, Wong Agung
    Jayengrana, Umarmaya, Serat Menak, Hikayat Amir Hamzah: Amir Hamzah is the Prophet's uncle and Companion), and
    Indonesian forms naming the Prophet, prophets (Nabi Yusuf, Nabi Adam...), Ali (Sayidina, Baginda Ali) and the Buraq:
    `image_withheld: "depicts-prophet-or-companion"`. Wayang of the Hindu epics is not withheld. Human remains in
    Indonesian records (trophy heads, ancestor skulls, korwar, tau tau, Toraja burials, *tengkorak*, *mayat*, *jenazah*,
    Dutch *schedel*, *snelhoofd*) set `human_remains: true`; a photograph of remains or of the dead gets
    `image_withheld: "photograph-of-human-remains"`.
- `scripts/commons.py`: Indonesia uses Iraq's and Syria's screens plus its own: the dead of 1965-66, East Timor, the
  revolution and the tsunami, and identifiable detainees and victims (political prisoners, Buru, the internment camps,
  romusha) are not downloaded (count only); remains other than fossils keep the record and no image (fossils, such as
  Homo erectus and Homo floresiensis, are fine); the Menak cycle and holy figures as above. New: an optional fifth element
  per set, `{"test": true, "list_cap": N}`, puts each file of a many-country category (the Tropenmuseum's and KITLV's
  uploads, Batik, Kris, Ikat, Hajj...) through the Indonesia test, and a file already saved under another set is not
  fetched again.
- `scripts/met.py`: `met_ids_files` in `<country>-museums.json` adds object ids found offline (here the 3,135 ids from the
  CSV, saved as `met-open-access/csv-candidates-objectIDs.json`, recorded in the `met` manifest). Each is fetched again and
  kept only if the API says `isPublicDomain` and the test passes on the API's own fields.
- Added: `scripts/countries/indonesia-match.json`, `indonesia-museums.json`, `indonesia-commons.json`,
  `scripts/run/indonesia-open-museums-{A,B,C,commons}.sh`. No other country's entry or folder was changed.

## 2. How the Egypt lessons were covered

1. **By place, not by department.** The Met is harvested by 11 `geoLocation` searches, 72 word searches and the CSV ids,
   and every record is kept by its own place and culture fields, never by department (no `met_department` is set).
   Cleveland, the AIC (`place_of_origin` in 38 Indonesian places), the Smithsonian, Penn and Wellcome all pass the same
   place test.
2. **Compared with a full dump.** The Met: the CSV was filtered offline first (3,135 ids), and those ids are added to the
   search results, so anything the searches miss is still fetched. No neighbour folder holds a Cleveland dump; Cleveland
   is searched by 39 terms (a comparison with its dump is open, see section 6). The Smithsonian is read from the full AWS
   dump of each unit, and the Penn CSV and Walters dumps are full dumps.
3. **Ceilings.** The Met's v1.1 search is paged by offset until its own `total`; the AIC's search stops at 10,000 per query
   (Indonesia's places are far below it); Cleveland pages by `skip` up to its `total`; Wellcome and the Rijksmuseum follow
   `nextPage`/`next`; Commons follows `continue` to the end of each category, and the tested sets list up to 55,000 files.
   The logs print each query's total, so a query that hits a ceiling will show it.

## 3. What was gathered (at hand-back, still growing)

| Source | Method | Records so far | Images | Licence | State |
|---|---|---|---|---|---|
| The Met | `met.py --country indonesia`: 83 searches + 3,135 CSV ids | 0 (queued) | yes, public-domain only | CC0 (`isPublicDomain`) | chain A waits for Syria's Met run (pid 24904) |
| Neighbours' Met and Cleveland copies | manifests intersected with the Indonesian ids | 0: no neighbour holds an Indonesian Met record | — | — | done; nothing to copy |
| The Walters | CC0 dumps copied from Iraq's folder, then the sieve and test | 0 (1 sieved, withdrawn) | — | CC0 | done: the Walters holds almost nothing Indonesian |
| Penn Museum | Iraq's local CSV, read-only (`PENN_CSV`) | running | none | CC BY 4.0 (data) | chain B |
| Art Institute of Chicago | `place_of_origin` in 38 places | queued | none (IIIF refuses scripts, as for Syria) | CC0 (data) | chain B |
| Smithsonian Open Access | 10 units from the AWS bucket, sieve then test | fsg 2 (4,719 scanned); nmnhanthro **8,244** kept of 529,668 scanned (1,280 withdrawn by the test); nmaa has no unit file (404); 7 units to go | none (ids.si.edu bars agents) | CC0 (metadata) | running (chain C) |
| Rijksmuseum | 41 Dutch and English terms | queued | none (iiif.micr.io names ClaudeBot) | CC0 (metadata) | chain B, after Syria's chain B (pid 4358) |
| Mia, Wellcome, Cleveland | `mia_queries` (23), `wellcome_queries` (24), `cleveland_search` (39) | queued | open licences only (PD, CC0, CC BY, CC BY-SA) | per record | chain B, after pid 4358 |
| Wikimedia Commons | `indonesia-commons.json`: 196 sets, caps 46,040 (16 tested sets) | queued | yes, open licences only | per file | waiter behind Syria's (4367) and any running commons.py |

Commons sets cover: Islam in Indonesia, mosques (Demak, Menara Kudus, Baiturrahman, Banten Lama, Sang Cipta Rasa,
Surakarta, Istiqlal), the Walisongo, pesantren, NU, Muhammadiyah, Sarekat Islam, Hajj (tested), Arab Indonesians;
manuscripts (from Indonesia, in Javanese script, Malay, Balinese, lontar, pustaha) and the scripts; the sultanates and
kingdoms; the keraton and palaces; Borobudur, Prambanan and the candi, Trowulan, Bali's temples, the other faiths;
Sangiran, Homo floresiensis, rock art, moko and bronze drums; wayang (kulit, golek, beber, topeng, menak), gamelan, batik,
kris, textiles, songket, ikat, ulos, tapis, glass paintings, Raden Saleh, coins and banknotes; the peoples; the colonial and
modern history (Batavia, the Java, Padri, Aceh and Lombok wars, puputan, Kartini, the Japanese occupation, the Revolution,
the Proclamation, Bandung 1955, Sukarno, Netherlands New Guinea, Papua, Portuguese Timor and Timor-Leste's history up to
2002, the Aceh Tsunami Museum); old maps; the early photographers (Cephas, Van Kinsbergen, Woodbury & Page, Kurkdjian,
Nieuwenhuis, Weissenborn); the **Tropenmuseum's** Commons uploads (51,509 files, tested, cap 5,000, plus its
photographer sets), **KITLV's** donations (Media contributed by KITLV, Photographs from KITLV, postcards, tested), the
**Nationaal Archief's** Indies sets on Commons (Dienst voor Legercontacten Indonesië, 27,099 files, cap 2,500; NIGIS;
Deli Maatschappij); and the islands and cities. Every category was checked through the API on 26 Dec 2026; missing ones
were replaced by their real names (redirects followed: Majapahit Empire, Indonesian Revolution, Baiturrahman Mosque...).

## 4. Refused, link-only or not harvested

| Collection | Decision | Why (checked 26 Dec 2026) |
|---|---|---|
| Wereldmuseum / Tropenmuseum collection site (collectie.wereldmuseum.nl, collectie.wereldculturen.nl) | **link-only** | robots.txt: `User-agent: ClaudeBot` `Disallow: /` (since 22 Dec 2026). Its photographs are taken only from the copies the museum released on Commons (CC BY-SA 3.0), as the lead instructed. |
| Rijksmuseum images (iiif.micr.io) | metadata only | robots.txt names ClaudeBot. |
| Smithsonian images (ids.si.edu) | metadata only | robots.txt disallows every agent but search engines. |
| British Museum, Louvre, ANS | link-only | robots.txt names ClaudeBot (as found by Syria and Iraq). |
| Leiden University Libraries Digital Collections (KITLV) | not harvested directly; KITLV's Commons donations taken | `User-agent: *` `Crawl-delay: 10`, `/search/` disallowed; licence per item; the platform is moving into the Leiden catalogue in 2026. A direct harvest at 10 s a request is a multi-day job. |
| Nationaal Archief (nationaalarchief.nl) | via its Commons copies | Readable; 400,000+ photos CC0 (scans and metadata). The Indies sets are on Commons with the same CC0 and descriptions. |
| Colonial Collections Datahub (app.colonialcollections.nl) | provenance lookups, not harvested in bulk | No robots.txt (404). Object licences per dataset (not read); added information is CC BY 4.0. No counts quoted from it here. |
| Europeana | needs the founder | API needs a key (an account); www.europeana.eu robots.txt 403. |
| Brooklyn Museum | needs the founder | API key needed; robots.txt answered 429. |
| LACMA (collections.lacma.org) | not harvested this pass | robots.txt allows all; no bulk API (the old one is retired); public-domain images per object. A later scripted pass is possible. |

Withheld images and dropped records so far: none yet (the content screens run with the harvests; their counts will be in
`logs/*.log` and each `harvest-summary.json`, counts only).

## 5. Indonesia's copyright law (Law No. 28 of 2014 on Copyright)

From general knowledge, not yet checked against the State Gazette (Lembaran Negara 2014 No. 266) or WIPO Lex (the survey's
open check, `docs/kickoff/digital-indonesia-museums-survey.md` section 11):

- **Article 42**: no copyright in the results of open meetings of state institutions; laws and regulations; state speeches
  or speeches of government officials; court decisions and judges' rulings; and holy scriptures and religious symbols.
- **Term**: most works, the author's life plus 70 years (Art. 58); photographs, cinematographic works, computer programs,
  databases and works owned by legal entities, 50 years from first publication (Art. 59); traditional cultural expressions
  are held by the State without a time limit (Arts. 38 and 60).
- Dutch colonial publications: by their own author's life plus 70 years, or 70 years from publication for anonymous and
  corporate works.

## 6. Needs the founder

1. **Commons copies of a ClaudeBot-barred museum.** The Wereldmuseum bars ClaudeBot on its own collection site; its
   photographs are taken from Commons (another host, released by the museum under CC BY-SA 3.0), as the lead instructed.
   The founder should confirm this reading of "per host".
2. **Europeana and Brooklyn API keys** (accounts are the founder's step).
3. **Leiden Digital Collections**: a direct KITLV harvest at Crawl-delay 10 would take days; decide whether to run it.
4. **Commons `/w/`**: the API is used under the founder's earlier approval with the approved Wikimedia agent, as before.
5. **Cleveland against its dump**: no Cleveland dump is on the drive; if the founder wants the comparison, Cleveland's
   open-access CSV on GitHub would be one download.
6. **Over-withholding**: holy names are read in titles, so portraits of people named Ibrahim, Yusuf, Musa or Idris and
   Christian art of Flores and elsewhere are withheld as images (the safe side).

## 7. Jobs still running (logs in `/Volumes/LaCie/indonesia-museum-raw/logs/`)

Every step skips what its manifest holds, so each chain can be restarted with the same command. Start and end of each chain
are logged in `logs/open-museums-chains.log`.

| Chain | pid at hand-back | Does | Logs | Resume |
|---|---|---|---|---|
| A | 81117 | waits for Syria's Met run (24904) and any `met.py --country`; then `met.py --country indonesia --threads 4`, then `check_images.py met` | `met.log`, `check-images.log` | `cd /Volumes/LaCie/indonesia-museum-raw && nohup scripts/run/indonesia-open-museums-A.sh > /dev/null 2>&1 &` |
| B | 81115 | Walters (done), Penn (running), AIC; then after Syria's chain B (4358) and any Rijksmuseum, Mia, Wellcome or Cleveland job: Rijksmuseum, Mia, Wellcome, Cleveland, `check_images` | `walters.log`, `penn.log`, `aic.log`, `rijksmuseum.log`, `mia.log`, `wellcome.log`, `cleveland.log` | `nohup scripts/run/indonesia-open-museums-B.sh > /dev/null 2>&1 &` |
| C | 81116 | Smithsonian Open Access metadata (python pid 81126) | `smithsonian.log` | `nohup scripts/run/indonesia-open-museums-C.sh > /dev/null 2>&1 &` |
| Commons | 81174 | waits for Syria's Commons waiter (4367), any running `commons.py` (Morocco's 1752, Turkey's 94338...), and chains A and C; then `commons.py indonesia`, `check_images.py commons` | `commons.log` | `MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw HARVEST_MANIFEST=commons nohup python3 -u scripts/commons.py indonesia >> logs/commons.log 2>&1 &` (only once no other commons.py runs) |

Another Indonesia helper has a Commons waiter of its own (`logs/run-indonesia-maps-commons.sh`, pid 76739). Both waiters
check for any running `commons.py` before starting, but if they wake in the same minute they could overlap; the lead may
want to chain one behind the other.

At most three of my Python jobs run at once: now Penn and the Smithsonian; the Met joins when 24904 ends; Commons waits
for chains A and C.

## 8. Trust criteria I invented (for audit)

1. **Craft words never place an object.** Batik, ikat, kris/keris, wayang, gamelan and songket are search words only.
2. **Borneo, New Guinea and Papua are regions.** They count for Indonesia only with no other country named; Papua New
   Guinea is a different country and is scrubbed before the test.
3. **Trade goods for the Indonesian market count** (Indian patola and chintz for Indonesia) at the place tier.
4. **Depictions of Javanese dancers or Indonesian places by foreign artists count** (the depicts tier), as part of the story.
5. **The Menak cycle is withheld as images** because its hero is Amir Hamzah, a Companion.
6. **Remains on Commons**: every non-fossil photograph of remains is withheld (a museum photograph of an ancestor skull
   cannot be told from an expedition photograph by its metadata). Museum objects keep their image unless the object is
   itself a photograph of remains or of the dead.
7. **Copies from a ClaudeBot-barred museum** are taken only where the museum itself released them on another open host
   (Commons), under the licence it gave there.

## 9. Housekeeping

The `._*` files in my own output folders (`scripts/run/`, `met-open-access/`, `museums/walters/`, `museums/penn/`,
`museums/smithsonian/`) were deleted at hand-back. More will appear while the jobs run. After the last chain ends:

`find /Volumes/LaCie/indonesia-museum-raw/{met-open-access,cleveland-open-access,museums,images/commons,scripts/run} -name '._*' -delete`

I opened no browser tabs. Scratch files are in `/private/tmp/claude-501/s/465699114328/scratchpad/idn/`.
