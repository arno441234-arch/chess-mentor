-- Отчёт для доработки сайта. Supabase → SQL Editor → вставить → Run.
-- Результат: таблица «раздел / что / сколько / подробности» за последние 14 дней.
with e as (select * from public.events where at > now() - interval '14 days')
select 'Итого' as раздел, type as что, count(*) as сколько, '' as подробности
  from e group by type
union all
select 'Трудное задание', data->>'title' || ' · ' || left(data->>'q', 80), count(*),
       string_agg(distinct data->>'taps', ' / ')
  from e where type in ('wrong', 'skip') group by 1, 2
union all
select 'Дебют', data->>'id' || ', полуход ' || (data->>'k'), count(*), string_agg(distinct data->>'got', ' ')
  from e where type = 'op_wrong' group by 1, 2
union all
select 'Ошибка сайта', data->>'msg', count(*), string_agg(distinct coalesce(data->>'src', '') || ':' || coalesce(data->>'line', ''), ' ')
  from e where type = 'error' group by 1, 2
union all
select 'Партия', data->>'res', count(*), 'уровень ' || string_agg(distinct data->>'lvl', ',')
  from e where type = 'game_end' group by 1, 2
union all
select 'Наставник заметил', (data->>'k') || ' · ' || coalesce(data->>'x', ''), count(*), ''
  from e where type = 'observe' group by 1, 2
union all
select 'Опрос ребёнка', (data->>'h') || ' / ' || (data->>'a'), count(*), string_agg(distinct data->>'x', ', ')
  from e where type = 'survey' group by 1, 2
order by 1, 3 desc;
