# Indonesia: books, manuscripts and texts (books helper, 26 December 2026)

Working folder `/Volumes/LaCie/indonesia-museum-raw`. The template was Syria's books report (`/Volumes/LaCie/syria-museum-raw/sources-raw/syria-books-report.md`) and `syria-books.json`. Every harvester here writes to a manifest of its own (`manifests/harvest_manifest-<name>.jsonl`): `texts-wikisource`, `texts-links`, and `books` once the archive.org run starts. The Syria, Iraq, Turkey, Morocco and Egypt folders were only read. Nothing was committed, pushed or deployed. No OCR was started. Scratch work stayed in this session's own scratch folder.

## Indonesia's copyright law

- **Law.** Law No. 28 of 2014 on Copyright (Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta). Sources: WIPO Lex ID064 (English and Indonesian PDFs, already in `modern/law/copyright/` from the law helper, manifest `law`) and the Indonesian Wikisource transcription, harvested here (`texts/wikisource/id/Undang-Undang_Republik_Indonesia_Nomor_28_Tahun_2014/`).
- **Official texts (Art. 42).** The WIPO English text says there is no copyright in works of: (a) the results of open meetings of state institutions; (b) laws and regulations; (c) state speeches or the speeches of government officials; (d) court decisions; (e) scriptures or religious symbols. Art. 43(b) adds that publication by or on behalf of the government is not an infringement, unless the work is stated to be protected.
- **Term.**
  - Art. 58: books, speeches, music, drama, fine art, batik and similar works last for the author's life plus 70 years, from 1 January of the following year. Joint works run from the death of the last surviving author. Works held by a legal entity run 50 years from first publication.
  - Art. 59: 50 years from first publication for photographs, films and computer programs, and also for **typographical arrangements, translations, adaptations and compilations**. Applied art gets 25 years.
  - Art. 60: traditional cultural expressions held by the State (Art. 38) are protected without limit. Works of unknown authors held by the State run 50 years from publication.
  - Art. 61: works published in parts run from the last part, and each volume of a periodical counts on its own.
- **For this harvest.**
  - The museum's own rule stays the test: US public domain (published before 1931), or the author dead more than 70 years.
  - Art. 59 matters for modern reprints. A typeset Indonesian edition of an old text has its own 50-year term, so such scans are marked `pd-author` or `read-only`, never `pd`.
  - Art. 38/60 (traditional cultural expressions) is recorded for the founder. It does not stop a museum from describing them.
  - No new licence key was needed in `scripts/books.py`: Indonesian official texts came from Wikisource only.

## What was gathered

| Source | Licence | Where, and how much |
|---|---|---|
| **Internet Archive** (`scripts/countries/indonesia-books.json`, 349 items) | 261 `pd`, 66 `read-only` (59 of them OAPEN books), 15 `pd-author`, 4 `crown-expired`, 3 `us-gov` | **Queued, not started** (see "Jobs"). About 13.0 GB of PDFs, plus IA's `_djvu.txt` OCR for each. Languages: Dutch 180, English 118, Arabic 14, German 11, French 10, Indonesian 8, Javanese 4, Malay 4. |
| **Wikisource** (`scripts/countries/indonesia-wikisource.txt`, 63 entries) | CC BY-SA 4.0 for the transcription. The texts underneath are official (Art. 42) or public domain; each page's own licence template is kept in its `.wiki` file | `texts/wikisource/`: **done**, 162 pages, 324 files, 198 MB. By wiki: id 57 pages, nl 68, en 24, ms 8, jv 5. 3 pages were missing (below). |
| **Malay Concordance Project** text list | read-only. The project says "Feel free to use the resources of this project" but gives no formal licence | `sources-raw/read-only/mcp-anu-texts-2026-12-26.html`, manifest `texts-links`. A catalogue of the project's 165 classical Malay texts with dates and manuscripts, for citation. The texts themselves are search-only on the site and were not taken. |
| **OCR need** | — | `sources-raw/indonesia-ocr-needed.txt`: 30 items. They are Arabic-script, Jawi, Javanese and pre-1800 Dutch Gothic items whose IA text layer will be poor. Send them to Vision OCR before indexing. |

### What the Internet Archive list covers

- **Travellers and early accounts.**
  - Ibn Battuta: Defrémery and Sanguinetti's four volumes, Arabic with French, vol. 4 covering Samudra; Lee 1829; Gibb 1929.
  - I-tsing (Takakusu 1896), Chau Ju-kua (Hirth and Rockhill 1911), Rockhill's *Notes* (1914–15) and Groeneveldt's *Notes* (1876, 1896).
  - Arabic sources: Buzurg ibn Shahriyar's *'Aja'ib al-Hind* (Arabic text and French), Reinaud's *Relation des voyages* (1845), and Ferrand's *Relations de voyages* (1913–14) and *Instructions nautiques* (Ibn Majid and Sulayman al-Mahri, 1921–28).
  - Europeans: Pigafetta (1874, 1906), Barbosa (1918–21), Varthema, Linschoten (1885, 1910), Albuquerque's *Commentaries* (Malacca), Lancaster (Aceh 1602), Middleton (Bantam), Jourdain, Pyrard, Forrest, Van Goens's *Javaense reyse* (1667) and De Roy (1706).
- **The great surveys.**
  - Raffles's *History of Java* (1817, 1830) and its plates (1844), and the memoir of Raffles.
  - Marsden (1784, 1811, plates), Crawfurd (*History* 1820, *Dictionary* 1856, *Grammar* 1852) and Wallace (1874).
  - Valentijn (vols 1, 2, 3, 5 of 1724–26, and the 1856 edition), Rumphius's *Amboinsche rariteitkamer* (1705) and the *Gedenkboek* (1902).
  - Veth's *Java* (4 vols) and *Midden-Sumatra* (4 parts), Junghuhn (3 items) and Buddingh (2 vols).
- **Islam in the archipelago.**
  - Snouck Hurgronje: *The Achehnese* (2 vols), *De Atjehers*, *Het Gajōland*, *Mekka* (2 vols; vol. 2 holds the Jawa community of Mecca), *Bilder aus Mekka*, the English *Mekka* (1931), *Nederland en de Islâm*, *De Islam in Nederlandsch-Indië*, *Mohammedanism* and the *Verspreide geschriften* vols 1–6.
  - Van den Berg: *Le Hadhramout et les colonies arabes* (1886), the *Minhaj al-talibin* in three volumes (Arabic and French, Batavia 1882–84), *Beginselen* and *Rechtsbronnen van Zuid-Sumatra*.
  - Juynboll's *Handleiding*, Niemann (1861), Poensen's *Brieven over den Islâm* (1886), Schrieke's *Het boek van Bonang* (1916), Kraemer's *Javaansche primbon* (1921) and Roorda's *Kitab Toehpah*.
  - Works by the archipelago's own scholars, as modern scans (`pd-author`, edition not stated): five works of Muhammad Nawawi al-Bantani (*Marah Labid* with other works, *Sharh Tijan al-darari*, *Madarij al-su'ud*, *Maraqi al-'ubudiyya*, *Nur al-zalam*), Mahfuz al-Tirmasi's *Bughyat al-adhkiya'*, and Muhammad Arsyad al-Banjari's *Sabil al-muhtadin* and *Perukunan*. The Syair Perahu manuscript of Pasaman is `read-only`.
- **Chronicles and literature.**
  - Malay: the Malay Annals (Leyden 1821; Brown 1952 `read-only`), the Hikayat Raja Pasai (Marre 1874; Mead 1914; Hill 1960 `read-only`) and Munshi Abdullah's autobiography (1918).
  - Javanese: the *Babad Tanah Djawi* (Van Rijckevorsel 1925; 2014 Indonesian edition `read-only`), Roorda on Dipanegara (1860) and Poensen's Javanese anthology.
  - Wayang: Humme's *Abiasa*, Hazeu (1897), Groneman (1899) and Van Beuningen (1913).
  - Kartini's letters (1920) and Max Havelaar (1860, 1871, English 1868).
  - Modern authors as modern scans: Tan Malaka (5 items, `pd-author`) and Marah Rusli's *Sitti Nurbaya* (`read-only`; the author died in 1968).
- **Prehistory and archaeology.**
  - Dubois's *Pithecanthropus* (1894, 1898) and Selenka's *Pithecanthropus-Schichten* (1911).
  - Leemans and Wilsen's *Bôro-Boedoer* (1873), Groneman on Prambanan and Barabudur, Krom's *Inleiding* (1920, 1923), Krom and Van Erp's *Barabudur* (1927, 2 vols) and Krom's *Life of Buddha* (1926).
  - Stutterheim (1927; 1935 `pd-author`), five *Oudheidkundig verslag* volumes (1917–1929), the Bataviaasch Genootschap's archaeological catalogue (1887), and Kern's *Verspreide geschriften* (9 vols).
- **VOC, colonial state and wars.**
  - Commelin's *Begin ende voortgangh* (1646), Houtman's first voyage (1915, 1929), De Jonge's *Opkomst* (6 vols), the *Dagh-register* of Batavia (4 vols), Van der Chijs's *Plakaatboek* (5 vols) and Heeres's *Corpus diplomaticum* vol. 1.
  - Wars: Louw and De Klerck's *Java-oorlog* (2 vols), De Klerck's *De Atjeh-oorlog* (1912), Anderson's *Acheen* (1840) and Veth's *Atchin* (1873).
  - Reports: the *Koloniaal verslag* for 1900, 1909, 1919, 1929 and 1930 (Leiden copies), the NEI yearbook (1920) and handbook (1923), the UK *Manual of Netherlands India* (1920) and the 1922 trade report.
  - The Naval Intelligence *Netherlands East Indies* (1944, 2 vols).
  - US: the Library of Congress country studies (1993, 2011) and the CIA's released 1968 study of 1965 (`us-gov`, to be used as one labelled perspective).
- **Peoples, crafts and regions.**
  - Jasper and Pirngadie's *Inlandsche kunstnijverheid* (vols 1–3, 5), Rouffaer and Juynboll's *Batik-kunst* (1914), Wilken (5 items) and Riedel (1886).
  - Borneo: Nieuwenhuis (2 vols) and Bock (1882). Further east: Forbes and Anna Forbes, Hickson (north Sulawesi), Grubauer and Kaudern (Toraja), De Clercq (Ternate), Mohnike (Bangka and Palembang), *Nova Guinea* vol. 3, and Damsté on Lombok textiles.
  - Minangkabau: Kleiweg de Zwaan. Chinese Indonesians: De Bruin (1918) and Borel (1900).
  - Dictionaries: Matthes's Makassarese, Van der Tuuk's Kawi-Balinese (3 vols), Juynboll's Old Javanese Ramayana glossary, Von de Wall and Van der Tuuk's Malay–Dutch, and Wilkinson's Malay–English (1901). Also Winstedt's *Malay grammar*, *Papers on Malay subjects* and Skeat's *Malay magic*.
- **Journals.**
  - *Verhandelingen van het Bataviaasch Genootschap* (VBG): 18 volumes from 1825 to 1924. They include vol. 49, expected to hold Brandes's *Pararaton*; vol. 54, Brandes's *Nagarakretagama*; vol. 60, the *Oud-Javaansche oorkonden*; and vol. 62, Krom's second *Pararaton*. These contents are inferred, so the labels say "check the title page".
  - *Tijdschrift* (TBG): 11 volumes from 1860 to 1929, plus the two Registers (1908, 1920).
  - *BKI*: 28 volumes, every year from 1903 to 1930 except 1911–12, and 1859 and 1892.
- **Open-access scholarship** (59 OAPEN books, mostly KITLV, all `read-only`; the licences are on the OAPEN records, archive.org's field is empty).
  - Prehistory: Heekeren's Stone Age and Bronze–Iron Age, Bellwood, the Sulawesi and Moluccas volumes.
  - Islam: Boland, Ricklefs, Masyumi, Drewes's *Directions for travellers on the mystic path* and *Burda*, the Indonesian Qur'an translation, Cirebon, Pamijahan, the Shi'a.
  - Mataram and the Islamic states: De Graaf and Pigeaud (6 volumes), Carey's *Power of prophecy*.
  - Chronicles: the *Hikajat Atjéh*, *Adat Atjèh*, the Kutai *Salasilah*, the *Sja'ir Perang Mengkasar*, the Makassar and Bone annals, Arung Palakka.
  - Colonial and wartime history: the Banten revolt of 1888, Palembang, the Japanese official history of the 1942 invasion.
  - The Revolution and its violence (ODGOI volumes), the 1950–65 cultural history, and Tan Malaka by Poeze.
  - 1965 as academic perspectives: *Forbidden memories*, *Trajectories of memory*. East Timor: 3 volumes.
  - Toraja, Dayak, Sundanese, Bali, Javanese music, and Old Javanese literature.

### Wikisource pages

- **Official texts (Art. 42).**
  - Constitutions: the 1945 Constitution with its amendments, the RIS Constitution and the 1950 Provisional Constitution.
  - Founding texts: the Proclamation, Soekarno's 1 June 1945 speech (*Lahirnya Pancasila*), the Jakarta Charter, the Pancasila and the 1928 Youth Congress decision.
  - Agreements: the Linggarjati agreement and the 2005 Helsinki memorandum with GAM.
  - Laws: the Copyright Law 28/2014 and the Agrarian Law 5/1960.
- **Classical texts.**
  - Old Javanese: the *Kakawin Nagarakretagama*.
  - Malay: the *Sejarah Melayu* (id) and *Sulalatus Salatin* (ms), the *Hikayat Hang Tuah*, the *Hikayat Raja-Raja Pasai*, the *Hikayat Abdullah* (1880 Jawi version), the *Gurindam Dua Belas* (id and ms), Hamzah Fansuri's *Syair Perahu* and the *Hikayat Bayan Budiman*.
  - Javanese: the *Babad Tanah Jawi* scan index, the *Serat Pararaton*, the *Wedhatama*, the *Kalatidha* and the *Wulangreh*.
- **Modern texts.** *Azab dan Sengsara* (1920), *Sitti Nurbaya* (1922), *Max Havelaar* (Dutch, 68 pages, and the Indonesian translation) and Snouck Hurgronje's *Mohammedanism*.
- **English Wikisource.** The New York Agreement (1962) and UN resolutions on the Indonesian question (SC 27, 30, 31, 32, 35, 36, 40, 41, 55, 63, 64, 65, 67), on West New Guinea (GA 2504) and on East Timor (SC 384, 389, 1338, 1410, 1599, 1704). Also the author pages for Kartini, Wallace, Soekarno, Raja Ali Haji and Hamzah al-Fansuri.
- **Missing (HTTP 404):** UN SC resolutions 1236, 1246 and 1257, and the other titles probed and not found (see the probes in the trust criteria).

## Other text sources: checked, link-only, or left for later

robots.txt was read before the first request to each host. The lead's survey (`docs/kickoff/digital-indonesia-museums-survey.md`, rows 7–12, 36, 38, 46–51, 62) was followed where it had already read a host.

| Source | Finding | Status |
|---|---|---|
| Delpher (KB) | Disallows every agent except named search engines (survey) | **link-only**: https://www.delpher.nl |
| DREAMSEA | Disallows ClaudeBot by name (survey) | **link-only**: https://dreamsea.co |
| ANRI, SIKN, Sejarah Nusantara; Indonesiana; Kraton Yogyakarta | Disallow ClaudeBot by name (survey) | **link-only** |
| Perpustakaan Nasional / Khastara | robots.txt answers 403; Khastara shows a Cloudflare challenge (survey) | **not touched**: https://khastara.perpusnas.go.id |
| Sastra.org (Javanese texts) | robots.txt disallows ClaudeBot by name (read 26 Dec) | **link-only**: https://www.sastra.org |
| HathiTrust | robots.txt answered with a Cloudflare challenge (403) | **link-only**: https://babel.hathitrust.org |
| SEAsite (NIU) | robots.txt did not answer (https and http) | **not reached**. SEADL (sea.lib.niu.edu) bars ClaudeBot (survey) |
| Brill (BKI online) | robots.txt allows (crawl-delay 5), but pages answer 403 from CloudFront | **link-only**. BKI's licence is **CC BY**, open access from 2013, per its DOAJ record (ISSN 0006-2294, read 26 Dec through DOAJ's API; DOAJ's robots.txt allows). The volumes of 1859–1930 are public domain and are on the IA list. |
| Leiden University Libraries Digital Collections (KITLV, Snouck Hurgronje, Malay and Javanese manuscripts) | robots.txt allows (crawl-delay 10); licence item by item. One search request timed out after 60 s (the site is migrating) | **To harvest later**, item by item with each rights statement. The Leiden copies already on archive.org (Koloniaal verslag) are on the IA list. |
| British Library (Malay and Javanese manuscripts) | Allowed (survey); images under per-item terms | **read-and-cite / link-only** (survey row 46). Not harvested. |
| Endangered Archives Programme | Answers an empty 202 (challenge) (survey). Items on archive.org run 18–74 GB each (Babad Diponegoro) | **link-only**: https://eap.bl.uk (Aceh EAP229/EAP329, Minangkabau EAP144/EAP205, Buton and others) |
| Project Gutenberg | robots.txt allows (only search is disallowed), but Gutenberg asks robots to use mirrors | Taken through archive.org's copies instead. The three `*gut` items have no PDF on archive.org and were dropped. Their texts: Kartini's *Door duisternis tot licht* (ebook 35220), Nieuwenhuis's *Quer durch Borneo* (17379/17383), Max Havelaar (11024). |
| Malay Concordance Project (ANU) | robots.txt allows; texts search-only; "Feel free to use", no licence | Text list saved (read-only); link: https://mcp.anu.edu.au |
| OAPEN (KITLV open-access books) | Taken through archive.org's `oapen-*` copies (archive.org is one host, queued) | 59 books, `read-only` |

## What was refused, and why

- **Hard block.** Screening used `scripts/indonesia_screen.py` (the data helper's pattern: the AGENTS.md list, the Indonesian names and spellings, the Arabic names, and two youth militias of 1944–49 kept as non-matches).
  - Internet Archive candidates (425 checked): **0** matched.
  - Wikisource: the 162 HTML pages were screened after download, **0** files matched.
  - Before the check, 4 OAPEN books were left out by hand, because their subjects (modern armed movements and peace processes) would very likely name listed groups. Only the count is given here.
- **No PDF on archive.org:** 3 items (the 1944 *Suma Oriental* of Tomé Pires and two Gutenberg texts). The *Suma Oriental* (Hakluyt 1944, Cortesão's translation) needs another copy and would be `read-only` in any case.
- **Wrong work.** The archive.org item "Hidayat al-Salikin fi takhlis al-halikin" (1898) names Muhammad Ismail al-Nagapattinami, not al-Palimbani (whose work is *Hidayat al-salikin fi suluk maslak al-muttaqin*), so it was dropped. Al-Palimbani, Yusuf al-Makassari, Nur al-Din al-Raniri and Abd al-Ra'uf al-Singkili have **no open, datable scan on archive.org**. What was found are modern studies, uploads with no edition, or unrelated hits; none was taken.
- **Trimmed to 349.** 73 items that passed the check were left off to stay under 350: second copies, modern Indonesian reprints of chronicles with no edition named, small Malay dictionaries and tales, 7 VBG and 2 TBG volumes of less use, 3 BKI Google copies of unknown year, and 26 less central OAPEN books. The full checked set (425 rows) is in the session scratch file `check.jsonl`. `scripts/check_ia_items.py` can rebuild it.
- **Date.** Only volumes printed before 1931 are `pd`. TBG, VBG and BKI volumes of 1931 and later were not taken. The *Encyclopaedie van Nederlandsch-Indië* is not on archive.org under that title; it is in Delpher (link-only).
- **Pictures.** This helper collected no images. Nothing here depicts a prophet or the dead.

## Needs the founder

- **Nothing over 2 GB.** The largest PDF is Krom and Van Erp's *Barabudur* vol. 1, 665 MB.
- **Modern scans of classical Islamic works** (Nawawi al-Bantani, al-Tirmasi, al-Banjari; 8 items). The authors died more than 70 years ago, but the printed editions are not named. Under Art. 59 a typographical arrangement has its own 50-year term. They are marked `pd-author`: read and cite, republish only after the edition is identified.
- **The CIA's 1968 study of 1965** is a US government work, released. It is one side's account and must be told as a labelled perspective beside academic and Indonesian sources.
- **OAPEN licences** are mostly CC BY-NC-ND. They are kept to read and cite only. If any proves CC BY, it could be upgraded.

## Jobs

| Job | pid | Log | State at hand-back | Resume |
|---|---|---|---|---|
| Internet Archive books waiter | 9083 | `logs/books-waiter.log`, then `logs/books.log` and `logs/index-ia-books.log` | Waiting on Turkey's books.py (99464), Iraq's waiter (74215), Syria's resolution queue (85274), Syria's books waiter (6422), then on any other `books.py` or `res_books_after` | `cd /Volumes/LaCie/indonesia-museum-raw && nohup scripts/run/indonesia_books_after_syria.sh > logs/books-waiter.log 2>&1 &` (books.py resumes from `manifests/harvest_manifest-books.jsonl`) |
| Wikisource | ended | `logs/texts-wikisource.log` | done: 162 pages, 3 missing | `MUSEUM_RAW=$PWD HARVEST_MANIFEST=texts-wikisource python3 -u scripts/wikisource.py indonesia >> logs/texts-wikisource.log 2>&1` |

After the books run, screen the IA text: `python3 scripts/indonesia_screen.py books-public-domain/archive-org/*/*_djvu.txt` (counts only), and send the 30 items of `sources-raw/indonesia-ocr-needed.txt` to the OCR queue.

## Trust criteria (recorded for audit and reuse)

1. **Status comes from the catalogue date.** Published before 1931 is `pd`. A series volume counts by its own year, read from archive.org's `volume` field or the DLI date. Where the date is a series date (1779, 1853), the volume number fixes the year. Google copies with no volume number were left out.
2. **Modern scans of old works** (no edition named, uploaded since 2014) are `pd-author` if the author died more than 70 years ago, otherwise `read-only`. They are never `pd`, because of Art. 59's term for typography and translation.
3. **Contents inferred from a volume number** (VBG 49, 54, 60, 62) are labelled "check the title page", following Egypt's lesson that one scan may hold several works.
4. **UK government** handbooks of 1945 or earlier are `crown-expired`. Library of Congress and CIA works are `us-gov`.
5. **Wikisource** titles were checked to exist with `?action=raw` (1 request a second) before the run. Wikisource's own licence vetting is trusted, and each page's template is kept. A Wikisource page by a living modern author (id "Hikayat Abdullah", by a contemporary writer) was left out.
6. **One download per host.** archive.org waits behind every other country's queue. Wikisource (id, ms, jv, nl, en) was free: Syria's Wikisource run had ended, and Commons is a different host. Metadata checks (425 requests at 1 a second) and searches were light reads, as in Syria's helper.
7. **robots.txt** was read before the first request to every host, including the single pages opened to cite (MCP, DOAJ, Brill, Leiden). archive.org disallows only `/control/` and `/report/`. Wikisource allows `/wiki/` and does not name ClaudeBot. Gutenberg, Brill, MCP, Leiden and DOAJ allow. Sastra.org bars ClaudeBot. HathiTrust and SEAsite did not answer usably.
8. **Poor text layer**: Arabic script, Jawi, Javanese, and Dutch printed before 1800 go to Vision OCR (`sources-raw/indonesia-ocr-needed.txt`).

New scripts: `scripts/check_ia_items.py` (the archive.org metadata check, reusable for any country) and `scripts/run/indonesia_books_after_syria.sh` (the waiter).
