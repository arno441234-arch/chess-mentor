#!/bin/bash
# Все проверки сайта. Запуск: bash tests/run_all.sh  (нужны node и playwright с chromium)
cd "$(dirname "$0")"
# на Mac нет команды timeout — тогда запускаем без ограничения времени
command -v timeout >/dev/null || timeout() { shift; "$@"; }
LOGS=$(mktemp -d); BAD=0
# проверки независимы: запускаем одновременно, вывод печатаем по порядку
run() { T0=$SECONDS; for t in $1; do { timeout 300 node $t.js > "$LOGS/${t//\//_}" 2>&1; c=$?; echo "секунд: $((SECONDS-T0))" >> "$LOGS/${t//\//_}"; echo "код выхода: $c" >> "$LOGS/${t//\//_}"; } & done; wait
  for t in $1; do f="$LOGS/${t//\//_}"; echo "-- $t"; tail -${LINES_MAX:-12} "$f"; if ! tail -1 "$f" | grep -q ': 0$' || grep -q '✗' "$f"; then BAD=$((BAD+1)); echo "!!! НЕ ПРОЙДЕНО: $t"; fi; done; }
echo "== правила, движок, вилки, задачи"; run "audit/engine audit/fork audit/extra audit/puzzles audit/gen"
echo "== браузерные тесты (сервер Supabase подменён заглушкой)"; run "audit/perft audit/coach browser/smoke browser/tasks browser/plan_resume browser/plan_advanced browser/pawn_war browser/log browser/game_coach browser/puzzles browser/tournament browser/age browser/auto"
echo "== скорость и работа без интернета (отдельно: другие проверки мешают замеру)"; run "browser/offline"
echo; if [ $BAD = 0 ]; then echo "ИТОГ: все проверки пройдены"; else echo "ИТОГ: не пройдено проверок: $BAD"; fi
echo "полная проверка позиций уроков (долго, ~5 мин): node tests/audit/audit.js 3 > /tmp/pass.txt"
[ $BAD = 0 ]
