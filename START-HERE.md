# indonesia.islam.museum: start here

This is the ground work for the museum of Indonesia: the sources, the lists and the notes a builder needs. The museum itself is built from the work orders in `docs/work-orders/` of `amado2k5/indonesia-museum`.

**Where things live.** The working folder is `/Volumes/LaCie/indonesia-museum-raw`. Git holds the scripts, the source lists, the check lists, the manifests and these notes. Books, pictures, data and large indexes stay on the drive. Set `MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw` before you run a script.

## Read in this order

1. `sources-raw/decisions.md`: what was decided while gathering, the traps, and what may not be shown.
2. `GROUNDWORK.md`: every folder with its source, script, licence and use.
3. The helpers' reports in `sources-raw/`: `indonesia-books-report.md`, `indonesia-data-report.md`, `indonesia-museums-report.md`. Their counts are of 26 December; the manifests hold the later ones.
4. `sources-raw/indonesia-sources-resolution.md`: what became of each of the 242 sources in `catalogue/web-sources.jsonl`.
5. `groundwork-summary.json`: the counts on the disk.

## State on 27 December 2026

**Ready**

- Wikidata: 720,684 items in `index/wikidata/compact.jsonl.gz`, 600,031 of them with an Indonesian name.
- Check lists in `index/must-not-miss/`: 233 states and dynasties (47 with rulers, 11,692 ruler rows), 1,493 people, 1,000 places, 800 buildings and sites, 605 events (repaired on 27 December: decision 9), 500 works. 11 rows were left out by the hard block.
- Places: 132,807 in `index/gazetteer/`; 129,242 have coordinates.
- Objects: 1,453 pictures of the Met, 142 of Cleveland and 87 of Wellcome. Records of the Rijksmuseum (10,348), the Walters, Penn, Chicago, Minneapolis, Wellcome and the Smithsonian.
- Land: heights, land cover, rivers, climate stations, coastal floods. Maps: 776 of the Perry-Castañeda collection.
- Texts: Javanese and Malay inscriptions and manuscripts of the DHARMA project, Wikisource, Kartini's letters.
- Modern: founding texts of 1945, constitutions and laws, population, disasters, American diplomatic papers.

**Not ready**

- Books: 349 on the first list and 89 on the second. None has arrived.
- Pictures from Wikimedia Commons: 196 sets, and 14 sets of maps. None has arrived.
- Text recognition (OCR): not started. It needs the books. The list is `sources-raw/indonesia-ocr-needed.txt`.

## Jobs

Each job can be started again: it skips what its manifest already holds. First check that it is not running (`ps -p <pid>`).

| Job | Pid | Log | Start again |
|---|---|---|---|
| Books, then their index | 96859, waits for the Christianity books (47407) | `logs/books-after-christianity.log` | `scripts/run/indonesia_books_after_christianity.sh` |
| Commons maps | 76739, waits for Syria's pictures (4367) | `logs/indonesia-maps-commons.log` | `COMMONS_SETS=indonesia-maps-commons.json HARVEST_MANIFEST=commons-maps python3 -u scripts/commons.py indonesia` |
| Commons pictures | 99567, waits for the maps (76739) | `logs/commons.log` | `scripts/run/indonesia-open-museums-commons.sh` |

The second book list (`indonesia-res-books.json`) runs with `scripts/run/indonesia_res_books_after_books.sh` when the first has ended. One download at a time from archive.org, two Commons jobs and two OCR workers at most on the whole Mac.

## When the jobs have ended

1. Run `scripts/screen_texts.py` over the book texts, then queue the books for OCR.
2. Look at the pictures: no dead or wounded, no human remains, no prophet or Companion.
3. Run `scripts/manifest_index.py indonesia`, `scripts/classify_manifest.py` and `scripts/groundwork_summary.py`.
4. If the check lists were built again, repeat the safety reading before anything becomes public.
