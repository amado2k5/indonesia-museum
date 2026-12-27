# N-81 · The second language: Indonesian, ten pages

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-63 |
| May run beside | N-72; N-80 |
| Model | Opus; the reader Opus, and a person who speaks Indonesian if the founder names one |
| Size | 10 pages and the strings of `site/strings/en.json` (counted with `grep -c '": "' site/strings/en.json` on the day). The language is the founder's decision number 3: Indonesian is the first after English |
| Second reader | yes: a reader of Indonesian, with the English page beside it |

## Goal

Ten pages can be read in Indonesian from end to end: words, numbers, dates and search. The founder sees what the whole would cost before anybody translates more.

## Read

- `docs/engineering/04-design-system.md`, the typefaces; `docs/engineering/01-concept.md`, section 6; `docs/engineering/05-editorial-frames.md`, section 4.
- The engine's `docs/engineering/02-architecture.md`, the part on languages.

## Inputs

- `site/strings/en.json`; ten finished texts.
- The ten pages: the chart; `/place/banda-aceh/`; `/voyage/harbour-sultanates/`; `/voyage/kingdoms-of-east-java/`; `/monument/baiturrahman-grand-mosque/`; `/object/met-26824/`, the shield with seven stars; `/person/taj-ul-alam/`; `/script/javanese-script/`; `/island/maluku/`; `/about/method/`.
- **Example:** `site/strings/en.json` for the strings; the English text of each of the ten pages.
- No record class is changed. No framed page is among the ten.

## Steps

1. Branch `wo/N-81-second-language` from `main`. Translate the strings into Indonesian, `site/strings/id.json`. A string that is the exact wording of a decision keeps its meaning word by word: the sentence on armed groups and the note on Papua are given as proposals with a literal back-translation in the pull request.
2. Translate the ten texts from the English, sentence by sentence, with the same citations. Names come from the records' names in Indonesian; a name that a record lacks stays as it is. No name is made up.
3. Quotations that were Indonesian or Malay in their source stand in the words of the source, not translated back.
4. Numbers and dates in the Indonesian form; the Hijri and Saka years stay as the English page has them.
5. Search: 20 questions in Indonesian find the ten pages.
6. The reader reads every page beside the English: what is wrong, stiff or missing. Repair, and read again.
7. Look at the ten pages at the six screens of N-70 in both themes. Write what a full translation would take: words, pages, strings, readers.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- No bulk translation. Not one page more than ten.
- A translation does not soften or sharpen a sentence. The words that a frame leaves to others have their counterpart in Indonesian: list them.
- The page says that it was translated by an AI model and read by whom.
- “Tanah Air” means the homeland: the Indonesian page does not explain it as the English one does.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a word of the museum's own voice has no neutral word in Indonesian;

## Done when

| Command | Result |
|---|---|
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes: every file that `site/promises.json` promises is there |
| `find dist/id -name index.html` piped to `wc -l`, and `grep -L hreflang` over them | 10; and nothing |
| `python3 -I -c "import json;a,b=[json.load(open(f'site/strings/{x}.json')) for x in ('en','id')];print(sorted(set(a)-set(b)))"` | `[]` |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-81-search.md 20` | 20 questions, the page of each, and last “found”; 0 open |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-81-reader.md 10` | ten pages, and last the answer; 0 open |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: the estimate for the whole museum.
