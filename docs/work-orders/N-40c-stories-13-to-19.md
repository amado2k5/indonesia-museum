# N-40c · Picture stories 13 to 19

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-40; N-06 for the pictures |
| May run beside | every other order of group B, the other two orders of stories among them; it shares `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | Seven stories of 350 to 900 words, each with four to eight leaves of at most 120 words |
| Second reader | no: no story touches a subject of the frames |

## Goal

Seven more picture stories can be read: the numbers 13 to 19 of the list. Each is a pile of leaves that a child or a class sails through, from one real place or thing to the next.

## Read

- `docs/engineering/03-information-architecture.md`, section 2.24; `docs/engineering/02-journeys.md`, sections 2.1 and 2.3; `docs/engineering/04-design-system.md` for the pile of leaves.
- “A text and its citations” and “The proof of a content order” of this folder's README.

## Inputs

- `docs/work-orders/stories-for-the-founder.md`, the numbers 13 to 19: title, line, kind, stops by record id, sources.
- **Example:** `content/en/story/three-things-from-aceh.md` with its `.cites.json`: the head has `title`, `kind` and `line`; a leaf has a title, `:: place`, `:: picture`, `:: period` and `:: see`.
- The records and accounts of the stops. Record class: none is changed.
- Files that this order writes: `content/en/story/<slug>.md`, one for each story, with its `.cites.json`; `ingest/own-manifest.jsonl`, one line for each page that was opened outside the harvest.

## Steps

1. Branch `wo/N-40c-stories-13-to-19` from `main`. Look that each stop still has its record and no frame. A stop that has gone is replaced by the next full record of the same group and voyage, by the alphabet; if fewer than four are left, stop that story and write a question.
2. Write each story: an opening of 30 to 60 words that says what is told; four to eight leaves of 50 to 120 words, each at its place, in its voyage, with the records it names. Short sentences, one thought in each. A hard word is explained in the sentence in which it first stands. One citation or more for each leaf, from at least three sources in the whole.
3. **One picture for each leaf** that passed its look: `:: picture media/<id>`, a thing or a place, never a child or a living person who can be known. A leaf without one is complete, and at least half of the leaves of a story have one; else the story takes the next stop that has.
4. A voyage and a walk give the distance between the stops, as `proof.py road` prints it from the positions of the records (“about”, in a straight line). A life goes by dates. A craft shows the thing, the hand and the tool, each from a source.
5. The last leaf leads on: “Go ashore” to its island, “Sail on” to its voyage; the theme writes both.
6. Read each story aloud against its sources. A sentence that no source carries goes out.
7. Build; look at `/story/<slug>/` at 390 and 1440 pixels, with and without scripts, at the strip “Picture stories” of `/voyage/` and at `/pile/story/`; `addresses:lock`.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- The title and the stops are those of the list. Nobody swaps one story for another.
- No link to a page under a frame, and no sentence on its subject.
- No “imagine”, no invented speech, no feeling put into a person of the past, no question that only guesses.
- “You” is the reader; a people is never “they” against “us”.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- the material shows that a story touches a subject of the frames after all: it goes out of the list, and the question names it;

## Done when

| Command | Result |
|---|---|
| `git diff --name-only --diff-filter=A main -- content/en/story` piped to `grep -c '\.md$'` | seven: the numbers 13 to 19 of the list, or fewer with a row in `docs/work-orders/QUESTIONS.md` |
| `python3 -I docs/work-orders/proof.py parts` with the new stories | each 350 to 900 words and four to eight leaves of at most 120 words; each leaf a place with a record and a citation |
| `python3 -I docs/work-orders/proof.py cited 4/3` with the new stories | 3 sources or more in each |
| `for f in content/en/story/*.md; do s=$(basename $f .md); if ! test -f dist/story/$s/index.html; then echo $s; fi; done`, after the build | prints nothing, or only pages with a row in `docs/work-orders/QUESTIONS.md` |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: words, leaves, pictures and sources of each story.
