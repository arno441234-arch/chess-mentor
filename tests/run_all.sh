#!/bin/bash
# Все проверки сайта. Запуск: bash tests/run_all.sh  (нужны node и playwright с chromium)
cd "$(dirname "$0")"
set -o pipefail
# на Mac нет команды timeout — тогда запускаем без ограничения времени
command -v timeout >/dev/null || timeout() { shift; "$@"; }
echo "== правила шахмат (perft)"; node audit/perft.js | tail -3
echo "== вилки и двойные удары"; node audit/fork.js | tail -12
echo "== дополнительные задачи"; node audit/extra.js | tail -12
echo "== браузерные тесты (сервер Supabase подменён заглушкой)"
# тесты независимы: запускаем одновременно, вывод печатаем по порядку
LOGS=$(mktemp -d); TESTS="smoke tasks plan_resume plan_advanced pawn_war log game_coach"
for t in $TESTS; do { timeout 300 node browser/$t.js > "$LOGS/$t" 2>&1; echo "код выхода: $?" >> "$LOGS/$t"; } & done; wait
for t in $TESTS; do echo "-- $t"; tail -${LINES_MAX:-12} "$LOGS/$t"; done
echo "== полная проверка позиций уроков (долго, ~5 мин): node audit/audit.js 3 > /tmp/pass.txt"
