#!/bin/bash
# Все проверки сайта. Запуск: bash tests/run_all.sh  (нужны node и playwright с chromium)
cd "$(dirname "$0")"
set -o pipefail
echo "== правила шахмат (perft)"; node audit/perft.js | tail -3
echo "== браузерные тесты (сервер Supabase подменён заглушкой)"
for t in smoke tasks plan_resume plan_advanced pawn_war log game_coach; do echo "-- $t"; timeout 300 node browser/$t.js 2>&1 | tail -6; done
echo "== полная проверка позиций уроков (долго, ~5 мин): node audit/audit.js 3 > /tmp/pass.txt"
