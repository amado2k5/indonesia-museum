# N-30d · Followers of the indigenous beliefs, Ahmadi, Shi'i

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-09a; N-09b; N-30c |
| May run beside | every other order of group B but N-30a to N-30d: these four run one after the other, because all write `ingest/selected/communities.json`; with the others it shares `schema/perspectives.json`, `content/reviews/pages.json`, `ingest/order.json`, `ingest/own-manifest.jsonl` and `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus; reader A Opus, reader B Sonnet |
| Size | 3 pages, each of 400 to 700 words and at least 5 citations. Counted from the labels in section 1 of the frames (20 communities, one of them for two peoples; the survivors of 1965 have their account in N-50a) |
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

- **Sources of the communities themselves, and beside them:** Followers of the indigenous beliefs: the decision of the Constitutional Court 97/PUU-XIV/2016 on the column “religion” of the identity card, whose claimants speak in it for themselves; it is not in the harvest and was asked of the ground work; the chant of Toraja, `oapen-20.500.12657-32229`. Ahmadi: the community's own public pages; none in the harvest. Shi'i: `oapen-20.500.12657-33517`, a study that lets Indonesian Shi'is speak; an own page is missing. A path that begins with `articles/`, `datasets/`, `texts/` or `modern/` stands in `$MUSEUM_RAW`. A source that is named by its number at archive.org was queued and not in the harvest on 27 December 2026: “A book that is queued” of this folder's README says how its pages are read.
- **Whose voice is it?** Yes or no for every source, by “A framed page”, step 4: a text is a community's own only when its author or publisher belongs to it. If the book itself shows otherwise, the book is right.

  | Source | What it can carry | A community's own account? |
  |---|---|---|
  | the decision 97/PUU-XIV/2016 of the Constitutional Court | followers of the indigenous beliefs; the core | yes for the words of the claimants, who are followers and speak in it under their names; no for the words of the court. It was asked and is not here |
  | `dajackschdeutsc00hardgoog`, Hardeland | words | no: a dictionary by a missionary |
  | `oapen-20.500.12657-32229`, the chant of the Sa'dan Toraja, 1966 | followers of the indigenous beliefs | yes for the chant itself, sung by followers of Aluk Todolo, with the singer as the book names him or her; H. van der Veen, who prints it, is named if the title page has that name |
  | `articles/open-access/toraja-funerals.pdf`, Maćkowiak 2024 | the academic view | yes for a quoted speaker who says that he or she follows Aluk Todolo; else no |
  | `oapen-20.500.12657-33517`, on the Shi'is of Indonesia, 2013 | Shi'i; the rest is academic | yes for the words of Indonesian Shi'is that it quotes with their names, and for the writings of their associations that it prints |
  | pages of the Ahmadi community | Ahmadi | yes, when one lets us in: none is here |

  As the sources stood on 27 December 2026: **The Ahmadi page has no yes and waits.** The page on the indigenous beliefs rests on the chant and on quoted followers until the decision of the court comes; if neither can be read, it waits too.
- **Example, for the form and not for the lengths:** `content/en/event/banda-1621.md`, its entry in `frames` of `schema/perspectives.json`, its lines in `content/reviews/pages.json`. It is a page of kind A; a page of kind D has the community's own account first and is a page of accounts (N-09a).
- Record class: `group`. The slice has none: see the engine's `docs/engineering/02-architecture.md`, section 5, and `fixture/data/group/test-00.jsonl`.
- **Files that this order writes:** `content/en/group/<slug>.md` with its `.cites.json`; `labels` and `frames` of `schema/perspectives.json`; `content/reviews/pages.json`; the records that N-04 did not make, by “Records by hand”, in `ingest/selected/communities.json`, with the step `{ "name": "communities", "run": "selected", "stage": "library", "list": "communities" }` at the end of `ingest/order.json` (N-30a writes it, the other three find it); `ingest/frames.json`; `ingest/reports/private-lists.json`; for each source that has no record yet its row in `schema/sources.json`, and what the step `base` then writes: `data/source/schema-00.jsonl`, `ingest/stamps.json` and `ingest/state.json`; `site/promises.json`: the first of the four orders whose page goes in adds the line `"group": "/group/"` to `families`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest; the records that the import makes of them in `data/group/`; `site/addresses.lock`.

## Steps

1. Branch `wo/N-30d-beliefs-and-communities-of-faith` from `main`. Look in `data/group/` for each community. If N-04 made the record, its id stands. If not, write it by hand, with the slug below. **Each record carries `tie`,** the sentence of the table, with its source in `x.s.tie`, and where a source names a place also the edge `["lived_in","place/<id>",{"s":<n>}]`. Without one of them, or an age or an area, a community gets no page, and no check says so. If the source says it otherwise, write what the source says.
2. **The pages:**

   | Label in section 1 of the frames | Slug, when the record is made by hand | Q number in the harvest | `tie`, to be read in a source | Own label |
   |---|---|---|---|---|
   | followers of the indigenous beliefs | `followers-of-the-indigenous-beliefs` | none; Kaharingan Q6346844, Sunda Wiwitan Q4188799, Aluk Todolo Q56389554, Tolotang Q19744270, Wetu Telu Q2375761 are beliefs among them | “Followers of the indigenous beliefs live on many islands of Indonesia.” | `The followers of the indigenous beliefs' own account` |
   | Ahmadi | `ahmadis-of-indonesia` | Q4695650 | “Ahmadi communities live in Indonesia since the 1920s.” | `The Ahmadi community's own account` |
   | Shi'i | `shia-of-indonesia` | Q7495953 | “Shi'i communities live in Indonesia.” | `The Shi'i community's own account` |

   Write the page on the followers of the indigenous beliefs first. It is the example page of kind D: both readers finish it before the next begins.
3. **The record,** where N-04 made none: `kind` `religious-community`; `label` the name in the table, or the name that the community uses for itself when its source shows another; `desc` the words “A community of faith in Indonesia”.
4. **The frame of each page:** `frame` the slug of the record; `kind` D; no `order`, because the engine asks for one only in the kinds A and E; `labels`, the community's account first: the last column of the table, then `Academic debate`, or `Academic consensus` when a source that was read says itself that scholars agree; `left_to_others`: `["animist","primitive","tribe","sect"]` and each name that others gave this community and that the page quotes; `way_out`: a place where the community lives, or its language.
5. **The text of each page:** the agreed facts (where people live, numbers with who counted and when, languages and script, since when they are attested, what they make); “The order of these accounts is fixed and says nothing about their weight.”; the community's own account from its own source, whose first sentence names and dates the text and, when a scholar prints it, the scholar; the academic view beside it; the names that others gave, with who used them; the way out.
6. **Each account and its document.** The last column says where the paper was on 27 December 2026. **In hand** is only what can be opened: “harvest”, “opened on …” and “in the museum”; `python3 -I docs/work-orders/proof.py sources` counts from it. When `accounts-found.md` has a paper too, the open one that speaks most directly on the community comes first, and both may be cited. An academic account never rests on a book in copyright alone, nor on a dictionary. A paper that proves empty counts as missing.

   | Page | Label | Needed or wished | The document | On 27 December 2026 |
   |---|---|---|---|---|
   | `group/followers-of-the-indigenous-beliefs` | `The followers of the indigenous beliefs' own account` | needed | the chant of the Sa'dan Toraja, `oapen-20.500.12657-32229`; the claimants in the decision 97/PUU-XIV/2016, 7 November 2017: asked | opened on 27 December 2026 at archive.org |
   | `group/followers-of-the-indigenous-beliefs` | `Academic consensus` or `Academic debate` | needed | “Der Totenkult der Ngadju Dajak”, 1966, `oapen-20.500.12657-32191`; Maćkowiak 2024 | opened on 27 December 2026 at archive.org |
   | `group/ahmadis-of-indonesia` | `The Ahmadi community's own account` | needed | a publication of the community: asked; none in the harvest | none known: the page waits until one is read |
   | `group/ahmadis-of-indonesia` | `Academic consensus` or `Academic debate` | needed | “Islamisation and Its Opponents in Java”, 2012, `oapen-20.500.12657-26105`, where it speaks of the Ahmadis | opened on 27 December 2026 at archive.org |
   | `group/shia-of-indonesia` | `The Shi'i community's own account` | needed | the Indonesian Shi'is whom `oapen-20.500.12657-33517` quotes with their names | opened on 27 December 2026 at archive.org |
   | `group/shia-of-indonesia` | `Academic consensus` or `Academic debate` | needed | “The Struggle of the Shi'is in Indonesia”, 2013, `oapen-20.500.12657-33517` | opened on 27 December 2026 at archive.org |

7. **A page of kind D needs its own account.** A missing one is no gap that a sentence can fill: the page waits. **Look for it first, and really, before anything is written:** first in `docs/work-orders/accounts-found.md` of N-09b; then where it did not look, by “Where an open source is looked for” of this folder's README; an open book or thesis by a member counts too. Nobody is written to; a page that was opened gets its line in `ingest/own-manifest.jsonl`. The pull request says where was looked: host, words, day, result. If none comes, nothing of the page is committed: no text, no row in `frames`, no `x.frame`, no row in `ingest/frames.json`. The record keeps `below-floor`, and one row in `docs/work-orders/QUESTIONS.md` has its id with the class, for example `group/followers-of-the-indigenous-beliefs`, and names the text that is wanted. The other pages are merged without it. The academic view is needed too. When it is missing, it may be the one stated gap, in one sentence under its label that begins exactly “The museum has found no published text of”, but only when two other accounts have a source, for example two peoples of one community who speak for themselves; else the page waits. The block “Peoples and communities” of `/people/` prints “Its page is not written yet.” behind the name of a page that waits; N-09a built that. For the Ahmadi and the Shi'i page the museum opens only pages whose host lets us in, and saves each with its line.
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
- The page on the indigenous beliefs is the example page of kind D (section 7 of the frames): their place in the law since 2017 stands in the agreed facts, from the text of the court.
- “Animism”, “pagan”, “heathen” and “superstition” are left to those who used them. “Religion” and “belief” are words of the law here: the page says which word the law uses and which the people use.
- Ahmadi: the page says what Ahmadis say of themselves. What others say about their faith belongs to N-54c, with the one line that the page exists.
- Shi'i: the attacks of 2011 and 2012 in Sampang belong to N-54c.
- No address, no photograph of a house of prayer and no name of a living leader of a community that was attacked.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- a community asks in its own source not to be written about;

## Done when

| Command | Result |
|---|---|
| `for t in content/en/group/followers-of-the-indigenous-beliefs.md content/en/group/ahmadis-of-indonesia.md content/en/group/shia-of-indonesia.md; do if test -f $t; then echo $t; fi; done` | 3 lines, or fewer with one row for each missing page in `docs/work-orders/QUESTIONS.md`; where N-04 made the record, use its id |
| `python3 -I docs/work-orders/proof.py views page=400-700 account=100-200 content/en/group/followers-of-the-indigenous-beliefs.md content/en/group/ahmadis-of-indonesia.md content/en/group/shia-of-indonesia.md` | a page that waits is passed over when its id has a row in `docs/work-orders/QUESTIONS.md`; 400 to 700 words on the whole page; two accounts or more, each account with a citation. 100 to 200 words, and the longest at most 1.5 times the shortest, is an aim: a line with WARNING has its reason in the pull request, and an account that is shorter because its sources say no more says so on the page |
| `python3 -I docs/work-orders/proof.py table docs/work-orders/proof/N-30d-five.md 5 content/en/group/followers-of-the-indigenous-beliefs.md content/en/group/ahmadis-of-indonesia.md content/en/group/shia-of-indonesia.md` | 0 open: five rows for each page that goes in, one for each of the five tests of “A framed page”, step 13: page, test, the sentence that was looked at, and last the reader's answer. Test 1: the decision of the court is told with who asked, what they asked for, and to its last sentence. |
| `for p in group/followers-of-the-indigenous-beliefs group/ahmadis-of-indonesia group/shia-of-indonesia; do if ! test -f dist/$p/index.html; then echo $p; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md`. The build makes a framed page only when both readers' line for its present words stands in `content/reviews/pages.json`: run this after the lines. Where N-04 made the record, use its id |
| `node .engine/tools/deploy/smoke.mjs --files-only`, after the build | passes: every file that `site/promises.json` promises is there |
| `node .engine/bin/museum.ts check second-reader` | passes, and names no page of this order as unread |
| `node .engine/bin/museum.ts check frames` and `check own-voice` | both pass |
| `grep -o 'Its page is not written yet' dist/people/index.html` piped to `wc -l` | as many as the communities without a page; this count alone proves nothing: it is also right when every page is missing |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: a table by community: record made by whom, own source, academic source, answers of the readers, or why it waits.
