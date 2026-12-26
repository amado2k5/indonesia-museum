# Tanah Air: the concept

26 December 2026. This is the first design document of indonesia.islam.museum. It fixes the idea, the parts and the
rules. The charter of the eight museums is `docs/engineering/07-eight-designs.md` in `amado2k5/museum-engine`; this
museum must stay apart from the other seven and from Egypt and Morocco as that charter says.

The harvest for Indonesia is still growing (`/Volumes/LaCie/country-museums/HARVEST-STATUS.md`). The idea and the
rules here do not depend on it. Section 11 names the choices that do.

## 1. The idea

Indonesians call their homeland *tanah air*: land and water. The country is more than seventeen thousand islands, and
for most of its past the sea did not divide them. It joined them. People, rice, bronze, cloth, spice, letters and
faiths moved by ship, and ships moved with the monsoon: one wind for half the year, the other wind for the other half.

**In this museum the sea is the floor and the islands are the rooms.** A visitor does not walk a timeline. A visitor
**sails**. Each age is a voyage: a sea route with its harbours in sailing order, and what travelled on it. From any
harbour a visitor can sail on to the next one, or go ashore.

## 2. Who comes, and what the first minute gives them

| Visitor | First minute |
|---|---|
| Someone looking for their own town, village or island | Types its name. Its island opens, with the island's own time and the harbours and places near it. |
| A child | One voyage as a picture story: a ship, four harbours, one thing carried to each. |
| A student or a teacher | A voyage page: the route, the harbours, the states along it, with sources numbered for citing. |
| A scholar | An inscription or a manuscript, with its script as text, its reading, its holder and its licence. |
| A traveller | An island: what stands there, by age, and what is near. |
| Families abroad, and communities whose past was not told | Their island and their own strand, told with its label and its own sources. |

## 3. The parts

| Part | Address | What it is |
|---|---|---|
| The chart (home) | `/` | The seven island groups from west to east, as a drawing and as a list. Under it the voyages, oldest first, and the field "Find an island or a town". |
| A voyage | `/voyage/<slug>/` | One age as a route: its harbours in sailing order, what was carried, who ruled the harbours. |
| An island group, an island | `/island/<slug>/` | A room: its own ages, its peoples and languages, its script, its places. |
| A place | `/place/<slug>/` | A harbour, a town, a village, a temple site. A harbour lists the voyages that called there. |
| An object | `/object/<slug>/` | The thing, where it was made or found, how it travelled, where it is kept: "In the collection of <holder>, <city>". |
| A person, a state, a monument, an event, a work, a group | `/<class>/<slug>/` | Record pages. |
| A script | `/script/<slug>/` | One *aksara*: its island, its letters as text, its texts. |

Header words: **Islands**, **Voyages**, **Things**, **People**, **Aksara**, and the search field. The footer has this
museum's own words: "About Tanah Air", "Sources and licences", "Open data".

## 4. Time: the voyages

These are working entries for the design. The binding list, with years and sources, is set in `schema/periods.json`
by work order; no page states a date from this table.

| Voyage | Working span | Harbours and places, among others |
|---|---|---|
| Before the sailors | to about 2000 BCE | Sangiran, Flores, the painted caves of Sulawesi |
| The first sailors | from about 2000 BCE | the spread of Austronesian languages, rice, outrigger boats |
| Bronze drums | about 500 BCE to 500 CE | drums and axes from Sumatra to Maluku, Pejeng in Bali |
| Letters from India | about 400 to 700 | Kutai, Tarumanagara: the first inscriptions |
| Srivijaya and the temple builders of Java | about 680 to 1000 | Palembang, Jambi, Borobudur, Prambanan |
| The kingdoms of East Java | about 1000 to 1500 | Kediri, Singhasari, Majapahit and its harbours |
| The harbour sultanates | about 1270 to 1700 | Pasai, Demak, Aceh, Banten, Makassar, Ternate, Tidore, Banjarmasin |
| The spice race and the Company | 1511 to 1799 | Malacca, Ambon, Banda, Batavia |
| The Netherlands Indies | 1800 to 1942 | the Java War, the Aceh War, the national awakening |
| Japanese rule and the war of independence | 1942 to 1949 | |
| The Republic | 1950 to today | |

Voyages overlap, as the routes did. Each island page tells the island's own order, because the islands entered
written history at different times: East Kalimantan about 400, Papua's coasts in outside sources much later.

## 5. The land and the water

- Seven island groups from west to east: Sumatra; Java and Madura; Kalimantan; Sulawesi; Bali and Nusa Tenggara;
  Maluku; Papua. Then islands, provinces, regencies and cities, read from the data. Papua is included. East Timor is
  told as history up to 2002 (founder's decisions).
- The seas and straits have pages too: the Strait of Malacca, the Java Sea, the Makassar Strait, the Banda Sea. They
  carried the story.
- Neighbouring lands appear where a voyage calls: Malacca, Kedah, Champa, Gujarat, the Hadramawt, Canton, the Cape.
  A subject whose home is a sister museum gets the link there. The Hadrami families are told here on their Indonesian
  side and link to Yemen.
- **Objects held abroad come home by their own voyage.** An object page shows the route of the thing itself: where it
  was made, how it left, where it is kept, with the provenance the holder states and any return.

## 6. Many scripts on one page: the leaf margin

A *lontar* book is a pile of long palm leaves with the text cut along them. Each island's pages carry that island's
script in the leaf margin, as text: Kawi for the old inscriptions, Javanese, Balinese, Sundanese, Batak, Buginese and
Makasar, Rejang, and Jawi and Pegon in Arabic letters. A name stands once in its own script, marked with its language
and direction, with its reading beside it. A page never shows the script of another island as ornament.

**Three calendars.** A date from an inscription or a chronicle can be read in the year count of its source (Saka,
Hijri or Javanese) and in the Common Era. The source's own year stands first. A chronogram is given with its words and
its reading from a cited source.

## 7. Shape, colour, type and motion

- **Shape.** The lontar strip: wide, low panels with softly rounded ends and one binding dot. Lists are piles of
  strips. A voyage is drawn as a line of harbours with the distance between them in days of sailing where a source
  gives it, and in kilometres otherwise.
- **Colour.** The dyes of batik: indigo and soga brown on unbleached cotton in the light theme; the indigo vat in the
  dark theme. Links are indigo. Turmeric yellow marks the harbour a visitor is in, and nothing else. No batik motif is
  used as wallpaper: several were reserved for courts and each belongs to a place.
- **Type.** One wide, even reading face that holds the letters of Old Javanese and Sanskrit in Latin letters (ṛ, ṅ, ś,
  ṣ, ĕ). One plain face for the interface. The measured choice is in `04-design-system.md`.
- **Motion.** One movement: "Sail on" slides the next harbour in from the side the route runs. It stops for a visitor
  who asks for reduced motion.

## 8. The signature interactions, exactly

1. **Sail on.** On a harbour reached from a voyage, two links: the next harbour and the one before. They are plain
   links with the harbour's name, so they work without scripts. A harbour that several voyages called at lists each.
2. **The voyage.** An ordered list of harbours with what was carried between them. With scripts, a small chart beside
   the list marks the harbour in view. Without scripts the list is complete.
3. **The three calendars.** A `<details>` block beside a date. The search field has three designed states, which the
   thin slice tests: results, no result, and search not loaded (a link to the list of islands and places A to Z).

## 9. The quiet page

Pages on 1965 and 1966, Aceh, Papua and East Timor are quiet pages. The strips lose their binding dot and the
turmeric mark. The labelled perspectives (official Indonesian sources, the communities' own accounts, academic work,
and UN or commission reports) stand in equal blocks in the order the frame states. Where a listed organisation took
part in an event, the page says "an armed group" or "militants" and never gives a name. The frames are in
`05-editorial-frames.md`.

## 10. What this museum never does

No "exotic paradise". No dancer or temple at sunset as a hero picture. No wayang figure in silhouette and no kris as
ornament. No picture of the dead, the wounded or the detained. No picture of human remains, ever: fossils,
preserved bodies and the dead of burial customs are told in words. No wayang figure, painting
or print that shows a prophet or a Companion: the object keeps its record and its text, and the picture is never
shown.

## 11. Choices that wait for the material

- The exact voyages and their harbours: fixed from the sources of the first import.
- How many islands get a page at the start, beyond the seven groups: decided from the gazetteer when it has landed.
- The reading face for Jawi and Pegon, and whether Kawi needs a face beyond the one on disk: decided from the texts.
- Indonesia's heritage registers cannot be reached from abroad; they are cited by link only, and never through a VPN.

## 12. The thin slice

Chosen from what has landed when the slice is built, in this order of preference: the harbour sultanate of Aceh with
its place, its state, a few objects with open pictures and one voyage; or, if open pictures are missing, records from
islam.museum's own material and single cited pages, without pictures. Also search, the map, the graph, the publisher
in plan-only mode and the Worker in the local runtime.
