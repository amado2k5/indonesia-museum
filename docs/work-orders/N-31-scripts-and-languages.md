# N-31 · Scripts and languages

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-08; N-09; N-09a |
| May run beside | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl`, `museum.json` (`scripts` alone) and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus for the texts; Sonnet for the records |
| Size | 10 scripts and 14 languages: 24 new pages. The scripts are counted from `docs/engineering/01-concept.md`, section 6; the languages are those of the word lists of `datasets/github/nusax/` (10 of the islands, of which Banjar has no page here because its people's page tells it) and those with a grammar, a dictionary or a text in the harvest |
| Second reader | no; each text in a script is compared with its source letter by letter by a second run of the writer |

## Goal

A visitor who reads Javanese, Bugis or Batak letters finds them as text, with their sounds, their islands and real words. A visitor who speaks Acehnese, Madurese or Abun finds the page of their language.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.6, 2.20, 2.21 and 4; `docs/engineering/01-concept.md`, section 6; `docs/engineering/04-design-system.md`, section 2.1.
- “A text and its citations” and “Records by hand” of this folder's README; `docs/work-orders/books-by-order.md`.

## Inputs

- **Scripts:**

  | Script | Slug | Q number in the harvest | Chart in `$MUSEUM_RAW/scripts-and-languages/unicode/` | Island and texts |
  |---|---|---|---|---|
  | Kawi | `kawi` | Q49341 | Kawi, `U11F00` | the inscriptions of Java and the editions of `texts/dharma/nusantara-epigraphy/` |
  | Javanese | `javanese-script` | none | `UA980` | Java; `texts/wikisource/jv/` |
  | Balinese | `balinese-script` | none | `U1B00` | Bali; `texts/wikisource/ban/` |
  | Sundanese | `sundanese-script` | Q19745515 is the old script | `U1B80` and `U1CC0` | West Java; `texts/wikisource/su/` |
  | Batak | `batak-script` | none | `U1BC0` | the Batak highland; van der Tuuk |
  | Lontara (Bugis) | `lontara` | Q1074947 | `U1A00` | South Sulawesi; `articles/open-access/lontaraq-history.pdf` |
  | Makasar | `makasar-script` | none | `U11EE0` | South Sulawesi; `oapen-20.500.12657-38171` |
  | Rejang and the Ulu scripts | `ulu-scripts` | Q3181145 | `UA930` | Bengkulu and South Sumatra; Marsden, `historysumatrac00marsgoog` |
  | Jawi | `jawi` | none | `U0600` and `U0750` | Pasai and Aceh; the stone of Minye Tujoh and the prints of the scholars |
  | Pegon | `pegon` | none | `U0600`, `U0750` and `U08A0` | Java; `oapen-20.500.12657-32225` |
- **Languages:** Indonesian Q9240, Malay Q9237, Javanese Q33549, Old Javanese Q49340, Sundanese Q34002, Madurese Q36213, Balinese Q33070, Minangkabau Q13324, Acehnese Q27683, Toba Batak Q33017, Bugis Q33190, Makassar Q33643, Ngaju Q2992872, Abun Q56657.
- **Sources:** the charts and `UnicodeData.txt` of the Unicode standard for each letter and its name; the word lists of `datasets/github/nusax/datasets/lexicon/` (CC BY-SA 4.0, so their words stand as data in a file of their own); the lists of Holle, `articles/anu/holle-lists/`; the dictionary of Acehnese, `articles/anu/kamus-basa-aceh.pdf`; the grammar of Abun, `articles/anu/abun-grammar.pdf`; the dialects of Bugis, `articles/anu/bugis-dialect-geography.pdf`; Indonesian and Javanese, `datasets/mendeley/indonesian-javanese-dictionary/`; van der Tuuk for Toba Batak, `batakschnederdu00tuukgoog`; Hardeland for Ngaju, `dajackschdeutsc00hardgoog`; Kiliaan for Madurese, `nederlandschmad00kiligoog`; `oapen-20.500.12657-41870` for Old Javanese; `datasets/hdx/clear-indonesia-languages/` for numbers of speakers. A path without an address stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- Record class: `topic`, kinds `script` and `language`. The slice has no example: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/topic/test-00.jsonl`.
- **Files that this order writes:** `ingest/selected/scripts-and-languages.json` and its step; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `content/en/topic/<slug>.md`; typefaces in `site/fonts/`; `scripts` of `museum.json`; `site/promises.json`: the lines `"script": "/script/"` and `"topic": "/topic/"` in `families`.

## Steps

1. Branch `wo/N-31-scripts-and-languages` from `main`. Write the records by hand where N-04 made none: label, names, `written_in`, the places with their source, for a script `in_area` and `x.letters`, and **`tie`** with its source in `x.s.tie`: “Bugis is spoken in South Sulawesi.”, or “An inscription in this script stands at <place>.” Without `tie` or an edge to a place a topic gets no page, and no check says so. `kind` is `script` or `language`; `label` and slug are those of the tables; `desc` is “A script of <island>” or “A language of <island or land>”, by the last column or by the place of the `tie`. **A slug of the tables is the id,** also when N-04 gave an item another one: then write a row in `labels` of `schema/record-fixes.json`, or leave N-04's id and name it in the pull request, but `topic/kawi` stays, because the registry of the family fixes it. Q49341 is the Kawi language in Wikidata: the record of the script takes no Q number from it.
2. **Two records of the family** (“The shared subjects” of this folder's README): `topic/scripts-of-the-islands`, kind `subject`, label “Scripts of the islands”, desc “The ways of writing that grew in these islands”, `tie` “Scripts of these islands stand on stone, copper, palm leaf and bark.”, with a text of 200 to 400 words that leads to the ten scripts; and `topic/arabic-script`, kind `script`, label “Arabic script and its hands”, desc “The script of the Qur'an, which Jawi and Pegon grew from”, `tie` “Jawi and Pegon are written with Arabic letters.”, `own` “im”: no text here, because islam.museum tells it.
3. **`x.letters` of each script:** a list of rows with these four keys and no other, for example `[{"letter":"ꦲ","reading":"ha","src":"source/unicode","loc":"UA980-javanese.pdf, U+A9B2"},{"letter":"ꦤ","reading":"na","src":"source/unicode","loc":"UA980-javanese.pdf, U+A9A4"}]`; `src` is an id that stands in `schema/sources.json`. The row of the Unicode standard is written here, as “A text and its citations” of this folder's README says for a new source: `{"id":"source/unicode","kind":"reference","label":"The Unicode Standard","desc":"The code charts of the scripts and the names of the letters","lic":"open-attribution","publisher":"Unicode, Inc.","url":"https://www.unicode.org/charts/","terms":"Unicode License v3"}`. The letters come from the chart of the Unicode standard, each by its number, never typed from a picture; the reading is the name of the letter in `UnicodeData.txt`, or the reading that a book of the harvest prints, with its page. All letters of the script, consonants first, then the vowel signs on a carrier.
4. **The text of each script,** 200 to 400 words, five citations: when and where its first dated text stands; where its form comes from, as a named scholar says; its direction; who wrote with it and on what: palm leaf, bark, bamboo, stone, paper; who reads it today, with a source; one real line with its reading and its translation, from a text that the museum has a source for.
5. **The text of each language,** 250 to 500 words, five citations: where it is spoken, with a number, its counter and its year; how it is written; its first known texts; five to ten words for the things of this museum (house, boat, sea, rice, book, mosque, temple, drum, gold), each from a list or a dictionary with its page, in its own script where the source has it there, and in Latin letters. No origin myth, no rank, no “dialect” as a judgment.
6. The strip of scripts on the pages of the groups is filled by `in_area`: Batak, Ulu and Jawi for Sumatra; Kawi, Javanese, Sundanese and Pegon for Java and Madura; Lontara and Makasar for Sulawesi; Balinese for Bali and Nusa Tenggara. Kalimantan, Maluku and Papua have no strip.
7. **Typefaces** as `docs/engineering/04-design-system.md`, section 2.1, says; one file for each face, in `$MUSEUM_RAW/scripts-and-languages/fonts/`: `NotoSansJavanese-wght.ttf`, `NotoSansBalinese-wght.ttf`, `NotoSansSundanese-wght.ttf`, `NotoSansBatak-Regular.ttf`, `NotoSansBuginese-Regular.ttf`, `NotoSansRejang-Regular.ttf`, `NotoSansKawi-wght.ttf`, `NotoNaskhArabic-wght.ttf` for Jawi and Pegon; the licence of each stands beside it as `OFL-….txt`. No other face is named or fetched. **There is no file for Makasar (Noto Serif Makasar):** ask the ground work for the release, and until it is there the page of the Makasar script says in one sentence that its letters are described in words, with the row in `docs/work-orders/QUESTIONS.md`. Add each face with its licence file and its line in `site/fonts/sources.json`, then `node .engine/bin/museum.ts fonts:subset`; rows for `java`, `bali`, `sund`, `batk`, `bugi`, `maka`, `rjng`, `kawi` in `scripts` of `museum.json`, `lang` as the page needs it.
8. Compare every string in a script with its source, letter by letter, in a second run after an hour or on another day; write each string into the table of `docs/work-orders/proof/N-31-strings.md`: page, string, reading, source with page, first comparison, second comparison.
9. Build; look at every page at 390 and 1440 pixels: no letter is cut, no box stands for a letter, a vowel sign sits on its carrier. `npm run check:browser`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No word, letter or translation comes from memory. A word without a page of a list or a dictionary is left out.
- The number of speakers has its counter and its year; where two differ, both stand.
- Who calls Betawi, Banyumasan or Osing a language and who a dialect is attributed.
- Lampung has a script of its own (Q7304587) that the Unicode standard does not hold: it is named on the page of the Ulu scripts, and shown only as a picture of an object.
- A verse of the Qur'an in a Jawi or Pegon text is not typed.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a typeface lacks a letter that a source prints;
- a free data set names no source for its words;

## Done when

| Command | Result |
|---|---|
| `for s in kawi javanese-script balinese-script sundanese-script batak-script lontara makasar-script ulu-scripts jawi pegon; do if ! test -f dist/script/$s/index.html; then echo $s; fi; done; for s in indonesian malay javanese old-javanese sundanese madurese balinese minangkabau acehnese toba-batak bugis makassar ngaju abun; do if ! ls dist/topic/$s*/index.html >/dev/null 2>&1; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. Where N-04 made the record, use its id |
| `for s in kawi javanese-script balinese-script sundanese-script batak-script lontara makasar-script ulu-scripts jawi pegon scripts-of-the-islands; do python3 -I docs/work-orders/proof.py words 200-400 content/en/topic/$s.md; done` | 11 texts, none OUTSIDE |
| `for s in indonesian malay javanese old-javanese sundanese madurese balinese minangkabau acehnese toba-batak bugis makassar ngaju abun; do python3 -I docs/work-orders/proof.py words 250-500 content/en/topic/$s.md; done` | 14 texts, none OUTSIDE; a text that is missing has a row in `docs/work-orders/QUESTIONS.md` |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes: every file that `site/promises.json` promises is there |
| `node .engine/bin/museum.ts check scripts`, and after the build `node .engine/bin/museum.ts check:built fonts` | both pass |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-31-strings.md 50` | 0 open: each string has its source with a page and both comparisons |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the table of scripts and languages with letters, words, sources, face; what waits for a free text.
