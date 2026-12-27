# N-40 · Picture stories: the choice of the next nineteen

| | |
|---|---|
| Museum | Tanah Air, the museum of Indonesia (`amado2k5/indonesia-museum`) |
| Needs | N-09; N-07 for the routes |
| May run beside | every other order of group B; it shares `site/addresses.lock` (“Files that several orders write”) |
| Model | Opus |
| Size | a list of 30 candidates; 19 are chosen, because the plan asks for 20 stories and the slice has one (`grep -n stories museum.json` prints the floor of the slice, 3; N-71 raises it to 20) |
| Second reader | no: no story touches a subject of the frames |

## Goal

The next nineteen picture stories are chosen by count from what the museum really holds, so that every voyage and every group has its stories, and a child can sail in each.

## Read

- `docs/engineering/03-information-architecture.md`, sections 2.24 and 2.28; `docs/engineering/01-concept.md`, section 8; `docs/engineering/02-journeys.md`, sections 2.1 and 2.3.
- `docs/engineering/05-editorial-frames.md`, section 2: the subjects that are never in the list.
- “A text and its citations” of this folder's README.

## Inputs

- The slice's story: `content/en/story/three-things-from-aceh.md`, 279 words, three leaves, each with `:: place`, `:: picture`, `:: period` and `:: see`. It stays as it is and counts as chosen.
- `docs/work-orders/accounts.md`, and the table of records by voyage and group of N-09.
- **The decision of this folder:** the 30 candidates are found by the rule of step 2 and the 19 chosen by that of step 4, not by hand.
- Files that this order writes: `docs/work-orders/stories.json`, `docs/work-orders/stories-for-the-founder.md`, `docs/work-orders/proof/N-40-choose.py`. **Example** of the list: `{"stories":[{"title","line","kind","stops":[record ids],"sources":[source ids],"taken": 1 to 19 or left out}]}`.

## Steps

1. Branch `wo/N-40-stories` from `main`.
2. **Find 30 candidates by count,** five of each kind. For each kind list the heads, the highest count first; of two with the same count the first by the alphabet. Leave out every head and every stop that has the flag `contested`, a frame, or a subject of section 2 of the frames. A head needs four stops with a record. Take the first five heads of each kind; of a head with more than eight stops take the eight with the most sources in `src`, and of these first the ones with a picture.

   | Kind | Head | Its stops | The count that ranks it | Title |
   |---|---|---|---|---|
   | a walk | a `place` | the records of the class `monument` with `located_in` to it | those monuments | A walk through <place> |
   | a voyage | a `route` | its `stops` that have an `id` | those stops | Along <the route> |
   | a craft | a kind of `object` | the places and monuments of its `found_at` and `made_in` | the objects of that kind | <The kind, plural>, from harbour to harbour |
   | a life | a `person` of importance 1 or 2 who died before 1942 | the places, monuments, events, objects and works that the record is tied to | those records | <Person>: a life in places |
   | a sea | a `place` of the kinds `sea`, `strait`, `lake` or `river` | the harbours, towns and islands that the article on it in the English Wikipedia names as lying on it, in the order from west to east | those records | Across <the water> |
   | a book | a `source` of the kind `book` | the places, monuments, objects and persons whose `src` or whose account names the book | those records | What <author> saw, or: What <book> tells |

   If a kind has fewer than five heads, the next heads of the other kinds fill its places in turn, in the order of this table. Then look at the whole: each of the eleven voyages is touched once or more, each of the seven groups twice or more, and no more than ten candidates lie in one group. While a voyage or a group is short, take the next head down the lists, kind by kind in the order of the table, that touches it, in place of the lowest candidate whose loss makes nothing short. While one group has more than ten, its lowest candidate gives way to the next head that lies elsewhere. A candidate **lies in** the group that holds more than half of its stops, and **touches** every voyage and every group that a stop has. The one line of each says what is told, without a judgment.
3. A stop counts as **full** when its record exists and has two sources or more in `src`. `proof.py stories` prints for each candidate the group that it lies in and its full stops, and for all together the voyages and groups.
4. **Choose nineteen by this rule,** with a small script, `docs/work-orders/proof/N-40-choose.py`, that reads `stories.json` and writes `taken`. (a) What is still missing: each voyage that no chosen story touches counts 1; each group counts 2, less the chosen stories that touch it, never below 0. “Three things from Aceh” counts as chosen from the start. (b) Take the candidate that fills the most of what is missing. (c) If two fill the same, take the one with more full stops. (d) If they are still equal, take the first by the alphabet of the titles. (e) Skip a candidate that would make more than six of the twenty stories lie in one group. (f) When nothing is missing, go on with (c), (d) and (e) until there are nineteen.
5. Write `docs/work-orders/stories-for-the-founder.md`: the nineteen, numbered 1 to 19 in the order in which the rule took them, each with its row of step 3, its stops and its sources; then the eleven that were not taken. The list is for the founder's information: name it in the pull request. Nobody waits for an answer. N-40a, N-40b and N-40c write the stories.

## Rules of this order

The rules of `docs/work-orders/README.md` of the engine apply. Only what is special stands here.

- A subject of the frames, section 2, is never in the list, and no stop is a page under a frame: no Banda 1621, no 1965, no war of independence, no Borobudur and no Prambanan as a claim of faith (their buildings may be stops), no Lombok treasure, no nine saints, no graves of Toraja, Trunyan or Sumba.
- A candidate without four stops that have a record is no candidate.
- A story for a child is not a small article: no candidate whose one line needs a word that the glossary of a museum would explain.

**Stop and ask**, with the cases of “Stop and ask, in every order” of this folder's README (a subject of the frames that fits no kind; a class of record that the schema lacks; a check that fails and seems wrong; a source with an unclear licence), when:

- fewer than 30 candidates can be found, or the rule ends with a voyage or a group still missing: hand over what there is, with the voyages and groups that are thin;

## Done when

| Command | Result |
|---|---|
| `python3 -I docs/work-orders/proof.py stories` | no fault: 30 candidates, 19 of them numbered, no stop without a record; the candidates, and the chosen with the slice's story, touch each voyage once or more and each group twice or more; at most 10 of the candidates and 6 of the twenty lie in one group |
| `python3 -I docs/work-orders/proof/N-40-choose.py`, run twice, then `git diff --stat docs/work-orders/stories.json` | empty: the same nineteen in the same order |
| `python3 -I docs/work-orders/proof.py parts content/en/story/three-things-from-aceh.md` | three leaves, each at most 120 words, a place with a record and a citation |
| “The proof of a content order” of this folder's README | all rows |

## Hand back

“Hand back, in every order” of this folder's README. Also: the nineteen by title and line, for the founder's information.
