#!/bin/sh
# Indonesia's books, behind Christianity's (founder, 26 Dec 2026: "put christianity books ahead of indonesia"). It takes the
# place of indonesia_books_after_syria.sh (pid 9083) and indonesia_res_books_after_books.sh (pid 60115). archive.org takes one
# download at a time machine-wide: Iraq (74215, 85274) -> Syria (6422) -> Christianity (run-books.sh ... christianity) -> here.
# Resume: run this file again (books.py resumes from its manifest).
cd /Volumes/LaCie/indonesia-museum-raw || exit 1
export MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw
export BOOKS_COPY_FROM=/Volumes/LaCie/syria-museum-raw:/Volumes/LaCie/iraq-museum-raw:/Volumes/LaCie/turkey-museum-raw:/Volumes/LaCie/morocco-museum-raw:/Volumes/LaCie/egypt-museum-raw:/Volumes/LaCie/christianity-museum-raw
for p in 74215 85274 6422; do
  while kill -0 $p 2>/dev/null; do sleep 120; done
  echo "$p ended $(date)"
done
busy() {   # Christianity's waiter or run, or any other country's or religion's books job (argv tokens compared)
  ${PSLIST:-ps -axo args=} | awk '{r=0; for(i=1;i<=NF;i++){ if ($i ~ /(^|\/)run-books\.sh$/) r=1; if (r && $i=="christianity") f=1; if ($i ~ /(^|\/)scripts\/books\.py$/ && $(i+1) !~ /^indonesia/) f=1 }} END{exit !f}'
}
[ "$1" = test ] && { busy && echo busy || echo free; exit; }
free=0; while [ $free -lt 3 ]; do if busy; then free=0; else free=$((free+1)); fi; sleep 60; done
echo "start books.py indonesia $(date)"
HARVEST_MANIFEST=books python3 -u scripts/books.py indonesia >> logs/books.log 2>&1
echo "books.py indonesia ended $(date)"
HARVEST_MANIFEST=res-books python3 -u scripts/books.py indonesia-res >> logs/res-books.log 2>&1
echo "indonesia-res ended $(date)"
python3 -u scripts/index_ia_books.py indonesia >> logs/index-ia-books.log 2>&1
echo "index ended $(date)"
