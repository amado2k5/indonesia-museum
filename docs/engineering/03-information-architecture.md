# Tanah Air: the information architecture

26 December 2026

This document fixes every page type, every address and the navigation of Tanah Air, the museum at
indonesia.islam.museum. It follows from the concept (`01-concept.md`), the editorial frames (`05-editorial-frames.md`)
and the journeys (`02-journeys.md`). A builder needs no further decision to write the pages. Slugs in this document
are patterns or examples. The import sets the real ones.

## 1. The tree of addresses

```
/                                       the chart (home)
/island/                                Islands: the seven groups and their islands
/island/<group>/                        an island group (stands for the class area)
/island/<group>/pile/<class>/           all records of one class in a group; then /2/, /3/ …
/island/<island>/                       an island (stands for the class place, kind island)
/voyage/                                Voyages: every age, oldest first
/voyage/<voyage>/                       a voyage (stands for the class period)
/voyage/<voyage>/<group>/               a voyage along one island group
/voyage/<voyage>/pile/<class>/          all records of one class in a voyage; then /2/, /3/ …
/things/                                Things: objects, works, monuments, holders
/people/                                People: persons, states, peoples and communities
/script/                                Aksara: the scripts of the islands
/script/<script>/                       one aksara (stands for the class topic, kind script)

/place/<slug>/                          a harbour, a town, a village, a site; a sea or a strait
/route/<slug>/                          a sea route or a road
/monument/<slug>/                       a monument or a site
/object/<slug>/                         an object
/person/<slug>/                         a person
/state/<slug>/                          a state or dynasty
/group/<slug>/                          a people, a community, an institution
/event/<slug>/                          an event
/work/<slug>/                           a work
/topic/<slug>/                          a subject that is not a script
/holder/<slug>/                         a museum, a library or an archive, here or abroad
/source/<slug>/                         a source
/story/<slug>/                          a picture story
/period/<slug>/                         redirects to /voyage/<slug>/
/area/<slug>/                           redirects to /island/<slug>/
/<class>/<slug>/<list>/                 a list of connections that is longer than its page shows

/pile/                                  every list, from A to Z
/pile/<class>/                          one class, from A to Z
/pile/<class>/<letter>/                 one letter; then /2/, /3/ …
/pile/<class>/kind/<kind>/              one kind; then /2/, /3/ …
/pile/object/named/<name>/              objects that share one name

/search/                                find an island or a town, or any other name
/passage/                               a passage between two records
/map/                                   the map of land and water

/about/                                 About Tanah Air
/about/volunteer/                       Volunteer
/about/donate/                          Donate
/about/method/                          how it was made
/about/sources/                         Sources and licences
/about/licences/                        the licences in full
/about/cite/                            how to cite
/about/data/                            Open data
/about/api/                             Open API, and MCP for AI
/about/accessibility/                   accessibility
/about/privacy/                         privacy
/about/last-leaf/                       the last leaf: who made this museum

/404.html                               the page for a wrong address
/sitemap.xml   /sitemaps/…              written by the engine
/robots.txt    /llms.txt                written by the engine
/data/…                                 the records as files, written by the engine
```

### One page for each thing

A record has one page. Where a structure of this museum stands for a class, the class address answers with a permanent
redirect. Links inside the museum always use the final address.

| Class | The museum's own structure | Where the page is | What the class address does |
|---|---|---|---|
| `period` | a voyage | `/voyage/<slug>/` | `/period/<slug>/` redirects to it |
| `area` | an island group | `/island/<slug>/` | `/area/<slug>/` redirects to it |
| `place`, kind `island` | an island | `/island/<slug>/` | `/place/<slug>/` redirects to it |
| `topic`, kind `script` | an aksara | `/script/<slug>/` | `/topic/<slug>/` redirects to it |
| every other class | none | `/<class>/<slug>/` | it is the page |
| `media` | none | no page | a picture stands on the pages of its records |

**Two records, one word.** A group and an island may have the same name. The group keeps the plain slug. The island's
slug then ends in `-island`: `/island/sumatra/` is the group and `/island/sumatra-island/` is the island. The import
sets the slug before the first deploy, and it never changes. The build stops when two records want one address.

**Reserved words.** `pile` is never the slug of a voyage or a group. A group's slug is never the key of a list.

**A class without a slug** (`/place/`, `/object/`) redirects to its list under `/pile/`. `/area/` redirects to
`/island/`, `/period/` to `/voyage/`, and `/story/` to `/pile/story/`.

### The labels of the classes

A label changes words on a page. It never changes an address.

| Class | Label, one | Label, many |
|---|---|---|
| `period` | voyage | voyages |
| `area` | island group | island groups |
| `route` | sea route or road | sea routes and roads |
| `group` | people, community or institution | peoples, communities and institutions |
| `story` | picture story | picture stories |
| the others | as in the engine | as in the engine |

## 2. The page types

| No. | Page type | Address | Family |
|---|---|---|---|
| 1 | The chart (home) | `/` | `home` |
| 2 | Islands | `/island/` | `islands` |
| 3 | Voyages | `/voyage/` | `voyages` |
| 4 | Things | `/things/` | `things` |
| 5 | People | `/people/` | `people` |
| 6 | Aksara | `/script/` | `aksara` |
| 7 | A voyage | `/voyage/<slug>/` | `voyage` |
| 8 | A voyage along one group | `/voyage/<voyage>/<group>/` | `voyage-group` |
| 9 | An island group | `/island/<slug>/` | `island-group` |
| 10 | An island | `/island/<slug>/` | `island` |
| 11 | A place on land | `/place/<slug>/` | `place` |
| 12 | A sea or a strait | `/place/<slug>/` | `sea` |
| 13 | A sea route or a road | `/route/<slug>/` | `route` |
| 14 | A monument or a site | `/monument/<slug>/` | `monument` |
| 15 | An object | `/object/<slug>/` | `object` |
| 16 | A person | `/person/<slug>/` | `person` |
| 17 | A state | `/state/<slug>/` | `state` |
| 18 | A people, a community, an institution | `/group/<slug>/` | `group` |
| 19 | An event | `/event/<slug>/` | `event` |
| 20 | A work or a subject | `/work/<slug>/`, `/topic/<slug>/` | `work` |
| 21 | An aksara | `/script/<slug>/` | `script` |
| 22 | A holder | `/holder/<slug>/` | `holder` |
| 23 | A source | `/source/<slug>/` | `source` |
| 24 | A picture story | `/story/<slug>/` | `story` |
| 25 | A quiet page | the address of its record | `quiet` |
| 26 | A page of accounts | the address of its record | `accounts` |
| 27 | A long list of one record | three patterns, see 2.27 | `list` |
| 28 | The piles, A to Z | `/pile/…` | `pile` |
| 29 | The finding page | `/search/` | `search` |
| 30 | A passage between two | `/passage/` | `passage` |
| 31 | The map | `/map/` | `map` |
| 32 | The pages about the museum | `/about/…` | `about`, `method`, `volunteer`, `donate` |
| 33 | The page for a wrong address | `/404.html` | none |

### 2.0 What holds for every page type

A subsection below names only what differs from this one.

**The frame, top to bottom.** The skip link; the header; `<main>`; the block "By water and by land" as the last block
in `<main>`; the footer. `head()` writes the head.

**The mooring line.** The first line in `<main>` of every record. Section 3 describes it.

**"By water and by land".** Up to three lines, each a plain link:

1. "Sail on: <voyage>", to the voyage of the record (`RecordView.chapter`). On a harbour with calls, the lines of the
   calls stand higher on the page, and this line leads to the first of these voyages.
2. "Go ashore: <place, island or group>", to the nearest land that holds the record: the last of `RecordView.within`,
   else `RecordView.area`.
3. "The list it lies in: <list>", to its list under `/pile/`. With `RecordView.way`, the names before and after it
   stand in the same line.

A record with neither voyage nor land has line 3 and the link "Back to the chart", which leads to `/`. So no page is
without a way on.

**Strips.** Every list is a pile of strips. A strip holds the name, the names in other scripts, the kind, the years,
one line of text and a small picture when there is one (`rowOf`, `thumb`, `name`). A record below the floor (`Row.url`
is absent) is a strip without a link.

**Sources.** Every page of a record ends its content with "Sources" (`sourceLine` for each `SourceRow`), then "How to
cite this page" with the line from `RecordView.citeName`. They stand before "By water and by land".

**A record of another museum.** `RecordView.home` gives a strip under the opening line: "Kept by <museum>". With a
live address it holds the link "Read the full record at <museum>".

**An empty block** is not written. A page never shows a heading with nothing under it. A list page with no record
says: "The museum holds nothing here yet."

**Title.** `<name of the record> · Tanah Air`, from `RecordView.fullTitle` and `head()`. **Description:**
`RecordView.description`.

**Preview card.** `RecordView.card` when the record has one. Never for a record under a frame, with a caution flag
(`contested`), about human remains, or whose picture is withheld. These get the museum's own text card, `/share.jpg`. A
page that is no record has the text card too.

**Pictures.** Always through `figure()`. It withholds a picture of a prophet or a Companion. **This museum shows no
picture of human remains, ever.** Fossils, preserved bodies and the dead of a burial custom are told in words only. The
engine can put such a picture behind a notice; this museum does not use that notice, and the import takes no such
picture in.

**Without scripts.** The page is the same, unless its subsection says otherwise.

**The parts that a script fills.** Each such element carries `data-fills="<name>"`. The first five are such elements;
`harbour-in-view` carries `data-in-view` in its place. The build writes no answer into them; plain lists stand beside
each one.

| `data-fills` | Page | An answer | An empty answer | The service away |
|---|---|---|---|---|
| `names` | `/search/` | F1 | F2 | F3 |
| `texts` | `/search/` | F4 | F5 | F6 |
| `passage-ends` | `/passage/` | F7 | F8 | F9 |
| `passage` | `/passage/` | F10 | F11 | F12 |
| `map-places` | `/map/` | F13 | F14 | F15 |
| `harbour-in-view` | `/voyage/<slug>/` | F16 | F17 | F18 |

The exact words:

- **F1** "<n> names for “<what was typed>”". For one: "1 name for “<what was typed>”". The strips follow.
- **F2** "No name here is written “<what was typed>”. Try another spelling or fewer letters. The lists from A to Z
  below hold every name."
- **F3** "The names did not load. The list of islands and places from A to Z holds every one of them." The second
  sentence is a link to `/pile/place/`.
- **F4** "In the texts of the museum: <n> passages". The passages follow, each with its page.
- **F5** "No text of the museum uses these words."
- **F6** "The texts did not load. The lists from A to Z below are complete."
- **F7** "Choose one of these names." The names follow as a list.
- **F8** "No name here begins with these letters."
- **F9** "The names did not load. Every record page lists what it is tied to."
- **F10** "From <A> to <B> in <n> steps". The records follow in order, with the tie between each two in words.
- **F11** "These two are not tied in this museum's records."
- **F12** "The passage service is resting. Every record page is complete without it."
- **F13** "<n> places of <island group> are on the map."
- **F14** "The museum holds no place with a sure position in <island group>."
- **F15** "The map did not load. The list of island groups below leads to every place."
- **F16** "In view: <harbour>"
- **F17** "No harbour is in view."
- **F18** "The list of harbours is complete. The chart does not follow it in this browser."

`harbour-in-view` asks no service. Its script writes F18 when the browser cannot tell which harbour is in view.

Before a visitor has typed, `names` says "Type two letters or more." and `texts` is empty. Each element is a status
region, so a screen reader says the change once. It has its height kept, so the page does not move.

### 2.1 The chart (home)

- **Address:** `/`. **Family:** `home`.
- **For:** a first look at the land and the water, and the shortest way to one's own place.
- **Blocks:**
  1. The title "Tanah Air" and the line "Land and water: the islands of Indonesia, and the sea that joined them."
  2. The field "Find an island or a town" with the button "Find". It is a plain form to `/search/`.
  3. "The chart": a drawing of the seven groups from west to east, then the same seven as an ordered list of links.
  4. "Voyages": every voyage as a strip, oldest first, with its years.
  5. "Picture stories": one strip that leads to `/pile/story/`.
  6. "What the museum holds": `<n>` records, places and objects held abroad (section 6), with links to `/pile/` and
     `/map/`.
- **Kit:** `store.areas`, `store.chapters`, `chapterYears`, `head`.
- **Fields:** the label and order of each area and period; the years of each period.
- **Pictures:** none but the drawing. No dancer, no temple at sunset, no wayang figure and no kris.
- **Title:** `Tanah Air`. **Description:** the tagline of `museum.json`.

### 2.2 Islands

- **Address:** `/island/`. **Family:** `islands`. The landing page of the header word "Islands".
- **For:** choosing a land, from west to east.
- **Blocks:** the title "Islands"; one line that says what the page holds; the seven groups in order, each a strip
  with its opening line, then the islands of that group that have a page; "Seas and straits", a list; a link "See them
  on the map"; a link to the list of all places, A to Z.
- **Kit:** `store.areas`, `areaView`, `rowOf`.
- **Fields:** `label`, `desc`, the area of each island, the kind of each place (`island`, `sea`, `strait`).
- **Title:** `Islands · Tanah Air`. **Description:** "The seven island groups of Indonesia from west to east, and
  their islands."

### 2.3 Voyages

- **Address:** `/voyage/`. **Family:** `voyages`. The landing page of "Voyages".
- **For:** seeing all ages in order, as routes.
- **Blocks:** the title "Voyages"; the sentence "Each age is a voyage. Voyages overlap, as the routes did."; every
  voyage as a strip, oldest first, with its years, its first and last harbour and its opening line; "Picture stories";
  a link to the list of events, voyage by voyage (`/pile/event/`).
- **Kit:** `store.chapters`, `chapterYears`, `chapterView`.
- **Fields:** the period records and `schema/voyages.json` (see 2.7).
- **Title:** `Voyages · Tanah Air`. **Description:** "The ages of Indonesia, each told as a sea route with its
  harbours in sailing order."

### 2.4 Things

- **Address:** `/things/`. **Family:** `things`. The landing page of "Things".
- **For:** entering by what was made, written or built.
- **Blocks:** the title "Things"; "Objects", by kind, with `<n>` for each; "Works"; "Monuments and sites"; "Where the
  things are kept": the holders, first those in Indonesia, then those abroad by country; a link to each list from A to
  Z.
- **Kit:** `azView` for the featured rows of `object`, `work`, `monument`, `holder`; `rowOf`; `thumb`.
- **Fields:** `kind`, `held_by`, the country of a holder.
- **Pictures:** small ones through `thumb`, which leaves out every withheld or veiled picture.
- **Title:** `Things · Tanah Air`. **Description:** "Objects, works and monuments of the islands, and where the things
  are kept."

### 2.5 People

- **Address:** `/people/`. **Family:** `people`. The landing page of "People".
- **For:** entering by a person, a state or a community.
- **Blocks:** the title "People"; "Peoples and communities", by island group; "States", by voyage; "Persons", the best
  known first; a link to each list from A to Z.
- **Kit:** `azView` (`featured`), `rowOf`, `timelineView` with the class `state`.
- **Fields:** `label`, `area`, `chapter`, `kind`.
- **Order:** peoples stand in the order of the alphabet inside a group. The order is no rank, and the page says so.
- **Pictures:** none of a person who carries `no-depiction`. No picture of a people as a type.
- **Title:** `People · Tanah Air`. **Description:** "The peoples, states and persons of the islands."

### 2.6 Aksara

- **Address:** `/script/`. **Family:** `aksara`. The landing page of "Aksara".
- **For:** seeing the scripts of the islands as text.
- **Blocks:** the title "Aksara" with the line "Aksara means a script and its letters."; each script as a strip: its
  name in its own letters, the name in Latin letters, its island; then "Arabic letters in the islands", with Jawi and
  Pegon; a link to the works and inscriptions.
- **Kit:** `rowOf`, `name`.
- **Fields:** records of the class `topic`, kind `script`; `names`; `area`.
- **Title:** `Aksara · Tanah Air`. **Description:** "The scripts of the islands, each as text, with its island and its
  texts."

### 2.7 A voyage

- **Address:** `/voyage/<slug>/`. **Family:** `voyage`. The museum's main own page.
- **For:** one age as a route: its harbours in sailing order, what was carried, who ruled the harbours.
- **Blocks:**
  1. The title, the years, the opening line.
  2. "The harbours, in sailing order": an ordered list, with the chart beside it. Each strip has the harbour's name,
     its island, and what was carried on to the next one. The distance stands between two strips: days of sailing
     where a source gives them, else kilometres "in a straight line".
  3. The account.
  4. "Who ruled the harbours": the states along the route.
  5. "What happened": events in order of time. An event under a frame is a strip without picture and dot.
  6. "Things", "Monuments and sites", "Persons", "Works": up to twelve each, then "See all <n>".
  7. "Along each island group": the seven groups with `<n>`, each a link to page type 8.
  8. Sources; how to cite.
  9. "By water and by land": "Sail on: <the next voyage in time>" and "The voyage before: <name>"; "Go ashore: <the
     island group of the first harbour>".
- **Kit:** `chapterView` (`record`, `groups`, `areas`, `earlier`, `later`), `distance`, `cites`, `figure`.
- **Fields:** the period record; and the museum's own file `schema/voyages.json`. For each voyage it lists the
  harbours in order: `place` (an id), `why` (one sentence, required), `src` (one source for the harbour) and, only
  where that source gives them, `carried` (words, never an id) and `days` (days of sailing from the harbour before). A
  voyage may have `order`, with `says` and `src`.
- **A harbour in the list** links to `/place/<slug>/#call-<voyage>`.
- **Without scripts:** the list is complete and the chart is a still drawing. `harbour-in-view` is not shown.
- **Scripts:** `harbour-in-view`, states F16 to F18. The turmeric mark on the chart follows the same element.
- **No harbours yet:** "The harbours of this voyage are not fixed yet. What the museum holds of this age stands
  below."
- **Title and description:** as in 2.0. **Preview card:** the text card.

### 2.8 A voyage along one island group

- **Address:** `/voyage/<voyage>/<group>/`. **Family:** `voyage-group`.
- **For:** one age in one land.
- **Blocks:** two links in the mooring line, the voyage and the group; the title "<voyage> in <group>"; the harbours
  of this voyage that lie in the group; the records by class, up to twelve each, the rest through the lists of the
  voyage; "By water and by land": "Sail on: <the same voyage, next group on its route>", "Go ashore: <group>".
- **Kit:** `crossingView`, `rowOf`.
- **Empty:** "The museum holds nothing of this voyage in <group> yet." The two links stay.
- **Next group on its route:** the group of the next harbour in `schema/voyages.json` that lies in another group;
  after the last one, the voyage itself.
- **Title:** `<voyage> in <group> · Tanah Air`. **Description:** "What the museum holds of the voyage “<voyage>” in
  <group>." **Card:** text.

### 2.9 An island group

- **Address:** `/island/<slug>/`. **Family:** `island-group`.
- **For:** a land with its own time.
- **Blocks:**
  1. The leaf margin: one strip across the top with the scripts of this group, as text, each a link to its aksara.
  2. The title, the names, the opening line.
  3. "The islands of this group", each a strip.
  4. The account: the group's own order, in its own time.
  5. "Voyage by voyage": the voyages in order, with their years and `<n>` records of this group, each a link to page
     type 8.
  6. "Harbours", then "Provinces, regencies and cities".
  7. "Peoples and languages".
  8. "Things", "Monuments and sites", "Persons", "Works", up to twelve each, then "See all <n>".
  9. A still map of the group with the link "See it on the map".
  10. Sources; how to cite.
  11. "By water and by land": "Sail on: <the next group to the east>" and "The group before: <name>".
- **Kit:** `areaView` (`record`, `groups`, `chapters`, `units`, `before`, `after`), `name`, `figure`.
- **Fields:** the area record; `schema/areas.json`; scripts by `area`; places by `area`.
- **A script of another island** never stands in the leaf margin. A group with no script of its own has no margin.
- **At the seventh group** "Sail on" leads to the first voyage.
- **Empty:** "The museum holds nothing of this voyage here yet." in the row of a voyage with no record. That row is
  still a link.

### 2.10 An island

- **Address:** `/island/<slug>/`. **Family:** `island`.
- **For:** the same as 2.9, for one island.
- **What differs from 2.9:** the data comes from a place record. Block 3 is "Harbours and places". Block 5 is "What
  stands here, voyage by voyage": the monuments and places of the island by age. "Go ashore" leads to the island
  group. "Sail on" leads to the first voyage that called at a harbour of the island.
- **Kit:** `recordView`, `connections`, `nearOf` (50 km, at most 8), `rowOf`.
- **Fields:** `names`, `geo`, `within`, `located_in`, `of_people`, `in_period` of the records on the island.

### 2.11 A place on land

- **Address:** `/place/<slug>/`. **Family:** `place`. A harbour, a town, a village, a temple site, a province, a
  regency or a city.
- **For:** the page that most people look for: their own place.
- **Blocks:**
  1. The title, the names in other scripts, what it is, the opening line.
  2. "The voyages that called here", on a harbour only. One strip for each call, with the anchor `call-<voyage>`:
     "Sail on to <next harbour>", "The harbour before: <name>", "The harbours of this voyage: <voyage>". The call
     named in the address has the turmeric mark and the words "You are here".
  3. The first picture.
  4. The account.
  5. "At a glance": dates, facts, position. Then "Names", with who used each name.
  6. "What stands here", "Things from here", "Persons", "Peoples of this place", "What happened here", "Places in it".
  7. "Near here", with kilometres.
  8. "This land, voyage by voyage": the counts of its island group in each voyage.
  9. A still map with one point and the link "See it on the map".
  10. Sources; how to cite.
  11. "By water and by land".
- **Kit:** `recordView` (`stops` is not used here; `through`, `near`, `within`, `groups`), `nearOf` (50 km, at most
  8), `figure`.
- **Fields:** `names`, `geo`, `geop`, `flags`, `within`, `rel`, `facts`; the calls from `schema/voyages.json`.
- **First harbour of a voyage:** no "harbour before". **Last harbour:** "Sail on" leads to the next voyage in time.
- **A place with a name and nothing more:** "The museum knows this place by its name and its unit. What is near it
  stands below."
- **A position in doubt** gives its words from `position.doubt` and no "Near here".

### 2.12 A sea or a strait

- **Address:** `/place/<slug>/`. **Family:** `sea`. Kinds `sea`, `strait`, `bay` and `gulf`.
- **For:** the water that carried the story.
- **Blocks:** the title and names; the opening line; "The voyages that crossed it"; "Harbours on its shores"; the
  account; "What happened here"; sources; how to cite; "By water and by land".
- **Kit:** `recordView`, `connections`.
- **Fields:** `geo`, `rel`; the shore harbours by their edge `near`; the voyages by those harbours.
- **"Go ashore"** leads to the first harbour of the list. A sea has no mooring line but the words "On the water".

### 2.13 A sea route or a road

- **Address:** `/route/<slug>/`. **Family:** `route`.
- **For:** a route that is a record of its own, such as the spice trade of the islands or the sea road of the
  pilgrims. A voyage is an age; a route is one way that people used, in one age or in many.
- **Blocks:** the title; the opening line; "The stops, in order"; the account; "What travelled on it"; "In these
  voyages"; sources; how to cite; "By water and by land": "Sail on" to the first voyage it belongs to, "Go ashore" to
  its first stop.
- **Kit:** `recordView` (`stops`, `groups`), `cites`.
- **Fields:** `stops`, `on_route`, `in_period`.

### 2.14 A monument or a site

- **Address:** `/monument/<slug>/`. **Family:** `monument`.
- **For:** what stands at a place, since when, and who built it.
- **Blocks:** the title and names; kind and years; the opening line; the first picture; the account; "At a glance";
  "Things from here"; "Inscriptions and texts"; "Near here"; the still map; more pictures; sources; how to cite; "By
  water and by land".
- **Kit:** `recordView`, `nearOf` (50 km, at most 8), `figure`.
- **Fields:** `start`, `end`, `geo`, `built`, `commissioned_by`, `found_at`, `img`.
- **A burial site:** the houses, the cliffs, the stones and the cloths may be shown. The dead are told in words.

### 2.15 An object

- **Address:** `/object/<slug>/`. **Family:** `object`.
- **For:** the thing, its text, and how it travelled.
- **Blocks:**
  1. The title and names; kind, date, and the holder line, "In the collection of <holder>, <city>", with the number.
  2. The first picture, or the notice that stands in its place.
  3. The opening line; the account.
  4. "The text": the script as text, the reading in Latin letters, the translation, each with its source. Only on a
     thing that carries a text.
  5. "The thing's own voyage": an ordered list. Where it was made; where it was found; how it left, in the words of
     the frame on collections; where it is kept, in the words of the holder line; any return. Each stop has its
     source. A stop that no source gives says "No source of the museum tells this part."
  6. "At a glance"; "Tied to"; more pictures.
  7. Sources; how to cite.
  8. "By water and by land": "Sail on" to its voyage, "Go ashore" to where it was made or found.
- **Kit:** `recordView` (`kept`, `facts`, `groups`), `figure`, `credit`, `withheld`, `name`.
- **Fields:** `made_in`, `found_at`, `held_by`, `facts` with the key `provenance`, `img`, `flags`; the text and its
  reading from the account.
- **Pictures:** a wayang figure, a painting or a print of a prophet or a Companion keeps its record and its text. The
  notice says: "The museum does not show pictures of prophets or of the Companions. The object is described here, and
  its holder shows it."

### 2.16 A person

- **Address:** `/person/<slug>/`. **Family:** `person`.
- **Blocks:** the title and names; years; the opening line; the tie to Indonesia for a person from elsewhere; the
  first picture; the account; "At a glance"; "Family", "Offices", "Works", "Places of this life"; sources; how to
  cite; "By water and by land".
- **For:** one life, and the harbours it touched.
- **Kit:** `recordView` (`tie`, `dates`, `groups`), `figure`, `honorific`.
- **Fields:** `names`, `start`, `end`, `born_in`, `died_in`, `worked_in`, `ruler_of`, `author_of`.
- **Pictures:** none for a person who carries `no-depiction`. No photograph of a dead, wounded or detained person.

### 2.17 A state

- **Address:** `/state/<slug>/`. **Family:** `state`.
- **For:** a kingdom, a sultanate or a company with its harbours.
- **Blocks:** the title and names; years; the opening line; "Voyages it sailed in"; "Its harbours and seat"; "Its
  rulers", in order; the account; "At a glance"; "What came before and after"; "Things", "Monuments"; sources; how to
  cite; "By water and by land".
- **Kit:** `recordView`, `connections`.
- **Fields:** `start`, `end`, `capital_of`, `seat_at`, `ruler_of`, `successor_of`, `in_period`.

### 2.18 A people, a community, an institution

- **Address:** `/group/<slug>/`. **Family:** `group`.
- **For:** a community under the name that it uses for itself, or an institution.
- **Blocks:** the title and names; the opening line; the account; "Where they live" and "Their language and script";
  "Persons", "Places", "Things"; sources; how to cite; "By water and by land".
- **A people or a faith** is under a frame. Its page is a page of accounts (2.26), and the blocks above follow after
  the accounts.
- **Kit:** `recordView`, `connections`, `name`.
- **Fields:** `names` with `by`, `of_people`, `lived_in`, `area`.
- **Kind words:** the page never prints the engine's kind `tribe`. It prints "people".

### 2.19 An event

- **Address:** `/event/<slug>/`. **Family:** `event`, for an event under no frame.
- **For:** what happened, where, when and to whom.
- **Blocks:** the title; the date in its counts; the place; the opening line; the account; "Who took part"; "At a
  glance"; sources; how to cite; "By water and by land".
- **Kit:** `recordView`, `dateRows` through `RecordView.dates`, `hijri`.
- **Fields:** `start`, `end`, `occurred_at`, `had_participant`.
- **Kind words:** an event prints "Event" and no other kind. Some kind words of the engine are words that the method
  leaves to those who use them.

### 2.20 A work or a subject

- **Address:** `/work/<slug>/` and `/topic/<slug>/`. **Family:** `work`.
- **For:** a chronicle, a poem, a book, a treaty text; or a craft, a crop, a belief, a language.
- **Blocks:** the title and names; kind and years; the opening line; the account; for a work: "Its author", "Its
  script" and "Where copies are kept"; for a subject: "Examples" and "Where in the islands"; sources; how to cite; "By
  water and by land".
- **Kit:** `recordView`, `connections`, `name`.
- **Fields:** `written_by`, `about`, `example_of`, `held_by`, `made_of`.
- **What differs:** a subject has no years unless a source gives them, and it has no voyage. "Sail on" is then left
  out.
- **A work with pictures of a prophet or a Companion** keeps its record and its full text. No such picture is shown.

### 2.21 An aksara

- **Address:** `/script/<slug>/`. **Family:** `script`.
- **For:** one script: its island, its letters as text, its texts.
- **Blocks:** the title, with the script's name in its own letters; the opening line; "Its islands"; "The letters": a
  table, each letter as text with its reading in Latin letters; the account; "Texts in this script": works,
  inscriptions and manuscripts; sources; how to cite; "By water and by land": "Sail on" to the voyage of its earliest
  dated text here, "Go ashore" to its island.
- **Kit:** `recordView`, `connections`, `name`.
- **Fields:** the `topic` record of kind `script`; `area`; `x.letters`, a list of letters with reading and source.
- **A letter that Unicode does not hold** is described in words with its source. No sign is made up.
- **Preview card:** the text card.

### 2.22 A holder

- **Address:** `/holder/<slug>/`. **Family:** `holder`.
- **For:** a museum, a library or an archive, in Indonesia or abroad.
- **Blocks:** the title and names; its town and country; the opening line; "What it holds from the islands": `<n>`
  things, up to twelve strips, then "See all <n>"; "How they came there": the provenance as the holder states it, by
  thing; "Returned": the things that went back; the licence of its data and pictures; sources; how to cite; "By water
  and by land".
- **Kit:** `recordView`, `connections` (the group `held_by`), `rowOf` with `from`, which gives the number of each
  thing.
- **Fields:** `held_by`, `facts`, the country of the holder.
- **The full list** has the address that `connections` gives: `/holder/<slug>/i-held-by-object/`. Its title is
  "<holder>: what it holds from the islands".
- **A holder abroad** has the mooring line "Held abroad:" with its country. "Go ashore" leads to the island
  group from which most of its things came, and "Sail on" to the voyage of most of them. Both are read from the data.
  Equal counts take the first in the museum's order.
- **Words:** those of the frame on collections: "taken as war booty at <place> in <year>", "bought", "excavated",
  "returned in <year>".

### 2.23 A source

- **Address:** `/source/<slug>/`. **Family:** `source`.
- **For:** what a source is, its licence, and what it proves here.
- **Blocks:** the title; author, year and kind; the licence, in words with a link; "Open it": the address at its
  holder; "What it proves in this museum": the records that cite it, up to twelve, then the full list; how to cite;
  "By water and by land": the list of sources, and `/about/sources/`.
- **Kit:** `recordView` (`facts` with the licence), `connections`, `listView`.
- **Fields:** `facts`, `page`, `lic`, the `src` of all records.
- **A source whose title or address names a listed organisation** has no record and no page.
- **Preview card:** the text card.

### 2.24 A picture story

- **Address:** `/story/<slug>/`. **Family:** `story`. The museum's form of a story: a pile of leaves.
- **For:** one voyage for a child or a class: a ship, four harbours, one thing carried to each.
- **Blocks:** the title and one line; then the leaves, each a section with the anchor `s-<n>`: a title, one picture,
  at most 120 words, "Things and places on this leaf", and the control "Sail on to <next harbour>". The last leaf has
  "Go ashore: <island>" and "Sail on: <the voyage>". Then who wrote it and when; sources; "By water and by land".
- **The control** is a plain link to the next section of the same page.
- **Kit:** the engine's `Story` and `Part`, with `prose` and `leavesOf` as `site/reference/pages.ts` calls them;
  `figure`; `sourceRows`; `cardOf`.
- **Fields:** the parts of `content/en/story/<slug>.md`: `place`, `picture`, `period`, `see`.
- **Without scripts:** all leaves stand one under the other.
- **Never:** a quiet subject, or a link to a quiet page.
- **Title:** `<title of the story> · Tanah Air`. **Description:** the line of the story. **Card:** its picture, by the
  rules of 2.0.

### 2.25 A quiet page

- **Address:** the address of its record, most often `/event/<slug>/`. **Family:** `quiet`. The page carries
  `data-tone="quiet"`.
- **For:** a painful or contested subject.
- **Which pages:** every page on a subject that section 2 of the frames marks A, B or C; and, from the row of kind F,
  the pages on the Padri War, the Ahmadis and the Shi'a of Indonesia.
- **Blocks, in this fixed order:**
  1. The line "Where this is", with the link "How to cite" to `/about/cite/`. The title. The date and the place.
  2. "What the sources agree on": dated facts, and counts with who counted and the range. Its sources stand directly
     under it. A page that tells of an armed group which the museum does not name ends this block with the public
     sentence below.
  3. The sentence: "The order of these accounts is fixed and says nothing about their weight."
  4. The accounts, in equal blocks, one under the other, in the order of the frame. Each has its label as a heading,
     its text, and its sources directly under it. After the last one stands "A second reader read this page", with
     the words that this reader is an AI model.
  5. "Where one fact is read in two ways": the tension cards. `site/data/pages.json` ties each card to the full id of
     its page.
  6. "The words that people use": each word that the frame leaves to others, with who uses it.
  7. The way out: one line, "Go ashore: <land>".
- **The public sentence,** word for word from the frames, section 4: "This museum names an armed group of the modern
  period only if it became a government, an army or a legal party, or signed a published agreement with a state, and
  no official list of terrorist organisations holds it. For every other group it tells what was done, where, when and
  to whom."
- **The way out** leads to the island group in which the event lies. An event in several groups leads to `/island/`.
- **"By water and by land"** is not written here. Line 7 stands in its place.
- **Numbers of sources** run through the page. A source stands in full in the block where it is cited first. A later
  block that cites it says "Source <n>, above", as a link.
- **Kit:** `recordView`, `Notes` and `sourceRows` for each block, `sourceLine`, `cites`, `tensionView`, `figure`.
- **Fields:** `flags`; `x.frame`, the row of the frames; `schema/perspectives.json`; `content/tensions/<slug>.json`;
  its line in `content/reviews/pages.json`.
- **Words:** only the frame's own words in the museum's voice. Above the title stands the name of the record's own
  class ("Event", "Subject"). No kind word of the engine is printed.
- **Pictures:** a map, a document, a building, a memorial or a published list of names, inside the block that speaks
  of it. Never first on the page. Nobody who is dead, wounded or detained.
- **The note on a map (kind B):** every map of Papua carries this sentence and nothing more: "How this land became part
  of Indonesia is told on its own page, with the account of each side and the documents of the United Nations." It is
  the same sentence as on `/map/` (2.31). A map of East Timor carries the frame's words, "the years of Indonesian rule,
  1975 to 1999". The map stands after block 2.
- **The sentences that the founder decided** on 26 December 2026 are used word for word from the frames, section 4. On
  East Timor: "Indonesian forces entered East Timor in December 1975." On 1969: "In 1969 Indonesia held the
  consultation that its agreement of 1962 with the Netherlands asked for. <number> representatives, selected under the
  Indonesian administration, declared for remaining with Indonesia. The General Assembly took note of the report on it
  in resolution 2504. Many Papuans reject that consultation."
- **Look:** no binding dot, no turmeric mark, no slide, no leaf margin.
- **It exists only** when a second reader has read it, and when every account on it has a source. One needed account
  (`05-editorial-frames.md`, section 1) may say openly that the museum found no published text of it. With two such
  gaps, or without the own account on the page of a community itself (kind D), the page waits. For the bombings of the
  2000s the founder decided the sentences on 26 December 2026. Until the page exists, no page, no strip and no list
  names the subject.
- **Title and description:** the title from the record; the description from the first sentence of block 2. **Card:**
  always the text card.

### 2.26 A page of accounts

- **Address:** the address of its record. **Family:** `accounts`.
- **For:** a subject of kind D, E, F or G that is not a quiet page: a people or a faith; the nine saints of Java;
  Borobudur and Prambanan as places of belief; how Islam came; collections and returns.
- **Blocks:** as in 2.25, blocks 1 to 6, in the same order. Then the blocks of its class (2.14 to 2.20) without a
  second account. Then "By water and by land".
- **What differs from a quiet page:** the usual look, the usual mooring line, and pictures by the rules of 2.0. It may
  have a picture before block 2.
- **The first account** is the one that the frame names first: for a people, its own; for a difference inside Islam,
  the Sunni sources.
- **Until a second reader has read it,** the record is a strip without a link.
- **Kit, fields and second reader:** as in 2.25. **Card:** always the text card.

### 2.27 A long list of one record

- **Address:** `/<class>/<slug>/<list>/`, `/voyage/<voyage>/pile/<class>/` and `/island/<group>/pile/<class>/`, each
  with `/2/`, `/3/` and so on. **Family:** `list`.
- **For:** everything that "See all <n>" promises.
- **Blocks:** a link back to the record; the title "<record>: <list>"; `<n>` records; up to 100 strips; "Page <n> of
  <n>", with the pages before and after as links; "By water and by land": the record itself.
- **Kit:** `listView`, `rowOf`; the groups from `connections`, `chapterView` and `areaView`.
- **Empty:** the page is not written.
- **Title:** `<record>: <list>, page <n> · Tanah Air`, without the page number on the first one. **Description:** "<n>
  records tied to <record>." **Card:** text.

### 2.28 The piles, A to Z

- **Address:** `/pile/`, `/pile/<class>/`, `/pile/<class>/<letter>/`, `/pile/<class>/kind/<kind>/`,
  `/pile/object/named/<name>/`. **Family:** `pile`, `pile-class`, `pile-letter`, `pile-kind`, `pile-named`.
- **For:** finding any record by name without a script. A list is a pile of leaves; the page itself says "Every
  record, from A to Z".
- **Blocks of `/pile/`:** the title "Every record, from A to Z"; one strip for each class, with `<n>`; the way on:
  Islands and Voyages.
- **Blocks of a class:** the title "Islands and places, from A to Z" or the like; the letters, each with `<n>`; "Start
  here", the best known; "By kind".
- **Blocks of a letter or a kind:** the letters; up to 100 strips; the pages of the list; a link up.
- **Kit:** `azView`, `listView`, `rowOf`; the engine's `classIndex` and `sharedNames`.
- **What differs by class:** places of kind `island` stand in the pile of places. `/pile/event/` lists events under
  their voyages (`timelineView`) before the letters, and has no list by kind. `/pile/story/` is one list, without
  letters. `/pile/topic/` leads scripts to `/script/`.
- **Pictures:** through `thumb`. A record under a frame has a strip without a picture.
- **Title:** `<class>, from A to Z · Tanah Air`. **Description:** "All <class> of the museum by name." **Card:** text.

### 2.29 The finding page

- **Address:** `/search/`, with `#q=<words>`. **Family:** `search`.
- **For:** typing a name.
- **Blocks:** the title "Find an island or a town"; the line "Type a name: an island, a town, a person, a thing or a
  museum number."; the field and the button "Find"; the element `names`; the element `texts`; "Find by name, from A to
  Z", with a link to each pile.
- **Kit:** the engine's `search-keys.js` and `search-text.js`, with a script of the museum's own; `azView` for the
  lists.
- **A result** for a place says in its row which unit and island hold it. The place's own page then leads to the
  island.
- **Spellings that are one.** `schema/search.json` holds them for the names of this museum:
  - Old and new Indonesian spelling: oe and u, tj and c, dj and j, j and y, nj and ny, sj and sy, ch and kh.
  - The letter e with and without its marks (é, è, ĕ), and names with and without a hyphen or an apostrophe.
  - Old Javanese and Sanskrit in Latin letters with and without their dots and macrons: ṛ and r, ṅ and ng, ś and s or
    sh, ṣ and s, ā and a.
  - Jawi, Pegon and Arabic with and without vowel marks; the forms of alif and hamza; ta marbuta and ha; alif maqsura
    and ya; the Jawi and Pegon letters and the Arabic letters that stand for them in older texts.
  - Dutch spellings of places beside the ones in use, where a source gives both.

  The list grows from the names in the data. The thin slice proves it with a list of questions, each a spelling and the
  record it must find.
- **Without scripts:** "This page needs a script to look up a name, and scripts are off here. The lists from A to Z
  below hold every name."
- **States:** `names` F1 to F3; `texts` F4 to F6.
- **Title:** `Find an island or a town · Tanah Air`. **Description:** "Find an island, a town, a person or a thing by
  its name." **Card:** text.

### 2.30 A passage between two

- **Address:** `/passage/`, with `#from=<id>&to=<id>`; a record page links to it with `#q=<id>&name=<name>`.
  **Family:** `passage`. The page that asks the graph.
- **For:** how two records of the museum are tied.
- **Blocks:** the title "A passage between two"; the line "Choose two names. The museum shows how its records tie
  them."; the fields "From" and "To", each with `passage-ends`; the button "Find the passage"; the element `passage`;
  the sentence "The passage service holds <n> of <n> records."; "Start from a list", with the piles.
- **Kit:** the graph service's question for the shortest ways between two records; `derived/graph-plan.json` for the
  two numbers.
- **Way in:** a record page has the link "Find a passage from here" under "Tied to". A quiet page does not have it.
- **An answer** never prints more than names and ties. A step on a quiet page is a name and a link, without a picture.
- **Without scripts:** "This page needs a script to ask the passage service. Every record page lists what it is tied
  to."
- **States:** `passage-ends` F7 to F9; `passage` F10 to F12.
- **Title:** `A passage between two · Tanah Air`. **Description:** "How two records of the museum are tied to each
  other." **Card:** text.

### 2.31 The map

- **Address:** `/map/`, with `#<group>` for one island group. **Family:** `map`.
- **For:** where things are, on land and on water.
- **Blocks:** the title "The map of land and water"; the element `map-places`, which holds the moving map and its line
  of words; "The island groups":
  the seven, each with its still map, `<n>` places and a link; "Seas and straits"; the note on the map's sources and
  licences.
- **Kit:** the engine's atlas (raster tiles and its reader); `areaView`; `store.areas`; records with `geo`.
- **The moving map** is the engine's part of order E-15: `site/kit/atlas.ts` prints its element, and
  `site/scripts/atlas.js` fills it, with the colours of `site/map-styles.json` (`04-design-system.md`, section 12).
  The still map and the lists stand first, and the page is complete with them. The script lays the moving map over the
  still one only when the tiles, the index and the points are there. Nothing is asked of another host.
- **Its files.** The index is `/map/index.json`: `{ "frame", "tiles": { "light", "dark" }, "first", "files": [{
  "file", "box", "group" }], "groups", "notes", "credits" }`. A point is `[lat, lon, id, name, group, step 1 to 3,
  rank 0 to 99, name in its own script or null, its language or null]`. The order of the map says how the points are
  cut into files. No file is above 100 KB. The files hold only records with a sure position, and none that `no_points`
  of `ingest/maps.json` names.
- **Its address** is `#<zoom>/<lat>/<lon>`. A function of the museum reads its own form, `#<group>`.
- **Lines and credit.** The picture of the land holds no border. Overlays are off at first, each with its source and
  date. The museum's sentence on borders and the full credit stand under the map and are always visible.
- **Lines on the map:** none at first. A visitor may turn boundaries on. Each has its source and its date. With Papua
  in view, the note stands there: "How this land became part of Indonesia is told on its own page, with the
  account of each side and the documents of the United Nations." It becomes a link when that page exists.
- **A point under a frame** has a name and no picture.
- **Without scripts:** the moving map is absent. The seven still maps and their lists are the page.
- **States:** `map-places` F13 to F15.
- **Title:** `The map of land and water · Tanah Air`. **Description:** "The places of the museum on a map, by island
  group." **Card:** text.

### 2.32 The pages about the museum

- **Address:** `/about/` and the addresses under it. **Family:** `about`.
- **For:** saying who speaks here, from what, and on which terms.

| Address | Title on the page | What it holds |
|---|---|---|
| `/about/` | About Tanah Air | the emblem, the idea, `<n>` records, the address for letters, the ways to help, links to all pages below |
| `/about/volunteer/` | Volunteer | what the museum lacks today, what a visitor can do, the address for letters |
| `/about/donate/` | Donate | who receives a gift, the seven ways to give, what a gift does not buy |
| `/about/method/` | How it was made | how this museum was made: AI agents built it under the direction of the founder of islam.museum; how a fact gets its source; the frames; the second reader, which is an AI model |
| `/about/sources/` | Sources and licences | the collections of data, each with its licence |
| `/about/licences/` | The licences in full | the terms of the texts, the data and the pictures |
| `/about/cite/` | How to cite | one example for a page, one for an object |
| `/about/data/` | Open data | the files of the records, their terms, the repository |
| `/about/api/` | Open API | the records as JSON, the MCP server for AI, the questions to the graph, the terms. The engine writes the words (`site/kit/api-page.ts`); each heading keeps the id of the engine, because the footer leads to `#mcp` |
| `/about/accessibility/` | Accessibility | what works, what does not yet, how to report |
| `/about/privacy/` | Privacy | no cookies, no accounts; the script that the host adds; letters; the links to the shop and the ways to give |
| `/about/last-leaf/` | The last leaf | who made the museum, its typefaces, its thanks |

- **Blocks of each:** the title; the text; the figures from data; "Pages about the museum", the list above; "By water
  and by land": Islands and Voyages.
- **The address for letters** is `indonesia@islam.museum`: for questions, comments, concerns, outreach and
  volunteering. It stands on About, Volunteer, Donate, Privacy, "How it was made" and Accessibility.
- **The volunteer page** reads what is missing from the records: the records of each island group from west to east
  (`data-claim="all:area:<slug>"`), the seas and straits that have a page, the scripts, and the places with no name
  besides their title. A part goes when its gap is closed.
- **The donate page** has the seven ways that islam.museum lists at `https://islam.museum/en/support/`, from
  `site/theme/give.ts`. It says that the money serves the whole family.
- **The method page** holds the public sentence about names of armed groups, the same as in 2.25, and no other
  sentence about it. It says that Indonesia's heritage registers are cited by link only.
- **Kit:** `sourceLine`, `licenceOf`, `repositoryUrl`, `num`.
- **Title:** `<title on the page> · Tanah Air`. **Description:** the first sentence of the page. **Card:** text.

### 2.33 The page for a wrong address

- **Address:** `/404.html`, written with `ctx.notFound`. It has no family. `head()` gets `index: false`.
- **For:** a visitor whose address leads nowhere.
- **Blocks:** the title "No harbour at this address"; the line "The address leads to no page of the museum. Every
  record is in the lists from A to Z."; the field "Find an island or a town"; the seven island groups; the voyages; a
  link to `/pile/`.
- **Without scripts:** the same. Nothing on it is filled by a script.
- **Title:** `No harbour at this address · Tanah Air`. **Card:** text.

## 3. Navigation

### The header

| Order | Word | Address |
|---|---|---|
| 1 | the emblem and Tanah Air (the name), one link | `/` |
| 2 | Islands | `/island/` |
| 3 | Voyages | `/voyage/` |
| 4 | Things | `/things/` |
| 5 | People | `/people/` |
| 6 | Aksara | `/script/` |
| 7 | Volunteer | `/about/volunteer/` |
| 8 | Shop | `https://shop.islam.museum/` |
| 9 | Donate | `/about/donate/` |
| 10 | the field "Find an island or a town" | `/search/` |

- The word of the part that a visitor is in carries `aria-current`. A record of a place marks "Islands"; an object, a
  work or a monument marks "Things"; a person, a state or a group marks "People". An event marks "Voyages".
- The Shop is no page of this museum: the link goes to the shop that all the museums of islam.museum share.
- Volunteer, Shop and Donate are the ways to help. They stand at the other end of the line of the five parts.
- **On a phone** the header is one line: the emblem, the name, the link "Find an island or a town", and "Parts of the museum". The
  last is a `<details>` block with the five words and, under a thin rule, About Tanah Air with the emblem and the ways
  to help. It works without scripts.
- The header is not fixed. It scrolls away with the page.
- A name in the header is set in the reading face.

### The footer

| Order | Word | Address |
|---|---|---|
| 1 | About Tanah Air | `/about/` |
| 2 | Sources and licences | `/about/sources/` |
| 3 | Open data | `/about/data/` |
| 4 | Open API, put in by the engine | `/about/api/` |
| 5 | MCP for AI, put in by the engine | `/about/api/#mcp` |
| 6 | Volunteer | `/about/volunteer/` |
| 7 | Shop | `https://shop.islam.museum/` |
| 8 | Donate | `/about/donate/` |

The emblem stands above them. Under them stand islam.museum and each sister that is live, as links. The last line gives the licence of the texts and
of the data. The list of sisters comes from `family()`, so a sister that is not live has no link. The other pages
about the museum are one step away, on `/about/`. The theme switch is the last thing in the footer.

### The move words

| Word | Where it appears | What it does |
|---|---|---|
| Sail on | a call at a harbour; a story leaf; the last block | leads to the next harbour or group, or to a voyage |
| Go ashore | the last block; the last line of a quiet page | leads to a place, an island or a group |

- Both are plain links. The name of where they lead stands inside the link.
- "The harbour before", "The voyage before" and "The group before" lead back. They are plain words and no third move
  word.
- "Sail on" at a harbour has the museum's one movement: the next harbour slides in from the side the route runs. No
  other link has it. With reduced motion the change is immediate.

### Where the visitor is: the mooring line

- It is the first line of a record: "Moored at:" and then the lands that hold the record, the widest first, each a
  link. For a place: group, province, regency. For a record of a voyage only: "On the voyage:" and its name.
- It says where the thing lies in the world. It does not repeat the way that the visitor came, and it does not begin
  with the home page.
- It is a `<nav>` with the label "Where this lies", with the lands as an ordered list.
- A quiet page has the same line with the plain words "Where this is:".
- A landing page, a pile and a page about the museum have no mooring line. The header word or the title says where
  they are.
- The data is `RecordView.area` and `RecordView.within`.

### Skip link, theme, language, sisters

- **Skip link:** the first element of every page: "Skip to the content". It leads to `#main`.
- **Theme switch:** in the footer of every page: a button "Theme", with "Light" and "Dark". The engine's `theme.js`
  runs it. The build writes it with `hidden`, and the script shows it. The device decides until the visitor chooses.
- **Language:** the place for a later switch is in the header, after the field, and on a phone
  inside "Parts of the museum". Nothing stands there now. The museum is in English only.
- **Sisters:** a link to a sister stands only in the footer and on the record of a shared subject.

## 4. Names and titles

### The name line

A record's names stand under its title in this order:

1. The title: the English name, or the name that the record's own people use where there is no English one.
2. The name in the script of its own island, with its reading in Latin letters beside it.
3. The name in Jawi or Pegon, where a source gives one, with its reading.
4. The name in Indonesian, where it differs from the title.
5. The names in the other languages now in use, in the order of the record.

Older names, names by others and other spellings stand in "Names", each with its language and who used it. The data is
`RecordView.forms` and `RecordView.names`. `name()` writes every form with its language and direction. No name stands
on a page in a script that no source gives for it.

For a people, line 1 is always the name that the community uses for itself.

### The faces

- The reading face, Literata, sets every name, in the text, in lists, in the header and on the chart.
- The interface face, Plus Jakarta Sans, sets the museum's own words and figures. It lacks four letters that
  transliteration needs, so it never sets a name.
- Noto Sans Arabic sets Jawi, Pegon and Arabic. Each other script has its Noto face.

### Dates

- **The source's own year stands first** where an inscription or a chronicle gives one: "Saka <n> (<n> CE)". The
  source's words are kept in the `note` of the date and reach the page as `DateRow.remark`.
- **In other counts** is a `<details>` block beside such a date. It holds the year in Saka, Hijri or Javanese and in
  the Common Era. A year that the museum computed says "(computed)". Only the Hijri year is computed; Saka and
  Javanese years come from a source.
- **A chronogram** stands in the same block with its words, its reading and the source of the reading.
- **For the Islamic era** the Hijri year stands beside the Common Era year (`hijri()`).
- **BCE and CE** are always written for a year before 1000 and wherever a page has both.
- **A regnal year** stands as the source gives it, with the ruler's name and the Common Era year beside it where a
  source gives that.
- **A quiet page** gives the Common Era date, and the source's own year where it has one. It has no block "In other
  counts".
- An uncertain date keeps its word: "about", "before", "after". A range is never cut to one year.

### Slugs

- A slug is the English name in lower-case Latin letters without marks, with a hyphen between words. A leading "The"
  is left out.
- Two records of one class with one name add what tells them apart: the regency for a place, the holder's number for
  an object.
- An island with the slug of a group adds `-island` (section 1).
- A slug never holds a word that section 5 of the method leaves to others, and never a name that the frames leave out.
- A slug does not change after the first deploy. A changed name keeps its old address as a redirect (`aliases`).

## 5. Each screen

| Screen | The chart (home) | A record page | A voyage |
|---|---|---|---|
| Phone, upright (360 to 430) | drawing above the list | one column; names wrap | harbours run down; small chart |
| Phone on its side (740 × 360, 844 × 390) | drawing fits the screen | picture fits the screen | harbours run across; the strip of the one in view under them |
| Tablet | drawing and list side by side | one column, wider margins | chart beside the list |
| Laptop | the same | text at its measure; facts beside it | chart beside the list of harbours |
| Large TV (1920 × 1080, three metres) | larger text and targets | larger text, same measure | chart beside the list |
| Projector (1280 × 720, weak contrast) | thick lines; names beside points | no fact in pale text | thick route |

On every screen the order of the blocks in the page is the same. Only their place changes. The page never scrolls
sideways. A wide table scrolls inside its own frame, which the keyboard can reach.

## 6. Figures the museum states about itself

No number is typed. Each stands in an element with `data-claim`, so the check `claims` can compare it.

| What the visitor reads | Read from |
|---|---|
| `<n>` records | all classes in the store, without `media` |
| `<n>` places | the class `place` |
| `<n>` islands with a page | `place`, kind `island` |
| `<n>` voyages | `store.chapters` |
| `<n>` harbours on a voyage | `schema/voyages.json` |
| `<n>` objects | the class `object` |
| `<n>` objects held abroad | objects whose `held_by` is a holder outside Indonesia |
| `<n>` returned | objects with a return in their provenance |
| `<n>` for each kind, letter and list | `listView` and `azView` totals |
| `<n>` for a group in a voyage | `crossingView` totals |
| `<n>` things of a holder | the group `held_by` of `connections` |
| `<n>` collections of data | `source`, kinds `dataset` and `museum-collection` |
| `<n>` of `<n>` records in the passage service | `derived/graph-plan.json` |

An object without a stated holder is not counted as held abroad. The page says how many have no stated holder. "Seven"
island groups is a word of the design, and the build checks it against `schema/areas.json`.

## 7. What waits for the material

| Open choice of the concept | Page types that it changes |
|---|---|
| The exact voyages and their harbours: fixed from the sources of the first import | 1, 3, 7, 8, 11, 12, 24 |
| How many islands get a page at the start, beyond the seven groups | 2, 10, 28, 31 |
| The reading face for Jawi and Pegon, and whether Kawi needs another face | 6, 9, 10, 15, 21 |
| The heritage registers cannot be reached from abroad; they are cited by link only | 14, 23, 32 |
| The thin slice: Aceh with open pictures, or cited pages without pictures | 7, 11, 15, 17 |

The binding list of voyages, with years and sources, is `schema/periods.json`. No page takes a date from the table in
the concept.

## 8. Choices made in this document

**Addresses and structures**

- Lists from A to Z stand under `/pile/`, because the concept calls a list a pile of strips.
- The page that asks the graph is `/passage/`.
- The landing pages of "Things" and "People" are `/things/` and `/people/`.
- An island is a place record of the kind `island`, and its page stands under `/island/`.
- An aksara is a topic record of the kind `script`, and its page stands under `/script/`.
- A group keeps the plain slug, and an island of the same name adds `-island`.
- One age along one group has the address `/voyage/<voyage>/<group>/`.
- The harbours of a voyage and what was carried stand in `schema/voyages.json`, because the engine's `stops` belong to
  routes.
- A route is a record and a voyage is an age. Neither replaces the other.

**Navigation and words**

- "Sail on" always leads along the water and "Go ashore" always leads to land. The block at the foot is called "By
  water and by land".
- The trail is the mooring line: where a thing lies, not the way that the visitor came.
- The anchor `#call-<voyage>` marks the call that a visitor came from, without a script.
- Records show no neighbours in time. The voyage takes that part.
- The field leads to the finding page. The concept says that the island opens. A name can belong to several places, so
  the visitor chooses first.
- A picture story is a pile of leaves on one page, and "Sail on" moves between its leaves.
- What is near means within 50 km, at most eight records.
- The page of credits is called "The last leaf".

**Painful and contested history**

- The quiet look holds for every subject of kind A, B or C in the frames, and for three subjects of kind F. The
  concept names four subjects only.
- Other subjects under a frame have the same order of blocks with the usual look (page type 26).
- The frames name no way out. It is the island group in which the event lies.
- How an event is remembered stands inside the account of those who remember it. The fixed order has no block of its
  own for it.
- The note on a map of Papua is the sentence of decision D9. For East Timor no text gives a note, so its maps carry the
  frame's own words.
- One needed account may say openly that no published text of it was found. With two, or without the own account on
  the page of a community itself (kind D), the page waits.
- A picture story never leads to a quiet page.

**Where the inputs differ, and which side this document follows**

- The concept puts an island's script in a leaf margin. `design.json` says that there is no margin. The concept holds:
  the margin is one strip across the top.
- The concept puts "Sources and licences" on one page. The engine links to `/about/sources/` and `/about/licences/`.
  Both exist, and the footer leads to the first.
- The frames' title for the years 1942 to 1945 uses a word that the method leaves to others. The concept's words hold:
  "Japanese rule".
- The clone of the engine holds an older text of the method, which names fewer armed organisations. The later text and
  the frames hold.
- The registry's link to a home museum uses words that the brief bars. The words of the engine's strings hold: "Read
  the full record at".
- Some kind words of the engine for events and groups are words that the method or the frames leave to others. These
  pages print "Event" and "people".

**Known gaps of the engine**

- `standsFor` also needs to work for one kind of a class (`place` of kind `island`, `topic` of kind `script`), not
  only for a whole class.
- A year in two overlapping voyages goes to the shorter one, so a record states its voyage itself (`in_period`).
- `cardOf` gives a `contested` record a picture card. This is being repaired.
- The engine computes no Saka or Javanese year. This museum prints such a year only from a source.
