I am building a free, non-commercial digital museum of the whole history of Indonesia (indonesia.islam.museum, part of
islam.museum): today's Indonesia in every era and on every island, Papua included, from Homo erectus at Sangiran and
the cave art of Sulawesi to today; East Timor up to 2002. Its first version will be written in English, but it must
stand on Indonesian, Malay (in Jawi and Latin), Javanese, Old Javanese (Kawi), Sundanese, Balinese, Buginese, Dutch,
Arabic, Portuguese and Chinese sources. Please search the web, Google Books and Indonesian, Dutch and Malaysian
library sites for sources we can download and reuse.

## What I need most

1. **Malay, Javanese and Arabic texts of the archipelago, in public-domain printed editions or scans:** the Hikayat
   Raja Pasai, the Sejarah Melayu, the Hikayat Aceh, the Bustan al-Salatin of al-Raniri, the Tuhfat al-Nafis, the
   Babad Tanah Jawi, the Babad Diponegoro, the Serat Centhini, the Nagarakretagama (Kern, Pigeaud), the Pararaton
   (Brandes 1896), the Sundanese Carita Parahyangan, the La Galigo (Matthes), the works of Hamzah Fansuri,
   al-Singkili, Yusuf al-Makassari, al-Palimbani and Nawawi al-Bantani, the Undang-Undang Melaka. For each, the
   edition, its date, where a scan can be downloaded, and whether it is free.
2. **Inscriptions and the early kingdoms in public-domain editions:** the Kutai yupa, the Tarumanagara and
   Srivijaya inscriptions (Kedukan Bukit, Talang Tuo, Kota Kapur), the Canggal and Kalasan inscriptions, Krom's and
   Stutterheim's works, Brandes, Cohen Stuart's Kawi Oorkonden (1875), the Oudheidkundig Verslag, the reports of the
   Oudheidkundige Dienst, van Erp on Borobudur, the Chinese sources on Srivijaya and Java in old translations
   (Groeneveldt 1880).
3. **19th- and early 20th-century scholarship and travel** (many are public domain): Raffles' History of Java,
   Marsden's History of Sumatra, Crawfurd's History of the Indian Archipelago, Valentijn's Oud en Nieuw Oost-Indiën,
   Rumphius, Wallace's The Malay Archipelago, Snouck Hurgronje's The Achehnese and Mekka, Veth's Java, Kartini's
   letters (1911), the Encyclopaedie van Nederlandsch-Indië, the BKI and TBG journals, the Koloniaal Verslag. Which
   are free to download (Internet Archive, HathiTrust, Google Books, KITLV/Leiden, the Malay Concordance Project,
   Sastra.org), and which are public domain? Give the author's death year where it matters.
4. **Indonesian official sources.** Find what Law No. 28 of 2014 on Copyright says (Article 42 on laws and official
   texts; Article 38 on traditional cultural expressions; the terms of protection), and where these can be
   downloaded, with their terms: the 1945 Constitution and its four amendments, the 1949 and 1950 constitutions, the
   Proclamation, the State Gazette (Lembaran Negara) and the JDIH law portals, the BPS census results and yearbooks,
   Satu Data Indonesia, and the Indonesian open-data portals.
5. **Indonesian libraries, archives and universities online:** Perpustakaan Nasional (Khastara), the national
   archive ANRI, the Kraton libraries of Yogyakarta and Surakarta, Universitas Indonesia and UGM repositories, the
   Garuda journal portal (open-access Indonesian journals and their licences), the Lontar Foundation, the Indonesian
   Wikisource. What can be downloaded, and on what terms? Say where a site blocks automated access.
6. **Communities of Indonesia:** open collections on the Javanese, Sundanese, Malays, Minangkabau, Acehnese, Bugis
   and Makassarese, Batak, Dayak, Balinese, Toraja, the peoples of Nusa Tenggara, Maluku and Papua, Chinese
   Indonesians, Arab (Hadrami) Indonesians; Islam (NU, Muhammadiyah, the pesantren), Christians, Balinese Hinduism,
   Buddhists, Confucians and indigenous faiths. Mark which side each source comes from where history is contested.
   For 1965–66, East Timor, Aceh and Papua, give only UN, academic, official and heritage sources framed on the
   people.
7. **Photographs, postcards and film before 1930**, and open photographic archives: Woodbury & Page, Kassian
   Cephas, the KITLV image collection, the Tropenmuseum, the Nationaal Archief, the Leiden University Libraries,
   Europeana, the Library of Congress, the Colonial Collections Datahub, early film in the Eye Filmmuseum (open
   items only).
8. **Archaeology, natural history and heritage data:** open reports and data for Sangiran, Liang Bua, the Maros-
   Pangkep caves, Trowulan, Borobudur and Prambanan, Muara Jambi, Gunung Padang; the Global Volcanism Program for
   Tambora and Krakatau; tsunami and earthquake data; heritage-damage assessments; VOC shipping and archive databases
   (the Dutch Asiatic Shipping database, the VOC archives' open inventories).

## How to answer

**Return the answer as a JSONL file**: one JSON object per line, in a code block in this chat (not as a separate
file). Every object has these fields (null when not known):

`id, name, institution, home_url, category, periods, themes, content_types, languages, approx_volume, access_method,
endpoint, indonesia_filter, example_request, auth, rate_limit, robots_or_terms_on_crawling, reuse_class, license,
pd_basis, license_detail, attribution_required, terms_url, terms_quote, verified, priority, notes`

- `reuse_class` is `reuse` (we may republish it: public domain, CC0, CC BY, CC BY-SA, official texts),
  `read-and-cite` (we may read and cite it but not republish it) or `link-only`.
- For an Internet Archive item, put its identifier in `endpoint` and its `date` and `possible-copyright-status` in
  `notes`. For a HathiTrust item, give its full-view record URL and its rights code (for example `pd` or `pdus`). For a
  Delpher or Leiden item, give its persistent identifier.
- Only give an item you actually found today. Mark `verified: true` only for what you opened.
- Leave out pirated copies and shadow libraries, and anything produced by, about or sympathetic to extremist or
  designated terrorist organisations; do not name any such organisation, not even to exclude it.
- Aim for at least 100 items, most valuable first.
