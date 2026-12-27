# Tanah Air: the journeys of its visitors

26 December 2026

This document says how each kind of visitor moves through Tanah Air, the museum at indonesia.islam.museum. It follows
from the concept (`01-concept.md`) and the editorial frames (`05-editorial-frames.md`). The addresses, blocks and
exact words that it uses are fixed in `03-information-architecture.md`. An example address shows a pattern. The import
sets the real slug.

Two words move a visitor. They mean the same on every page.

- **Sail on** follows the water: to the next harbour of a voyage, to the next island group, or from a record to the
  voyage of its age.
- **Go ashore** follows the land: to a place, an island or an island group.

They stand together at the foot of every page, in a block with the title "By water and by land".

## 1. Where visitors arrive

### The home page, `/`

The first screen gives, in this order:

1. The name "Tanah Air" and one line: "Land and water: the islands of Indonesia, and the sea that joined them."
2. The field "Find an island or a town", with the button "Find".
3. The chart: the seven island groups from west to east, as a drawing and as a list of links.

The voyages stand under the chart, oldest first.

### A record page, reached from a search engine

Most visitors arrive here. They may know nothing of the museum. The first screen gives, in this order:

1. The header: the museum's name, "Islands", "Voyages", "Things", "People", "Aksara", and the field.
2. The mooring line, "Moored at", with the lands that hold this record: `Sumatra`, then `Aceh`.
3. The name of the record as the title, with its names in other scripts under it.
4. What it is and when, in one line.
5. The opening line of the record.

A visitor learns what the thing is, where it belongs and which museum tells it, before any scrolling. On a low, wide
screen the opening line may stand just below the first screen. The title never does.

### A link that someone shared

- The preview card shows the picture of the record when it has an open one. It shows the museum's own text card in
  every other case.
- A record under a frame, or with a caution flag, always has the text card.
- The link opens the same page that everyone sees. It holds no name of the sender and no tracking mark.
- A link may end in the name of a voyage: `/place/<a harbour>/#call-<a voyage>`. The page then opens at that call, and
  the call carries the turmeric mark. This works without scripts.
- A link to a former address leads to the new one by a permanent redirect.

## 2. Eight journeys

### 2.1 A child of about ten

**Who.** A child who reads short sentences and wants a picture and a ship.

**Arrives** at the home page, `/`, often on a tablet that a grown-up opened.

1. On `/`, the child goes past the chart to "Voyages" and takes the strip "Picture stories".
2. `/pile/story/` opens. Each strip has a picture and one line. The child takes one voyage.
3. `/story/<a voyage in pictures>/` opens on its first leaf: the ship, and one short text.
4. The child follows "Sail on to <harbour>" at the foot of the leaf. The next leaf shows a harbour and one thing that
   was carried to it.
5. The child does this until the last of the four harbours.
6. On the last leaf the child takes "Go ashore: <island>" and lands on `/island/<an island>/`.
7. There the child looks at the first strip, the island's own script, and at the things made there.

**Leaves with** one route, four harbours, and one thing for each harbour.

**What could stop them, and what prevents it.**

- Long text: a leaf holds at most 120 words.
- A painful page behind a picture: a picture story does not link to a quiet page.
- Getting lost: every leaf has the same two controls in the same place.

### 2.2 A school student with homework

**Who.** A student who must write one page about a kingdom or a trade and must name sources.

**Arrives** at a record page from a search engine, for example `/state/<the sultanate of Aceh>/`.

1. The student reads the title, the line with the years and the opening line.
2. In the block "Voyages it sailed in", the student takes "Sail on: The harbour sultanates".
3. `/voyage/<the harbour sultanates>/` opens. The student reads the harbours in sailing order and what was carried
   between them.
4. In "Who ruled the harbours" the student compares two states and opens one at `/state/<slug>/`.
5. The student presses the small number after a sentence. It leads to that source in "Sources" on the same page.
6. The student copies the line under "How to cite this page".
7. The student opens "How to cite" at `/about/cite/` to see a full example.

**Leaves with** facts, their sources by number, and a line to cite.

**What could stop them, and what prevents it.**

- Two dates that differ: the source's own year stands first and the Common Era beside it. "In other counts" explains
  the rest.
- No idea where a sentence comes from: every statement has a number that leads to its source.
- A question on which scholars differ: the page shows a card with both readings and marks neither as right.

### 2.3 A teacher with a class and a projector

**Who.** A teacher with thirty minutes, a weak projector and pupils of mixed ages.

**Arrives** at a voyage page, from a link that another teacher shared.

1. On `/voyage/<slug>/` the teacher shows the chart and the list of harbours beside it.
2. The teacher follows the first harbour in the list. `/place/<slug>/#call-<voyage>` opens at the call of this voyage.
3. The class guesses what came aboard. The teacher follows "Sail on to <next harbour>".
4. The next harbour slides in from the side the route runs. The teacher repeats this along the route.
5. At one harbour the teacher takes a thing from "Things from here" and opens `/object/<slug>/`.
6. The class reads "The thing's own voyage": where it was made, how it left, where it is kept.
7. The teacher takes "The harbours of this voyage" to return to the list and gives the class its address.

**Leaves with** one lesson that follows one route, and an address that each pupil can open.

**What could stop them, and what prevents it.**

- Weak contrast: all text meets the contrast rule in both themes, and the light theme is one press away.
- A failing network: each page is complete when it arrives. Nothing on it waits for a service.
- A painful page in front of children: a link to a quiet page stands on a strip without a picture. Its title says
  plainly what the page is about.

### 2.4 A scholar

**Who.** A reader of inscriptions or manuscripts who wants the text, the reading and the holder.

**Arrives** at `/object/<an inscription>/` from a search engine, or types a museum number into the field.

1. The scholar types the number into "Find an island or a town" and presses "Find". `/search/` lists the record.
2. On `/object/<slug>/` the scholar reads the text in its own script, set as text, with its reading beside it.
3. The scholar opens "In other counts" beside the date and sees the source's year, the Common Era year and the
   chronogram with its words, where a source gives one.
4. The scholar follows the script's name in the first strip to `/script/<slug>/`.
5. There the scholar takes "Texts in this script" and opens the full list.
6. The scholar follows the holder to `/holder/<slug>/` and takes "What it holds from the islands".
7. The scholar opens "Open data" in the footer and downloads the records.

**Leaves with** a text that can be copied, its reading, its holder, its licence and the data.

**What could stop them, and what prevents it.**

- A script shown as a picture: every script that Unicode holds is text, with its language marked.
- A museum's guess that looks like a fact: a computed value says "(computed)", and a doubt of the source stands in
  words.
- A missing record: a thing with too little for a page still has its row in the lists and in the data.

### 2.5 A traveller who is going there, or is there now

**Who.** Someone with a phone, a weak signal and one day.

**Arrives** at `/monument/<a temple site>/` or at `/island/<an island>/` from a search engine.

1. On the monument page the traveller reads what stands there and from when.
2. In "Near here" the traveller sees other places with their distance in kilometres.
3. The traveller takes "Go ashore: <island>" at the foot.
4. `/island/<slug>/` opens. "What stands here, voyage by voyage" lists the sites by age.
5. The traveller takes "See it on the map" and lands on `/map/`, at the same island group.
6. The traveller opens a point and follows its name to `/place/<slug>/`.
7. In "The voyages that called here" the traveller sees why the town stands where it does.

**Leaves with** a short list of places near each other, and the age of each.

**What could stop them, and what prevents it.**

- A map that does not load: the island page lists every place without it.
- A position that is wrong: a rough or doubtful position says so in words, and a doubtful one stands in no list of
  what is near.
- A hope for opening hours: the museum does not give them. The page links to the site's own address where a source
  gives one.

### 2.6 A person whose family left the country

**Who.** A child or grandchild of people who left. They may know a family story and one old name.

**Arrives** at the home page, `/`, or at `/group/<a community>/` from a link in a family chat.

1. The visitor types the old name into "Find an island or a town".
2. `/search/` finds the place by its older name. The row shows the present name and the island.
3. On `/place/<slug>/` the visitor opens "Names" and finds the old name, with who used it.
4. The visitor takes "Peoples of this place" and opens `/group/<their community>/`.
5. The community's own account stands first among the accounts, under its label, with its sources under it.
6. The visitor follows the holder of an object to `/holder/<slug>/`, perhaps in the country where they live now.
7. The visitor takes "What it holds from the islands" and finds things that they can go and see.

**Leaves with** the place under both its names, the account of their own community, and an address of things near
them.

**What could stop them, and what prevents it.**

- An old spelling: older names and older Indonesian spellings find the same record.
- A past that is told only by others: the label says who tells, and the community's own sources tell their part.
- A painful page that opens without warning: the strip that leads there says its subject in plain words.

### 2.7 A member of a community who looks for their own people's strand

**Who.** A member of one of the peoples or faiths of the islands. The example is a follower of the indigenous beliefs.

**Arrives** at the home page, or at `/people/` from the header word "People".

1. The visitor takes "People" in the header.
2. On `/people/` the visitor goes to "Peoples and communities", which lists them by island group.
3. The visitor opens `/group/<the followers of the indigenous beliefs>/`.
4. The title is the name that the community uses for itself. Other names stand beside it on first mention.
5. The page gives what the sources agree on. Then it says "The order of these accounts is fixed and says nothing about
   their weight."
6. The visitor reads `The followers of the indigenous beliefs' own account`, then `Academic consensus`.
7. The visitor takes "Aksara", or the script in the first strip, and sees the letters of their island as text.
8. The visitor takes "Go ashore: <island>" and finds the community among the peoples of that island.

**Leaves with** their own account in the museum under their own name, and its sources.

**What could stop them, and what prevents it.**

- A name given by others: such a name never stands as the title.
- A word that ranks peoples: the museum's own voice does not use one.
- An account with no source yet: the page is not published until its accounts have sources. The community still has
  its row in the list.

### 2.8 A person who looks for their own city, town or village

**Who.** Someone who types one name and wants to see it.

**Arrives** at the home page, `/`.

1. The visitor types the name into "Find an island or a town" and presses "Find".
2. `/search/` lists the names that match. Each row says which unit holds the place, so two villages of one name stay
   apart.
3. The visitor opens `/place/<a village>/`.
4. The mooring line shows the island group, the province and the regency. Each one is a link.
5. The visitor reads "Near here" to find the nearest harbour, site or town.
6. The visitor takes "This land, voyage by voyage". It says what the museum holds for this island group in each age.
7. The visitor takes "Go ashore: <island>" and reads the island's own time.

**Leaves with** their place in the museum, and what is near it.

**What could stop them, and what prevents it.**

- A village about which the museum knows only the name: the page says so, and gives what is near and what the island
  holds.
- A spelling that differs: similar names stand under the results.
- No result: the page offers the lists from A to Z. They hold every place.

## 3. The same journey under hard conditions

The journey is the one of section 2.3: from a voyage to a harbour, on to the next harbour, and ashore.

### With no scripts

- **Stays:** the voyage with every harbour and everything carried; "Sail on" and "Go ashore", which are plain links;
  the turmeric mark on the call that the address names; "In other counts", which is a `<details>` block; every list,
  picture, source and number.
- **Absent:** the mark on the small chart that follows the list; the sliding movement; the theme switch, so the page
  follows the theme of the device; the answers on `/search/`, on `/passage/` and on the moving map. Each of those
  pages has plain lists in their place.

### On a slow phone connection with late pictures

- **Stays:** all text at once. Each picture has its space kept, so nothing moves when it comes.
- The first picture of a page is asked for early. The others wait until the visitor comes near them.
- **Absent:** nothing. Until a picture comes, its caption, its credit and its alt text are there.

### On a low, wide phone screen (740 × 360 and 844 × 390)

- **Stays:** the title in the first screen. The header takes one line and scrolls away with the page. No bar is fixed
  to the top or the foot.
- The line of harbours runs across the page, as the route runs. The strip of the harbour in view stands under it. The
  list of all harbours follows, complete.
- The five header words stand behind "Parts of the museum", a `<details>` block. The field stands on the finding page
  and on the home page.
- **Absent:** the field in the header. A link "Find an island or a town" takes its place.

### On a classroom projector

- **Stays:** both themes, and full contrast for text. No fact is told by colour alone: the harbour that a visitor is
  in has the turmeric mark and the words "You are here".
- Lines and points of the chart are thick enough to see from the last row. Each harbour's name stands beside its
  point.
- **Absent:** nothing. The museum has no separate mode for a class. The same page serves it.

### On a large TV from three metres, with a remote control

- **Stays:** every control. The arrow and select keys of a remote move through links in the order of the page.
- The text is larger, the column keeps its measure, and the chart stands beside the list.
- The focus ring is thick and never covered.
- **Absent:** anything that needs a pointer to hover. The museum has no such control on any screen.

### With a screen reader

- **Stays:** one title, then headings in order. The skip link leads to the title. The voyage is an ordered list, and
  the reader says how many harbours it has.
- "Sail on to <harbour>" says the name of the harbour in the link itself.
- A name in another script changes the voice, because its language is marked. Its reading in Latin letters follows.
- An answer that a script fills is announced once, politely, in words.
- **Absent:** the drawing of the chart and the binding dot. They are hidden from the reader, because the list says the
  same.

### With the keyboard only

- **Stays:** everything. Tab moves in the order of the page, Enter follows a link, and Enter or Space opens a
  `<details>` block.
- The moving map takes one stop of the Tab key. The list of island groups under it does all that the map does.
- **Absent:** no control. There is no key that a visitor must know.

### With reduced motion

- **Stays:** the same links and the same order.
- **Absent:** the slide of "Sail on". The next harbour is there at once. The chart changes its mark without movement,
  and the map jumps and does not glide.

## 4. A journey through painful history

The example is the page on Banda in 1621, the example page of the frames for a painful event.

### How a visitor reaches it

1. The visitor is on `/voyage/<the spice race and the Company>/` and takes the harbour Banda.
2. On `/place/<Banda>/`, in "What happened here", one strip has no picture and no binding dot. It says "Banda, 1621"
   and, in the frame's words, what the page tells: people "killed, deported, enslaved, forced to plant".
3. The visitor chooses it. "Sail on" never leads to a quiet page. Nobody arrives there by going to the next harbour.

A visitor may also come from a search engine or a shared link. The preview is then the museum's text card, and the
first screen is the same.

### What they see, in this order

1. The header, the line "Where this is" with its lands, and a link to "How to cite". Then the title: "Banda, 1621".
2. **What the sources agree on.** Dated facts and counts. Each count says who counted, and gives the range where
   counts differ. The sources stand directly under this part.
3. **The sentence** "The order of these accounts is fixed and says nothing about their weight."
4. **The accounts,** in equal blocks, in the order of the frame: `Academic consensus`;
   `Official position of the Netherlands`, with its date; the account of the community concerned, under its own label.
   The sources of each account stand directly under it.
5. **Where one fact is read in two ways:** the cards, when the subject has any. No reading is marked as right.
6. **The words that people use:** the words that the frame leaves to those who use them. Each word has the name of who
   uses it. The museum does not take one as its own.
7. **The way out.**

The page has no binding dot, no turmeric mark and no slide. It has no picture of the dead, the wounded or the
detained. It may show a map, a document, a building or a memorial, and only inside the part it belongs to. It never
opens with a picture.

Where a page tells of an armed group that the museum does not name, the first part ends with this public sentence:
"This museum names an armed group of the modern period only if it became a government, an army or a legal party, or
signed a published agreement with a state, and no official list of terrorist organisations holds it. For every other
group it tells what was done, where, when and to whom."

### How they leave it

The last line is one plain link: "Go ashore: Maluku". It leads to `/island/<Maluku>/`, a calmer page about the same
land. No other link competes with it. The header and the footer stay as they are everywhere.

### What stands behind it

- The page exists only after a second reader has read it.
- No strip leads to it before that. The place page tells the event in no other words until then.
- The founder decided the sentences of the frames, section 4, on 26 December 2026. The pages on the bombings of the
  2000s and on the other subjects of that section use them word for word, and wait for nothing but their second
  reader.

## 5. Journeys between museums

### Out: from the islands to the home of a subject

The Hadrami families are told here on their Indonesian side. Their home is the museum of Yemen.

1. A visitor is on `/group/<the Hadrami families>/` in Tanah Air.
2. The page tells what they did in the islands, with this museum's own links to places and people.
3. A strip under the opening line says "Kept by the museum of Yemen".
4. In it stands the link "Read the full record at the museum of Yemen". It leads to
   `https://yemen.islam.museum/<class>/<slug>/`, with the same class word and slug.
5. While that museum is not live, the strip gives its name without a link. The short record here stands by itself.

### In: from a sister to the islands

The spice trade of the islands has its home here. Yemen, Egypt and Turkey hold short records of it.

1. A visitor reads the short record in one of those museums and follows its link here.
2. `https://indonesia.islam.museum/<class>/<slug>/` opens the full record in Tanah Air.
3. The first screen names this museum, the subject and its lands. Nothing assumes that the visitor came from the home
   page.
4. The visitor takes "Sail on: The spice race and the Company", or "Go ashore: Maluku".
5. If the sister links to a class address for which this museum has an address of its own, a permanent redirect leads
   there. The link never breaks.

Links to sisters stand in two places only: in the footer, and on the record of a shared subject. A sister that is not
live gets no link in either.

## 6. What the museum never asks of a visitor

- **No account.** There is nothing to sign in to.
- **No cookie banner.** The museum sets no cookie. The browser keeps the choice of the theme on the device alone.
- **No tracking.** What a visitor types into the field is looked up in the browser. The passage page sends the two
  chosen records to the museum's own service and nothing about the visitor.
- **No AI at run time.** No text is made while a visitor waits. Each text was written before, names its writer and its
  day, and stands in the open repository.
- **No dead end.** Every page ends with "By water and by land": "Sail on" to a voyage, "Go ashore" to a land, and the
  list in which the record lies. A quiet page ends with its one line "Go ashore". The page for a wrong address ends
  with the seven island groups and the voyages.
