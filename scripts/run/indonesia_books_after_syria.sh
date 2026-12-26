#!/bin/sh
# Indonesia books helper, 26 Dec 2026. archive.org takes one download at a time machine-wide. Queue: Turkey's books.py
# (pid 99464) -> Iraq's books waiter (74215) -> Syria's resolution queue (85274) -> Syria's books waiter (6422, which also
# runs Syria's page index). Wait for those, then for any other country's books.py or res_books queue (argv tokens
# compared, not a pattern on this script's own text), then fetch Indonesia's list. Items another country already holds
# are copied (BOOKS_COPY_FROM). Then IA's page index is built. Resume: run this file again (books.py resumes from its manifest).
cd /Volumes/LaCie/indonesia-museum-raw || exit 1
export MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw
for p in 99464 74215 85274 6422; do
  while kill -0 $p 2>/dev/null; do sleep 120; done
  echo "$p ended $(date)"
done
other_ia() {
  ps -axo args= | awk '{for(i=1;i<NF;i++) if ($i ~ /(^|\/)scripts\/books\.py$/ && $(i+1) != "indonesia") f=1; for(i=1;i<=NF;i++) if ($i ~ /res_books_after/) f=1} END{exit !f}'
}
while other_ia; do sleep 120; done
echo "start books.py indonesia $(date)"
BOOKS_COPY_FROM=/Volumes/LaCie/syria-museum-raw:/Volumes/LaCie/iraq-museum-raw:/Volumes/LaCie/turkey-museum-raw:/Volumes/LaCie/morocco-museum-raw:/Volumes/LaCie/egypt-museum-raw \
  HARVEST_MANIFEST=books python3 -u scripts/books.py indonesia >> logs/books.log 2>&1
echo "books.py indonesia ended $(date)"
python3 -u scripts/index_ia_books.py indonesia >> logs/index-ia-books.log 2>&1
echo "index ended $(date)"
