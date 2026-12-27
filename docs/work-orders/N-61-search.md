# N-61 · The finding page: names, spellings, guides

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-31 for the names of languages and scripts |
| May run beside | every other order of group B; it changes `schema/search.json` and `schema/search-guides.json`, which no other order touches |
| Model | Sonnet |
| Size | 45 guides, 20 typed queries, 40 known people (the plan of this museum; the floors of the slice are 1, 20 and 12), and a list of 200 questions |
| Second reader | no |

## Goal

Whoever types a name finds it: “Jogja”, “Djokjakarta”, “Yogyakarta”, “Boeroeboedoer”, “ꦧꦺꦴꦫꦺꦴꦧꦸꦢꦸꦂ” when a record has it. A question that the museum cannot answer gets an honest sentence.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.29: the exact words of each state, and the list of spellings that are one; `docs/engineering/02-journeys.md`, sections 2.6 and 2.8.
- The engine's `docs/engineering/02-architecture.md`, the rows on search and guides.

## Inputs

- `schema/search.json` and `schema/search-guides.json` do not exist yet, though section 2.29 names the first: this order writes both. Their shape stands in the engine's `fixture/schema/search.json` and `fixture/schema/search-guides.json`: `guides`, `first`, `start`, `typed`.
- The records of N-02 to N-09 and their names. `site/museum.ts` of the slice for the typed queries that the check reads today.
- **Example** of a row of the 200: `| Djokjakarta | Latin, Dutch | a town | place/yogyakarta | place/yogyakarta | came-first |`; of a guide: the engine's `fixture/schema/search-guides.json`.
- Not to be touched: the engine's search index and `site/scripts/`, except by a repair that a check asks for.

## Steps

1. Branch `wo/N-61-search` from `main`.
2. Write `docs/work-orders/search-200.md`: one table with 200 questions as people ask them: the words, script and language, the kind, the id of the page that must be the first answer (“none” where the museum has nothing), the id that came first, and last the verdict: `came-first`, `rightly-none`, or the reason of the miss. At least 40 in old Indonesian or Dutch spelling (Soerabaja, Tjirebon, Atjeh, Makasser), 25 with and without the marks of Old Javanese and Sanskrit, 20 in Javanese, Balinese, Sundanese, Bugis or Batak letters copied from the records, 20 in Arabic letters (Jawi, Pegon, Arabic), 30 towns and islands of the east, 15 older names of places with their year, 10 that must find nothing: words that belong to no subject of the museum, for example the name of a far town or a dish of another land. **No person, no organisation and no attack is ever a question that must find nothing:** the list is public, and nobody may read from it who was left out.
3. Spellings that are one go into `schema/search.json`, group by group as section 2.29 lists them: `oe`/`u`, `tj`/`c`, `dj`/`j`, `j`/`y`, `nj`/`ny`, `sj`/`sy`, `ch`/`kh`; é, è, ĕ and e; hyphens and apostrophes; ṛ/r, ṅ/ng, ś/s/sh, ṣ/s, ā/a; the Arabic and Jawi forms. One fold at a time: run the 200 questions after each, and drop a fold that breaks an answer (`dj` to `j` and `j` to `y` must not run one after the other).
4. Write 45 guides into `schema/search-guides.json`: the words that people type, a plain title, and two to four pages. Every voyage, every group and every header word has one.
5. `first`: for each name that several records share (Banda, Sumba, Bima, Mataram, Kediri, Banjar, Gorontalo, Aceh), the page that comes first, with a reason in the pull request. Mataram is a town of Lombok, a kingdom of Central Java and a sultanate: the guide names all three.
6. `start.people`: 40 known people from at least seven voyages and six groups, women among them, none under a frame and none who may be living. `typed`: 20 questions of the list, with their answers.
7. Write `docs/work-orders/proof/N-61-search.mjs`: it asks the names index of `dist/` with the functions that the engine's own check uses (`answer` and `lookup` of `site/scripts/search-keys.js`; pattern: `tools/check/search.ts`) and writes the last two columns. Run it on the built site, repair, and run it again.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A word that a frame leaves to its users leads to the page of the subject, and is never the title or the first line of the answer.
- No question, no guide and no note of this order says that a subject was left out.
- “West Papua” finds the province and the page `topic/papua-since-1962`, and says which is which.
- No question of a real visitor is copied: the list is invented, and says so.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a private person who may be living is found by a name that the museum should not know: tell the session that leads this folder, and write the name nowhere;

## Done when

| Command | Result |
|---|---|
| `node docs/work-orders/proof/N-61-search.mjs`, then `python3 -I docs/work-orders/proof.py table docs/work-orders/search-200.md 200` | 200 rows, 0 open |
| `grep -c -e came-first -e rightly-none docs/work-orders/search-200.md` | 190 or more; the 10 that must find nothing are all right |
| `python3 -I -c "import json;d=json.load(open('schema/search-guides.json'));print(len(d['guides']),len(d['start']['people']),len(d['typed']))"` | 45 or more, 40 and 20 or more; `npm run check` refuses a guide that leads to no record |
| `node .engine/bin/museum.ts private:check --on <today>`, then `npm run check`, `npm run build`, `npm run check:built`, `npm run check:browser` | all pass; `ingest/reports/private-lists.json` is committed, and both are run again after `main` is merged in (“The proof of a content order” of this folder's README) |

## Hand back

“Hand back, in every order” of this folder's README. Also: the misses that stayed, with their reason; the folds that were dropped.
