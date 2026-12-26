# Indonesia: what became of the 242 suggested sources

26 December 2026, source resolver. One row per suggestion is in `sources-raw/indonesia-sources-resolution.jsonl`.
The chatbots' identifiers, licences and "verified" flags were treated as leads. Licences below were read at the source
unless a row says "not checked".

## Counts

All 242 rows were screened with `scripts/indonesia_screen.py`: 0 hits. 26 rows repeat another row.

| Decision | Rows | Without repeats |
|---|---|---|
| harvest | 128 | 114 |
| covered (already held or on the books list) | 31 | 30 |
| read-and-cite | 26 | 22 |
| link-only | 56 | 49 |
| rejected (data on named living athletes) | 1 | 1 |

"harvest" covers three states: taken, running, and queued for archive.org or Commons. The `manifest` field names the
manifest, and `queued` or `next_harvest` marks what has not been fetched.

## Harvested in this pass

About 2.7 GB by 10:12 on 26 December 2026. Only Mendeley Data was still running. Every file recorded by 10:03 was found
on disk, and both VOC archives match Zenodo's checksums.

| Manifest (`manifests/harvest_manifest-…`) | Files | MB | State |
|---|---|---|---|
| res-zenodo | 93 | 1,188.5 | done |
| res-files | 66 | 549.1 | done, one failure |
| res-big | 2 | 817.8 | done |
| res-git | 661 | 41.3 | done |
| res-mendeley | 624 | 39.5 | running, second of eight datasets |
| res-pmc | 9 | 34.4 | done |
| res-files2 | 10 | 6.0 | done |
| res-wikisource | 46 | 4.2 | done |

One failure: the Danish National Museum's Borobudur drawing. The site's full-size download answered 500 six times. Five
Amerta PDFs from BRIN arrive with a 35-byte empty HTML wrapper before the PDF header; they are kept as served.

Main finds:

- **DHARMA inscriptions and texts**: the whole Nusantara epigraphy corpus and the philology editions (`texts/dharma/`).
- **1930 census**: tables and boundaries, CC0 (`datasets/github/volkstelling1930`).
- **Holle word lists**: 19 volumes (2 to 11) from the Australian National University, where the catalogue named three.
  Volume 1 was not found there. The item pages state both CC BY 4.0 and CC BY-SA 4.0; treat them as CC BY-SA 4.0.
- **VOC**: the Plakaatboek, the enriched workforce data, the early modern maps, and two parts of the VOC
  handwritten-text archive.

## Four scholars, and more books

- **al-Palimbani**: an edition of al-'Urwa al-wuthqa (Zenodo 6975793, CC BY 4.0) is saved. It is the only openly
  licensed text found of the four. Four scans of Hidayat al-salikin are on archive.org.
- **al-Singkili**: four scans of Tarjuman al-mustafid and one of Tanbih al-mashi on archive.org.
- **Yusuf al-Makassari**: only modern editions and studies on archive.org.
- **al-Raniri**: only a preview of one section of Bustan al-salatin, and two short articles by R. O. Winstedt (1920).
- The scans of these four carry no reliable edition, date or rights statement, so they are queued as read-only.
- More books: `scripts/countries/indonesia-res-books.json` has 89 items, 61 published before 1931 by their stated date
  and 28 read-only. They include Nawawi al-Bantani printings of 1881 to 1889, Malay hikayat and syair, Javanese serat,
  the Yogyakarta court manuscript MSS Jav 24, and dictionaries of Acehnese, Batak, Minangkabau, Ngaju Dayak, Madurese,
  Sundanese and Makassarese. Title pages have not been read.
- The Internet Archive's Balinese Digital Library holds 2,761 texts, with no rights statement seen. Three are queued
  as samples, read-only.

## Queued, not started

archive.org (one download at a time, machine-wide). Pass the pid of the last archive.org waiter; Indonesia's books
waiter was 9083:

    cd /Volumes/LaCie/indonesia-museum-raw
    nohup sh scripts/run/indonesia_res_books_after_books.sh 9083 > logs/res-books-wait.log 2>&1 &

Wikimedia Commons, by hand or with the next Commons job: the two Open Beelden films (rows openbeelden-batavia-1924 and
openbeelden-shipping-1947) and `File:Babad-tanah-jawi.jpg` (row idn-007). Nothing was opened there.

To resume any job of this pass, run the same command again; finished files are skipped:

    export MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw
    HARVEST_MANIFEST=res-zenodo    python3 -u scripts/zenodo.py indonesia-res
    HARVEST_MANIFEST=res-git       python3 -u scripts/git_snapshot.py indonesia-res
    HARVEST_MANIFEST=res-mendeley  python3 -u scripts/mendeley.py indonesia-res
    HARVEST_MANIFEST=res-files     python3 -u scripts/files.py indonesia-res
    HARVEST_MANIFEST=res-files2    python3 -u scripts/files.py indonesia-res2
    HARVEST_MANIFEST=res-wikisource python3 -u scripts/wikisource.py indonesia-res
    HARVEST_MANIFEST=res-big       python3 -u scripts/big_files.py indonesia-res-big

## For the founder

1. **GLOBALISE on DataverseNL.** The site bars all automated agents, so these need a person's download or permission:
   VOC transcriptions v2 (10.34894/50zyws, CC0), places (ufffno), persons (ivla0s), polities (siaupo), commodities
   (5pzppk), ethnicities (ri0kgv), Banda census (nqilht). Two more there: religious policies in the Netherlands Indies
   1814-1942 (csnfoc, CC BY-SA 4.0) and demography, migration and slavery (prmgpv, CC0).
2. **Over 2 GB**: the VOC scans of the handwritten-text archive (18.5 GB, Zenodo 3884501); the Balinese dance
   videos (6.3 GB, identifiable dancers); La Galigo by Colliq Pujie (2.3 GB, archive.org la-galigo-colliq-pujie);
   Babad Diponegoro volume 1 (2.6 GB, archive.org eap-1268-babad-diponegoro-v-1-0001).
3. **Accounts**: NusaTranslation and NusaDialogue on Hugging Face (CC BY-SA 4.0) need a signed-in account.
4. **Refused hosts that matter most**: Khastara (the National Library's manuscripts), Paris Musées, and Dutch Ships
   and Sailors at DANS. A letter asking for access is the way in.
5. **A treatise on jihad attributed to al-Palimbani** (archive.org nasihahmuslimin): edition unknown, not taken.

## Refused, failed or not checked

- robots.txt bars ClaudeBot: Paris Musées, BHL, Freesound, Auckland Museum, Open Archieven, Central Java open data.
- robots.txt bars all or nearly all agents: e-rara, DBNL, DataverseNL, DANS, the GeoNames download host, and
  catalog.archives.gov (which holds the Truman Library picture).
- Refused or unreachable: Museums Victoria, Science Museum Group, Brill, National Palace Museum, the German Digital
  Library's colonial portal, BPS, BPHN, the MPR, Bengkalis court and BKPM law sites, UMP proceedings, Helsinki
  University Press, OAPEN, HathiTrust, Khastara, Garuda, peraturan.go.id, the Ministry of Education and Culture's
  repository, lod-cloud.net, nature.com and BioMed Central. Licences there were not read.
- Not searched for Indonesian manuscripts: MENAdoc, the Berlin State Library, Digital Bodleian and SOAS.

## Three slips to know about

- **sealang.net**: robots.txt bars `/archives/pl/`. Three requests went there before it was read: two to a Holle PDF
  (one through doi.org) and one to the folder. Nothing was kept; the volumes come from the ANU repository.
- **DANS**: one dataset page was opened through doi.org before its robots.txt, which bars all agents, was read.
- **zenodo.org and archive.org**: a few metadata lookups ran while a download from Zenodo, or another country's
  archive.org job, may have been running.

## Care when using

- The labelled perspectives on 1965, May 1998, Timor, Poso and Ambon carry `side` and `side label` in their rows.
- Kartini on Wikisource is the 1922 Malay translation, not Armijn Pane's of 1938. The Indonesian term for its four
  translators has not been checked.
- UN documents are in `sources-raw/read-only/un/`: read and cite only.
- Rows with `human_remains: true` have photographs of fossil remains; do not publish those pictures.
