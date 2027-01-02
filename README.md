# ШахМатика (раньше «Шахматный наставник») — сайт со входом по почте

Статический сайт (HTML + JS) с хранением прогресса в Supabase. Сборка не нужна.

## Файлы
- `index.html`, `app.js` — страница и логика
- `content.js`, `content2.js` — уроки, задания, дебюты
- `chess.js` — правила шахмат (chess.js 0.10.3, лицензия BSD в `chess.js.LICENSE.txt`)
- `engine.js` — собственный шахматный движок (соперник и тренер)
- `puzzles.js` — 4300 задач из открытой базы [Lichess](https://database.lichess.org) (лицензия CC0)
- `fonts/` — Nunito и Noto Sans Symbols 2 (лицензия OFL), `sw.js` — работа без интернета
- `supabase.js` — клиент Supabase 2.120.0 (лицензия MIT в `supabase.js.LICENSE.txt`)
- `config.js` — адрес и публичный ключ проекта Supabase
- `supabase.sql` — таблица прогресса и правила доступа

## Настройка Supabase (один раз)
1. Создать проект на supabase.com.
2. SQL Editor → New query → вставить `supabase.sql` → Run.
3. Authentication → Sign In / Providers → Email: включён. Пока нет своего почтового сервиса — выключить «Confirm email».
4. Project Settings → API: скопировать Project URL и публичный ключ (anon / publishable) в `config.js`.
   Секретный ключ (service_role / secret) никуда не вставлять.
5. Authentication → URL Configuration → Site URL: адрес сайта.

## Перед общим запуском
- Подключить свой SMTP (Authentication → Emails → SMTP) и включить «Confirm email» и восстановление пароля.
- Проверить требования закона о персональных данных детей.
