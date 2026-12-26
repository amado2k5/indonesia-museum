#!/bin/sh
# Indonesia source resolver, 26 Dec 2026. NOT STARTED. archive.org: one download at a time, machine-wide.
# Pass the pid of the last archive.org waiter (Indonesia's books waiter was 9083 on 26 Dec 2026):
#   nohup sh scripts/run/indonesia_res_books_after_books.sh 9083 > logs/res-books-wait.log 2>&1 &
cd /Volumes/LaCie/indonesia-museum-raw || exit 1
[ -n "$1" ] || { echo "give the pid to wait for"; exit 1; }
export MUSEUM_RAW=/Volumes/LaCie/indonesia-museum-raw
while kill -0 "$1" 2>/dev/null; do sleep 60; done
BOOKS_COPY_FROM=/Volumes/LaCie/syria-museum-raw:/Volumes/LaCie/iraq-museum-raw:/Volumes/LaCie/turkey-museum-raw:/Volumes/LaCie/morocco-museum-raw:/Volumes/LaCie/egypt-museum-raw \
  HARVEST_MANIFEST=res-books python3 -u scripts/books.py indonesia-res >> logs/res-books.log 2>&1
