# N-30c · Peoples of the east and of the towns: Moluccan, Wandan, Papuan, Chinese Indonesian, Hadrami Arab, Indo-European

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b; N-30b |
| May run beside | every other order of group B but N-30a to N-30d: these four run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 6 pages, each of 400 to 700 words and at least 5 citations. Counted from the labels in section 1 of the frames (20 communities, one of them for two peoples; the survivors of 1965 have their account in N-50a) |
| Second reader | yes, two fresh readers for every page, with the sources open: neither the writer nor the corrector |

## Goal

Each community of this order has its page under the name that it uses for itself, with its own account first and the academic view beside it at the same size. A member of the community finds a page that was written with their sources and not about them from outside.

## Read

- “A framed page”, “A text and its citations” and “The proof of a content order” of this folder's README.
- `docs/engineering/05-editorial-frames.md`, whole; the engine's `docs/engineering/08-editorial-method.md`, sections 2 to 7 and 9.
- `docs/engineering/03-information-architecture.md`, sections 2.5, 2.18 and 2.26; `docs/engineering/02-journeys.md`, section 4.

## Inputs

- **The frame of this order:**

1. **The row “Each people and faith of the islands”, copied to the letter** from `docs/engineering/05-editorial-frames.md`, section 2.
   - Kind: D.
   - The agreed core is taken from: each community's own published sources.
   - Perspectives, in this order: The community's own account first; Academic consensus beside it.
   - The museum's own words: the name the community uses for itself.
   - Left to those who use them: names given by others; "animist", "primitive", "tribe" as a rank; "sect".

- **Sources of the communities themselves, and beside them:** Wandan: the two authors whom the slice cites, `source/borut-wandan` and `source/miske-nutmeg` (read `event/banda-1621` first). Moluccan: none of their own in the harvest; beside it `articles/open-access/ambon-community-policing.pdf`. Papuan: the women who speak in `articles/open-access/papuan-women-land.pdf`; more is missing. Chinese Indonesian: the voices in `articles/open-access/may-1998-civilian-accounts.pdf`, and `oapen-20.500.12657-32182`; beside them the articles `dechineezenteroo00brui` and `bub_gb_LRvcUXwg2CAC` for dates only. Hadrami Arab: van den Berg 1886, `lehadhramoutetle00berg`, asked many of them and is still a colonial officer's book; an own source is missing. Indo-European: the study `articles/brin/jmb-10230-7897.pdf` beside; an own source is missing. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | `source/borut-wandan`, `source/miske-nutmeg` | Wandan; the academic view | as `event/banda-1621` has it: read there which words are those of Wandan people |
  | `source/globalise-portal`, on Imam Rijali's Hikayat Tanah Hitu | Moluccan | yes for the words of Rijali, a scholar of Hitu, where a page prints them, with who prints them; no for what the guide says about them |
  | `articles/open-access/ambon-community-policing.pdf`, 2026 | the academic view | no: written at a college of the police |
  | `articles/open-access/papuan-women-land.pdf` | Papuan; the rest is academic | yes for the words of Papuan women and of the film makers of Papuan Voices that it quotes with their names; Hatib Abdul Kadir is named as the one who prints them |
  | `articles/open-access/may-1998-civilian-accounts.pdf`, Himawan, Louis and Pohlman 2022 | Chinese Indonesian; the rest is academic | yes for the quoted answers of the Chinese Indonesians who were asked; the article gives no names, and the page says so |
  | `oapen-20.500.12657-32182`, on Chinese merchants in Java | the academic view | no, unless its foreword says that the author belongs to the community and speaks for it |
  | `dechineezenteroo00brui`, `bub_gb_LRvcUXwg2CAC` | dates | no: books of Dutch authors about Chinese Indonesians |
  | `lehadhramoutetle00berg`, van den Berg 1886 | the academic view, dated | no: a colonial officer who asked many of them |
  | `articles/brin/jmb-10230-7897.pdf`, on the nyai and umi | the academic view | no |

  As the sources stood on 27 December 2026: **The Hadrami Arab and the Indo-European page have no yes and wait;** the Moluccan page waits until a page with Rijali's own words, or another text of a Moluccan author, is read.
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. It is a page of kind A; a page of kind D has the community's own account first and is a page of accounts (N-09a).
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that N-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (N-30a writes it, the other three find it); `ingest/frames.json`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`; `site/promises.json`: the first of the four orders whose page goes in adds the line `"group": "/group/"` to `families`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`.

## Steps

1. Branch `wo/N-30c-peoples-of-the-east-and-of-the-towns` from `main`. Look in `data/group/` for each community. If N-04 made the record, its id stands. If not, write it by hand, with the slug below. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a place also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them, or an age or an area, a community gets no page, and no check says so. If the source says it otherwise, write what the source says.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Q number in the harvest | `tie`, to be read in a source | Own label |
   |---|---|---|---|---|
   | Moluccan | `moluccans` | none; Ambonese Q1250259 and the diaspora Q17011359 are two among them | “Moluccan people live in Maluku and in the Netherlands.” | `The Moluccan community's own account` |
   | Wandan | `wandan` | none | “Wandan people live in Banda Eli and Elat on Kei Besar.” | `The Wandan community's own account` |
   | Papuan | `papuans` | Q424129 | “Papuan peoples live in Papua.” | `The Papuan community's own account` |
   | Chinese Indonesian | `chinese-indonesians` | Q1945786 | “Chinese Indonesians live in every large town of the islands.” | `The Chinese Indonesian community's own account` |
   | Hadrami Arab | `hadrami-arab-indonesians` | Q2859351 | “Families from the Hadramawt live in the towns of the north coast of Java.” | `The Hadrami Arab community's own account` |
   | Indo-European | `indo-europeans` | Q2116909 | “Indo-European people lived in the towns of the Netherlands Indies.” | `The Indo-European community's own account` |

   Write the Wandan page first: its sources are read, and it shows the readers the form.
3. **The record,** where N-04 made none: `kind` `people`; `label` the name in the table, or the name that the community uses for itself when its source shows another; `desc` the words “A people of these islands”.
4. **The frame of each page:** `frame` the slug of the record; `kind` D; no `order`, because the engine asks for one only in the kinds A and E; `labels`, the community's account first: the last column of the table, then `Academic debate`, or `Academic consensus` when a source that was read says itself that scholars agree; `left_to_others`: `["animist","primitive","tribe","sect"]` and each name that others gave this community and that the page quotes; `way_out`: a place where the community lives, or its language.
5. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages and script, since when they are attested, what they make); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source, whose first sentence names and dates the text and, when a scholar prints it, the scholar; the academic view beside it; the names that others gave, with who used them; the way out.
6. **Each account and its document.** The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”; `python3 -I docs/work-orders/proof.py sources` counts from it. When `accounts-found.md` has a paper too, the open one that speaks most directly on the community comes first, and both may be cited. An academic account never rests on a book in copyright alone, nor on a dictionary. A paper that proves empty counts as missing.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `group/moluccans` | `The Moluccan community's own account` | needed | Rijali's Hikayat Tanah Hitu, where a page prints his words: asked | none known: the page waits until one is read |
   | `group/moluccans` | `Academic consensus` or `Academic debate` | needed | the study of Ambon's community police, 2026, `articles/open-access/ambon-community-policing.pdf` | harvest |
   | `group/wandan` | `The Wandan community's own account` | needed | `source/borut-wandan` | in the museum |
   | `group/wandan` | `Academic consensus` or `Academic debate` | needed | `source/miske-nutmeg` | in the museum |
   | `group/papuans` | `The Papuan community's own account` | needed | the women and film makers whom Hatib Abdul Kadir quotes, 2022, `articles/open-access/papuan-women-land.pdf` | harvest |
   | `group/papuans` | `Academic consensus` or `Academic debate` | needed | the rest of the same article; “Flowers in the Wall”, 2018, `oapen-20.500.12657-57512` | opened on 27 December 2026 at archive.org |
   | `group/chinese-indonesians` | `The Chinese Indonesian community's own account` | needed | the Chinese Indonesians whom Himawan, Louis and Pohlman asked, 2022, `articles/open-access/may-1998-civilian-accounts.pdf` | harvest |
   | `group/chinese-indonesians` | `Academic consensus` or `Academic debate` | needed | “Dutch Commerce and Chinese Merchants in Java”, 2014, `oapen-20.500.12657-32182` | opened on 27 December 2026 at archive.org |
   | `group/hadrami-arab-indonesians` | `The Hadrami Arab community's own account` | needed | asked; none in the harvest | none known: the page waits until one is read |
   | `group/hadrami-arab-indonesians` | `Academic consensus` or `Academic debate` | needed | L. W. C. van den Berg, 1886, `lehadhramoutetle00berg`, dated | opened on 27 December 2026 at archive.org |
   | `group/indo-europeans` | `The Indo-European community's own account` | needed | asked; none in the harvest | none known: the page waits until one is read |
   | `group/indo-europeans` | `Academic consensus` or `Academic debate` | needed | the study of the nyai, `articles/brin/jmb-10230-7897.pdf` | harvest |

7. **A page of kind D needs its own account.** A missing one is no gap that a sentence can fill: the page waits. **Look for it first, and really, before anything is written:** first in `docs/work-orders/accounts-found.md` of N-09b; then where it did not look, by “Where an open source is looked for” of this folder's README; an open book or thesis by a member counts too. Nobody is written to; a page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. If none comes, nothing of the page is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`. The record keeps `below-floor`, and one row in `docs/work-orders/QUESTIONS.md` has its id with the class, for example `group/moluccans`, and names the text that is wanted. The other pages are merged without it. The academic view is needed too. When it is missing, it may be the one stated gap, in one sentence under its label that begins exactly “The museum has found no published text of”, but only when two other accounts have a source, for example two peoples of one community who speak for themselves; else the page waits. The block “Peoples and communities” of `/people/` prints “Its page is not written yet.” behind the name of a page that waits; N-09a built that.
8. **Each new source is a record before it is cited:** its row in `schema/sources.json`, then the step `base`, `node .engine/bin/museum.ts ingest base --on <today>`, then `private:check --on <today>`, all in one commit (“Records by hand”).
9. **The record under the frame.** A record by hand carries `"x":{"frame":"<slug of the frame>"}`; a record of N-04 gets one line in `ingest/frames.json`, `{"<id>":"<slug of the frame>"}`, and then an import. Only a page that goes in gets either; until its readers' line stands it has the flag `below-floor` too. A flag `contested` stays.
10. Two fresh readers for each page, one after the other. Repair, read again, and write the lines. Then import, `private:check --on <today>`, build and `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title is the name that the community uses for itself, with the source that shows it.
- No sentence says what a community “really” is, believes or comes from. The verbs are “says”, “tells”, “keeps”.
- The census of 1930 gives numbers; its races and ranks are not repeated.
- Living members are not named as examples, unless they have a record of their own.
- No total of a community is printed without its counter and its year; where two differ, both stand.
- A rite that is closed to others is not described and not shown.
- Papuan: the page is on many peoples, and names Asmat, Dani, Biak, Mee, Marind and others by their own names. The history since 1962 is one dated line in the words of the frame, with the link.
- Chinese Indonesian: the names that the state gave, and the law of 2014 on the word for them, stand with their dates if a source has them. No sentence says that “the Chinese” did or owned a thing.
- Hadrami Arab: descent from the Prophet is told as families tell it.
- Moluccan: the Republic of South Maluku has its years; whether it should have been is told by its people, not by the museum.
- “Indo”, “half-blood” and “inlander” stand with who used them; “Indo” is also a name that people use for themselves.
- The Wandan page and `event/banda-1621` do not contradict each other in one number.
- The articles below `articles/brin/` may be cited, each at its address on `ejournal.brin.go.id`: the ground work's newer word (`HARVEST-STATUS.md`, line 67 on 27 December 2026) holds against the old row of `schema/closed-sites.json`, which N-01 takes out.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a source on Papuan people today is by an armed movement or by an army: neither is an own account of a people;

## Done when

| Command | Result |
|---|---|
| `for t in content/en/group/moluccans.md content/en/group/wandan.md content/en/group/papuans.md content/en/group/chinese-indonesians.md content/en/group/hadrami-arab-indonesians.md content/en/group/indo-europeans.md; do if test -f $t; then echo $t; fi; done` | 6 lines, or fewer with one row for each missing page in `docs/work-orders/QUESTIONS.md`; where N-04 made the record, use its id |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/moluccans.md content/en/group/wandan.md content/en/group/papuans.md content/en/group/chinese-indonesians.md content/en/group/hadrami-arab-indonesians.md content/en/group/indo-europeans.md` | a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`; 400 to 700 words on the whole page; two accounts or more, each account with a citation. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-30c-five.md 5 content/en/group/moluccans.md content/en/group/wandan.md content/en/group/papuans.md content/en/group/chinese-indonesians.md content/en/group/hadrami-arab-indonesians.md content/en/group/indo-europeans.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: Miske 2025 is told to its conclusion, with whom the author asked in Banda Eli and Elat. |
| `for p in group/moluccans group/wandan group/papuans group/chinese-indonesians group/hadrami-arab-indonesians group/indo-europeans; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where N-04 made the record, use its id |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes: every file that `site/promises.json` promises is there |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `grep -o 'Its page is not written yet' dist/people/index.html` piped to `wc -l` | as many as the communities without a page; this count alone proves nothing: it is also right when every page is missing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
