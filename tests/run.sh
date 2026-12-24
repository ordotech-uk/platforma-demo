#!/bin/sh
# Девять независимых частей, по три одновременно. Нужен Chrome или путь к нему в переменной CHROME.
cd "$(dirname "$0")/.." && mkdir -p tests/shots
printf '%s\n' 1440 1366 768 390 320 path1440 path390 keys fly | Q=1 xargs -P 3 -I{} node tests/test.mjs {}
