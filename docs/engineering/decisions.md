# Tanah Air: decisions

The decisions of the museum of Indonesia, each with what was decided, why, and how to reverse it. The shared
engine's decisions (E1 and following) are in `docs/decisions.md` of `amado2k5/museum-engine`. Phase B adds its own
decisions below these, with the next number.

All decisions below are of 26 December 2026.

## D1 · The idea: Tanah Air

**Decided.** A pile of lontar leaves: wide, low strips with softly rounded ends. The sea ties them; a voyage is a
line of harbours. The header says Islands, Voyages, Things, People, Aksara. The move words are Sail on, Go ashore.

**Why.** Indonesians call their country tanah air, land and water. The sea ties the islands and does not part them,
so the museum is travelled by voyages between harbours. Egypt's museum is entered through a timeline and a room, and
Morocco's through its own; a third museum of the same build would be one site in another colour.

**To reverse.** The idea cannot be changed without a new concept, journeys and architecture. Change `01-concept.md`
first.

## D2 · One page for each thing

**Decided.** The classes that stand at this museum's own addresses: `period` at `/voyage/<slug>/`; `area` at
`/island/<slug>/`; `place:island` at `/island/<slug>/`; `topic:script` at `/script/<slug>/`. The class address
answers with a permanent redirect. Every other class keeps `/<class>/<slug>/`.

**Why.** Engine decision E16. Two pages for one age or one land would drift apart, and links from sister museums use
the class address.

**To reverse.** Remove the class from `standsFor` in `site/museum.ts` and from `site/design.json`; the engine then
writes the redirects the other way.

## D3 · Words and addresses that are this museum's own

**Decided.** Lists by name stand under `/pile/`, the page that ties two records is `/passage/`, and the field in the
header says "Find an island or a town". The caption that says where a thing is kept: "In the collection of <holder>,
<city>". Lists stand under `/pile/` and the page that ties two records is `/passage/`. The field says "Find an
island or a town".

**Why.** The eight museums were compared pair by pair (`09-eight-designs-compared.md` in the engine). A word that
two museums share makes them one site.

**To reverse.** Change the word in `03-information-architecture.md` and in `site/design.json`, and add a row to the
redirect table for an address that was published.

## D4 · Typefaces

**Decided.** Reading: Literata. Interface: Plus Jakarta Sans. Arabic script: Noto Sans Arabic. The reading face sets
every name.

**Why.** Literata was made for long reading on screens, and Plus Jakarta Sans was made for Jakarta. Because that
sans lacks four letters of transliteration, every name is set in Literata. Noto Sans Arabic holds every Jawi and
Pegon letter. The choice rests on measured coverage (`docs/engineering/notes/font-lab.md` in the engine), and no
sister uses these faces in these roles.

**To reverse.** Change the face in `site/design.json`, run the lab's script for it, and let `check fonts` read the
built pages.

## D5 · Colour

**Decided.** Light ground `#FCF2D6`, dark ground `#10173A`; links `#2433A0` and `#BABAFF`. After the comparison the
cotton ground was made yellower (`#FCF2D6`), away from Syria, Yemen and Pakistan. Turmeric always has an indigo
edge, because alone it is too faint on cotton.

**Why.** Each colour is measured on the surface it stands on and meets WCAG 2.2 AA; the table is in
`04-design-system.md`. The colours are those of materials of this land, named in the concept.

**To reverse.** Change the value in `site/design.json`; the contrast check and the comparison with the sisters must
pass again.

## D6 · Motion

**Decided.** The museum has one movement: the next harbour slides in from the side the route runs (300 ms). Nothing
else moves, and with reduced motion nothing moves.

**Why.** A movement here says how the museum is travelled. More movement would be decoration, and would cost
visitors on slow devices.

**To reverse.** Remove the movement from `site/design.json`; every page already works without it.

## D7 · The quiet page

**Decided.** The strips lose their binding dot and the turmeric mark. No picture as decoration; the line of a voyage
is not drawn. The accounts stand as strips of equal type, each with its sources in the next strip. What the sources
agree on comes first, then the accounts in the order of the frames.

**Why.** Painful history is not a place for the museum's ornament. The order with the agreed facts first is the
editorial method's (section 4).

**To reverse.** Not to be reversed without the founder.

## D8 · Names of armed parties

**Decided.** The Free Aceh Movement and the party and the army that became Timor-Leste's are named, because a state
signed an agreement with them or they became a state's own. The armed Papuan independence movement is described and
not named; the founder decided this on 26 December 2026. A militia of the 1940s in Java shares its name with a
listed organisation and is therefore "a Muslim militia" unless the founder allows an exception.

**Why.** islam.museum's hard block, and the naming test of the editorial method (section 6). The founder decided the
open names on 26 December 2026; `05-editorial-frames.md` records each one.

**To reverse.** A decision of the founder; then one line in `05-editorial-frames.md`.

## D9 · Plain words in titles

**Decided.** The age from 1942 to 1949 is "Japanese rule and the war of independence". The frames say "Indonesian
forces entered East Timor in December 1975". The note on the map for Papua is this sentence and nothing more: "How
this land became part of Indonesia is told on its own page, with the account of each side and the documents of the
United Nations."

**Why.** The editorial method (section 5) leaves words that carry a judgment to those who use them, also in the
title of an age or of a page.

**To reverse.** Not to be reversed; a title may change to another plain wording.

## D10 · Pictures of human remains

**Decided.** This museum shows no picture of human remains. They are told in words.

**Why.** The remains this museum must speak of are those of people whose communities are present today.

**To reverse.** Not to be reversed without the founder.

## D11 · What the review of 26 December 2026 changed

**Decided.** No picture of human remains is shown, and the concept now says the same. The note on the map for Papua
is one sentence and nothing more (D9). A voyage runs across on a phone held sideways.

**Why.** Two readers with no stake read the eight designs, and the lead ruled on each finding. The changes that
touch what two museums shared are in `09-eight-designs-compared.md` in the engine.

**To reverse.** Each point is reversed like the decision it belongs to. A change that parted two museums needs the
comparison to pass again.

## D12 · Grounds that are this museum's own

**Decided.** In the light theme the second ground is the green-grey of a dried lontar leaf, `#DEE3C0`. It was
`#ECE4D0`. The cotton ground is `#FCF2D6`; it was `#F8EFD6`, near the papyrus ground of Egypt's museum. The link of
the dark theme is an indigo tint, `#BABAFF`; it was `#AEBBFF`, near the blue of Morocco's museum.

**Why.** The check of the designs against each other (`fingerprint`) now measures grounds and second grounds of the
eight museums and of Egypt and Morocco with one measure (CIEDE2000), and no two of the same role may stand nearer
than 3.5. The values that stood nearer were moved, each inside its own material. Every colour on them still meets
AA.

**To reverse.** Change `ground2` in `site/design.json`, run the contrast check, and run the fingerprint check in the
engine against the other seven.

## D13 · The emblem, and the pages Volunteer and Donate

**Decided.** On 27 December 2026 the founder asked for an emblem of the museum's own everywhere, for the address
`indonesia@islam.museum` on the page about the museum, for a Volunteer page and a Donate page of the museum's own,
and for links to Volunteer, Shop and Donate on every page. The header shows the three links at the end of the line of the five parts, and on a
phone inside "Parts of the museum". `site/design.json` is unchanged: the five words of the header are still the five
parts of the museum.

**The drawing.** ChatGPT drew the emblem, as the founder asked. It answered in text, the lines of an SVG file, and that
text was written into the file as it came. The lead of the build, an AI agent, sent remarks back after the first
round and chose the drawing after the second. Round one had two groups of land with one
wave between them; round two has three islands above two bands of water, and it is the drawing in use. It has nothing of the emblem of islam.museum.

**Why.** A visitor must be able to recognise the museum, to write to it and to help it from any page. The gaps on the
Volunteer page are read from the records, so the page stays true while the museum is being filled. The ways to give
belong to islam.museum, and the page says that the money serves the whole family.

**To reverse.** Take `HELP`, `emblem` and `EMAIL` out of `site/theme/shell.ts`, the two pages out of `ABOUT` in
`site/theme/about.ts`, and `site/static/emblem.svg` out of the site; draw the older icons again from the commit before
this one. Both addresses then need a row in the redirect table, because they were published.

## D14 · The base lists (order N-01)

**Decided.** On 27 December 2026 the museum got its eleven voyages with their years, seven island groups, fifteen holders and
39 sources, as the order prints them. No person and no event is left out by a word of a description. The closed hosts are
`volcano.si.edu` and the hosts of the United Nations; the row of `ejournal.brin.go.id` is gone.

**Where the order could not be followed.** The order counted 10 sources of the first records; there were 19, so there are 39.
`source/geoboundaries` is `read-only` and not `odbl`, because its two files have two licences. Where a holder's address led
on, the last address is written. The National Library's site blocked the visit, and the address of the Sonobudoyo Museum in
Wikidata does not resolve (`docs/work-orders/QUESTIONS.md`).

**The pages behind the first records.** Five were opened once in Chrome and saved for reading, outside git, with a line each
in `ingest/own-manifest.jsonl`. The sixth, `source/globalise-portal`, is in the harvest (`texts/globalise-portal/`).

**To reverse.** Take the rows out of the files of `schema/` and run the import again.
