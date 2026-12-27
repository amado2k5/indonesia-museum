# N-08 · The library: books, articles, inscriptions

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-01; E-10; E-11 |
| May run beside | N-02 to N-07; all write `ingest/order.json` (“Files that several orders write”) |
| Model | Sonnet |
| Size | Measured on 27 December 2026: `dharma` 511 files, `wikisource` 370 and `id-wikisource` 26, `zenodo` 109, `mendeley` 12,132 (12,127 are pictures or tables of five data sets, and it grows), `globalise` 94, `frus` 762, articles of `article` 17, `brin` 15, `pmc-oa` 9, `anu` 24, `jdih-kemenkeu` 5, `un` 5, `gutenberg` 1. 426 books are queued (349 and 77), none of them here |
| Second reader | no |

## Goal

Every book, article, law and inscription that a page cites has its own page: title, author, year, licence, and what rests on it. A visitor can go to the printed page.

## Read

- The engine's `contracts/library.md` and `contracts/inscriptions.md`: settings in their sections 8.
- `docs/engineering/03-information-architecture.md`, sections 2.20 and 2.23.
- `/Volumes/LaCie/indonesia-museum-raw/sources-raw/indonesia-books-report.md` and `indonesia-sources-resolution.md`: what each book gives, and its licence as it was read.

## Inputs

- The manifest sources of “Size”. Classes of licence that matter: `dharma` 313 `cc-by-sa` and 198 `cc-by`; `id-wikisource` 24 `official`, 2 `read-only`; `un` and `un-list` `read-only`; `jdih-kemenkeu` `official`.
- Record classes: `source`, `work`. Examples: `source/miske-nutmeg` in `data/source/schema-00.jsonl`; `work/hikayat-tanah-hitu` in `data/work/selected-first-00.jsonl`.
- **Files that this order writes:** `ingest/library.json`, `ingest/inscriptions.json`, `ingest/article-titles.jsonl`, their steps, `docs/work-orders/books-by-order.md`, `docs/work-orders/free-verse.md`.
- Not to be touched: the ten sources of the slice.

## Steps

1. Branch `wo/N-08-library` from `main`. Read the state. Count the lines of `archive-org`: on 27 December 2026 there was none.
2. Write `ingest/library.json`: `v` 1; `off` []; `datasets`: the `source_id` prefixes of the Zenodo items that are articles or books (Grimes and Edwards 2026 among them); `works`: {}. Write `ingest/article-titles.jsonl` with one row for each article below `articles/open-access/` and `articles/brin/`: title, authors, journal, year, address, licence, each read on the article's own first page.
3. Write `ingest/inscriptions.json` with the defaults, and `off` for every collection of another country. `dharma` brings the Nusantara epigraphy and philology with the credit of the contract. A text under CC BY-SA goes into the data file of its own that the engine makes for that licence, with the licence in its head.
4. Add the steps `library` and `inscriptions` after the routes. Plan, import.
5. For each book that a content order names, look that its record is there. What is missing goes into one request to `ground-work`: the item, and the pages that are cited.
6. Write `docs/work-orders/books-by-order.md`: a part `## N-…` for each order from N-10 to N-55 with the sources of the harvest that serve it, by `source/…` id, and the queued books by their number, from the section headings of the two reports. The content orders read this list first.
7. Write `docs/work-orders/free-verse.md`: each poem or song whose text **and** translation the harvest holds under a free licence, in a table: poem, language, poet, source of the text, source of the translation, pages. The translation may be English or Dutch; a Dutch one is said to be Dutch, and the museum's English line beside it says “after the Dutch of <translator>”. Known pairs to look at first: the syair of Ken Tambuhan, Malay with Dutch, `sjairkntamboeha00mustgoog`; the Old Javanese Rāmāyaṇa, `oapen-20.500.12657-32234`; the syair of the Makassar war, `oapen-20.500.12657-32289`; the Toraja chant for the dead, `oapen-20.500.12657-32229`. The licence of an edition of this publisher covers no copy when it has NC or ND: then the poem has no row. N-32 works from the table.
8. Import again, check, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A source whose title or address the hard block catches has no record and is not cited. The report gives the number of the entry.
- Read and cite only, no copy of text or picture: every licence with NC or ND; the documents of the United Nations; an Arabic, Malay or Javanese book of 1931 or later whose author has not been dead for seventy years; a book that is free in the United States alone. An Arabic book printed in 1931 or later: a record and citations by page, no quotation over 40 words, no picture of a page.
- The two texts of `id-wikisource` that are `read-only`, the speech of 1 June 1945 and the charter of 22 June 1945: a record, citations, at most 40 words quoted from each, and a link to a page of the state. They are never published whole. If a court or the text of the law makes them free beyond doubt, that is a row in `docs/work-orders/QUESTIONS.md` for later.
- A transcription by a third party is a citation only. “CC BY-IGO” without a version is a link only.
- The text of the Qur'an is never typed.
- No contact with a library, an archive or an author: that is the founder's.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a book has no title page in the harvest and another edition would fit;
- two editions of one text give different words for a passage that a page wants.

## Done when

| Command | Result |
|---|---|
| `wc -l data/source/schema-00.jsonl`, and `grep -c '"by":"ingest/library' data/source/*.jsonl` | 30, or more when `schema/sources.json` has grown since N-01: one for each of its rows; and in the files of the library one record for each distinct work of the inputs, the same number as in the plan |
| `grep -c '^## N-' docs/work-orders/books-by-order.md` | 41: one part for each order from N-10 to N-55; a part without a source names the request |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/free-verse.md` | 0 open: each row has a poem, a language, two sources, and last their pages; or the file says in words that there is none |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: sources by licence class; the request to `ground-work`; the number of rows of the verse list by language.
