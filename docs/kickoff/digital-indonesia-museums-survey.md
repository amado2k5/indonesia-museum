# Digital museums, archives and heritage projects of Indonesia: a survey for indonesia.islam.museum

Checked 26 December 2026. Written for the architect, Claude Fable 5.2. It follows the shape of Syria's survey (`/Volumes/LaCie/syria-museum-raw/docs/kickoff/digital-syria-museums-survey.md`). Scope follows `docs/kickoff/founder-decisions.md`: today's Indonesia in every era, Papua included, East Timor as history up to 2002, painful history as labelled perspectives.

**Method.**
- For every host I fetched `robots.txt` **first**, parsed it for ClaudeBot (and the other Anthropic agent names), for `*` and for our own agent, and fetched the page **only if all three were allowed**. A `robots.txt` that answered 403, 429 or 5xx was treated as a refusal, and no page was requested. A host whose `robots.txt` could not be reached (no DNS, refused, timed out) was not asked for a page either. The probe script and its raw output are in the session scratchpad, not on the drive.
- 106 hosts were probed; **73 pages** were read (one to three per host). Nothing else was downloaded: no images, no PDFs, no datasets. I did not log in, register, fill in a form or pass any bot check. The user agent was `islam.museum research (https://islam.museum)`.
- I called two public APIs: English and Indonesian Wikipedia (page sizes and infobox fields), and nothing else. Europeana's API answered **502** today, so there are no Europeana counts in this survey (§11).
- Where a site barred us or could not be reached, I used web-search results instead and marked the fact *second-hand*. I did not open any page of a barred site through any other tool.
- **What went wrong, recorded so it is not repeated.**
  1. Six page requests followed a redirect to another host whose `robots.txt` I had not read first (museumtsunami.id → an unrelated commercial site; wereldmuseum.nl → welkom.wereldmuseum.nl, twice; globalise.huygens.knaw.nl → a KNAW maintenance host; blogs.bl.uk → blogs-archive.bl.uk; chegareport.net → www.chegareport.net). I read those five `robots.txt` files afterwards: all of them allow ClaudeBot and every agent, so no rule was broken, but a harvester should check the destination host before following a redirect.
  2. Two requests in my list were stray (the weather agency BMKG's home page, and a guessed NGO domain that did not resolve). Nothing from them is used.
  3. Two light page reads went to archive.org (its home page and one blog post). Neither is a download, but archive.org is busy with other countries' queues (brief): Indonesia's lontar harvest must queue behind them.

**Status labels:**
- *live*: I read it today.
- *bot-refused*: `robots.txt` answered 403/429/5xx, or the page answered with a challenge (Cloudflare "Attention Required", an empty 202). Probably up; details are second-hand until someone checks in a browser.
- *ClaudeBot barred*: `robots.txt` disallows ClaudeBot by name, or disallows every agent (or every agent but named search engines). Under the brief these are **link-only**: never harvested under any name.
- *geo-blocked*: the server's firewall answers "403 Forbidden (Country Block)" to requests from outside Indonesia. **Never route around it** (no VPN or proxy); it is a deliberate block.
- *did not answer*: no DNS, refused connection, timeout or server error today.
- *lost*: the domain now serves something unrelated (spam, a hosting page, another company).
- *second-hand*: taken from a search result, a press report or another site, not from the source itself.
- *general knowledge*: a fact I did not read today. Check it before citing.
- *unverified*: a claim I could not confirm.

**Quotations** are kept short and limited to licence, copyright and policy notices. Indonesian and Dutch notices are given in translation unless the original words matter.

**Hard-block screening.**
- I screened all 73 fetched pages with the word-bounded `BLOCKED` pattern of `scripts/must_not_miss.py`, extended with the Indonesian spellings and names of the listed groups that were active in Indonesia (and an Arabic list). One site's pages name a blocked organisation in their body text: the **National Security Archive** (both pages read; the name sits in its navigation list of projects). This document names none of them and links no page whose title or address names one.
- **Left out:** no project I met is by, from or sympathetic to a blocked organisation (count 0). I did not survey political-advocacy or movement sites for Papua, Aceh, East Timor or 1965 (they are not UN, academic, official or heritage work); where such voices are needed, they reach the museum through academic and UN sources, labelled.
- Web-search result titles were not machine-screened; a harvester working from any list in this document must screen every title it takes.

## Key findings

1. **The state's heritage platforms are closed to the outside world today.**
   - The Ministry of Culture (Kementerian Kebudayaan, split from the education ministry in 2024) has moved its systems from `kemdikbud.go.id`, **which no longer resolves at all**, to `kemenbud.go.id`.
   - On the new domain, the Indonesian Heritage Agency's portal (`museumcagarbudaya.kemenbud.go.id`, reached from `iha.kemenbud.go.id`), the national Cagar Budaya register, the museum registry, the national history encyclopedia (ESI), the culture database (Dapobud) and the repository all answer **"403 Forbidden (Country Block)"**: geo-blocked.
   - Every old link in the Wikipedia, academic and press literature to `cagarbudaya.kemdikbud.go.id`, `warisanbudaya.kemdikbud.go.id`, `kebudayaan.kemdikbud.go.id/<unit>` or `esi.kemdikbud.go.id` is dead. The build's link checker must expect thousands of them.
   - `kebudayaan.go.id` disallows every agent in its `robots.txt`.
   - So the register of Indonesia's protected heritage, the backbone the museum would normally lean on, **cannot be read from here**. Fable must build the site layer from UNESCO (link), Wikipedia/Wikidata (entity facts), academic sources and the Dutch archives, and the founder may ask the ministry for an export (§8).
2. **The national archive and library bar us or wall us.**
   - **ANRI** (anri.go.id), its archive system SIKN and its VOC portal **Sejarah Nusantara** all disallow ClaudeBot by name (Cloudflare's managed list, with `Content-Signal: search=yes,ai-train=no,use=reference`). Link-only.
   - **Perpustakaan Nasional** answered 403 to `robots.txt`; its manuscript portal **Khastara** has no `robots.txt` but showed a Cloudflare challenge. Khastara is reported to give access to 7,987 digitised manuscripts of 13,318 acquired (*second-hand*, a 2025 study citing Perpusnas).
   - **BPS** (Statistics Indonesia) answered 403 to `robots.txt` on bps.go.id, but its **WebAPI** (webapi.bps.go.id) is readable: JSON, 549 domains (1 headquarters, 34 province and 514 regency domains, as the page says), **registration and an API key required**, and "© 2026. All rights reserved." Registering is an account creation: the founder's step.
3. **The Netherlands holds the deepest open record, and some of it is CC0.**
   - **Nationaal Archief:** "more than 400,000 photos are available under a CC0 public domain dedication. That applies to the scans and to the metadata" (open-data page, translated). Its photo collection holds the Indies and the Revolution years (*general knowledge*; filter by subject).
   - **Rijksmuseum:** its data policy (expanded 2024) puts most collection data under Public Domain or CC0, CC BY 4.0 where copyright applies. **But its image host `iiif.micr.io` disallows ClaudeBot by name.** Metadata is harvestable; images are describe-only (as the brief says).
   - **Wereldmuseum** (the former Tropenmuseum, Volkenkunde and Wereldmuseum Rotterdam): its collection site `collectie.wereldculturen.nl` added ClaudeBot to a blocked list "since 22 December 2026" (its `robots.txt` comment). Link-only. But the **Tropenmuseum's photographs on Wikimedia Commons**, released file by file under CC BY-SA 3.0, are reachable through Commons.
   - **Leiden University Libraries** (which hold the KITLV collections) list many Indonesian collections in Digital Collections, item by item with their own rights statement; KITLV/Leiden also donated 2,400+ (2015) and 3,000+ (2016) public-domain images to Commons (*second-hand*).
   - **Delpher** (the Dutch newspaper and book archive, with the Indies press) disallows every agent except named search engines. Link-only.
4. **Provenance and restitution have a home: the Colonial Collections Datahub.**
   - `app.colonialcollections.nl`, run by the consortium of Museum Bronbeek, NIOD, the Cultural Heritage Agency (RCE), the Rijksmuseum and the Wereldmuseum, brings together objects "from colonial contexts" in Dutch collections, including Indonesia's, and lets communities and researchers "add perspectives on the included data" (home page). Its `robots.txt` is absent; it is readable.
   - The 2023 Dutch decision returned **472 objects to Indonesia**: the Lombok treasure (335 objects, taken in the 1894 Lombok expedition), four Singhasari statues, the keris of Klungkung and 132 Pita Maha works of Balinese modern art (*second-hand*: Dutch government release, Antara). The Wereldmuseum's provenance report no. 6 records further returns in 2024: two Singa palace statues from Lombok and 66 objects from South Bali (*second-hand*).
   - The Rijksmuseum's own page states that "even gifts or purchases can be classified as at least partially involuntary" in unequal power relations. That is the frame the brief asks for: never call a looted object a gift.
5. **Manuscripts are the Islamic heart of the record, and they are scattered.**
   - **DREAMSEA** (Hamburg's CSMC with PPIM UIN Jakarta, *general knowledge*) has digitised 2,170 manuscripts, 129,478 pages from 56 collections (undated CSMC page), and later "164 collections comprising 8,790 manuscripts" (April 2025), most of them Indonesian pesantren, surau and family collections (*second-hand*). **dreamsea.co disallows ClaudeBot by name.** Link-only.
   - The **Endangered Archives Programme** has funded 13 (2014) or 18 (later) Indonesian projects: Acehnese manuscripts (EAP229, EAP329), Minangkabau surau collections (EAP144), Sufi brotherhood libraries of West Sumatra (EAP205), the Buton sultanate (EAP212), Bima (EAP988), and others (*second-hand*). Its site allows us but answered with an empty 202 today.
   - The **British Library** digitised 75 Javanese manuscripts from the Yogyakarta palace, taken in the British attack of 1812, as over 30,000 images (2019), and 120 more Javanese paper manuscripts in 2023 (*second-hand*). The Yogyakarta copies are also on Wikimedia Commons through the WiLMA project (*second-hand*).
   - The **Malay Concordance Project** (ANU) offers 165 classical Malay texts, 5.8 million words; "Feel free to use the resources of this project" (home page), no formal licence.
   - **Bali's lontar** were photographed with the Internet Archive from 2011: "As of today 477 lontars have been scanned and uploaded" (archive.org blog, 14 April 2011); later reports speak of 3,000 lontar (*second-hand*).
   - The **Bayt Al-Qur'an & Museum Istiqlal** (run by the Ministry of Religious Affairs' Lajnah Pentashihan Mushaf Al-Qur'an) keeps old Indonesian mushafs; its site is a chatbot shell. Qur'an text from any of these sources is never typed or reproduced (museum rule).
6. **East Timor's and Aceh's memory sites have lost domains.**
   - `cavr-timorleste.org`, the address printed in the *Chega!* executive summary, now shows an unrelated hosting company's guest page. **Lost.**
   - `amrtimor.org` (the former address of the Timorese Resistance Archive and Museum) now carries spam posts about shower and roof repairs. **Lost.**
   - `cnc.tl` (Centro Nacional Chega!) does not resolve.
   - `museumtsunami.id`, the address in Wikipedia mirrors for the Aceh Tsunami Museum, now redirects to an unrelated company's 404 page. **Lost.** The museum's real address is `museumtsunami.acehprov.go.id` (Indonesian Wikipedia infobox, rev. 30186548), a JavaScript shell.
   - The *Chega!* report and the Indonesia–Timor-Leste Commission of Truth and Friendship report are kept alive by **chegareport.net** (Asia Justice and Rights, "All rights reserved") and **McMaster University's Truth Commissions** site, which hosts the PDFs.
7. **The bot walls on the Indonesian side are tight.** ClaudeBot is barred by name at ANRI, SIKN, Sejarah Nusantara, Indonesiana (also Claude-User and Claude-SearchBot), the Kraton Yogyakarta, Komnas HAM, IVAA (the Indonesian Visual Art Archive) and DREAMSEA. Every agent is barred at kebudayaan.go.id and Manassa (the manuscript society). Perpusnas, BPS and the BPK legal database refuse `robots.txt` with 403. Most of these use Cloudflare's managed AI list, so the bar is a site-wide default, not a judgement on us; the founder could ask for an exception (§8).
8. **Indonesia's copyright law makes laws and official speeches free.** Law No. 28 of 2014 on Copyright, Article 42 (Indonesian Wikisource, read today): "There is no copyright in works consisting of: the results of open meetings of state institutions; laws and regulations; state speeches or speeches of government officials; court decisions or judges' rulings; and holy books or religious symbols" (translated). Terms in §6.
9. **The best storytelling is in the memorials and the Dutch provenance work, not in the catalogues.** The Aceh Tsunami Museum (a building that is also an escape hill), the Museum of the Asian-African Conference (in the Gedung Merdeka, with a virtual tour), the Monas dioramas (the state's own story of the nation, itself a historical object) and the Colonial Collections Datahub (objects with their journeys and their communities' voices) are the patterns to learn from. Most Indonesian museum sites are WordPress or JavaScript shells with news and opening hours, few object records and no open licence.
10. **No one tells Indonesia's whole story.** Every project covers one archive, one island, one collection or one wound. No digital museum links Sangiran and the Sulawesi cave paintings to Srivijaya and Majapahit, to Samudera Pasai, the Wali Songo and the sultanates, to the VOC, the Revolution, 1965, Reformasi and the tsunami, with every people and faith in the main story. English Wikipedia has no article under "Indonesian Heritage Agency", "Bayt Al-Qur'an & Museum Istiqlal", "Museum of the Asian-African Conference", "DREAMSEA", "Atlas of Mutual Heritage" or "Lombok treasure" (API, today).

## 1. The projects at a glance

| Row | Project | URL | Owner | Periods | Languages | Licence | Robots for ClaudeBot | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | Indonesian Heritage Agency (IHA, Museum dan Cagar Budaya) | museumcagarbudaya.kemenbud.go.id (via iha.kemenbud.go.id) | Ministry of Culture (BLU) | All | ID/EN | not read | iha: allows all | **geo-blocked** |
| 2 | Museum Nasional Indonesia | museumnasional.or.id | IHA | Prehistory to today | ID | none shown | allowed | live |
| 3 | Ministry of Culture portal | kemenbud.go.id; kebudayaan.go.id | Kementerian Kebudayaan | — | ID | — | kemenbud allows; **kebudayaan.go.id bars all agents** | JS shell / link-only |
| 4 | National Cagar Budaya register | cagarbudaya.kemenbud.go.id (old cagarbudaya.kemdikbud.go.id dead) | Ministry of Culture | All | ID | — | robots answers 302 | **geo-blocked**; old domain does not resolve |
| 5 | Museum registry; Dapobud; WBTb (intangible heritage register) | museum.kemenbud.go.id; dapobud.kemenbud.go.id; old warisanbudaya.kemdikbud.go.id | Ministry of Culture | — | ID | — | — | **geo-blocked**; WBTb's old domain dead, no new one found |
| 6 | Ensiklopedia Sejarah Indonesia (ESI) | esi.kemenbud.go.id | Ministry of Culture | All | ID | — | — | **geo-blocked** |
| 7 | Indonesiana (culture platform) | indonesiana.id | Ministry of Culture | Living culture | ID | — | **ClaudeBot barred** (and Claude-User, Claude-SearchBot) | link-only |
| 8 | Perpustakaan Nasional (Perpusnas) | perpusnas.go.id | National Library | All | ID | — | robots 403 | bot-refused |
| 9 | Khastara (Perpusnas manuscripts and rare books) | khastara.perpusnas.go.id | National Library | Manuscripts to 20th c. | ID | not read | no robots.txt | bot-refused (Cloudflare) |
| 10 | Indonesia OneSearch | onesearch.id | Perpusnas | — | ID | — | — | did not answer |
| 11 | ANRI (Arsip Nasional) and SIKN | anri.go.id; sikn.anri.go.id | National Archives | VOC to today | ID/EN | — | **ClaudeBot barred**; `ai-train=no` | link-only |
| 12 | Sejarah Nusantara (ANRI's VOC archives) | sejarah-nusantara.anri.go.id | ANRI with the Corts Foundation | 1602–1811 | EN/ID/NL | — | **ClaudeBot barred**; crawl-delay 10 | link-only |
| 13 | BPS (Statistics Indonesia) and its WebAPI | bps.go.id; webapi.bps.go.id | BPS | Modern | ID/EN | "© 2026. All rights reserved"; terms of use | bps.go.id robots 403; webapi allowed | API live (key needed) |
| 14 | Satu Data Indonesia | data.go.id | Bappenas | Modern | ID | "Copyright © 2026"; per dataset (unread) | allowed | live |
| 15 | Laws: JDIH BPK; Indonesian Wikisource | peraturan.bpk.go.id; id.wikisource.org | BPK; Wikimedia | Modern | ID | laws: no copyright (Art. 42) | BPK robots 403; Wikisource allowed (crawl-delay 5) | Wikisource live |
| 16 | Borobudur conservation office (now an IHA World Heritage unit) | old kebudayaan.kemdikbud.go.id/bkborobudur (dead) | Ministry of Culture | 8th–9th c.; restorations | ID | — | — | old domain dead; new unit page geo-blocked (probably) |
| 17 | Prambanan | via IHA / heritage office (not found) | Ministry of Culture; park operator | 9th c. | ID | — | — | not reached |
| 18 | Sangiran Early Man Museum | IHA; Google Arts & Culture partner page | IHA | Pleistocene | ID/EN | platform terms | GAC allowed | GAC page live |
| 19 | Aceh Tsunami Museum | museumtsunami.acehprov.go.id (museumtsunami.id **lost**) | Aceh Province | 2004 tsunami | ID | none shown | allowed | live (JS shell) |
| 20 | Aceh Tsunami Archive | aceh.mapping.jp | Japanese university project | 2004 tsunami | JA/EN/ID | "Copyright© 2013 … All Rights Reserved" | allowed | live |
| 21 | KKR Aceh (Aceh Truth and Reconciliation Commission) | kkr.acehprov.go.id | Aceh Province | 1976–2005 | ID | none shown | allowed | live (JS shell) |
| 22 | Bayt Al-Qur'an & Museum Istiqlal (BQMI); LPMQ | lajnah.kemenag.go.id | Ministry of Religious Affairs | Mushafs; Islamic art | ID | not shown | allowed (crawl-delay 1) | live (chatbot shell) |
| 23 | Museum of the Asian-African Conference | asianafricanmuseum.org | Ministry of Foreign Affairs | 1955 and after | ID/EN | "Copyright © 2021 … All Rights Reserved" | allowed | live, not updated since 2021 |
| 24 | Monas and its National History Museum | monumennasional.jakarta.go.id (did not resolve) | Jakarta Province | Prehistory to New Order (dioramas) | ID | — | — | did not answer |
| 25 | Monumen Pancasila Sakti (Lubang Buaya) | no own site checked | TNI History Centre (Pusat Sejarah TNI) | 1965 | ID | — | — | described from academic sources |
| 26 | Komnas HAM (National Human Rights Commission) | komnasham.go.id | State commission | 1965–66 and later | ID | — | **ClaudeBot barred**; `ai-train=no` | link-only |
| 27 | Museum Sonobudoyo | sonobudoyo.jogjaprov.go.id | Yogyakarta Special Region | Javanese culture; manuscripts | ID/EN | none shown | allowed | live |
| 28 | Kraton Ngayogyakarta | kratonjogja.id | Yogyakarta palace | Mataram to today | ID/EN | — | **ClaudeBot barred** | link-only |
| 29 | Museum MACAN | museummacan.org | private | Modern and contemporary art | ID/EN | "© 2017. All Rights Reserved" | allowed | live |
| 30 | IVAA (Indonesian Visual Art Archive) | ivaa-online.org | NGO, Yogyakarta | Modern art | ID/EN | — | **ClaudeBot barred** | link-only |
| 31 | Manassa (Masyarakat Pernaskahan Nusantara) | manassa.id | scholarly society | Manuscripts | ID | — | **bars all agents** | link-only |
| 32 | Wereldmuseum (Amsterdam, Leiden, Rotterdam, Berg en Dal) | wereldmuseum.nl; collectie.wereldculturen.nl | Dutch state museum | All | NL/EN | site not read for licence | site allowed; **collection site bars ClaudeBot** (since 22 Dec 2026), crawl-delay 10 | live / link-only |
| 33 | Tropenmuseum photographs on Wikimedia Commons | commons.wikimedia.org (Commons:Tropenmuseum) | Wereldmuseum; Wikimedia | 1860s–1950s | NL/EN | **CC BY-SA 3.0** per file | allowed (crawl-delay 5) | live |
| 34 | Rijksmuseum (Indonesian collections, provenance research) | rijksmuseum.nl; data.rijksmuseum.nl; iiif.micr.io | Rijksmuseum | VOC to 1949 | NL/EN | data: **PD/CC0**, CC BY 4.0 where in copyright | site allowed; **image host bars ClaudeBot** | live; images describe-only |
| 35 | Colonial Collections Datahub and Consortium | app.colonialcollections.nl; colonialcollections.nl | Bronbeek, NIOD, RCE, Rijksmuseum, Wereldmuseum | Colonial era | EN/NL | not read | no robots.txt (datahub); allowed | live |
| 36 | Leiden University Libraries Digital Collections (with KITLV) | digitalcollections.universiteitleiden.nl | Leiden University | 17th c. to today | EN/NL | per item | allowed, crawl-delay 10 | live (migrating) |
| 37 | KITLV | kitlv.nl | KNAW | Southeast Asia | EN/NL | "© 2025 KITLV" | allowed | live |
| 38 | Delpher | delpher.nl | KB (national library) | 1618–1995 press and books | NL | per item; 1618–1879 newspaper text free (second-hand) | **bars all agents but named search engines** | link-only |
| 39 | Nationaal Archief | nationaalarchief.nl | Dutch state | VOC to 1962 | NL/EN | **400,000+ photos CC0** (scans and metadata) | allowed | live |
| 40 | Atlas of Mutual Heritage | atlasofmutualheritage.nl | NA, RCE, Rijksmuseum, KB | VOC and WIC | NL/EN | not read | allowed | live |
| 41 | GLOBALISE (VOC archives, transcribed) | globalise.huygens.knaw.nl | Huygens Institute (KNAW) | VOC | EN | not read | allowed | closed for maintenance until 4 Jan 2027 (partly open 28–31 Dec) |
| 42 | ODGOI programme (ind45-50.org); NIOD | ind45-50.org; niod.nl | KITLV, NIMH, NIOD | 1945–1950; Japanese occupation | NL/EN/ID | — | robots 429 | bot-refused |
| 43 | Museum Bronbeek | museumbronbeek.nl | Ministry of Defence | KNIL; colonial wars | NL | — | allowed | server error (500) |
| 44 | Stichting Papua Erfgoed (PACE) | papuaerfgoed.org | Dutch foundation (2001) | Papua | NL/EN/ID | "© Stichting Papua Erfgoed 2001 - 2023"; rights page | allowed | live |
| 45 | Open Beelden (Sound & Vision) | openbeelden.nl | Beeld en Geluid | 20th-c. film | NL/EN | per item (CC BY-SA common, general knowledge); has API | allowed, crawl-delay 10 | live |
| 46 | British Library (Malay and Javanese manuscripts) | bl.uk; blogs-archive.bl.uk | British Library | 17th–19th c. | EN | site text **CC BY**; images per item | allowed | live; old blog address 404 |
| 47 | Endangered Archives Programme | eap.bl.uk | British Library, Arcadia | Manuscripts, archives | EN | per project (unread) | allowed | empty 202 (challenge) |
| 48 | DREAMSEA | dreamsea.co | CSMC Hamburg, PPIM UIN Jakarta | Manuscripts | EN/ID | — | **ClaudeBot barred**; `ai-train=no` | link-only |
| 49 | Bali lontar on the Internet Archive | archive.org (Balinese Digital Library); blog.archive.org | Internet Archive with Balinese partners | Lontar | BAN/ID/EN | per item | allowed | live (host busy) |
| 50 | ANU Library: Balinese manuscripts; Malay Concordance Project | anulib.anu.edu.au; mcp.anu.edu.au | Australian National University | Classical Malay; Bali | EN/MS | MCP: "Feel free to use"; no licence | allowed | live |
| 51 | SEADL (Southeast Asia Digital Library) | sea.lib.niu.edu | Northern Illinois University | All | EN | — | **ClaudeBot barred**; crawl-delay 50 | link-only |
| 52 | Google Arts & Culture (Indonesian partners) | artsandculture.google.com | Google | Mixed | many | platform terms | allowed except /api | link-only (brief) |
| 53 | UNESCO World Heritage, Intangible Heritage, Memory of the World | whc.unesco.org; ich.unesco.org; unesco.org | UNESCO | All | EN/FR | UNESCO terms | **ClaudeBot barred** (WHC, ICH); unesco.org reset the connection | link-only |
| 54 | UN Digital Library (Act of Free Choice, UNTAET) | digitallibrary.un.org | UN | 1949– | EN | UN terms | allowed, crawl-delay 5 | empty 202 (challenge) |
| 55 | National Security Archive (1965 documents) | nsarchive.gwu.edu | George Washington University | 1964–1968, 1975–1999 | EN | US gov documents PD; site text © | allowed | live; body names a blocked organisation |
| 56 | *Chega!* and CTF reports (AJAR); CAVR | chegareport.net; cavr-timorleste.org (**lost**); cnc.tl | AJAR; Timor-Leste | 1974–1999 | EN/ID/PT/TET | "Copyright ® 2014 Asia Justice And Rights (AJAR). All rights reserved." | allowed | live / lost / did not resolve |
| 57 | McMaster Truth Commissions digital collection | truthcommissions.humanities.mcmaster.ca | McMaster University | Truth commissions | EN | "© 2026 McMaster University" | no robots.txt | live |
| 58 | Timorese Resistance Archive and Museum (AMRT) | amrtimor.org (**lost**) | Timor-Leste; Fundação Mário Soares portal | 1975–1999 | PT/TET | — | — | old domain lost |
| 59 | Trove (National Library of Australia) | trove.nla.gov.au | NLA | Press | EN | — | **ClaudeBot barred** | link-only |
| 60 | Europeana | europeana.eu; api.europeana.eu | Europeana Foundation | All | many | metadata CC0 | web robots 403; API 502 today | bot-refused / did not answer |
| 61 | International museums with Indonesian collections | metmuseum.org; si.edu; britishmuseum.org; artic.edu; quaibranly.fr; roots.gov.sg | — | All | EN/FR | Met, AIC: CC0 open access (general knowledge) | Met 429, SI 403, **BM bars ClaudeBot**; AIC, Quai Branly, Roots allowed | mixed |
| 62 | Other libraries: LoC, Cornell eCommons, SOAS, Gallica, QDL | loc.gov; ecommons.cornell.edu; digital.soas.ac.uk; gallica.bnf.fr; qdl.qa | — | — | — | per item | LoC (crawl-delay 5), Cornell, SOAS allowed; Gallica and QDL robots 403 | mixed |
| 63 | Wikipedia (EN/ID) and Wikidata | wikipedia.org | Wikimedia | All | many | CC BY-SA 4.0; Wikidata CC0 | allowed (crawl-delay 5) | API live |

## 2. Project notes

Each note gives: what it is and how big; what it does well; its weaknesses; its licence and `robots.txt`; and what to borrow or link. "No. X" means note X.

### The Indonesian state: culture ministry, heritage agency and registers

**1. The Indonesian Heritage Agency (IHA; Museum dan Cagar Budaya).**
- **What it is:** a public-service agency (BLU) under the Ministry of Culture, headquartered at the Museum Nasional, which manages **18 museums and galleries and 34 national heritage sites** (Indonesian Wikipedia, "Museum dan Cagar Budaya", rev. 28976831, citing the press; 19,677 bytes). Among them (*second-hand*): the Museum Nasional, the Galeri Nasional, the Museum Kebangkitan Nasional (in the 1899 STOVIA building), the Museum Sumpah Pemuda, the Museum Perumusan Naskah Proklamasi, the Museum Basoeki Abdullah, Sangiran, and the Borobudur and Prambanan units.
- **The portal:** Wikipedia gives `iha.kemenbud.go.id`. Its `robots.txt` allows all (and still names the old `iha.kemdikbud.go.id` as host), and its page is a meta-refresh to `museumcagarbudaya.kemenbud.go.id`, which answered "**403 Forbidden (Country Block)** … blocked by our Web Application Firewall (WAF) security policy because it originated from a restricted country or region". I did not try again and must not route around it.
- **Leadership:** reported as Indira Esti Nurjadin (*second-hand*, undated).
- **Borrow:** IHA as the custodian institution (`story_roles`) of its museums and sites; its 18 + 34 as a checklist of venue records. English Wikipedia has no article on it: a gap the museum fills.

**2. The Museum Nasional Indonesia: [museumnasional.or.id](https://www.museumnasional.or.id/).**
- **The site:** a WordPress site in Indonesian with collection categories (Arkeologi, Etnografi, Geografi, Keramik, Numismatika & Heraldik, Prasejarah, Sejarah), news, an e-book library and a journal. Uploads run to September 2026. No object catalogue with records, no licence notice; robots allow all.
- **History** (*second-hand*): a fire on the night of 16 September 2023 (*general knowledge* for the date) damaged part of Building A; the museum reopened on **15 October 2024** with an exhibition of the objects repatriated from the Netherlands, including the Lombok treasure; full restoration was announced as a three-year job.
- **The institution's roots** (*general knowledge*): the Bataviaasch Genootschap van Kunsten en Wetenschappen (founded 1778), the building of 1868 ("Gedung Gajah", after the bronze elephant given by the Thai king in 1871).
- **Wikipedia:** English "National Museum of Indonesia" 36,562 bytes; Indonesian 32,640.
- **Borrow:** the museum as a venue whose own history is colonial (a learned society of the VOC era) and national (renamed 1979, *general knowledge*); the fire and the reopening with returned objects as dated events. The repatriation exhibition is the natural end of every "where it is now" story for the returned objects.

**3. The Ministry of Culture: [kemenbud.go.id](https://kemenbud.go.id/) and kebudayaan.go.id.**
- **The split:** the Ministry of Culture was created in October 2024 (*general knowledge*), taking culture from the former Ministry of Education, Culture, Research and Technology. Its sites moved from `kemdikbud.go.id` to `kemenbud.go.id`. **`kemdikbud.go.id` and all its culture subdomains no longer resolve** (checked through two DNS servers today).
- **kemenbud.go.id:** a JavaScript shell titled "Kementerian Kebudayaan Republik Indonesia"; robots allow.
- **kebudayaan.go.id:** `User-agent: * Disallow: /`. Link-only.
- **Borrow:** nothing to harvest. Record the ministry and its predecessors as institutions with dates; never treat an old `kemdikbud.go.id` citation as wrong because the link is dead (golden-set rule: cite it with an archived copy where one exists).

**4. The national Cagar Budaya register.**
- **What it is:** the register of designated cultural property under Law No. 11 of 2010 on Cultural Heritage (*general knowledge*), ranked national, provincial and regency. One report gives 460 national cultural-heritage designations, and a 2026 report says 742 more were being pushed for national rank (*second-hand*, Antara and Metro TV; dates unverified).
- **Where it is:** the old `cagarbudaya.kemdikbud.go.id` is dead. `cagarbudaya.kemenbud.go.id` resolves but is **geo-blocked**. A 2021 notice said the registration system was being migrated into **Dapobud** (Data Pokok Kebudayaan) and stopped on 25 February 2021 (*second-hand*); Dapobud is geo-blocked too.
- **Other routes:** English Wikipedia's "Cultural properties of Indonesia" (11,348 bytes) and Indonesian Wikipedia's lists by province give names and register numbers for entity facts. A 2022 PDF of national cultural property (CBN2022) existed on the old domain (*second-hand*; now dead).
- **Borrow:** the register's rank (national, provincial, regency) and its number as identifiers on place records, taken from cited secondary lists until an export exists (§8).

**5. The museum registry, Dapobud and the intangible-heritage register (WBTb).**
- **The museum registry** (Sistem Registrasi Nasional Museum) is at `museum.kemenbud.go.id`: geo-blocked. The minister presented registration as "mapping cultural heritage" (*second-hand*, Antara Jogja).
- **WBTb (Warisan Budaya Takbenda):** Indonesia's national register of intangible heritage, the step before UNESCO nominations. The old `warisanbudaya.kemdikbud.go.id` is dead; I found no new address.
- **Borrow:** the WBTb designation (with its year) as a field on practice records, from cited secondary sources.

**6. Ensiklopedia Sejarah Indonesia (ESI).** The Directorate of History's national history encyclopedia (*general knowledge*), now at `esi.kemenbud.go.id`: geo-blocked. Its entries would be the state's own wording of national history; cite them, labelled as the official account, when a browser session can read them.

**7. Indonesiana: [indonesiana.id](https://indonesiana.id/).** The ministry's culture platform (*general knowledge*: festivals and community culture). Its `robots.txt` allows `*` but disallows **anthropic-ai, ClaudeBot, Claude-User, Claude-SearchBot and Claude-Web** by name. Link-only.

### Libraries, archives and statistics

**8. Perpustakaan Nasional and Khastara.**
- **Perpusnas:** `robots.txt` answered 403: bot-refused.
- **Khastara** ([khastara.perpusnas.go.id](https://khastara.perpusnas.go.id/)): no `robots.txt` (404, so allowed), but the page was a Cloudflare challenge ("Attention Required!"). Reported holdings: 13,318 manuscripts acquired, 7,987 digitised and public on Khastara (*second-hand*, a 2025 article citing Perpusnas); an IFLA paper counts 9,789 collections and 64,133 copies across all categories (*second-hand*). Perpusnas says digital collections are free to read through Khastara and iPusnas (*second-hand*).
- **Memory of the World:** Perpusnas reports eight Indonesian manuscripts inscribed at international and Asia-Pacific level by 2025 (*second-hand*), and in April 2025 the *Sang Hyang Siksa Kandang Karesian* and works of Hamzah Fansuri were among five new inscriptions (*second-hand*).
- **Borrow:** Khastara ids on manuscript records. The Hamzah Fansuri inscription is a ready anchor for the Malay Sufi strand.

**9. Indonesia OneSearch** (onesearch.id), the union catalogue: timed out today.

**10. ANRI, the Arsip Nasional Republik Indonesia: anri.go.id and sikn.anri.go.id.**
- **Robots:** both disallow ClaudeBot, anthropic-ai and Claude-Web by name, with `Content-Signal: search=yes,ai-train=no,use=reference`. **Link-only.**
- **Holdings** (*general knowledge* and *second-hand*): about 2,000 metres of VOC records, the Dutch East Indies government archives, the archives of the Republic, the 1955 Asian-African Conference archives, the Indian Ocean tsunami archives (Memory of the World, 2017), the archives of the Aceh–Nias reconstruction agency (BRR).
- **Wikipedia:** Indonesian "Arsip Nasional Republik Indonesia" 22,063 bytes; English "National Archives of Indonesia" 6,830.
- **Borrow:** cite ANRI inventory numbers on records of documents; never harvest.

**11. Sejarah Nusantara: sejarah-nusantara.anri.go.id.**
- **What it is** (*second-hand*): ANRI's portal of digitised VOC archives, built with the Corts Foundation and launched on 27 September 2013. It holds the Daily Journals of Batavia Castle (*Dagregisters*, 1624–1806), the General Resolutions (1613–1810), the Placards of Batavia Castle (1602–1808), marginalia to the daily journals (1659–1807), a digital inventory, "Harta Karun" (treasure) document essays and a glossary of Malay and other Asian loanwords in the Dutch records. A second phase (2014–2017) planned 550,000 more pages.
- **Robots:** disallows ClaudeBot by name (and Claude-SearchBot), crawl-delay 10. **Link-only.**
- **Borrow:** the "Harta Karun" format, one document with a short essay, is a model for our document pages. Cite *Dagregister* dates as sources for VOC-era events.

**12. BPS, Statistics Indonesia: [webapi.bps.go.id](https://webapi.bps.go.id/developer/).**
- **The main site** (bps.go.id): `robots.txt` answered 403. Bot-refused.
- **The WebAPI:** JSON access to publications, press releases, static and dynamic tables and infographics across 549 domains (the national office, 34 provinces and 514 regencies as the page counts them; Indonesia has had 38 provinces since 2022, *general knowledge*, so the page is behind). Its terms of use (read today, translated): the API "may only be used by Users who have registered", one credential per registered application, and BPS may refuse or limit access. Footer: "Badan Pusat Statistik © 2026. All rights reserved."
- **Licence:** statistics are facts, and BPS publications are official works; but BPS's own reuse terms are not an open licence. Take figures (population by province, religion by province from the census) as cited facts, never reproduce tables wholesale.
- **For the founder:** an API key is an account; it is the founder's step (§8).
- **Wikipedia:** English "Statistics Indonesia" 5,056 bytes; Indonesian 10,974.

**13. Satu Data Indonesia: [data.go.id](https://data.go.id/).** The national open-data portal of Bappenas: "728.858 + Dataset Tersedia", with a notice that datasets are being curated. Footer "Copyright © 2026 DATA.GO.ID"; licence per dataset not read. Robots allow. Borrow: administrative boundaries and official gazetteers only if a dataset's own licence is open (check each).

**14. Indonesian law texts.**
- **JDIH BPK** (peraturan.bpk.go.id): `robots.txt` answered 403. Bot-refused.
- **Indonesian Wikisource** holds Law No. 28 of 2014 in full, marked public domain "because it is not protected by copyright under Article 42" (page template, translated). Robots allow, crawl-delay 5. See §6 for the terms.
- **Borrow:** laws, regulations and court decisions are free to quote and translate (Article 42); cite the gazette number.

### Monuments, sites and their offices

**15. Borobudur.**
- **The office:** founded as a study and conservation body in 1991, named Balai Konservasi Borobudur in 2012, now an IHA World Heritage unit ("Museum dan Cagar Budaya Unit Warisan Dunia Borobudur", *second-hand*). Its old pages and library (`kebudayaan.kemdikbud.go.id/bkborobudur`, `perpusborobudur.kemdikbud.go.id`) are on the dead domain.
- **Memory of the World:** the **Borobudur Conservation Archives** (the documentation of the 1973–1983 restoration with UNESCO) were inscribed in 2017 (*second-hand*). The nomination form is on media.unesco.org (not opened).
- **World Heritage:** "Borobudur Temple Compounds" (Borobudur, Mendut, Pawon), inscribed 1991 (*general knowledge*; UNESCO bars ClaudeBot).
- **Wikipedia:** English "Borobudur" 108,913 bytes; Indonesian 102,083.
- **Borrow:** the restoration (1973–1983) as an event with its own archive; the 1985 bombing of the stupas (*general knowledge*) told from official sources, without naming any group.

**16. Prambanan.** "Prambanan Temple Compounds", World Heritage 1991 (*general knowledge*); damaged in the Yogyakarta earthquake of 27 May 2006 (*general knowledge*). I found no conservation office page that answers from here. English Wikipedia 60,982 bytes; Indonesian "Candi Prambanan" 46,645. Borrow: earthquake damage and restoration as dated events; Hindu and Buddhist temples of Central Java as one landscape with Borobudur, Sewu and Plaosan.

**17. Sangiran Early Man Museum.**
- **What it is:** an IHA unit "established to be responsible for conserving the Sangiran area" and its museums (Google Arts & Culture partner page, read today). UNESCO World Heritage "Sangiran Early Man Site", 1996 (*general knowledge*). Indonesian Wikipedia's infobox links the museum's page on the IHA portal (geo-blocked).
- **Wikipedia:** English "Sangiran" 13,454 bytes; Indonesian "Museum Manusia Purba Sangiran" 12,465.
- **Borrow:** Sangiran's cluster museums (Krikilan, Ngebung, Bukuran, Dayu, Manyarejo; *general knowledge*) as a model of one site told in several small buildings. Fossils are fine to show (brief).

**18. Monas, the National Monument, and its National History Museum.**
- **What it is** (*general knowledge*): the 132-metre monument in Merdeka Square (built 1961–1975), with the Museum Sejarah Nasional in its base: dioramas of Indonesian history from prehistory to the New Order, and the Hall of Independence with the proclamation text.
- **Online:** the guessed `monumennasional.jakarta.go.id` does not resolve; no official site found. English Wikipedia 15,799 bytes; Indonesian 33,759.
- **Borrow:** the dioramas are themselves a historical object: the state's story of the nation as told under Sukarno and Suharto. Show them as "how the Republic told its history", labelled, beside the academic accounts (§4).

**19. The Monumen Pancasila Sakti at Lubang Buaya.**
- **What it is:** the memorial complex at the well where the bodies of six generals and an officer killed on 1 October 1965 were found, built under Suharto, with a museum and a diorama hall; the official guidebook is published by the TNI History Centre (Pusat Sejarah TNI) (*second-hand*). The President leads the Hari Kesaktian Pancasila ceremony there every 1 October (*second-hand*; latest reported 1 October 2025).
- **How academics describe it:** Katharine McGregor, *History in Uniform: Military Ideology and the Construction of Indonesia's Past* (University of Hawai'i Press, 2007), on the Armed Forces History Centre and its museums; McGregor's 2002 *Asian Studies Review* article on the 1 October commemoration; Steven Drakeley, "Lubang Buaya: Myth, Misogyny and Massacre" (2007); Muhammad Damm (2017) on the site's historiography (*second-hand*). The Jakarta Post (29 September 2015) reported that the museum "still conveys [the] New Order version" (*second-hand*, headline).
- **Wikipedia:** English "Lubang Buaya" 7,408 bytes; Indonesian "Monumen Pancasila Sakti" 22,007.
- **Borrow:** the site as an object of memory politics, with the official narrative labelled as such and the academic readings beside it (§4). No images of the dead.

**20. The Aceh Tsunami Museum.**
- **Address:** `museumtsunami.acehprov.go.id` (Indonesian Wikipedia infobox, rev. 30186548: established 23 February 2009). The page is a JavaScript template shell; robots allow. **`museumtsunami.id` is lost**: it redirects to an unrelated company's page.
- **What it is** (*second-hand*): designed by the architect Ridwan Kamil after a 2007 competition; the building doubles as an escape hill and refuge; opened 2009 (sources differ on the day and on public opening in 2011).
- **Wikipedia:** English 3,149 bytes; Indonesian 11,504.
- **Memory of the World:** the Indian Ocean Tsunami Archives, 2017 (*second-hand*).
- **Borrow:** a memorial that is also a working shelter, and a museum that teaches disaster readiness. Victims are counted from official and UN figures; **no photographs of the dead** (brief).

**21. The Aceh Tsunami Archive: [aceh.mapping.jp](https://aceh.mapping.jp/).** A digital-globe archive of testimonies and photographs of the 2004 tsunami, by a Japanese university project (*general knowledge*: Hidenori Watanave's lab, with Aceh partners). "Copyright© 2013 Project Aceh Tsunami Archive All Rights Reserved." Robots allow. Borrow: the pattern (testimony pinned to the place it happened, on a map). Link only.

**22. KKR Aceh, the Aceh Truth and Reconciliation Commission: [kkr.acehprov.go.id](https://kkr.acehprov.go.id/).** A provincial commission created under the 2005 Helsinki peace agreement and the 2006 Law on the Governing of Aceh (*general knowledge*); its page is a JavaScript template shell. Robots allow. Its published findings (statement-taking since 2017, *general knowledge*) are official sources for the conflict of 1976–2005, labelled as the commission's account.

### The Islamic institutions

**23. Bayt Al-Qur'an & Museum Istiqlal (BQMI): [lajnah.kemenag.go.id](https://lajnah.kemenag.go.id/).**
- **What it is** (*second-hand*): the Qur'an house and Islamic museum at Taman Mini Indonesia Indah, East Jakarta, opened 1997 (*general knowledge*), managed since a 2007 regulation by the Lajnah Pentashihan Mushaf Al-Qur'an (LPMQ) of the Ministry of Religious Affairs, which certifies printed mushafs. It holds old Nusantara mushafs, the large "Mushaf Istiqlal" and Islamic art from the 1991 and 1995 Istiqlal Festivals (*general knowledge*). LPMQ publishes the journal *Suhuf*, on jurnalsuhuf.kemenag.go.id (*second-hand*).
- **The site:** a chatbot ("Layanan Terintegrasi LPMQ"); robots allow, crawl-delay 1.
- **Wikipedia:** no English article; no Indonesian article under that title; Indonesian "Lajnah Pentashihan Mushaf Al-Qur'an" 6,139 bytes.
- **Borrow:** the mushaf collection as objects (scribe, illumination, date, region), never their text: Qur'an text comes only from the frozen Tanzil files (museum rule). *Suhuf* articles are a citable source family on Nusantara mushafs.

**24. The pesantren and manuscript digitisation projects.**
- **DREAMSEA** (no. 41), the **Endangered Archives Programme** (no. 40), **Khastara** (no. 8), **Museum Sonobudoyo's** digitisation room (no. 25), the **British Library** (no. 39) and **Leiden** (no. 31) together hold most of the digitised Islamic manuscripts of Indonesia: Jawi and Pegon kitab, Sufi treatises of the tarekat, Qur'an commentaries, hikayat, babad and court chronicles.
- **What is missing:** no single register of pesantren libraries exists online that I found. The organisations' own heritage (the Nahdlatul Ulama and Muhammadiyah museums, *general knowledge*) has no digital collection I could reach.
- **Borrow:** a manuscript record that names its holding (pesantren, surau, family, palace) at town precision, its digitisation project and its project number.

### Regional museums, palaces and modern art

**25. Museum Sonobudoyo: [sonobudoyo.jogjaprov.go.id](https://sonobudoyo.jogjaprov.go.id/id/).**
- **What it is:** a technical unit of the Yogyakarta culture office (Kundha Kabudayan) that "collects, cares for, preserves, researches" and displays its collections (home page, translated). It describes itself as the second-largest museum in Indonesia by collection size. It has a manuscript-digitisation room, a wayang conservation room, the Thomas Karsten building and a virtual tour; articles were posted on 17 December 2026.
- **Licence:** none shown. Robots allow.
- **Wikipedia:** English 5,649 bytes; Indonesian 24,048.
- **Borrow:** Javanese wayang, keris, gamelan and manuscripts in one museum; its short articles (for example on the Punokawan clowns as a vehicle of Javanese wisdom) are a good register for our own labels. Wayang figures of prophets are withheld (brief).

**26. The Kraton Ngayogyakarta (kratonjogja.id).** Disallows ClaudeBot by name. Link-only. Its 1812 manuscripts are in London (no. 39); the 2019 digital return of 75 of them to the palace is a story of its own (*second-hand*, Jakarta Post, 10 May 2019).

**27. Museum MACAN: [museummacan.org](https://www.museummacan.org/).** The Museum of Modern and Contemporary Art in Nusantara, Jakarta (2017): "© 2017. All Rights Reserved." Robots allow. English Wikipedia 6,134 bytes. Borrow: the modern-art strand (with the Pita Maha return, no. 30). Link only.

**28. IVAA, the Indonesian Visual Art Archive** (ivaa-online.org): disallows ClaudeBot by name. Link-only.

**29. Manassa, the Society for Nusantara Manuscripts** (manassa.id): `User-agent: * Disallow: /`. Link-only. Its journal *Manuskripta* is a citable source family (*general knowledge*).

### The Netherlands: museums, archives and provenance

**30. The Wereldmuseum: [wereldmuseum.nl](https://www.wereldmuseum.nl/) and collectie.wereldculturen.nl.**
- **What it is:** "1 museum, 4 locations" (Amsterdam, Leiden, Nijmegen/Berg en Dal, Rotterdam), formerly the Tropenmuseum, the Museum Volkenkunde, the Afrika Museum and the Wereldmuseum Rotterdam (merged 2014 as the National Museum of World Cultures, *general knowledge*). The site redirects to welkom.wereldmuseum.nl.
- **Robots:** the main site allows. **The collection site `collectie.wereldculturen.nl` disallows ClaudeBot** (with GPTBot, Baiduspider and Meta's agents) under the comment "Crawlers blocked by the guard since 22 December 2026". Link-only.
- **Provenance and returns** (*second-hand*): the 2023 return of 472 objects (Lombok treasure, Singhasari statues, Klungkung keris, Pita Maha) came from the Wereldmuseum and the Rijksmuseum; its provenance report no. 6 records the 2024 return of two Singa palace statues from Lombok and 66 objects from South Bali, and says much of its collection can be seen through the Colonial Collections Datahub (no. 32).
- **Wikipedia:** English "Wereldmuseum Amsterdam" (from "Tropenmuseum") 8,333 bytes.
- **Borrow:** the provenance reports as the model for our "how it left, where it is now" block; the datahub as the access route.

**31a. The Tropenmuseum photographs on Wikimedia Commons.** The Commons project page "Commons:Tropenmuseum" (read today; last edited 25 August 2024) documents the museum's release of its collection images to Commons; the collection is given as over 369,000 pieces, 216,000 of them photographic (*second-hand* from a search snippet of the same page). Files are tagged **CC BY-SA 3.0**, with the attribution "Collectie Wereldmuseum (v/h Tropenmuseum)" (*second-hand*, file pages). Commons' `robots.txt` allows (crawl-delay 5).
- **Use:** harvestable, filtered to Indonesia, **after** the Commons queue (brief). CC BY-SA images need attribution and stay out of CC0 `data/`; list their licence per file. Screen every title; withhold images of human remains from colonial expeditions and of prophets (brief).

**31. Leiden University Libraries Digital Collections: [digitalcollections.universiteitleiden.nl](https://digitalcollections.universiteitleiden.nl/).**
- **What it holds:** collections named on the home page include "(Sino-)Malay popular fiction (KITLV)", "Colonial Archives (KITLV)", "Colonial Journals (KIT)", "Colonial Sources (KIT)", "Dutch Colonial Maps KIT", "Dutch East Indies literature (KITLV)", "Indonesian Printed Resources", "Indonesian Serials (NIOD)", "Indonesian Special Collections", "Maps (KITLV)", "Southeast Asian & Caribbean Images (KITLV)" and "Southeast Asian Pop Music (KITLV)". The site says it is migrating to a new system and that "materials in copyright may have access restrictions".
- **Rights:** per item; Leiden's notice-and-takedown policy says every item carries its own copyright statement (*second-hand*). The 2016 donation of more than 3,000 images and the 2015 KITLV donation of 2,400+ to Commons are public domain (*second-hand*).
- **Robots:** allows, crawl-delay 10.
- **Borrow:** the single richest image and text record of the colonial Indies. Harvest only items whose statement is public domain or open, at the crawl-delay, or take the Commons copies. Colonial photographs of people are captioned with who took them and why (§3).

**31b. KITLV: [kitlv.nl](https://www.kitlv.nl/).** The Royal Netherlands Institute of Southeast Asian and Caribbean Studies (KNAW); its collections are in Leiden's library (no. 31) since 2014 (*general knowledge*). "© 2025 KITLV". Robots: only a sitemap line (allowed). It publishes the *Bijdragen tot de Taal-, Land- en Volkenkunde* (BKI, open access, *general knowledge*) and the Verhandelingen series, both citable source families. English Wikipedia 4,074 bytes.

**32. The Colonial Collections Datahub and Consortium: [app.colonialcollections.nl](https://app.colonialcollections.nl/en).**
- **What it is:** "a digital platform that brings together, enriches and provides insights into information on collections from colonial contexts. It includes heritage from Suriname, Indonesia, Sri Lanka, South Africa, Aruba, Curaçao, Sint Maarten and many other countries" (home page). Its research application answers "what is present in The Netherlands? And how did it get there?" (about page). In 2026 its data come from all five consortium partners: Museum Bronbeek, NIOD, the Cultural Heritage Agency of the Netherlands, the Rijksmuseum and the Wereldmuseum. It has a dataset browser and a "Communities" section where people "add your narrative".
- **The consortium site** ([colonialcollections.nl](https://www.colonialcollections.nl/)) supports provenance research: guidance, grants, a digital depot visit, webinars.
- **Licence:** not read. **Robots:** the datahub has none (404); the consortium site allows.
- **Borrow:** the best model there is for **provenance with community voice**: the object record, its holder's account, and space for the community of origin. Use its object ids on our object records; check its data licence before taking more than facts.

**33. The Rijksmuseum: [data.rijksmuseum.nl](https://data.rijksmuseum.nl/) and the provenance pages.**
- **Data policy** (read today): open data since 2011/12, "expanded in 2024"; much of the data carries "a Public Domain or Creative Commons Zero (CC0) Public Domain Dedication"; where copyright applies, "a Creative Commons BY 4.0 (CC BY 4.0) licence is indicated". The museum asks for credit even where not required.
- **Images:** served from `iiif.micr.io`, whose `robots.txt` disallows ClaudeBot by name (`ai-train=no`). **Describe only**, as the brief says.
- **Provenance research:** the page "Provenance research colonial collections" names war booty (weapons and regalia taken in military campaigns), household items, and trade objects, and sets out that the minister may return an object where "there was involuntary loss of possession". The PPROCE pilot (with the Wereldmuseum and NIOD, *second-hand*) published reports on Indonesian cases, among them Provenance Report 9 on a kris (NG-NM-7115, March 2022) and the Lombok treasure (*second-hand*).
- **Borrow:** CC0 metadata for Indonesian objects (VOC silver, Batavia furniture, the Lombok and Bali war booty that stayed, paintings of the colony), with their provenance text, cited; never their images.

**34. Delpher (delpher.nl).**
- **Robots:** `User-Agent: * Disallow: /`, then an allow-list for Bingbot, Googlebot, DuckDuckBot, Slurp, facebookexternalhit, LinkedInBot, Applebot and ia_archiver. That is "every agent but named search engines": **link-only** under the brief.
- **What it holds** (*second-hand*): about 2 million newspaper issues from 1618 to 1995, including the Indies press (for example the *Bataviaasch Nieuwsblad*, 1885–1942 in Delpher), books and periodicals. The KB (national library) offers the 1618–1879 newspaper text as a bulk dataset "free of copyright" through kb.nl (*second-hand*; a different host, whose `robots.txt` must be read before any use).
- **Borrow:** cite newspaper issue and page; never harvest delpher.nl.

**35. The Nationaal Archief: [nationaalarchief.nl](https://www.nationaalarchief.nl/).**
- **Open data** (page read today, translated): "The Nationaal Archief offers metadata and scans of archives, digital objects, photos and indexes as open data … More than 400,000 photos are available under a CC0 public domain declaration. That applies both to the scans and to the metadata." Many indexes are open too.
- **What it holds for Indonesia** (*general knowledge*): the VOC archives (Memory of the World; the year is given as 2003, 2004 or 2011 in the sources I met: check), the Ministry of Colonies, the Algemene Secretarie of the Indies, the 1945–1950 records, and the Anefo and other press-photo sets of the Revolution and the Round Table Conference of 1949.
- **Robots:** allows.
- **Borrow:** the CC0 photographs, filtered to Indonesia, as a **harvestable** source; screen captions (Dutch military framing of 1945–1949) and withhold photographs of the dead and of identifiable prisoners (brief).

**36. The Atlas of Mutual Heritage: [atlasofmutualheritage.nl](https://www.atlasofmutualheritage.nl/).** "The most complete image database of the world of the Dutch East and West India Companies" (meta description), from the Nationaal Archief, the Cultural Heritage Agency, the Rijksmuseum and the KB. Featured today: Joan Blaeu-era views such as "View of Banda and a map of Banda, Lonthor and Gunung Api" and "Coastline profile of Karimunjawa and the Thousand Islands". Licence not read; robots allow. Borrow: VOC forts, lodges and towns as place records (Batavia, Banda, Ambon, Makassar, Ternate), with AMH ids.

**37. GLOBALISE ([globalise.huygens.knaw.nl](https://globalise.huygens.knaw.nl/)).** The Huygens Institute's project to transcribe the VOC archives by handwritten-text recognition and make them searchable (*general knowledge*). Today it showed a KNAW maintenance page: open 24 December until 20:00 and 28–31 December 08:00–20:00, otherwise closed until 4 January 2027. Robots allow. Check its data licence in January; if open, it is the best route to VOC text without crossing ANRI's bar.

**38. ODGOI and NIOD (ind45-50.org; niod.nl).** Both answered 429 to `robots.txt`: bot-refused. The research programme "Independence, Decolonisation, Violence and War in Indonesia, 1945–1950" by KITLV, NIMH and NIOD (2017–2022) concluded that Dutch forces used extreme violence systematically (*general knowledge*), and the Dutch Prime Minister apologised in February 2022 (*general knowledge*). NIOD also holds the Japanese-occupation and internment-camp records (*general knowledge*; personal data). Borrow: the Dutch academic perspective on 1945–1949, labelled, beside Indonesian accounts (§4).

**38a. Museum Bronbeek (museumbronbeek.nl):** a consortium partner and the museum of the Dutch colonial army (KNIL) at Arnhem (*general knowledge*); its site answered a server error (500) today.

**38b. Stichting Papua Erfgoed (PACE): [papuaerfgoed.org](https://www.papuaerfgoed.org/).** Founded in September 2001; it "opens up and digitises Papua heritage: artefacts, documents, books, films, photos and stories", with private owners, museums and churches, in a trilingual website (Dutch, English, Indonesian), "and where possible repatriated" (home page, translated). Collections: ethnographic artefacts, multimedia, books and documents; a "Gebruik en rechten" (use and rights) page exists (my guessed address for it returned 404). "© Stichting Papua Erfgoed 2001 - 2023". Robots allow. Borrow: a trilingual heritage site that names repatriation as a goal; link per item until its rights page is read.

**38c. Open Beelden ([openbeelden.nl](https://www.openbeelden.nl/)).** The Netherlands Institute for Sound and Vision's open media platform, "to stimulate creative reuse", with an API (footer). Licences per item, commonly CC BY-SA (*general knowledge*); Polygoon newsreels of the Indies and the Revolution are there (*general knowledge*). Robots allow, crawl-delay 10. Borrow: newsreels as primary sources of how the Netherlands showed the colony, labelled.

### British, Australian and American archives

**39. The British Library: [bl.uk](https://www.bl.uk/).**
- **Site text licence:** "All text is © British Library Board and is available under a CC-BY Licence except where otherwise stated" (footer). Robots allow.
- **Javanese manuscripts from Yogyakarta:** 75 manuscripts taken in the British attack on the Yogyakarta palace in 1812 (shared out between Raffles, Crawfurd and Mackenzie), digitised with funding from S. P. Lohia, over 30,000 images on the Digitised Manuscripts site; the copies were given to the palace in 2019 and to Wikimedia Commons through WiLMA (*second-hand*). A further 120 Javanese paper manuscripts were digitised in 2023 with the Bollingers' funding (*second-hand*).
- **Malay manuscripts:** the BL's Malay letters, hikayat and illuminated manuscripts are the subject of Annabel Teh Gallop's work (*general knowledge*); the old Asian and African studies blog address now answers 404 on blogs-archive.bl.uk, and the posts are on britishlibrary.typepad.co.uk (*second-hand*).
- **Borrow:** the 1812 manuscripts as objects with a war-booty provenance and a digital return: the clearest case for our "where it is now" block. Check the image rights on each digitised manuscript (public-domain works, but the BL's image terms per item are unread).

**40. The Endangered Archives Programme: [eap.bl.uk](https://eap.bl.uk/).**
- **Indonesian projects** (*second-hand*): 13 by 2014 (BL blog), 18 in a later count. Examples: EAP144 (Minangkabau manuscripts in surau; one site alone, Surau Lubuk Ipuh in Pariaman, has 70 manuscripts of about 14,000 pages), EAP205 (Sufi brotherhood collections of West Sumatra), EAP212 (the Buton sultanate), EAP229 and EAP329 (Acehnese manuscripts of Pidie and Aceh Besar; copies deposited with the Aceh Documentation Centre, Perpusnas and the BL), EAP988 (Bima, 205 manuscripts at the Samparaja Museum, with Universitas Indonesia).
- **Robots:** allow. The home page and a search page answered with an empty HTTP 202 (a bot challenge): not read.
- **Licence:** per project, unread (EAP material is generally free for research, with reuse terms per collection, *general knowledge*: check).
- **Borrow:** project numbers as identifiers on manuscript records; the surau and pesantren as holding places.

**41. DREAMSEA (dreamsea.co).** The Digital Repository of Endangered and Affected Manuscripts in Southeast Asia, by the Centre for the Study of Manuscript Cultures (Hamburg) with PPIM UIN Syarif Hidayatullah Jakarta, funded by Arcadia (*general knowledge*). Figures (*second-hand*): 2,170 manuscripts, 129,478 pages from 56 collections (undated CSMC page); "164 collections comprising 8,790 manuscripts" from 56 field missions (CSMC, April 2025); 2018–2019 missions covered 57 collections in 18 cities of Indonesia, Laos and Thailand. HMML also mirrors DREAMSEA collections (HMML bars ClaudeBot). **dreamsea.co disallows ClaudeBot by name.** Link-only; cite collection codes.

**42. The Internet Archive's Balinese lontar.** "With the help of the Internet Archive and Ron Jenkins, a theater professor at Wesleyan University, the Balinese are leading the world as the first culture to have their entire literature go online … As of today 477 lontars have been scanned" (blog post of 14 April 2011, read today). Later phases: PanLex and Udayana University transcribing into Unicode Balinese script; a Wikimedia "WikiLontar" grant using Gedong Kirtya's catalogue (*second-hand*). Licences are per item on archive.org (unread). Gedong Kirtya, the lontar library of Singaraja (founded 1928, *general knowledge*): English Wikipedia 2,986 bytes; Indonesian 12,964. Borrow: Balinese script and lontar as a full strand of the museum's scripts; harvest only items with an open licence, behind the archive.org queue.

**43. ANU: the Balinese manuscript collection and the Malay Concordance Project.**
- **ANU Library's Balinese manuscripts** ([page](https://anulib.anu.edu.au/balinese-manuscripts)): a collection page (its body was mostly navigation when read). Robots allow.
- **The Malay Concordance Project** ([mcp.anu.edu.au](https://mcp.anu.edu.au/)): "a growing corpus of classical Malay texts, now comprising 165 texts and 5.8 million words, including 140,000 verses", searchable online; "Feel free to use the resources of this project" (home page). No formal licence. Robots allow.
- **Borrow:** MCP's text ids and dates for citing classical Malay works (*Hikayat Raja Pasai*, *Sejarah Melayu*, *Hikayat Aceh*); quote no more than 40 words.

**44. SEADL, the Southeast Asia Digital Library (sea.lib.niu.edu):** its long `robots.txt` disallows ClaudeBot and ChatGPT-User by name, crawl-delay 50. Link-only.

**45. Trove (trove.nla.gov.au):** disallows ClaudeBot, Claude-SearchBot and Claude-Web by name. Link-only. (The NLA holds the *Bataviaasch Nieuwsblad* on microfilm, *second-hand*.)

**46. The National Security Archive: [nsarchive.gwu.edu](https://nsarchive.gwu.edu/).** A George Washington University research archive with an "Indonesia" project (navigation list, read today); its home page's project list also names a blocked organisation, so screen anything taken from the site. Its Indonesia postings include the 2017 release of US embassy files from Jakarta for 1964–1968 and the East Timor documents of 1975 and 1999 (*general knowledge*). The declassified documents are US government works (public domain); the archive's own essays are its copyright. Robots allow. Borrow: the US diplomatic record as one labelled perspective on 1965–66 and 1975.

**47. The UN Digital Library (digitallibrary.un.org).** Robots allow, crawl-delay 5; the page answered with an empty 202. It holds the Secretary-General's report on the 1969 Act of Free Choice in West New Guinea (A/7723) and General Assembly resolution 2504 (XXIV), and the UNTAET and Security Council records for East Timor in 1999–2002 (*general knowledge*). Borrow: UN documents as the frame for Papua 1962–1969 and East Timor 1999–2002 (§4).

### East Timor and the truth commissions

**48. The *Chega!* report and the Commission of Truth and Friendship: [chegareport.net](https://www.chegareport.net/).**
- **What it is:** a site of Asia Justice and Rights (AJAR) with "What is Chega!", "Download Chega Products", the "Commission for Truth and Friendship Report", other truth-seeking reports in Asia-Pacific, and a "Chega+10" page: "October 2015 marks 10 years since CAVR handed over the Chega! Report to Timor-Leste's President, Xanana Gusmao." In English and Indonesian.
- **Licence:** "Copyright ® 2014 Asia Justice And Rights (AJAR). All rights reserved." Robots allow.
- **The reports** (*second-hand*): *Chega!*, the final report of the Commission for Reception, Truth and Reconciliation (CAVR), published 2005, with a 2013 Plain Guide (KPG and STP-CAVR, Jakarta); the CTF's final report, *Per Memoriam ad Spem* (Denpasar, 31 March 2008), accepted by both presidents in Bali on 15 July 2008, which found that crimes against humanity occurred in 1999. Critiques: ICTJ's *An Unfinished Truth* (2009) and Lia Kent and colleagues' *Chega! Ten Years On* (ANU, 2016).
- **Lost and dead addresses:** `cavr-timorleste.org` (in the report's own imprint) shows an unrelated guest-system page; `cnc.tl` does not resolve.
- **Wikipedia:** English "Commission for Reception, Truth and Reconciliation in East Timor" 8,687 bytes; "Indonesia–Timor Leste Commission of Truth and Friendship" 12,520.
- **Borrow:** the two commissions side by side, labelled (the Timorese commission and the bilateral one), exactly the labelled-perspectives pattern the founder chose.

**49. The McMaster Truth Commissions collection: [truthcommissions.humanities.mcmaster.ca](https://truthcommissions.humanities.mcmaster.ca/).** McMaster University's digital collection of truth-commission reports; it hosts the *Chega!* Plain Guide and Executive Summary and the full CTF report as PDFs (*second-hand* addresses). "© 2026 McMaster University"; no `robots.txt` (allowed). Read and cite page by page; the reports keep their own copyright.

**50. The Timorese Resistance Archive and Museum (AMRT).** Opened in Dili in 2005 in the former Portuguese court building; an online portal of its archive was built by the Fundação Mário Soares in 2013 (*second-hand*). **amrtimor.org is lost** (spam). English Wikipedia has an article (not sized). Borrow: the Timorese resistance's own archive as a labelled perspective; find the portal's current address in a browser (§11).

### International museums, platforms and aggregators

**51. Google Arts & Culture.** Robots allow except `/api/*`. The IHA has partner pages (Sangiran, read today). Under the brief: **link-only**, never harvested.

**52. UNESCO: World Heritage, Intangible Heritage and Memory of the World.**
- **Robots:** whc.unesco.org and ich.unesco.org disallow ClaudeBot by name, with `Content-Signal: search=yes, ai-input=yes, ai-train=no, use=reference`. unesco.org reset the connection twice. **Link-only.**
- **Indonesia's World Heritage properties** (*general knowledge*): Borobudur Temple Compounds (1991), Prambanan Temple Compounds (1991), Komodo National Park (1991), Ujung Kulon National Park (1991), Sangiran Early Man Site (1996), Lorentz National Park (1999), Tropical Rainforest Heritage of Sumatra (2004), Cultural Landscape of Bali Province: the Subak System as a Manifestation of the Tri Hita Karana Philosophy (2012), Ombilin Coal Mining Heritage of Sawahlunto (2019), and the Cosmological Axis of Yogyakarta and its Historic Landmarks (2023).
- **Intangible heritage** (*general knowledge* unless marked): wayang puppet theatre, the keris, batik, education and training in batik with the Batik Museum of Pekalongan (Register of Good Safeguarding Practices, 2009), angklung, Saman dance (urgent safeguarding), noken (urgent safeguarding), three genres of Balinese dance, pinisi boatbuilding, pencak silat, pantun (with Malaysia), gamelan, jamu, and in December 2024 Reog Ponorogo (urgent safeguarding) and, by multinational nominations, the kebaya and the kolintang (*second-hand*, Jakarta Post and Antara). Antara's counts of Indonesia's total conflict (14 or 15): check UNESCO's own page.
- **Memory of the World** (*second-hand* where marked): the VOC archives (joint), *La Galigo* (2011), *Babad Diponegoro* and *Nagarakretagama* (2013, *general knowledge*), the Asian-African Conference archives (2015, *general knowledge*), the Panji tales, the Borobudur Conservation Archives and the Indian Ocean Tsunami Archives (2017), and the 2025 group with Hamzah Fansuri's works and the *Sang Hyang Siksa Kandang Karesian*.
- **Borrow:** link UNESCO pages as citations; restate their facts; never copy text.

**53. Europeana.** The web front's `robots.txt` answered 403; the API host answered **502** today, so no counts. Its records are a known route to Dutch and other European Indies material (metadata CC0, items per `edm:rights`). Retry the API another day (§11).

**54. International museums.**
- **The Met** (429) and the **Smithsonian** (si.edu, 403): bot-refused. **The British Museum** disallows ClaudeBot by name: link-only. The Met's CC0 open-access data is already on the drive in other countries' folders: filter it for Indonesia with `scripts/copy_from_country.py` rather than asking the Met again (brief).
- **The Art Institute of Chicago** ([artic.edu](https://www.artic.edu/)) allows; its public API and CC0 open-access images (*general knowledge*) hold Indonesian textiles and sculpture. Harvestable with care.
- **The Musée du quai Branly** ([quaibranly.fr](https://www.quaibranly.fr/en)) allows; it holds Indonesian textiles, Dayak and Batak objects (*general knowledge*); licence unread: link only.
- **Singapore's National Heritage Board** ([roots.gov.sg](https://www.roots.gov.sg/), with the Asian Civilisations Museum's collection): "© 2026 National Heritage Board"; robots allow. Many Indonesian objects (batik, keris, Qur'an manuscripts from Aceh and Java, *general knowledge*). Link only.

**55. Other libraries.** The Library of Congress allows (crawl-delay 5) and has a Jakarta field office that collects Indonesian publications (*general knowledge*). Cornell's eCommons allows; it hosts the journal *Indonesia* (Cornell Modern Indonesia Project) in open access (*general knowledge*; licence per article). SOAS Digital Collections allows (Malay and Indonesian holdings, *general knowledge*). Gallica and the Qatar Digital Library answered 403 to `robots.txt`.

**56. Wikipedia: coverage and gaps (API, today).**
- **English:** "History of Indonesia" 147,109 bytes; "Indonesian mass killings of 1965–66" 153,476; "Borobudur" 108,913; "Prambanan" 60,982; "List of museums and cultural institutions in Indonesia" 42,422 (from "List of museums in Indonesia"); "National Museum of Indonesia" 36,562; "National Library of Indonesia" 18,252; "National Monument (Indonesia)" 15,799; "Act of Free Choice" 14,876; "Sangiran" 13,454; "Indonesia–Timor Leste Commission of Truth and Friendship" 12,520; "Cultural properties of Indonesia" 11,348; "Endangered Archives Programme" 10,336; "Commission for Reception, Truth and Reconciliation in East Timor" 8,687; "Wereldmuseum Amsterdam" 8,333; "Lubang Buaya" 7,408; "National Archives of Indonesia" 6,830; "Sonobudoyo Museum" 5,649; "Statistics Indonesia" 5,056; "Aceh Tsunami Museum" 3,149; "Gedong Kirtya" 2,986; "Delpher" 1,974.
- **No English article under:** "Indonesian Heritage Agency", "Bayt Al-Qur'an & Museum Istiqlal", "Museum of the Asian-African Conference", "Atlas of Mutual Heritage", "DREAMSEA", "Lontar (manuscript)", "Colonial Collections Consortium", "Malay Concordance Project", "Indonesian Visual Art Archive", "Lombok treasure", "Singhasari statues", "Ensiklopedia Sejarah Indonesia".
- **Indonesian:** "Borobudur" 102,083; "Sejarah Indonesia" 74,779; "Pembantaian di Indonesia 1965–1966" 65,968; "Candi Prambanan" 46,645; "Monumen Nasional" 33,759; "Museum Nasional Indonesia" 32,640; "Museum Sumpah Pemuda" 29,558; "Museum Fatahillah" 29,263; "Museum Sonobudoyo" 24,048; "Arsip Nasional Republik Indonesia" 22,063; "Monumen Pancasila Sakti" 22,007; "Museum dan Cagar Budaya" 19,677; "Museum Bank Indonesia" 17,936; "Museum Konferensi Asia Afrika" 17,202; "Perpustakaan Nasional Republik Indonesia" 16,690; "Museum Wayang" 14,328; "Gedong Kirtya" 12,964; "Museum Manusia Purba Sangiran" 12,465; "Museum Tsunami Aceh" 11,504; "Museum Kebangkitan Nasional" 11,143; "Badan Pusat Statistik" 10,974; "Galeri Nasional Indonesia" 10,386; "Lajnah Pentashihan Mushaf Al-Qur'an" 6,139; "Daftar museum di Indonesia" 5,296; "Cagar budaya" 1,735.
- **No Indonesian article under:** "Khastara", "Warisan budaya takbenda Indonesia", "Komisi Kebenaran dan Rekonsiliasi Aceh", "Bayt Al-Qur'an & Museum Istiqlal", "Cagar Budaya Peringkat Nasional".
- **Use:** Indonesian Wikipedia is fuller on Indonesian museums (often three to ten times the English). A source for entity facts only, from a recorded revision, never for prose.

## 3. Lessons for the museum's design

**How the best of them show the archipelago.**
- **Many small houses for one site** (Sangiran's cluster museums), and **one land told through its sea routes** (the Atlas of Mutual Heritage's coastline profiles and the VOC's daily journals): show Indonesia as islands joined by water, with the map as the main room. A home view that is a sea, not a land mass, with Sumatra, Java, Kalimantan, Sulawesi, Nusa Tenggara, Maluku and Papua as doors, beats a list of provinces.
- **Place layers by era:** the kingdoms (Srivijaya, Majapahit), the sultanates (Aceh, Demak, Mataram, Banten, Ternate, Tidore, Gowa-Tallo, Banjar, Siak), the VOC's posts, the residencies of the Indies, and today's 38 provinces. No open gazetteer joins them; the museum has to.
- **Distance is part of the story:** objects from Lombok in Amsterdam, manuscripts from Yogyakarta in London, lontar from Bali on servers in San Francisco. Every object page should draw the line from where it was made to where it is now.

**How they handle many languages and scripts.**
- **PACE** is trilingual (Dutch, English, Indonesian); **chegareport.net** bilingual (English, Indonesian); **MCP** gives Malay in romanised form and refers to Jawi sources; **Sonobudoyo** and the **Internet Archive's lontar** work show Javanese and Balinese scripts as images, and PanLex's transcription into Unicode Balinese shows the next step.
- **For us:** English first (founder), but every name stored with its Indonesian form and, where it has one, its original script: Jawi and Pegon (Arabic script for Malay, Javanese, Sundanese), Javanese and Balinese aksara, Lontara (Bugis and Makassar), Batak, Rejang, Sundanese, Kawi on inscriptions, Chinese for Chinese Indonesian heritage, and Dutch for colonial sources. Set the fonts up front (Noto Sans Javanese, Balinese, Buginese, Batak, Sundanese, and an Arabic font for Jawi), and the right-to-left and isolate rules for Jawi.
- **Labels carry the source language:** VOC documents in Dutch with the museum's English summary; never translate a quotation silently.

**How they handle colonial provenance and restitution.**
- **The Colonial Collections Datahub** gives every object a provenance record and space for community narratives; **the Rijksmuseum** names categories (war booty, household items, trade goods) and the principle of "involuntary loss of possession"; **the Wereldmuseum** publishes numbered provenance reports; the **Museum Nasional** reopened with the returned objects.
- **For us:** a fixed provenance block on every object (made where and by whom; how it left: war, purchase, gift, excavation, with the holder's own words; where it is now; any return, with its date and decision), the holder's account labelled as the holder's. Never call a looted object a gift (brief). Colonial photographs are captioned with who took them, for whom and why.

**How they handle painful history.**
- **Side by side, not merged:** the *Chega!* report and the bilateral CTF report on chegareport.net, both downloadable, both labelled. That is the founder's labelled-perspectives rule in practice.
- **The memorial as an object:** Monas's dioramas and Lubang Buaya's museum are themselves historical sources for how the New Order told 1965; show them that way, with McGregor and the other academic readings beside them, and the Komnas HAM 2012 findings and the 2023 presidential acknowledgement of past gross human-rights violations (*general knowledge*) as official perspectives, labelled.
- **Remembering without the dead on screen:** the Aceh Tsunami Museum teaches readiness and gives shelter; the Aceh Tsunami Archive pins testimony to place. Follow their restraint: no photographs of the dead, of exhumations or of identifiable detainees (brief); casualty numbers as ranges with sources.
- **Bomb attacks (2002 and later)** are told from official and UN sources as events and their victims, never naming a perpetrator group (brief).
- **Papua and East Timor:** the UN record (Act of Free Choice report, UNTAET) as the frame, then Indonesian official, Timorese, Papuan and academic perspectives, each labelled.

**What to avoid that the sector does.**
- **Shells without content:** many official sites are JavaScript or chatbot shells with no readable text; ours is static and readable without JavaScript (museum rule).
- **Fragile addresses:** four memorial or archive domains lost in this survey alone, and a ministry domain gone. Link to stable ids and keep archived copies; the link checker should flag content drift, not only 404s.
- **Never look official:** no IHA, ministry, palace or museum logo or colour scheme. Our own visual identity should come from the cultures themselves (batik and ikat patterns, wayang silhouettes of epic figures only, the colours of the Hindu-Buddhist and Islamic court arts), never from a government brand.

## 4. Contested history: how institutions present it today

The founder's decision is **labelled perspectives** from UN, academic and official sources, no verdict. What follows is how institutions present each topic online, from what I read or found; it is a map of whose voices exist, not museum text.

**The VOC and the Indies.** The Dutch archives (Nationaal Archief, AMH, Rijksmuseum) now present the VOC with explicit language of conquest and exploitation (the Rijksmuseum's page speaks of subjugation, exploitation and human trafficking). ANRI's Sejarah Nusantara presents the same archives as Indonesia's own heritage. The Banda conquest of 1621 is the sharpest case (*general knowledge*): show the Dutch record, the Bandanese loss and the academic accounts, labelled.

**The Java War, the Aceh War, Lombok 1894 and Bali 1906–1908.** Indonesian national history presents Diponegoro, the Acehnese leaders and the Balinese *puputan* as resistance and heroism (the national-hero lists, *general knowledge*); Dutch museums now present the objects taken as war booty (Rijksmuseum, Wereldmuseum). The returned Lombok treasure is the link between the two.

**The Japanese occupation and the Revolution (1942–1949).** NIOD and the ODGOI programme present Dutch academic findings, including extreme violence by Dutch forces; Indonesian official history presents the Revolution as the war of independence from the 17 August 1945 proclamation; the Netherlands accepted that date in 2023 (*general knowledge*). The *bersiap* violence against Indo-Europeans, Chinese Indonesians and others in 1945–1946 is told in Dutch and academic sources and is contested in naming (*general knowledge*). Each needs its labelled voice.

**1965–66.** The state's memorials (Lubang Buaya, Monas's dioramas) present the New Order account; Komnas HAM's 2012 report and the 2023 presidential acknowledgement present official findings of gross violations; academic historians (McGregor and others) and the US documents (National Security Archive) present other readings. Victims' associations exist; take them only through academic and UN sources, labelled. Casualty figures are ranges, attributed.

**Aceh (1976–2005).** The Helsinki agreement of 2005, the EU-led Aceh Monitoring Mission and KKR Aceh's findings are the official and international record; Indonesian military and Acehnese perspectives are told through academic sources, labelled.

**Papua.** The UN's 1969 Act of Free Choice report and General Assembly resolution, the Indonesian official account, the Dutch archives of New Guinea (1949–1962) and academic studies (the Dutch NIMH and others, *general knowledge*); Papuan perspectives through academic and church sources, labelled. PACE presents Papuan material culture and repatriation.

**East Timor (1975–2002).** *Chega!* (the Timorese truth commission), the bilateral CTF report, UN records and the AMRT; Indonesian official accounts. Two commissions with different mandates and conclusions: show both.

**The 2004 tsunami.** Not contested as such, but its victims, the reconstruction (BRR, the international agencies) and the end of the Aceh conflict that followed are told by official, UN and Japanese and Indonesian academic archives.

**Pattern across all of them:** each institution presents one perspective on its own site, in its own language. The museum's contribution is to put them **side by side**, labelled, cited and dated, in a `perspectives` block on the event record.

## 5. The gap no digital museum fills today

1. **One story from Sangiran to today**, in which the Islamic centuries are the heart: Samudera Pasai, the Wali Songo and Demak, Aceh, Banten, Cirebon, Mataram, Ternate and Tidore, Gowa-Tallo and Bone, Banjar, Palembang, Siak and Riau-Lingga; the pesantren, the tarekat, the hajj, the kitab in Jawi and Pegon; the Islamic organisations of the 20th century. Today these live in manuscript projects and academic books, not in a museum.
2. **Every people and faith as a full strand:** the Javanese, Sundanese, Malays, Minangkabau, Acehnese, Bugis and Makassarese, Madurese, Batak, Dayak, Balinese, Sasak, Toraja, the peoples of Nusa Tenggara, Maluku and Papua, Chinese, Hadrami and Indian Indonesians; Christians, Hindus, Buddhists, Confucians and the indigenous faiths. No portal I reached joins them.
3. **Objects joined to their places and journeys:** the Indonesian objects in Leiden, Amsterdam, London, Paris, Singapore and New York, joined to where they were made and how they left.
4. **Open licences:** almost nothing Indonesian-run that I read is openly licensed; our CC0 data and CC BY-SA prose would be a first. The Nationaal Archief's CC0 photos, the Rijksmuseum's CC0 data and the Tropenmuseum's Commons release show it can be done.
5. **Durability and reach:** the national registers are geo-blocked, the main archive and library bar us, and memorial domains are being lost. A static museum in git, readable from anywhere, outlives them.
6. **An English-language front door:** English Wikipedia has no article on the IHA, BQMI, the KAA museum or the Lombok treasure; the Indonesian articles are much fuller. The museum can be the English reader's way in, from cited Indonesian sources.

## 6. Indonesia's copyright law: what is free

From Law No. 28 of 2014 on Copyright (Undang-Undang Nomor 28 Tahun 2014 tentang Hak Cipta), as transcribed on Indonesian Wikisource ([page](https://id.wikisource.org/wiki/Undang-Undang_Republik_Indonesia_Nomor_28_Tahun_2014), read today; check against the State Gazette or WIPO Lex before relying on it). Translations are mine.
- **Article 42 (no copyright):** "There is no copyright in works consisting of: (a) the results of open meetings of state institutions; (b) laws and regulations; (c) state speeches or speeches of government officials; (d) court decisions or judges' rulings; and (e) holy books or religious symbols."
- **Article 43(b):** publishing, distributing, communicating or reproducing anything done "by or on behalf of the government" is not an infringement, unless declared protected by law, by a statement on the work, or when the work is published (the article goes on). So official publications are free to reuse unless marked otherwise; check each.
- **Article 38:** copyright in **traditional cultural expressions** is held by the State; the State must inventory and maintain them; their use "must respect the values living in the community that carries them". **Article 60(1):** that State copyright has no time limit. This touches batik motifs, wayang, songs and dances: describing and showing them is fine, but present them with respect to their communities, and never claim a motif as ours.
- **Article 58 (term):** books and other writings, lectures and speeches, teaching aids, songs and music, drama, dance, choreography, **wayang** and pantomime, fine art (paintings, drawings, carvings, **calligraphy**, sculpture), architecture, maps and **batik** art: the author's life plus **70 years**, from 1 January of the following year; joint works, 70 years after the last author's death; works held by a legal entity, **50 years** from first publication.
- **Article 59:** photographs, portraits, films, video games, computer programs, typographic arrangements, translations and adaptations, databases and compilations: **50 years** from first publication; applied art: 25 years.
- **Article 60(2–3):** works of unknown authors held by the State or by the publisher: 50 years from first publication.
- **What it means for us:** Indonesian laws, decrees, court decisions and official speeches (Sukarno's and later presidents' state speeches, the 1945 proclamation as a state document) are free to quote and translate. Photographs published before 1976 are out of copyright in Indonesia (50 years), but US and EU terms may differ: record both. The Qur'an being outside copyright (Article 42(e)) does not change the museum's rule: Qur'an text comes only from the frozen Tanzil files.

## 7. Harvestable, read-and-cite, link-only

**Harvestable** (open licence, robots allow; screen every title; credit anyway; CC BY and CC BY-SA material stays out of CC0 `data/`):
1. **Nationaal Archief photographs** (400,000+ under CC0, scans and metadata), filtered to Indonesia; withhold the dead and identifiable prisoners.
2. **Rijksmuseum metadata** (CC0/PD; CC BY 4.0 where marked) through data.rijksmuseum.nl. **Not its images** (iiif.micr.io bars ClaudeBot).
3. **Tropenmuseum images on Wikimedia Commons** (CC BY-SA 3.0 per file), and the **KITLV/Leiden donations** (public domain), and the **BL Yogyakarta manuscripts on Commons** (check each file's licence), all **behind the Commons queue**.
4. **Leiden Digital Collections items** whose own statement is public domain or open, at crawl-delay 10.
5. **Indonesian laws and official texts** (Article 42) from Wikisource and other allowed hosts.
6. **Wikidata** (CC0) and Wikipedia (CC BY-SA 4.0, entity facts only).
7. **Museum open-access data already on the drive** (the Met, Cleveland) filtered to Indonesia with `copy_from_country.py`; the **Art Institute of Chicago's** CC0 records.
8. **Internet Archive lontar** with an open licence on the item, **behind the archive.org queue**.
9. **Open Beelden** items marked CC BY-SA or CC0 (check each).
10. **US government documents** in the National Security Archive's Indonesia postings (public domain), item by item, screened (the site names a blocked organisation elsewhere).

**Read and cite** (readable today; all rights reserved, no licence, or licence unread):
Museum Nasional; Museum Sonobudoyo; the Museum of the Asian-African Conference; the Aceh Tsunami Museum; the Aceh Tsunami Archive; KKR Aceh; LPMQ/BQMI; Museum MACAN; Satu Data Indonesia (per dataset); BPS figures (as facts); the Colonial Collections Datahub (facts and ids; data licence unread); the Atlas of Mutual Heritage; KITLV; Stichting Papua Erfgoed; the British Library (site text CC BY; images per item); the Malay Concordance Project; ANU Library; chegareport.net and the McMaster PDFs; the Library of Congress; Cornell eCommons; SOAS; the Musée du quai Branly; Roots.gov.sg; Wikipedia.

**Link-only** (never harvested under any name):
- *ClaudeBot barred by name:* ANRI, SIKN, Sejarah Nusantara, Indonesiana, Kraton Yogyakarta, Komnas HAM, IVAA, DREAMSEA, the Wereldmuseum's collection site, the Rijksmuseum's image host, UNESCO (WHC, ICH), the British Museum, SEADL, Trove.
- *Every agent barred, or every agent but named search engines:* kebudayaan.go.id, Manassa, Delpher.
- *Robots refused (403/429):* Perpusnas, BPS's main site, JDIH BPK, Europeana's web front, ind45-50.org, NIOD, the Met, the Smithsonian, Gallica, the QDL.
- *Geo-blocked:* the IHA portal, the Cagar Budaya register, the museum registry, ESI, Dapobud and the ministry repository.
- *Bot challenge or empty answer today:* Khastara, the Endangered Archives Programme, the UN Digital Library (all allow us in `robots.txt`; recheck in a browser before deciding).
- *By the brief:* Google Arts & Culture.
- *Lost domains (never link):* museumtsunami.id, amrtimor.org, cavr-timorleste.org; and every `kemdikbud.go.id` address (dead).

## 8. For the founder

Contact and accounts are outward-facing and the founder's decision; none has been made.
1. **BPS WebAPI key:** registration is an account creation. Worth it for province-level population, religion and language figures.
2. **The Ministry of Culture / IHA:** ask for an export of the national Cagar Budaya register (name, rank, number, regency, at regency precision) and the WBTb list, and for an IP exception or a public mirror of the geo-blocked portals. Never use a VPN or proxy to get round the block.
3. **ANRI and DREAMSEA:** both bar ClaudeBot through Cloudflare's managed list. Ask whether they would allow islam.museum's research agent, or supply inventories directly.
4. **The Wereldmuseum:** it barred ClaudeBot from its collection site on 22 December 2026; ask whether its Indonesian object data can be supplied through the Colonial Collections Datahub under an open licence.
5. **The Colonial Collections Consortium:** confirm the datahub's data licence, and whether our museum can link its object pages to the datahub's community narratives.
6. **Nothing over 2 GB** was met or queued.

## 9. Sensitive areas

- **Looted and returned objects:** record the holder's provenance and every return (2023, 2024) with its decision; never "gift" for war booty.
- **Human remains:** Toraja burials and effigies, Asmat ancestor skulls, Dayak and Papuan trophy heads, and colonial skull collections in Dutch museums are records with `human_remains: true` where the source says so; no photographs from colonial expeditions (brief). Fossils (Sangiran, Flores) are fine.
- **Prophets and Companions:** wayang menak, Javanese and Islamic paintings of prophets (Yusuf, Adam, Muhammad) and Christian church art in Flores, Maluku and Papua that depicts prophets: keep the record, mark `image_withheld: "depicts-prophet-or-companion"`, download no image. Wayang of the Hindu epics is fine (brief).
- **1965–66, Aceh, Papua and East Timor:** casualty ranges with sources; no photographs of the dead, exhumations or identifiable detainees; coordinates of mass graves at district level at most; no personal records of the living.
- **Bomb attacks:** official and UN sources, events and victims, no perpetrator group named (brief).
- **Holy places outside towns:** keramat graves, indigenous-faith sites, temples in use: town or regency precision unless the place is a public monument.
- **Testimony:** tsunami, conflict and internment testimonies are personal data: cite published, consented excerpts only.

## 10. Things to avoid

- **Branding:** never use the IHA's, a ministry's, a palace's, a museum's or a religious body's name, logo or colours, and never look like an official Indonesian site.
- **Images:** none from the Rijksmuseum's image host, the Wereldmuseum's collection site, DREAMSEA, ANRI, Google Arts & Culture, the Aceh Tsunami Archive, IVAA, MACAN, or any item without an open statement.
- **Licence mixing:** CC BY-SA (Tropenmuseum on Commons, Wikipedia) and CC BY (Rijksmuseum's marked items, BL text) cannot go into CC0 `data/`. Cite, restate facts, keep ids.
- **Dead and lost links:** every `kemdikbud.go.id` address; museumtsunami.id; amrtimor.org; cavr-timorleste.org; cnc.tl; the old BL Asian and African blog address.
- **Unverified figures** (check before publication): IHA's 18 museums and 34 sites; the 460 and 742 national cultural properties; Khastara's 7,987 and 13,318; DREAMSEA's 2,170/129,478 and 8,790/164; EAP's 13 or 18 projects; the BL's 75 or 76 Yogyakarta manuscripts and 30,000 images; the 472 returned objects (478 with Sri Lanka); the Tropenmuseum's 369,000 and 216,000; the Leiden 2,400 and 3,000 donations; the lontar 477 and 3,000; the UNESCO ICH total; the Memory of the World years; the Aceh Tsunami Museum's opening date.
- **Designated organisations:** the hard block applies in full. Nothing in this survey names or links one; none of the projects surveyed is by or sympathetic to one; the one site whose pages name one (the National Security Archive) is flagged for screening.

## 11. Open checks for a browser session

- **Geo-blocked ministry portals:** the IHA portal, the Cagar Budaya register, the museum registry, ESI, Dapobud: their content and licences, from inside Indonesia or by export (§8); and WBTb's new address.
- **Bot-challenged hosts:** Khastara (holdings, licence), the Endangered Archives Programme (Indonesian project list and reuse terms), the UN Digital Library (A/7723), Europeana's API (counts for "Indonesia OR Indonesië OR Nederlands-Indië OR Hindia Belanda", Java, Sumatra, Bali, Aceh, Papua, Batavia).
- **Licences to read:** the Colonial Collections Datahub's data; the Atlas of Mutual Heritage's images; PACE's "Gebruik en rechten" page; Open Beelden's Indies films; the BL's image terms for the Yogyakarta and Malay manuscripts; GLOBALISE's data (after 4 January 2027); the Internet Archive lontar items; Satu Data datasets.
- **Addresses to find:** the AMRT's current portal (Fundação Mário Soares), the Centro Nacional Chega!'s site, Monas's official page, the Borobudur and Prambanan units' new pages, the Monumen Pancasila Sakti's page.
- **Facts to confirm:** the Museum Nasional fire date and the IHA's museum list; the VOC archives' Memory of the World year; Indonesia's UNESCO ICH total; KITLV's transfer to Leiden (2014); the Bayt Al-Qur'an's opening year.
- **Copyright law:** check the Wikisource transcription of Law No. 28 of 2014 (Articles 38, 42, 43, 58–60) against the State Gazette (Lembaran Negara 2014 No. 266, *general knowledge*) or WIPO Lex.
