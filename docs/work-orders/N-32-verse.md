# N-32 · Verse

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-08; N-31 |
| May run beside | every other order of group B; it shares `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; the reader Opus |
| Size | the number of rows of `docs/work-orders/free-verse.md`, which N-08 makes. Four pairs of text and translation are known today, all in queued books; estimated: 10 to 30 poems and songs |
| Second reader | yes: every poem against both printed pages, letter by letter |

## Goal

A visitor reads a syair, a kakawin or a song of these islands line by line, with a translation whose maker is named. Each stands on its own page under the works of its voyage.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.20 and 2.28; `docs/engineering/01-concept.md`, section 6. The museum has no page “Verse” and no header word for it: the poems are works, and `/pile/work/kind/poem/` lists them.
- “Records by hand” and “A text and its citations” of this folder's README.

## Inputs

- `docs/work-orders/free-verse.md`: each poem with both sources and pages.
- The pairs known on 27 December 2026: the syair of Ken Tambuhan, Malay with Dutch, `sjairkntamboeha00mustgoog` (the item Q12518337); the Old Javanese Rāmāyaṇa, `oapen-20.500.12657-32234`; the syair of the war of Makassar with English, `oapen-20.500.12657-32289`; the chant for the dead of Toraja with English, `oapen-20.500.12657-32229`. Texts without a free translation in the harvest: `texts/wikisource/id/Gurindam_Dua_Belas/`, `texts/wikisource/id/Syair_Perahu/`, `texts/wikisource/jv/Serat_Wedhatama/`, `texts/wikisource/jv/Serat_Kalatidha/`: they may be cited, and are not set as verse. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Example** of a row of the list: `{"id":"work/<slug>","kind":"poem","label":"<first words in English>","names":[{"t":"<first line>","lang":"ms","s":0}],"rel":[["written_by","person/<poet>",{"s":0}]],"src":[{"id":"source/<book of the text>","loc":"p. 12"},{"id":"source/<book of the translation>","loc":"p. 9"}]}`.
- Record class: `work`, kinds `poem` and `song`. The slice has a work, `work/hikayat-tanah-hitu`, and no poem: see `fixture/data/work/test-00.jsonl` of the engine.
- **Files that this order writes:** `ingest/selected/verse.json` and its step; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; `content/en/work/<slug>.md`.

## Steps

1. Branch `wo/N-32-verse` from `main`. If `docs/work-orders/free-verse.md` has fewer than five rows, stop: write what is missing into one request to `ground-work`, and hand back the pull request with that request and no poem.
2. Choose the poems: every poet with a record first; at least two from each language that has rows; short pieces of 2 to 16 lines. No poem that calls to war or insults a people or a faith: the syair of Makassar has such lines, and other lines are taken.
3. **Each poem carries `tie`,** with its source in `x.s.tie`: “The poem is in Malay, a language of these islands.”, or a `start` with its year. An edge to its poet alone does not bind it: without `tie` or an age it gets no page, and no check says so.
4. Set each poem from the scan: the verse line by line, in its own script where the book prints it so, else in the Latin letters of the book, and the page says that the museum does not write it back; the translation, with its maker, the book and the page. A Dutch translation stands in Dutch, with the sentence “The museum translates no verse itself.”
5. The text beside it, 80 to 200 words with two sources: who made it, when it was written down and by whom, how it is sung or recited, what a word means.
6. The second reader compares every line with both scans, one row for each poem in `docs/work-orders/proof/N-32-reader.md`: poem, page of the text, page of the translation, and last the answer. Repair, build, `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A translation has a maker who died before 1956 or gave a free licence.
- The chants for the dead of Toraja are sung in worship: at most eight lines, with what the singers say of them, and no picture.
- Chairil Anwar died in 1949, and his poems are free where they were first printed: they wait for a free translation.
- No verse is an ornament of another page.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the two books do not match verse for verse: the poem waits for a reader of the language;
- a licence with NC or ND covers the edition: it is read and cited, and its lines are not copied;

## Done when

| Command | Result |
|---|---|
| `cat data/work/selected-verse-*.jsonl` piped to `grep -c -e '"kind":"poem"' -e '"kind":"song"'` | 5 or more; or no such file, and the request stands in the pull request |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-32-reader.md 5` | one row for each poem, 0 open |
| `for f in $(git diff --name-only --diff-filter=A main -- "content/en/work/*.md"); do s=$(basename $f .md); if ! test -f dist/work/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: poems by language and poet; the pairs that did not match.
