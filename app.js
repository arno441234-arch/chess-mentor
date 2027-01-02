{
// ============ основа ============
const $ = s => document.querySelector(s);
const app = $('#app');
const FILES = 'abcdefgh';
const GL = { k: '\u265A', q: '\u265B', r: '\u265C', b: '\u265D', n: '\u265E', p: '\u265F' };
const VS = '\uFE0E';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// ============ возраст: форма занятия (docs/AGE.md — откуда что взято) ============
// Возраст задаёт ФОРМУ: длину, паузы, голос, подсказки, тон. ТРУДНОСТЬ задач задаёт рейтинг ученика, а не возраст.
// Если возраст не указан, работают средние настройки (AGE0) — как было раньше.
// mins — занятие, rest — пауза после стольких минут, les — новых уроков в день, moves — на сколько своих ходов вперёд считать,
// aim — насколько задачи легче рейтинга (−300 ≈ 85% успеха, −240 ≈ 80%, −190 ≈ 75%, −150 ≈ 70%, −110 ≈ 65%), show — после скольких ошибок показать ответ,
// auto — подсказка сама после первой ошибки, voice — читать вслух, tired — ошибок подряд до предложения отдохнуть, clock — часы в «Штурме»,
// warm — сначала поддержка, хвалить хорошие ходы, ask — тренер сначала просит найти опасность самому, t2 — «Мастерство» вместе с основами, op — дебют раз в N дней
const AGE0 = { id: '', name: '', mins: 15, rest: 0, les: 3, moves: 9, aim: -85, show: 3, auto: false, voice: true, tired: 0, clock: true, warm: false, ask: false, t2: true, op: 1, tour: 10 };
const AGES = [
  { id: 'a', from: 0, name: '5–6 лет', mins: 10, rest: 8, les: 1, moves: 1, aim: -300, show: 2, auto: true, voice: true, tired: 2, clock: false, warm: true, ask: false, t2: false, op: 3, tour: 15 },
  { id: 'b', from: 7, name: '7–8 лет', mins: 15, rest: 12, les: 2, moves: 2, aim: -240, show: 3, auto: false, voice: true, tired: 3, clock: false, warm: true, ask: false, t2: true, op: 2, tour: 15 },
  { id: 'c', from: 9, name: '9–10 лет', mins: 20, rest: 15, les: 3, moves: 3, aim: -190, show: 3, auto: false, voice: false, tired: 3, clock: true, warm: false, ask: false, t2: true, op: 1, tour: 10 },
  { id: 'd', from: 11, name: '11–13 лет', mins: 20, rest: 20, les: 3, moves: 4, aim: -150, show: 4, auto: false, voice: false, tired: 4, clock: true, warm: false, ask: true, t2: true, op: 1, tour: 10 },
  { id: 'e', from: 14, name: '14 лет и старше', mins: 30, rest: 30, les: 3, moves: 9, aim: -110, show: 4, auto: false, voice: false, tired: 5, clock: true, warm: false, ask: true, t2: true, op: 1, tour: 10 }
];
// храним только число лет и день, когда его указали; дату рождения не спрашиваем
const ageNow = () => S.age && S.age.y ? S.age.y + Math.max(0, Math.floor(-daysTo(S.age.at) / 365.25)) : 0;
const AG = () => { const y = ageNow(); return y ? AGES.slice().reverse().find(a => y >= a.from) : AGE0; };
// ребёнок сильнее своего возраста — считает дальше: за каждые 250 очков рейтинга сверх 750 ещё один ход
const deep = () => AG().moves + Math.max(0, Math.floor((pzRate() - 750) / 250) + (pzRate() >= 750 ? 1 : 0));
function setAge(y) {
  const first = !Object.keys(S.les).length; S.age = { y, at: today() }; const a = AG();
  if (first) { S.mins = a.mins; S.auto = a.voice; } // у тех, кто уже занимается, выбранные настройки не трогаем
  if (S.plan && !S.plan.done.some(Boolean) && !S.plan.pos) S.plan = null; document.body.dataset.age = a.id; save(); track('age', { y, band: a.id });
}
const AGE_OPT = () => '<option value="">Не указан</option>' + [5, 6, 7, 8, 9, 10, 11, 12, 13].map(v => `<option value="${v}" ${ageNow() === v ? 'selected' : ''}>${v} ${plural(v, 'год', 'года', 'лет')}</option>`).join('') + `<option value="14" ${ageNow() >= 14 ? 'selected' : ''}>14 лет и старше</option>`;
// хвалим за работу, а не за «ум»; старшим — спокойнее
const PRAISES = { kid: ['Молодец!', 'Отличная работа!', 'Здорово получилось!', 'Супер!', 'Вот это внимание!', 'Старание помогает!', 'Так держать!'], big: ['Верно.', 'Точный ход.', 'Хорошая работа.', 'Правильно.', 'Расчёт верный.'] };
const praise = () => pick(['d', 'e'].includes(AG().id) ? PRAISES.big : PRAISES.kid);
const CHEER = ['Почти!', 'Хорошая попытка!', 'Ты близко!', 'Ничего страшного!'];
// паузы: время занятия без перерыва (в памяти страницы)
let restAt = Date.now(), lastAct = 0, badRow = 0;
function active() { const n = Date.now(); if (n - lastAct > 3e5) { restAt = n; ses = []; quick = 0; } lastAct = n; } // отошёл больше чем на 5 минут — это и был отдых
const MOVES = ['Встань и потянись вверх, как ладья по вертикали — 5 раз.', 'Попрыгай, как конь: два шага вперёд и один в сторону — 6 раз.', 'Пройди по комнате, как слон, — наискосок туда и обратно.', 'Посмотри в окно на самый далёкий дом и досчитай до 20.', 'Сделай 8 приседаний и попей воды.'];
function restCard(why, next) {
  track('rest', { why, min: Math.round((Date.now() - restAt) / 6e4) }); badRow = 0; stopSpeak();
  const big = ['d', 'e'].includes(AG().id), mv = big ? 'Встань, пройдись и дай глазам отдохнуть пару минут.' : pick(MOVES), t = why === 'hard' ? 'Сейчас было трудно — это нормально' : 'Время размяться!';
  app.innerHTML = `<div class="done-box card"><div class="st">☕</div><h1>${t}</h1><p class="big">${mv}</p><p class="mute">После отдыха думать легче.</p><div class="row" style="justify-content:center"><button class="btn" id="rest-go" type="button">Продолжаем</button><button class="btn sec" id="hm" type="button">На сегодня хватит</button></div></div>`.replace('<div class="st">☕</div>', `<div class="st" style="font-family:'Noto Sans Symbols 2'">${GL.n}${VS}</div>`);
  if (S.auto) speak(t + '. ' + mv);
  $('#rest-go').onclick = () => { restAt = Date.now(); next(); }; $('#hm').onclick = () => { restAt = Date.now(); go('home'); };
}
const needRest = () => { const a = AG(); return !a.rest ? '' : a.tired && badRow >= a.tired ? 'hard' : Date.now() - restAt > a.rest * tune().rest * 6e4 ? 'time' : ''; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const STAR_SVG = '<svg class="star" viewBox="0 0 24 24"><path fill="#ffc21a" stroke="#8a5a00" stroke-width="1.2" d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.3l6.6-.8z"/></svg>';
const SPK = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zm-2.5-8.7v2.1a7 7 0 0 1 0 13.2v2.1a9 9 0 0 0 0-17.4z"/></svg>';
function isoD(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function today() { return isoD(new Date()); }
function addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return isoD(d); }
function daysTo(iso) { if (!iso) return null; const [y, m, d] = iso.split('-').map(Number); const t = new Date(y, m - 1, d); const n = new Date(); n.setHours(0, 0, 0, 0); return Math.round((t - n) / 864e5); }

// ============ хранение прогресса: аккаунт на сайте (Supabase) ============
const BLANK = { v: 1, ts: 0, name: '', tour: '', placed: false, known: {}, les: {}, puz: 0, games: { w: 0, d: 0, l: 0 }, days: {}, auto: true, openAll: false, rep: {}, lvl: '', mins: 15, plan: null, sk: {}, weak: {}, pz: { r: 0, n: 0, best: 0, h: {}, th: {}, seen: [] }, own: {}, storm: 0, snd: true, tq: 0, glvl: 1, gst: 0, age: null, rc: [], fb: [], obs: [] };
const fresh = () => JSON.parse(JSON.stringify(BLANK));
let S = fresh(), writing = false, again = false, view = 'home', user = null;
const CFG = window.CHESS_CONFIG || {};
const sb = (CFG.url && CFG.key && window.supabase) ? window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
let KEY = 'chessMentorProgress';
function loadLocal() { S = fresh(); try { const v = localStorage.getItem(KEY); if (v) S = Object.assign(fresh(), JSON.parse(v)); } catch (e) {} }
function save() {
  S.ts = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  pushDb(); chips();
}
let syncState = '';
function setSync(s) { syncState = s; const e = document.getElementById('sync'); if (e) e.textContent = s === 'err' ? 'Нет связи — прогресс сохранится позже' : ''; }
async function pushDb() {
  if (!sb || !user) return;
  if (writing) { again = true; return; }
  writing = true;
  try {
    const { error } = await sb.from('progress').upsert({ user_id: user.id, data: JSON.parse(JSON.stringify(S)), updated_at: new Date().toISOString() });
    setSync(error ? 'err' : 'ok'); if (error) console.warn('save', error.message);
  } catch (e) { setSync('err'); }
  writing = false;
  if (again) { again = false; pushDb(); }
}
async function pullDb() {
  if (!sb || !user) return;
  try {
    const { data, error } = await sb.from('progress').select('data').eq('user_id', user.id).maybeSingle();
    if (error) { setSync('err'); return; }
    if (data && data.data) applyRemote(data.data); else if (S.ts) pushDb();
    if (syncState === 'err') pushDb();
  } catch (e) { setSync('err'); }
}
// ============ журнал действий ============
// Каждое действие ребёнка — строка в таблице events. По ним видно трудные задания и ошибки сайта.
let LOGKEY = 'chessMentorLog', logQ = [], logBusy = false, taps = [];
function loadLog() { try { logQ = JSON.parse(localStorage.getItem(LOGKEY) || '[]'); } catch (e) { logQ = []; } }
function keepLog() { if (logQ.length > 1500) logQ = logQ.slice(-1500); try { localStorage.setItem(LOGKEY, JSON.stringify(logQ)); } catch (e) {} }
function track(type, data) {
  if (!user) return;
  const d = Object.assign({ v: view }, data || {});
  for (const k in d) if (typeof d[k] === 'string' && d[k].length > 300) d[k] = d[k].slice(0, 300);
  logQ.push({ at: new Date().toISOString(), type, data: d }); keepLog();
  if (logQ.length >= 15) flushLog();
}
async function flushLog() {
  if (!sb || !user || logBusy || !logQ.length || !navigator.onLine) return;
  logBusy = true;
  const batch = logQ.slice(0, 50);
  try {
    const { error } = await sb.from('events').insert(batch.map(r => ({ user_id: user.id, at: r.at, type: r.type, data: r.data })));
    if (!error) { logQ.splice(0, batch.length); keepLog(); }
    else console.warn('log', error.message);
  } catch (e) {}
  logBusy = false;
  if (logQ.length >= 50) flushLog();
}
setInterval(flushLog, 15000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushLog(); });
// последние нажатия — чтобы знать, что именно ребёнок выбрал при ошибке
document.addEventListener('pointerdown', e => {
  const el = e.target.closest && e.target.closest('[data-sq],button,[data-o],[data-r]'); if (!el) return;
  taps.push(el.dataset.sq || el.dataset.o || el.id || (el.textContent || '').trim().slice(0, 40)); if (taps.length > 4) taps.shift();
}, true);
window.addEventListener('error', e => track('error', { msg: String(e.message || ''), src: String(e.filename || '').split('/').pop(), line: e.lineno || 0, col: e.colno || 0 }));
window.addEventListener('unhandledrejection', e => track('error', { msg: 'promise: ' + String((e.reason && e.reason.message) || e.reason || '') }));

// Объединение прогресса с двух устройств: ничего пройденного не теряется.
function mergeProgress(a, b) {
  const nw = (a.ts || 0) >= (b.ts || 0) ? a : b, old = nw === a ? b : a;
  if (nw.resetAt && nw.resetAt >= (old.ts || 0)) return Object.assign(fresh(), nw);
  const r = Object.assign(fresh(), old, nw);
  r.placed = !!(a.placed || b.placed);
  r.known = Object.assign({}, old.known, nw.known);
  r.les = {};
  for (const id of new Set(Object.keys(a.les || {}).concat(Object.keys(b.les || {})))) {
    const x = (a.les || {})[id] || {}, y = (b.les || {})[id] || {};
    r.les[id] = { done: !!(x.done || y.done), stars: Math.max(x.stars || 0, y.stars || 0), at: [x.at || '', y.at || ''].sort()[1] };
  }
  r.rep = {};
  for (const id of new Set(Object.keys(a.rep || {}).concat(Object.keys(b.rep || {})))) {
    const x = (a.rep || {})[id] || {}, y = (b.rep || {})[id] || {};
    r.rep[id] = { clean: Math.max(x.clean || 0, y.clean || 0), runs: Math.max(x.runs || 0, y.runs || 0), last: [x.last || '', y.last || ''].sort()[1] };
  }
  r.days = Object.assign({}, a.days);
  for (const [k, v] of Object.entries(b.days || {})) r.days[k] = Math.max(r.days[k] || 0, v);
  r.games = {}; for (const k of ['w', 'd', 'l']) r.games[k] = Math.max((a.games || {})[k] || 0, (b.games || {})[k] || 0);
  r.puz = Math.max(a.puz || 0, b.puz || 0);
  // навыки: сколько раз решено чисто и с ошибкой
  r.sk = {};
  for (const id of new Set(Object.keys(a.sk || {}).concat(Object.keys(b.sk || {})))) {
    const x = (a.sk || {})[id] || {}, y = (b.sk || {})[id] || {};
    r.sk[id] = { ok: Math.max(x.ok || 0, y.ok || 0), bad: Math.max(x.bad || 0, y.bad || 0), at: [x.at || '', y.at || ''].sort()[1], run: ((x.at || '') >= (y.at || '') ? x.run : y.run) || 0 };
  }
  const uni = k => { const m = new Map(); (a[k] || []).concat(b[k] || []).forEach(x => m.set(x.at + (x.k || ''), x)); return [...m.values()].sort((x, y) => x.at - y.at); };
  r.fb = uni('fb').slice(-40); r.obs = uni('obs').slice(-60);
  // ошибки на повторение: берём более свежую запись
  r.weak = {};
  for (const id of new Set(Object.keys(a.weak || {}).concat(Object.keys(b.weak || {})))) {
    const x = (a.weak || {})[id], y = (b.weak || {})[id];
    r.weak[id] = !x ? y : !y ? x : (x.at || 0) >= (y.at || 0) ? x : y;
  }
  // рейтинг задач: берём с устройства, где решено больше; решённые задачи и историю объединяем
  const pa = Object.assign(fresh().pz, a.pz), pb = Object.assign(fresh().pz, b.pz), pm = pa.n >= pb.n ? pa : pb, po = pm === pa ? pb : pa;
  r.pz = Object.assign({}, pm, { best: Math.max(pa.best || 0, pb.best || 0), h: Object.assign({}, po.h, pm.h), seen: [...new Set(po.seen.concat(pm.seen))].slice(-400) });
  r.own = {};
  for (const id of new Set(Object.keys(a.own || {}).concat(Object.keys(b.own || {})))) { const x = (a.own || {})[id], y = (b.own || {})[id]; r.own[id] = !x ? y : !y ? x : (x.at || 0) >= (y.at || 0) ? x : y; }
  r.age = nw.age || old.age || null; if (!(nw.rc || []).length) r.rc = old.rc || [];
  r.storm = Math.max(a.storm || 0, b.storm || 0); r.tq = Math.max(a.tq || 0, b.tq || 0);
  r.plan = mergePlan(a.plan, b.plan, nw === a);
  r.ts = Math.max(a.ts || 0, b.ts || 0);
  return r;
}
// План дня с двух устройств: тот же план — объединяем сделанные шаги; разные — берём тот, где сделано больше.
function mergePlan(p, q, pNewer) {
  if (!p || !p.date) return q || null; if (!q || !q.date) return p;
  if (p.date !== q.date) return p.date > q.date ? p : q;
  const cnt = x => (x.done || []).filter(Boolean).length;
  if (p.pid !== q.pid) return cnt(p) !== cnt(q) ? (cnt(p) > cnt(q) ? p : q) : (pNewer ? p : q);
  const nwp = pNewer ? p : q, r = Object.assign({}, nwp);
  r.done = (p.done || []).map((d, k) => !!(d || (q.done || [])[k]));
  if (r.pos && r.done[r.pos.s]) r.pos = null;
  return r;
}
const canon = v => v && typeof v === 'object' && !Array.isArray(v) ? '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}' : JSON.stringify(v === undefined ? null : v);
const same = (x, y) => canon(x) === canon(y);
function applyRemote(remote) {
  const merged = mergeProgress(S, remote);
  const changed = !same(merged, S);
  S = merged;
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (!same(S, remote)) pushDb();
  if (changed) { chips(); if (view === 'home' || view === 'welcome' || view === 'loading') go('home'); }
}
// вернулись в приложение — подтянуть то, что сделано на другом телефоне
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pullDb(); });

// ============ озвучка ============
let tts = null;
const canSpeak = () => !!tts || 'speechSynthesis' in window;
function speak(text) {
  if (tts) { tts.speak(text, { language: 'ru', rate: 0.95 }).catch(() => {}); return; }
  if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'ru-RU'; u.rate = 0.95; speechSynthesis.speak(u); } catch (e) {} }
}
function stopSpeak() { if (tts) { try { tts.stop(); } catch (e) {} } else if ('speechSynthesis' in window) speechSynthesis.cancel(); }
const sayBtn = (id, label = 'Слушать') => `<button class="say" id="${id}" type="button" ${canSpeak() ? '' : 'hidden'}>${SPK}${label}</button>`;

// ============ курс: вычисления ============
const C = window.COURSE.concat(window.COURSE2 || []);
const OP = window.OPENINGS || [];
const trackOf = m => m.track || 1;
const modDone = m => !!S.known[m.id] || m.lessons.every(l => S.les[l.id] && S.les[l.id].done);
const modProgress = m => S.known[m.id] ? 1 : m.lessons.filter(l => S.les[l.id] && S.les[l.id].done).length / m.lessons.length;
// Основы — по порядку. Мастерство открывается, когда ребёнок знает, как ходят фигуры, и тоже идёт по порядку.
function modOpen(i) {
  if (S.openAll || i === 0) return true;
  const m = C[i], same = C.filter(x => trackOf(x) === trackOf(m)), k = same.indexOf(m);
  if (trackOf(m) === 2) { const base = C.find(x => x.id === 'moves'); if (base && !modDone(base)) return false; }
  return same.slice(0, k).every(modDone);
}
function nextLesson(track = 1) {
  for (const m of C) { if (trackOf(m) !== track || S.known[m.id]) continue; for (const l of m.lessons) if (!(S.les[l.id] && S.les[l.id].done)) return { m, l }; }
  return null;
}
const repOf = id => S.rep[id] || { clean: 0, runs: 0 };
const totalStars = () => Object.values(S.les).reduce((s, x) => s + (x.stars || 0), 0) + S.puz + OP.reduce((s, o) => s + Math.min(3, repOf(o.id).clean), 0);
const ruSan = san => san.replace(/^O-O-O/, '0-0-0').replace(/^O-O/, '0-0').replace(/[KQRBN]/g, c => ({ K: 'Кр', Q: 'Ф', R: 'Л', B: 'С', N: 'К' }[c]));

// ============ занятие на сегодня: план, память ошибок, продолжение ============
// Методика: маленькие шаги (метод «Шаги»), сначала разминка — вспомнить вчерашние ошибки,
// потом новое. Примерно 70% заданий — новые, 30% — повторение ошибок и похожие задачи.
// Ошибка возвращается через 1, 2, 4 и 7 дней (интервальное повторение); решил чисто 4 раза — выучено.
const GAP = [1, 2, 4, 7];
const TASKS = {};
C.forEach(m => m.lessons.forEach(l => l.tasks.forEach((t, k) => { TASKS[l.id + '#' + k] = { t, l, m }; })));
(window.MATE_POOL || []).forEach((f, k) => { TASKS['pool#' + k] = { t: { t: 'move', q: 'Поставь мат в один ход.', fen: f, goal: 'mate' }, l: null, m: C.find(x => x.id === 'mate') }; });
// дополнительные задачи к урокам: fork#x0, fork#x1…
Object.entries(window.EXTRA || {}).forEach(([sk, ts]) => { const l = C.flatMap(m => m.lessons).find(x => x.id === sk); if (l) ts.forEach((t, k) => { TASKS[sk + '#x' + k] = { t, l, m: C.find(m => m.lessons.includes(l)) }; }); });
const skillOf = id => id.startsWith('pool#') ? 'mate3' : id.startsWith('gen#') ? id.split('#')[1] : id.split('#')[0];
const lessonById = id => { for (const m of C) for (const l of m.lessons) if (l.id === id) return { m, l, mi: C.indexOf(m), li: m.lessons.indexOf(l) }; return null; };
// Зеркальный вариант задания (доска отражена слева направо): та же идея, другая картинка.
// Только там, где текст не называет клеток и сторон, и нет рокировки или взятия на проходе.
const MIR = sq => sq.replace(/[a-h]/g, c => FILES[7 - FILES.indexOf(c)]);
function mirrorTask(t) {
  if (!t || !t.fen || t.t === 'quiz') return null;
  const f = t.fen.split(' ');
  if ((f[2] && f[2] !== '-') || (f[3] && f[3] !== '-')) return null;
  if (/[a-h][1-8]|[a-h]-|вертикал|горизонтал|фланг|лев|прав|угол|угл|край|ферзев|королев/i.test((t.q || '') + ' ' + (t.hint || ''))) return null;
  f[0] = f[0].split('/').map(r => r.split('').reverse().join('')).join('/');
  const n = Object.assign({}, t, { fen: f.join(' ') });
  if (t.ans) n.ans = t.ans.map(a => MIR(a.slice(0, 4)) + a.slice(4));
  if (t.from) n.from = MIR(t.from);
  if (t.stars) n.stars = t.stars.map(MIR);
  return n;
}
// ============ новые задания по ошибкам ============
// Слабая тема → новое задание, которого ученик ещё не видел. Простые темы программа придумывает сама (genTask),
// тактику берёт из puzzles.js по теме. Номер gen#тема#число всегда даёт одно и то же задание — его можно повторить и на другом устройстве.
const GEN_SK = ['board1', 'board2', 'board3', 'tour3', 'rook', 'bishop', 'queen', 'king', 'knight', 'pawn', 'cap1', 'cap2', 'cap3', 'think2', 'check1', 'check2'];
const THEME_OF = { mate1: 'm1', mate2: 'm1', mate3: 'm1', eg2: 'm1', fork: 'fk', double: 'fk', pin: 'pn', think1: 'dm', think2: 'hg', think3: 'hg', cap2: 'hg', cap3: 'hg', promo: 'pr', str3: 'pr', m2a: 'm2', m2b: 'm2', eg3: 'eg', eg4: 'eg' };
function posFen(pos, turn) {
  const rows = []; for (let r = 8; r > 0; r--) { let s = '', e = 0; for (const f of FILES) { const p = pos[f + r]; if (!p) e++; else { if (e) s += e; e = 0; s += p; } } rows.push(s + (e || '')); }
  return rows.join('/') + ' ' + turn + ' - - 0 1';
}
// взятия: только номера, где движок подтвердил, что взятие — лучший ход с большим запасом (список проверяет tests/audit/gen.js)
const CAP_SEEDS = 'b p w 1h 2g 31 38 4e a1 af bs bz c6 cd ck cy dc dj ei ep ew fa fh h1 ie jd k5 kc kx l4 lb lp lw ma mo n2 nn o1 of ps pz qk r5 rj rq rx s4 sb th to un vf we wl ws xd xy yx zi 10o 112 12m 13s 14d 14y 16w 173 17o 182 191 19m 1a7 1al 1c5 1d4 1dw 1fg 1hs 1ik 1j5 1kb 1lv 1o0 1oe 1oz 1py 1qc 1ri 1s3 1sa g n 2l 3k 5i 6a 79 7u 81 88 8m 97 a6 ar bc d3 e2 eg f1 fm h6 hd hr ij kv lg nz or oy pj q4 qb ro su t1 t8 tm tt u7 ul v6 xp yh zu 108 11z 12d 12k 12y 13c 13q 153 162 16u 178 17f 18e 1aq 1ax 1bb 1ch 1co 1d9 1dg 1e1 1e8 1gd 1gy 1ip 1jo 1k9 1kg 1lt 1me 1ms 1mz 1n6 1nd 1nr 1pp 1pw 1q3 1qa 1qh 1qv 1r2 1tz 1x3 1xv 1z8 6 r 1j 2i 2w 33 3a 42 4n 51 5m 7k 94 9w a3 aa av c8 e6 fx g4 hh hv jf m5 mq nb oa oh qt r7 re rz sy ui va wu y0 yz zr 11p 12a 12h 12o 13u 14m 157 166 16y 18b 18i 18p 19a 1ag 1b1 1b8 1bm 1bt 1cl 1ex 1h2 1hg 1hu 1im 1it 1je 1l5 1lj 1lq 1lx 1mw 1n3 1o2 1on 1pt 1qe 1r6 1uh 1v2 1v9 1wf 1wt 1xl 1yk 1yy 1zc 1zj 1zx 20p 20w 8 t 10 1s 2y 35 3x 4i 4w 53 5v 71 7m 7t 8l 96 9d aq b4 bw c3 co cv dg dn ef fe fz hx k2 kn nk oj p4 s1 tz xv yn z1 12j 13i 13w 159 15n 17l 17s 18k 18r 195 19j 19q 1c2 1d8 1fk 1fr 1g5 1gc 1gq 1h4 1hw 1j9 1jg 1ju 1k8 1kf 1km 1ls 1mk 1nq 1op 1ow 1q9 1qn 1rm 1ss 1sz 1t6 1vb 1vw 1w3 1wa 1wv 1xg 1y1 1z0 20d 20k 21x 22i 22w 7 z 2c 2x 3w 5u 6f 7z 86 9c 9j 9q ab aw b3 ba cn df gj ia jn l0 le mr my nc nq nx ob q9 r1 se tr u5 uq vi w3 wh wo x9 xu ym 10d 11c 133 13h 14g 16s 176 185 19b 1ao 1b2 1bu 1cf 1de 1ds 1e6 1ek 1f5 1fq 1ha 1i2 1i9 1j8 1jf 1jm 1jt 1lk 1m5 1mc 1nw 1oa 1qt 1r0 1s6 1sk 1tj 1tq 1v3 1w2 1xf 1z6 20j 20x 21b 21w 22h 22v 24m a h 21 3e 3l 3s 4k 4r 4y 7h 7v 8n 98 a7 b6 br c5 e3 eh eo ev gm h0 kp kw l3 m2 mg o7 oz pd qc qj s3 sa sv wk zh 12s 13d 14q 15b 15p 16h 17n 17u 188 1ci 1cp 1e9 1eg 1ff 1ge 1gl 1gz 1ic 1ij 1iq 1ka 1ln 1mm 1n7 1pj 1pq 1q4 1qb 1qi 1sg 1su 1u7 1uz 1vr 1vy 1wc 1wq 1xb 1xi 1z2 1zg 20m 210 21s 22d 22y 23q 24p 26g 26u 27f 5 x 14 1b 23 2a 2h 2v 3g 4m 6r 8w a9 bf bm bt cs cz dk e5 ex fb fw gh hn im mi no nv on q7 ql rr sx u3 uh uo vg w1 x0 xz yr 10w 138 13m 14s 165 19u 1am 1be 1bz 1dj 1fv 1g2 1gg 1gn 1ht 1i7 1j6 1jr 1lb 1nn 1o8 1of 1qr 1rx 1un 1vf 1w0 1w7 1xd 1xr 1zb 20a 20h 20o 20v 212 22m 230 24d 255 25j 26i';
function genTask(sk, seed) {
  const cap = ['cap1', 'cap2', 'cap3', 'think2'].includes(sk), cs = cap && CAP_SEEDS ? CAP_SEEDS.split(' ') : null, sd = cs ? parseInt(cs[seed % cs.length], 36) : seed;
  let a = (sd * 2654435761 + (cap ? 7 : sk.length * 97 + sk.charCodeAt(0) * 7919)) >>> 0;
  const rnd = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const int = n => Math.floor(rnd() * n), one = x => x[int(x.length)], sqr = () => FILES[int(8)] + (1 + int(8)), id = 'gen#' + sk + '#' + seed, EMPTY = '8/8/8/8/8/8/8/8 w - - 0 1';
  const free = (pos, p) => { for (let k = 0; k < 99; k++) { const q = sqr(); if (!pos[q] && !(p.toLowerCase() === 'p' && (q[1] === '1' || q[1] === '8'))) return q; } return null; };
  const put = (pos, p) => { const q = free(pos, p); if (q) pos[q] = p; return q; };
  const whom = (p, w) => (['r', 'p', 'q'].includes(p) && p !== 'q' ? (w ? 'белую ' : 'чёрную ') : (w ? 'белого ' : 'чёрного ')) + PNacc[p];
  if (sk === 'board1') { const q = sqr(); return { t: 'find', _id: id, q: 'Нажми на клетку ' + q + '.', fen: EMPTY, ans: [q] }; }
  if (sk === 'tour3') { const q = FILES[int(8)] + (2 + int(6)), p = one(['n', 'b', 'r', 'q']); return { t: 'find', _id: id, q: 'Ход записан так: ' + ruSan(p.toUpperCase() + q) + '. На какую клетку пришла фигура?', fen: EMPTY, ans: [q] }; }
  if (sk === 'board2') { const pos = {}, set = ['k', 'q', 'r', 'b', 'n', 'p'], p = one(set), w = rnd() < 0.5; for (const x of set) { put(pos, x); put(pos, x.toUpperCase()); } const me = w ? p.toUpperCase() : p; return { t: 'find', _id: id, q: 'Нажми на ' + whom(p, w) + '.', fen: posFen(pos, 'w'), ans: [Object.keys(pos).find(q => pos[q] === me)] }; }
  if (sk === 'board3') { const w = rnd() < 0.5, r = w ? '1' : '8', p = one(['k', 'q', 'r', 'b', 'n']), fs = { k: 'e', q: 'd', r: 'ah', b: 'cf', n: 'bg' }[p], nm = { k: ['белый король', 'чёрный король'], q: ['белый ферзь', 'чёрный ферзь'], r: ['белые ладьи', 'чёрные ладьи'], b: ['белые слоны', 'чёрные слоны'], n: ['белые кони', 'чёрные кони'] }[p][w ? 0 : 1];
    return { t: 'find', _id: id, q: 'Доска пустая. Где в начале партии ' + (fs.length > 1 ? 'стоят ' + nm + '? Нажми на обе клетки.' : 'стоит ' + nm + '? Нажми на клетку.'), fen: EMPTY, ans: fs.split('').map(f => f + r) }; }
  const L = { rook: 'R', bishop: 'B', queen: 'Q', king: 'K', knight: 'N', pawn: 'P' }[sk];
  if (L) for (let k = 0; k < 200; k++) {
    const pos = {}, from = L === 'P' ? FILES[int(8)] + (2 + int(5)) : sqr(); pos[from] = L; let foe = false;
    if (L === 'P') { const f = FILES.indexOf(from[0]), r = +from[1] + 1; [-1, 0, 1].forEach(d => { if (f + d >= 0 && f + d < 8 && rnd() < (d ? 0.5 : 0.25)) pos[FILES[f + d] + r] = one(['n', 'b', 'r']); }); }
    else for (let i = int(4); i >= 0; i--) put(pos, L === 'K' || rnd() < 0.5 ? 'P' : one(['n', 'b', 'p']));
    const T = geomTargets(pos, from); foe = T.some(q => pos[q]); if (!T.length || T.length > 20) continue;
    return { t: 'squares', _id: id, q: 'Отметь все клетки, куда может пойти ' + PN[L.toLowerCase()] + '.' + (foe ? ' Чужую фигуру можно взять.' : ''), fen: posFen(pos, 'w'), from };
  }
  for (let k = 0; k < 600; k++) {
    const pos = {}, wk = put(pos, 'K'), bk = put(pos, 'k'); if (Math.max(Math.abs(wk.charCodeAt(0) - bk.charCodeAt(0)), Math.abs(wk[1] - bk[1])) < 2) continue;
    const esc2 = sk === 'check2', chk = sk === 'check1';
    for (let i = esc2 ? 1 : 1 + int(2); i > 0; i--) put(pos, one(['Q', 'R', 'B', 'N'])); for (let i = esc2 ? 1 : 2 + int(2); i > 0; i--) put(pos, chk ? 'p' : esc2 ? one(['r', 'b', 'n', 'q']) : one(['q', 'r', 'b', 'n', 'p']));
    const fen = posFen(pos, 'w'); if (new Chess(posFen(pos, 'b')).in_check()) continue; const g = new Chess(fen); if (g.in_check() !== esc2) continue;
    const ms = g.moves({ verbose: true }); if (ms.length < 2) continue;
    const test = (m, f) => { g.move(m); const r = f(); g.undo(); return r; };
    if (chk) { const c = ms.filter(m => m.san.includes('+') || m.san.includes('#')); if (!c.length || c.length > 6 || !c.every(m => test(m, () => !g.moves({ verbose: true }).some(x => x.to === m.to)))) continue; return { t: 'move', _id: id, q: 'Объяви шах чёрному королю!', fen, goal: 'check', hint: 'Найди ход, после которого твоя фигура нападает на короля.' }; }
    if (esc2) { if (!ms.every(m => test(m, () => !g.in_stalemate() && !dangers(g).length && !mateMoves(g).length))) continue; return { t: 'move', _id: id, q: 'Тебе шах! Спаси короля.', fen, goal: 'any', hint: 'Уйди королём, закройся или возьми того, кто объявил шах.' }; }
    const caps = ms.filter(m => m.captured).map(m => ({ m, v: captureGain(g, m) })).filter(x => x.v > 0); if (caps.length !== 1) continue;
    const { m, v } = caps[0]; if (v < 300 || v !== VAL[m.captured] || !test(m, () => !dangers(g).length && !mateMoves(g).length && !g.in_stalemate())) continue;
    return { t: 'move', _id: id, q: 'Одна фигура соперника стоит без защиты. Возьми её!', fen, goal: 'list', ans: [m.from + m.to], hint: 'Проверь каждую чужую фигуру: можно её взять? А побьют ли в ответ?' };
  }
  return null;
}
// id нового задания на слабую тему; th#… — задача из puzzles.js, её выберем, когда шаг начнётся (файл загружается отдельно)
function newFor(sk) {
  if (THEME_OF[sk] && knowsMate()) return 'th#' + THEME_OF[sk] + '@' + sk;
  if (GEN_SK.includes(sk)) return 'gen#' + sk + '#' + (1 + Math.floor(Math.random() * 1e6));
  const ids = Object.keys(TASKS).filter(id => skillOf(id) === sk && !S.weak[id]); if (!ids.length) return null; const id = pick(ids); return mirrorTask(TASKS[id].t) ? id + '~m' : id;
}
function resolveNew(ids) {
  if (!ids.some(x => x.startsWith('th#') || x.startsWith('lp#'))) return Promise.resolve(ids);
  return loadPuz().catch(() => null).then(ok => { const used = []; return ids.map(x => {
    if (!x.startsWith('th#')) return x; const [th, sk] = x.slice(3).split('@');
    if (ok) { const p = pickPuz(1, th, used)[0]; if (p) { used.push(p.id); return 'lp#' + p.id + '@' + sk; } }
    return GEN_SK.includes(sk) ? 'gen#' + sk + '#' + (1 + Math.floor(Math.random() * 1e6)) : pick(Object.keys(TASKS).filter(i => skillOf(i) === sk)); }); });
}
// ============ самонаблюдение: что заметил наставник и что из этого следует ============
// S.obs — замеченное (застрял, угадывает, вышел, устал), S.fb — ответы ребёнка на два вопроса. Из них tune() каждый раз считает поправки.
let ses = [], quick = 0;
function observe(k, x) { S.obs = (S.obs || []).filter(o => !(o.d === today() && o.k === k && o.x === x)).concat({ at: Date.now(), d: today(), k, x: x || '' }).slice(-60); save(); track('observe', { k, x }); }
function topicOf(t, title) { const x = lessonById(t.sk || skillOf(t._id || '')); return x ? x.l.title : title; }
function seeTask(title, ok, tries, ms) {
  if (!ok || tries >= 3 || ms > 180000 && tries) observe('stuck', title);
  if (quick >= 3) { observe('guess', title); } quick = 0;
  ses.push(ok && !tries ? 1 : 0);
  if (ses.length >= 8) { const h = ses.length >> 1, r = a => a.reduce((x, y) => x + y, 0) / a.length; if (r(ses.slice(0, h)) - r(ses.slice(h)) >= 0.5) { observe('tired', ''); ses = []; } }
}
const cleanRate = () => { const r = S.rc || []; return r.length >= 8 ? r.reduce((x, y) => x + y, 0) / r.length : 0.7; };
function tune() {
  const f = (S.fb || []).slice(-5), o = (S.obs || []).filter(x => daysTo(x.d) >= -7), days = k => new Set(o.filter(x => x.k === k).map(x => x.d)).size, c = cleanRate();
  const feel = f.reduce((s, x) => s + (x.h === 'easy' ? 1 : x.h === 'hard' ? -1 : 0), 0), tired = f.filter(x => x.a === 'tired').length + days('tired'), guess = days('guess');
  // ответы ребёнка только подправляют: легче — если «трудно» и правда много ошибок, труднее — если «легко» и решает чисто
  let aim = feel >= 2 && c >= 0.75 ? 50 : feel <= -2 ? (c < 0.85 ? -60 : -20) : 0; if (guess >= 2) aim += c >= 0.75 ? 30 : -30;
  return { aim, len: tired >= 2 ? 0.8 : 1, rest: tired >= 2 ? 0.75 : 1, tired, guess, feel };
}
// ---- два вопроса ребёнку: раз в день, после трёх звёзд или в конце занятия ----
const ASK1 = { q: 'Как тебе задания?', o: [['easy', '😴', 'Слишком легко'], ['ok', '🙂', 'В самый раз'], ['hard', '😓', 'Трудно']] };
const ASK2 = [{ q: 'Хватает сил?', o: [['strong', '💪', 'Могу ещё'], ['ok', '😌', 'Нормально'], ['tired', '🥱', 'Хочу отдохнуть']] }, { q: 'Всё было понятно?', o: [['clear', '👍', 'Всё понятно'], ['half', '🤔', 'Не всё'], ['unclear', '🤷', 'Непонятно']] }, { q: 'Что нравится больше всего?', o: [['les', '📘', 'Уроки'], ['puz', '🧩', 'Задачи'], ['game', '♟️', 'Партии']] }];
function survey(stars, les) {
  const el = $('#app .done-box') || $('#ctl'), f = S.fb || []; if (!el || $('#ask') || f.some(x => x.d === today())) return; if (stars < 3 && planLeft()) return;
  let Q2 = ASK2[f.length % 3]; if (Q2 === ASK2[1] && !les) Q2 = ASK2[0];
  const d = document.createElement('div'); d.id = 'ask'; d.className = 'ask'; el.appendChild(d); const r = { d: today(), at: Date.now(), x: les || '' };
  const show = (Q, cb) => { d.innerHTML = `<b>${Q.q}</b><div class="askrow">${Q.o.map(([v, e, t]) => `<button type="button" data-v="${v}"><span aria-hidden="true">${e}</span>${t}</button>`).join('')}</div>`; if (S.auto) setTimeout(() => { if ($('#ask')) speak(Q.q); }, 1200); d.onclick = e => { const b = e.target.closest('[data-v]'); if (b) cb(b.dataset.v); }; };
  show(ASK1, v => { r.h = v; show(Q2, a => {
    r.a = a; S.fb = f.concat(r).slice(-40); d.onclick = null;
    // «непонятно» → завтра снова покажем два задания этого урока
    if ((a === 'half' || a === 'unclear') && les) shuffle(Object.keys(TASKS).filter(i => i.startsWith(les + '#') && !i.includes('#x'))).slice(0, 2).forEach(i => { S.weak[i] = { box: 0, due: addDays(1), at: Date.now(), n: ((S.weak[i] || {}).n || 0) + 1 }; });
    save(); track('survey', r); d.innerHTML = '<b>Спасибо! Учту это в следующем занятии.</b>'; }); });
}
function taskOf(id) {
  if (id.startsWith('gen#')) { const [, sk, n] = id.split('#'); return genTask(sk, +n); }
  if (id.startsWith('own#')) return ownTask(id.slice(4));
  if (id.startsWith('lp#')) { const [p, sk] = id.slice(3).split('@'); return PUZ_BY[p] ? Object.assign(puzTask(PUZ_BY[p]), sk ? { sk } : {}) : null; }
  const mir = id.endsWith('~m'), base = mir ? id.slice(0, -2) : id, x = TASKS[base]; if (!x) return null;
  const t = mir ? mirrorTask(x.t) : x.t; if (!t) return null;
  return Object.assign({}, t, { _id: id });
}
// Запоминаем результат каждого задания (кроме проверки уровня).
function learnFrom(t, clean) {
  if (!t || !t._id) return;
  if (t._id.startsWith('own#')) return ownLearn(t._id.slice(4), clean);
  if (t._id.startsWith('lp#')) { ratePuz(t, clean); if (!clean) ownAdd(t._id.slice(3), { fen: t.fen, mv: t.mv, r: t.r, th: t.th }); if (t.sk) skill(t.sk, clean); return; }
  const base = t._id.replace(/~m$/, ''), sk = skillOf(base);
  skill(sk, clean);
  const w = S.weak[base];
  if (!clean) S.weak[base] = { box: 0, due: addDays(1), at: Date.now(), n: (w ? w.n || 0 : 0) + 1 };
  else if (w && w.box < 4 && isoD(new Date(w.at || 0)) !== today()) { const b = w.box + 1; S.weak[base] = { box: b, due: addDays(GAP[b] || 30), at: Date.now(), n: w.n || 1 }; }
}
// run — сколько раз подряд решено чисто: четыре подряд — тема подтянута
function skill(sk, clean) { const s = S.sk[sk] || (S.sk[sk] = { ok: 0, bad: 0 }); if (clean) s.ok++; else s.bad++; s.run = clean ? (s.run || 0) + 1 : 0; s.at = today(); }
// Насколько слаб навык: доля ошибок, с поправкой на малое число попыток.
const weakness = k => { const s = S.sk[k]; return s ? (s.bad + 0.5) / (s.ok + s.bad + 1) : 0; };
function weakSkills() { return Object.keys(S.sk).filter(k => S.sk[k].bad > 0 && !((S.sk[k].run || 0) >= 4)).sort((a, b) => weakness(b) - weakness(a)); }
const learned = l => !!(S.les[l.id] && S.les[l.id].done);
function reviewSet(R, exclude, fresh = 0) {
  const R0 = R; if (fresh) R = Math.ceil(R / 2); // повторение старых ошибок — сверх новых заданий
  const out = [], used = new Set(), perSkill = {};
  const add = id => { const base = id.replace(/~m$/, ''); if (out.length >= R || used.has(base) || exclude.has(skillOf(base)) && !S.weak[base] || !taskOf(id)) return false; used.add(base); out.push(id); perSkill[skillOf(base)] = (perSkill[skillOf(base)] || 0) + 1; return true; };
  const variant = (id, box) => id.startsWith('gen#') ? id : (box >= 1 && mirrorTask(TASKS[id].t) ? id + '~m' : id);
  // 0) свои ошибки: промахи из партий и нерешённые задачи — до половины разминки
  ownDue().slice(0, Math.max(1, Math.floor(R / 2))).forEach(id => { if (out.length < R) out.push('own#' + id); });
  // 1) ошибки, которым пора повториться: сначала самые старые
  const td = today();
  Object.entries(S.weak).filter(([id, w]) => w.box < 4 && w.due <= td && (TASKS[id] || id.startsWith('gen#'))).sort((x, y) => x[1].due.localeCompare(y[1].due) || x[1].box - y[1].box)
    .forEach(([id, w]) => add(variant(id, w.box)));
  // 1½) НОВЫЕ задания на слабые темы: fresh штук, начиная с самой слабой, не больше двух на тему
  const ws = weakSkills().filter(sk => !exclude.has(sk)); R = out.length + fresh;
  for (let k = 0; k < fresh && ws.length; k++) { const sk = ws[k % Math.min(ws.length, Math.max(1, Math.ceil(fresh / 2)))], id = newFor(sk); if (id && !out.includes(id)) out.push(id); }
  if (!fresh) R = R0;
  // 2) похожие задания на слабые навыки: другие задачи того же урока, зеркальные варианты
  for (const sk of weakSkills()) {
    if (out.length >= R) break;
    const ids = Object.keys(TASKS).filter(id => skillOf(id) === sk && !id.startsWith('pool#'));
    const extra = sk === 'mate3' ? shuffle(Object.keys(TASKS).filter(id => id.startsWith('pool#'))) : [];
    for (const id of shuffle(ids).concat(extra)) { if ((perSkill[sk] || 0) >= 2 || out.length >= R) break; add(mirrorTask(TASKS[id].t) && Math.random() < 0.5 ? id + '~m' : id); }
  }
  // 3) повторение пройденного: давно пройденные уроки
  // свежий материал важнее: берём уроки из четырёх последних пройденных ступеней
  const doneMods = C.filter(m => m.lessons.some(l => learned(l)) || S.known[m.id]);
  const recent = new Set(doneMods.filter(m => trackOf(m) === 1).slice(-3).concat(doneMods.filter(m => trackOf(m) === 2).slice(-2)).map(m => m.id));
  const old = C.filter(m => recent.has(m.id)).flatMap(m => m.lessons.filter(l => learned(l) || S.known[m.id])).sort((a, b) => String((S.les[a.id] || {}).at || '').localeCompare(String((S.les[b.id] || {}).at || '')));
  for (const l of old.slice(0, 8)) { if (out.length >= R) break; const id = pick(Object.keys(TASKS).filter(x => skillOf(x) === l.id && !x.startsWith('pool#'))); add(mirrorTask(TASKS[id].t) && (!id.includes('#x') || Math.random() < 0.5) ? id + '~m' : id); }
  return out;
}
function lessonQueue(track) {
  const q = [];
  for (const m of C) { if (trackOf(m) !== track || S.known[m.id]) continue; for (const l of m.lessons) if (!learned(l)) q.push(l.id); }
  return q;
}
const track2Open = () => { const i = C.findIndex(x => trackOf(x) === 2); return i >= 0 && modOpen(i); };
const modDoneId = id => { const m = C.find(x => x.id === id); return !!m && modDone(m); };
function buildPlan() {
  const tn = tune(), N = Math.max(5, Math.round((S.mins || 15) * 0.65 * tn.len)), dayNo = Object.keys(S.days).length;
  const steps = [];
  const anyDone = Object.values(S.les).some(x => x.done) || Object.keys(S.known).length > 0;
  const R = anyDone ? Math.max(2, Math.round(N * 0.3)) : 0;
  const A = AG();
  // есть слабые темы: 30% занятия — новые задания на них (Fr), старое повторение короче вдвое
  const wk = weakSkills().length > 0, Fr = wk ? Math.max(2, Math.round(N * 0.3)) : 0, Ro = wk ? Math.ceil(R / 2) : R;
  const Pz = knowsMate() ? Math.max(2, Math.round(N * 0.3) - (wk ? 1 : 0)) : 0; // задачи по уровню — когда знает мат
  // новое: уроки по порядку, основы и мастерство по очереди
  const q1 = lessonQueue(1), q2 = track2Open() && (A.t2 || !q1.length) ? lessonQueue(2) : [];
  const fresh = []; let n = 0, a = 0, b = 0, t2 = dayNo % 2 === 1;
  while (n < Math.max(1, N - Ro - Fr - Pz) && fresh.length < A.les && (a < q1.length || b < q2.length)) {
    const use2 = b < q2.length && (t2 || a >= q1.length); const id = use2 ? q2[b++] : q1[a++];
    fresh.push(id); n += lessonById(id).l.tasks.length; t2 = !use2;
  }
  const rev = reviewSet(fresh.length ? R : N, new Set(fresh), wk ? Math.max(2, Math.round(((fresh.length ? Ro : Math.ceil(N / 2)) + n + Pz) * 3 / 7)) : 0); // 3/7 от остального = 30% всего
  if (rev.length) steps.push({ k: 'rev', ids: rev, mist: rev.some(id => /^(own|gen|th)#/.test(id) || S.weak[id.replace(/~m$/, '')]) });
  fresh.forEach(id => steps.push({ k: 'les', id }));
  if (Pz) steps.push({ k: 'pz', n: Pz });
  // дебют по памяти — когда пройдена ступень «Как начинать партию»
  if (modDoneId('opening') && OP.length && dayNo % A.op === 0) {
    const todo = OP.find(o => repOf(o.id).clean < 3);
    const o = todo || OP.slice().sort((x, y) => String(repOf(x.id).last || '').localeCompare(String(repOf(y.id).last || '')))[0];
    if (todo || daysTo(repOf(o.id).last || '2000-01-01') <= -3) steps.push({ k: 'op', id: o.id });
  }
  // партия через день: знает мат — партия с тренером; знает ходы — «пешечный бой»
  if (dayNo % 2 === 0 || !fresh.length) {
    // за полтора месяца до турнира каждая вторая партия — турнирная: с часами и без подсказок
    const dt = daysTo(S.tour), g = S.games.w + S.games.d + S.games.l;
    if (modDoneId('mate')) steps.push({ k: dt !== null && dt >= 0 && dt <= 45 && g % 2 === 1 ? 'tgame' : 'game' });
    else if (modDoneId('moves')) steps.push({ k: 'pawns' });
  }
  if (!steps.length) steps.push({ k: 'rev', ids: reviewSet(N, new Set()), mist: true });
  return { date: today(), pid: Math.random().toString(36).slice(2, 10), steps, done: steps.map(() => false), pos: null };
}
function ensurePlan() {
  if (!S.plan || S.plan.date !== today() || !S.plan.steps || !S.plan.steps.length) { S.plan = buildPlan(); save(); }
  const p = S.plan; let ch = false;
  p.steps.forEach((st, k) => { if (!p.done[k] && st.k === 'les' && lessonById(st.id) && learned(lessonById(st.id).l) && S.les[st.id].at === today()) { p.done[k] = true; ch = true; } });
  if (ch) save();
  return p;
}
function stepInfo(st) {
  if (st.k === 'rev') return { ic: '\u21BB', title: 'Разминка: вспоминаем', sub: st.mist ? 'Подтянем то, где были ошибки · ' + st.ids.length : 'Повторяем пройденное · ' + st.ids.length };
  if (st.k === 'les') { const x = lessonById(st.id); return { ic: GL[x.m.icon.toLowerCase()] + VS, title: 'Новый урок: ' + x.l.title, sub: x.m.title + ' · ' + x.l.tasks.length + ' ' + plural(x.l.tasks.length, 'задание', 'задания', 'заданий') }; }
  if (st.k === 'op') { const o = OP.find(x => x.id === st.id) || OP[0]; return { ic: GL.p + VS, title: 'Дебют по памяти: ' + o.title, sub: o.side === 'w' ? 'Играешь белыми' : 'Играешь чёрными' }; }
  if (st.k === 'game') return { ic: GL.n + VS, title: 'Партия с тренером', sub: 'Думай перед каждым ходом' };
  if (st.k === 'tgame') return { ic: GL.k + VS, title: 'Турнирная партия', sub: 'С часами, «тронул — ходи», без подсказок' };
  if (st.k === 'pz') return { ic: GL.q + VS, title: 'Задачи по твоему уровню', sub: st.n + ' ' + plural(st.n, 'задача', 'задачи', 'задач') + ' · рейтинг ' + pzRate() };
  if (st.k === 'pawns') return { ic: GL.p + VS, title: 'Игра «Пешечный бой»', sub: 'Кто первым проведёт пешку в ферзи' };
  return { ic: '?', title: '', sub: '' };
}
let RUN = null; // шаг плана, который сейчас выполняется
function planPos(i, res) { if (!RUN || !S.plan || S.plan.pid !== RUN.pid) return; S.plan.pos = { s: RUN.s, i, res: res.map(Boolean) }; save(); }
function planDone() {
  if (!RUN) return false; const p = S.plan;
  if (p && p.pid === RUN.pid) { p.done[RUN.s] = true; p.pos = null; markDay(); save(); track('plan_step', { s: RUN.s, k: p.steps[RUN.s].k, left: p.done.filter(d => !d).length }); }
  RUN = null; return true;
}
const planLeft = () => S.plan && S.plan.date === today() ? S.plan.done.filter(d => !d).length : 1;
// кнопка после завершения шага: дальше по плану или домой
function afterStepButtons(wasPlan) {
  if (!wasPlan) return '<button class="btn sec" id="hm" type="button">На главную</button>';
  return planLeft() ? '<button class="btn" id="pl-next" type="button">Дальше ▶</button><button class="btn sec" id="hm" type="button">На главную</button>' : '<button class="btn" id="hm" type="button">Занятие выполнено! ★</button>';
}
function wireAfter() { const n = $('#pl-next'); if (n) n.onclick = continuePlan; const h = $('#hm'); if (h) h.onclick = () => go('home'); }
function continuePlan() {
  const p = ensurePlan(); const s = p.done.findIndex(d => !d); if (s > 0 && needRest() === 'time') return restCard('time', continuePlan);
  if (s < 0) return go('home');
  const st = p.steps[s], pos = p.pos && p.pos.s === s ? p.pos : null;
  track('plan_go', { s, k: st.k, resume: pos ? pos.i : 0 });
  const mark = () => { RUN = { s, pid: p.pid }; };
  if (st.k === 'rev') {
    resolveNew(st.ids).then(ids => { st.ids = ids.filter(Boolean); save();
    const tasks = st.ids.map(taskOf).filter(Boolean);
    if (!tasks.length) { planDone(); return go('home'); }
    go('run'); mark();
    runTasks(tasks, { title: 'Разминка: вспоминаем', mode: 'review', start: pos ? pos.i : 0, res0: pos ? pos.res : [], done: res => {
      const n = res.filter(Boolean).length; planDone(); track('review_done', { n, of: tasks.length });
      doneBox(n, tasks.length, 'Разминка окончена!', 'С первой попытки: <b>' + n + '</b> из ' + tasks.length + '. Ошибки вернутся на повторение через день.', true);
    } });
    });
  } else if (st.k === 'pz') {
    loadPuz().catch(() => null).then(ok => {
      // без интернета задачи могут не загрузиться — тогда даём повторение уроков
      if (!st.ids) { st.ids = ok ? pickPuz(st.n).map(x => 'lp#' + x.id) : reviewSet(st.n, new Set()); save(); }
      const ts = st.ids.map(taskOf).filter(Boolean), r0 = pzRate(); go('run'); mark();
      if (!ts.length) { planDone(); return go('home'); }
      runTasks(ts, { title: 'Задачи по твоему уровню', mode: 'puzzle', start: pos ? pos.i : 0, res0: pos ? pos.res : [], done: res => {
        const n = res.filter(Boolean).length; S.puz += n; planDone(); track('puzzles_done', { n, of: ts.length, r: S.pz.r });
        doneBox(n, ts.length, 'Задачи решены!', 'С первой попытки: <b>' + n + '</b> из ' + ts.length + '. Рейтинг: ' + r0 + ' → <b>' + S.pz.r + '</b>', true); } });
    });
  } else if (st.k === 'les') {
    const x = lessonById(st.id);
    if (pos && pos.i > 0) { go('run'); mark(); runLesson(x.mi, x.li, pos.i, pos.res); }
    else { go('intro', { mi: x.mi, li: x.li }); mark(); }
  } else if (st.k === 'op') {
    const o = OP.find(y => y.id === st.id) || OP[0];
    go('opening', o.id); mark();
  } else if (st.k === 'game' || st.k === 'pawns') { go('play', { mode: st.k === 'pawns' ? 'pawns' : 'normal', auto: true }); mark(); }
  else if (st.k === 'tgame') { go('play', { tour: { min: AG().tour, press: true }, lvl: S.glvl || 1, auto: true }); mark(); }
}
function doneBox(n, of, title, text, wasPlan) {
  app.innerHTML = `<div class="done-box card"><div class="st pop">${'★'.repeat(Math.max(1, Math.round(n / Math.max(1, of) * 3)))}</div>
    <h1>${esc(title)}</h1><p class="big">${text}</p><div class="row" style="justify-content:center">${afterStepButtons(wasPlan)}</div></div>`;
  wireAfter(); if (S.auto) speak(title); survey(Math.max(1, Math.round(n / Math.max(1, of) * 3)));
}
function streak() { const d = new Date(); if (!S.days[isoD(d)]) d.setDate(d.getDate() - 1); let n = 0; while (S.days[isoD(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }
const novice = () => S.lvl === 'zero' && !modDoneId('capture');

// ============ тренерские проверки (правила простые и объяснимые ребёнку) ============
const VAL = { p: 100, n: 300, b: 315, r: 500, q: 900, k: 0 };
const PN = { p: 'пешка', n: 'конь', b: 'слон', r: 'ладья', q: 'ферзь', k: 'король' };
const PNacc = { p: 'пешку', n: 'коня', b: 'слона', r: 'ладью', q: 'ферзя', k: 'короля' };
// g: ход соперника. Какие фигуры цвета col он выигрывает взятием: фигура без защиты или дороже того, кто бьёт.
// Сколько выиграет сторона, которая ходит, если будет бить на клетке sq по очереди,
// начиная с самой дешёвой фигуры (и может остановиться, когда бить невыгодно).
const ORDV = p => p === 'k' ? 1e4 : VAL[p];
const capVal = m => VAL[m.captured] + (m.promotion ? VAL[m.promotion] - 100 : 0);
function see(g, sq, depth = 0) {
  if (depth > 12) return 0;
  let best = null;
  for (const m of g.moves({ verbose: true })) if (m.to === sq && m.captured && (!best || ORDV(m.piece) < ORDV(best.piece))) best = m;
  if (!best) return 0;
  g.move(best); const v = capVal(best) - see(g, sq, depth + 1); g.undo();
  return Math.max(0, v);
}
// Чистый выигрыш от взятия m с учётом всего размена на этой клетке.
function captureGain(g, m) { g.move(m); const v = capVal(m) - see(g, m.to); g.undo(); return v; }
function dangers(g) {
  const out = {};
  for (const m of g.moves({ verbose: true })) {
    if (!m.captured || m.captured === 'k') continue;
    g.move(m); const back = g.moves({ verbose: true }).some(r => r.to === m.to); g.undo();
    const loss = captureGain(g, m);
    if (loss >= 200 && (!out[m.to] || out[m.to].loss < loss)) out[m.to] = { sq: m.to, p: m.captured, loss, back, by: m.piece, san: m.san };
  }
  return Object.values(out).sort((a, b) => b.loss - a.loss);
}
// Небольшой перебор только по материалу — для заданий «сделай безопасный ход».
// Видит ответ соперника (вилку, шах с нападением) и все размены после него.
const matOf = g => { let s = 0; for (const row of g.board()) for (const p of row) if (p) s += (p.color === g.turn() ? 1 : -1) * VAL[p.type]; return s; };
const capFirst = ms => ms.sort((x, y) => (y.captured ? VAL[y.captured] * 10 - VAL[y.piece] + 1 : 0) - (x.captured ? VAL[x.captured] * 10 - VAL[x.piece] + 1 : 0));
function mQS(g, a, b, d) {
  const sp = matOf(g); if (d > 8) return sp; if (sp >= b) return sp; if (sp > a) a = sp;
  for (const m of capFirst(g.moves({ verbose: true }).filter(m => m.captured || m.promotion))) { g.move(m); const v = -mQS(g, -b, -a, d + 1); g.undo(); if (v >= b) return v; if (v > a) a = v; }
  return a;
}
function mSearch(g, d, a, b, ply) {
  const ms = g.moves({ verbose: true }); if (!ms.length) return g.in_check() ? -1e5 + ply : 0;
  if (d <= 0) return mQS(g, a, b, 0);
  let best = -Infinity;
  for (const m of capFirst(ms)) { g.move(m); const v = -mSearch(g, d - 1, -b, -a, ply + 1); g.undo(); if (v > best) best = v; if (v > a) a = v; if (a >= b) break; }
  return best;
}
// Оценка всех ходов позиции: сколько материала останется у ходящего (ход + ответ + ход + размены).
function moveValues(g, filter) {
  return g.moves({ verbose: true }).filter(m => !filter || filter(m)).map(m => { g.move(m); const v = -mSearch(g, 2, -Infinity, Infinity, 1); g.undo(); return { m, v }; });
}
// Лучший ответ соперника после нашего хода (g — после нашего хода).
function punishReply(g) {
  let best = null;
  for (const r of g.moves({ verbose: true })) { g.move(r); const v = -mSearch(g, 1, -Infinity, Infinity, 1); g.undo(); if (!best || v > best.v) best = { r, v }; }
  return best && best.r;
}
function mateMoves(g) { return g.moves({ verbose: true }).filter(m => { g.move(m); const r = g.in_checkmate(); g.undo(); return r; }); }
// после хода соперника: на каждый его ответ есть мат в 1?
function forcedMate1(g) {
  if (g.in_checkmate()) return true; const rs = g.moves({ verbose: true }); if (!rs.length) return false;
  for (const r of rs) { g.move(r); const ok = mateMoves(g).length > 0; g.undo(); if (!ok) return false; }
  return true;
}
// позиция «как будто ход соперника» — чтобы увидеть его угрозы
function nullMove(g) {
  if (g.in_check()) return null;
  const f = g.fen().split(' '); f[1] = f[1] === 'w' ? 'b' : 'w'; f[3] = '-';
  const n = new Chess(); return n.load(f.join(' ')) ? n : null;
}
// Вилки и двойные удары. g: ход соперника. Ищем его ход, после которого под ударом сразу две цели
// (король или фигура, которую выгодно взять), и проверяем перебором, что спасти обе нельзя.
// Полный перебор ответов здесь слишком долгий для телефона, поэтому считаем только такие ходы.
const FORK_MIN = 150;
function flipTurn(g) {
  const f = g.fen().split(' '); f[1] = f[1] === 'w' ? 'b' : 'w'; f[3] = '-';
  const n = new Chess(); return n.load(f.join(' ')) ? n : null;
}
// Цели стороны, которая только что сходила: король под шахом и фигуры, которые она теперь выигрывает.
function attackTargets(g) {
  const n = flipTurn(g), out = {}; if (!n) return [];
  for (const m of n.moves({ verbose: true })) {
    if (!m.captured) continue;
    const gain = m.captured === 'k' ? 1e4 : captureGain(n, m);
    if (gain >= FORK_MIN && (!out[m.to] || out[m.to].gain < gain)) out[m.to] = { sq: m.to, p: m.captured, gain, by: m.from };
  }
  return Object.values(out).sort((a, b) => b.gain - a.gain);
}
// Быстрый отсев без правил: бьют ли фигуры стороны col хотя бы две чужие фигуры (пешки не в счёт) вне клеток skip.
function hitsTwo(g, col, skip) {
  const b = g.board(), hit = new Set();
  const D = { n: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
  D.q = D.k = D.b.concat(D.r); D.p = col === 'w' ? [[-1, 1], [-1, -1]] : [[1, 1], [1, -1]];
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const p = b[r][f]; if (!p || p.color !== col) continue;
    for (const [dr, df] of D[p.type]) for (let y = r + dr, x = f + df; y >= 0 && y < 8 && x >= 0 && x < 8; y += dr, x += df) {
      const q = b[y][x];
      if (q) { if (q.color !== col && q.type !== 'p' && !skip[FILES[x] + (8 - y)]) hit.add(y * 8 + x); break; }
      if ('nkp'.includes(p.type)) break;
    }
  }
  return hit.size >= 2;
}
function forkReply(g) {
  const me = g.turn(), base = mQS(g, -Infinity, Infinity, 0), old = {}, cand = [], t0 = Date.now();
  for (const m of g.moves({ verbose: true })) if (m.captured && captureGain(g, m) >= FORK_MIN) old[m.to] = 1;
  for (const r of g.moves({ verbose: true })) {
    g.move(r);
    let ts = !hitsTwo(g, me, old) || g.game_over() ? [] : attackTargets(g).filter(t => !old[t.sq]);
    const one = ts.filter(t => t.by === r.to), fork = one.length >= 2; if (fork) ts = one;
    if (ts.length >= 2) cand.push({ r, ts, fork });
    g.undo();
  }
  cand.sort((a, b) => b.ts[1].gain - a.ts[1].gain);
  let best = null;
  for (const c of cand) {
    if (Date.now() - t0 > 600) break; // на слабом телефоне не заставляем ждать
    const lim = best ? best.v : base + FORK_MIN - 1;
    g.move(c.r); const v = -mSearch(g, 1, -Infinity, -lim, 1); g.undo();
    if (v > lim) best = Object.assign(c, { v });
  }
  return best;
}
// Есть ли у ходящего ход, после которого у него останется не меньше want материала?
// Если быстро не разобрались — считаем, что есть: вилка-то настоящая, предупредить полезно.
function canKeep(g, want) {
  const t0 = Date.now();
  for (const m of capFirst(g.moves({ verbose: true }))) {
    g.move(m); const v = -mSearch(g, 2, -want, 1 - want, 1); g.undo();
    if (v >= want || Date.now() - t0 > 500) return true;
  }
  return false;
}
function forkText(f) {
  return (f.fork ? 'вилку' : 'двойной удар') + ': ' + ruSan(f.r.san) + '. Под ударом сразу ' + f.ts.slice(0, 2).map(t => PN[t.p] + (t.p === 'k' ? '' : ' на ' + t.sq)).join(' и ') + '.';
}
function chips() {
  $('#chip-stars').hidden = false; $('#stars-n').textContent = totalStars();
  const d = daysTo(S.tour);
  $('#chip-days').hidden = d === null || d < 0;
  if (d !== null) $('#days-n').textContent = d + ' ' + plural(d, 'день', 'дня', 'дней');
}
function plural(n, a, b, c) { n = Math.abs(n) % 100; const x = n % 10; if (n > 10 && n < 20) return c; if (x > 1 && x < 5) return b; if (x === 1) return a; return c; }
function markDay() { S.days[today()] = (S.days[today()] || 0) + 1; }

// ============ доска ============
function parseFen(fen) {
  const pos = {}; const rows = fen.split(' ')[0].split('/');
  rows.forEach((row, ri) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) f += +ch; else { pos[FILES[f] + (8 - ri)] = ch; f++; } } });
  return pos;
}
function fenToMove(fen) { return (fen.split(' ')[1] || 'w'); }
// o: {pos, orient, tap(sq), cls:{sq:'класс'}, stars:Set, coords}
function drawBoard(el, o) {
  const ranks = o.orient === 'b' ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];
  const files = o.orient === 'b' ? FILES.split('').reverse() : FILES.split('');
  let h = '';
  ranks.forEach((r, ri) => files.forEach((f, fi) => {
    const sq = f + r, pc = o.pos[sq], light = (FILES.indexOf(f) + r) % 2 === 1;
    let inner = '';
    if (pc) { const w = pc === pc.toUpperCase(); inner += `<span class="pc ${w ? 'w' : 'b'}">${GL[pc.toLowerCase()]}${VS}</span>`; }
    if (o.stars && o.stars.has(sq)) inner += STAR_SVG;
    if (fi === 0) inner += `<span class="co r">${r}</span>`;
    if (ri === 7) inner += `<span class="co f">${f}</span>`;
    const name = (pc ? pieceName(pc) + ' ' : '') + sq;
    h += `<button type="button" class="sq ${light ? 'l' : 'd'}${pc && o.drag && (pc === pc.toUpperCase() ? 'w' : 'b') === o.drag ? ' mv' : ''} ${(o.cls && o.cls[sq]) || ''}" data-sq="${sq}" aria-label="${name}">${inner}</button>`;
  }));
  el.innerHTML = h;
  el._tap = o.tap; el._drag = o.drag || '';
  el.onclick = e => { const b = e.target.closest('.sq'); if (b && o.tap && Date.now() - drAt > 60) o.tap(b.dataset.sq); };
}
function pieceName(pc) { const t = pc.toLowerCase(), n = { k: 'король', q: 'ферзь', r: 'ладья', b: 'слон', n: 'конь', p: 'пешка' }[t], f = t === 'r' || t === 'p'; return (pc === pc.toUpperCase() ? (f ? 'белая ' : 'белый ') : (f ? 'чёрная ' : 'чёрный ')) + n; }

// ходы одной фигуры по геометрии (для заданий «куда может пойти» и «собери звёзды»)
function geomTargets(pos, from) {
  const pc = pos[from]; if (!pc) return [];
  const white = pc === pc.toUpperCase(), t = pc.toLowerCase();
  const f0 = FILES.indexOf(from[0]), r0 = +from[1], out = [];
  const at = (f, r) => (f >= 0 && f < 8 && r >= 1 && r <= 8) ? FILES[f] + r : null;
  const own = sq => pos[sq] && ((pos[sq] === pos[sq].toUpperCase()) === white);
  const slide = dirs => dirs.forEach(([df, dr]) => { let f = f0 + df, r = r0 + dr, sq; while ((sq = at(f, r))) { if (own(sq)) break; out.push(sq); if (pos[sq]) break; f += df; r += dr; } });
  const step = dirs => dirs.forEach(([df, dr]) => { const sq = at(f0 + df, r0 + dr); if (sq && !own(sq)) out.push(sq); });
  const R = [[1, 0], [-1, 0], [0, 1], [0, -1]], B = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  if (t === 'r') slide(R); else if (t === 'b') slide(B); else if (t === 'q') slide(R.concat(B));
  else if (t === 'k') step(R.concat(B));
  else if (t === 'n') step([[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]);
  else if (t === 'p') {
    const d = white ? 1 : -1, s1 = at(f0, r0 + d);
    if (s1 && !pos[s1]) { out.push(s1); const s2 = at(f0, r0 + 2 * d); if ((white ? r0 === 2 : r0 === 7) && s2 && !pos[s2]) out.push(s2); }
    [-1, 1].forEach(df => { const c = at(f0 + df, r0 + d); if (c && pos[c] && !own(c)) out.push(c); });
  }
  return out;
}

// ============ проведение заданий ============
// mode: 'lesson' | 'test' | 'puzzle'
function runTasks(tasks, cfg) {
  let i = Math.min(cfg.start || 0, tasks.length - 1); const res = (cfg.res0 || []).slice(0, i);
  const lay = document.createElement('div');
  function show() {
    stopSpeak(); active();
    const t = tasks[i];
    const st = { tries: 0, solved: false, failed: false, t0: Date.now() };
    const base = () => ({ mode: cfg.mode, les: cfg.id || '', title: cfg.title, i, of: tasks.length, tt: t.t, q: t.q, fen: t.fen || '', ms: Date.now() - st.t0 });
    const needBoard = t.fen || t.t === 'star';
    app.innerHTML = `
      <div class="lesson">
        <div>${needBoard ? '<div class="board" id="bd"></div>' : bigPicture(cfg)}</div>
        <div class="panel">
          <p class="mute" style="margin:0">${esc(cfg.title)}</p>
          <div class="steps">${tasks.map((_, k) => `<i class="${k < i ? (res[k] ? 'ok' : 'on') : k === i ? 'on' : ''}"></i>`).join('')}</div>
          <div class="q" id="q">${esc(t.q)}</div>
          <div class="row" style="margin-bottom:10px">${sayBtn('say-q')}</div>
          <div id="ctl"></div>
          <div class="fb" id="fb" role="status"></div>
          <div class="row">
            <button class="btn" id="next" type="button" hidden>${i + 1 < tasks.length ? 'Дальше' : 'Готово'}</button>
            ${cfg.mode === 'test' ? '<button class="btn sec" id="skip" type="button">Не знаю</button>' : '<button class="btn sec" id="hintb" type="button">Подсказка</button>'}
            <button class="btn sec" id="quit" type="button">Выйти</button>
          </div>
        </div>
      </div>`;
    $('#say-q') && ($('#say-q').onclick = () => speak(t.q));
    $('#quit').onclick = () => { track('quit', base()); if (i && !st.solved && !st.failed && cfg.mode !== 'test') observe('quit', topicOf(t, cfg.title)); go('home'); };
    const fb = (msg, cls) => { const e = $('#fb'); e.textContent = msg; e.className = 'fb ' + (cls || ''); if (msg && cls === 'bad') { e.classList.add('shake'); } };
    const finish = ok => {
      if (st.solved || st.failed) return;
      sound(ok ? 'ok' : 'bad'); if (ok) { st.solved = true; fb(praise() + (st.tries === 0 && cfg.mode !== 'test' ? ' +1 звезда' : ''), 'good'); $('#fb').classList.add('pop'); }
      else { st.failed = true; }
      res[i] = ok && st.tries === 0;
      if (cfg.mode === 'test') res[i] = ok;
      track('task', Object.assign(base(), { ok: !!ok, tries: st.tries, id: t._id || '' }));
      if (cfg.mode !== 'test') { learnFrom(t, !!ok && st.tries === 0); seeTask(topicOf(t, cfg.title), !!ok, st.tries, Date.now() - st.t0); S.rc = (S.rc || []).concat(ok && st.tries === 0 ? 1 : 0).slice(-40); badRow = ok && st.tries === 0 ? 0 : badRow + 1; }
      if (i + 1 < tasks.length) planPos(i + 1, res); else if (cfg.mode !== 'test') save();
      const n = $('#next'); n.hidden = false; n.focus();
      const sk = $('#skip'); if (sk) sk.hidden = true;
      const hb = $('#hintb'); if (hb) hb.hidden = true;
      if (ok && S.auto) speak(praise());
    };
    const wrong = (msg, showAnswer) => {
      st.tries++; const fast = Date.now() - (st.last || st.t0) < 1500; st.last = Date.now(); if (fast) quick++;
      if (quick >= 2 && fast && cfg.mode !== 'test') msg = 'Не торопись: сначала посмотри, потом нажимай. ' + (msg || '');
      track('wrong', Object.assign(base(), { n: st.tries, taps: taps.join(' '), msg: msg || '' }));
      if (cfg.mode === 'test') { fb('Не страшно, идём дальше.', 'bad'); finish(false); if (showAnswer) showAnswer(); return; }
      if (st.tries >= AG().show && showAnswer) { fb('Смотри, как правильно.', 'bad'); showAnswer(); return; }
      if (AG().warm) msg = pick(CHEER) + ' ' + (msg || 'Попробуй ещё раз!'); // малыши лучше учатся на поддержке
      fb(msg || 'Попробуй ещё раз!', 'bad');
      if (S.auto && msg) speak(msg);
      // новичку подсказка сразу после первой ошибки
      if ((novice() || AG().auto) && st.tries === 1 && ctx.hint) setTimeout(() => { if (!st.solved && !st.failed) ctx.hint(true); }, 1000);
    };
    const hintb = $('#hintb');
    if (hintb) hintb.onclick = () => { if (st.solved || st.failed || !ctx.hint) return; st.tries++; track('hint', base()); ctx.hint(false); };
    $('#next').onclick = () => { if (cfg.stop && cfg.stop(res, i)) return cfg.done(res); i++; if (i >= tasks.length) return cfg.done(res); const w = cfg.mode !== 'test' && needRest(); if (w) { const R = RUN; restCard(w, () => { RUN = R; view = 'run'; show(); }); } else show(); };
    const sk = $('#skip'); if (sk) sk.onclick = () => { track('skip', base()); res[i] = false; if (cfg.stop && cfg.stop(res, i)) return cfg.done(res); i++; if (i < tasks.length) show(); else cfg.done(res); };
    if (S.auto && cfg.speakFirst !== false) speak(t.q);
    const ctx = { st, fb, finish, wrong, cfg, hint: null };
    TASK[t.t](t, ctx);
  }
  show();
}
function bigPicture(cfg) {
  return `<div class="board" aria-hidden="true" style="opacity:.92" id="bd-pic"></div>`;
}

const TASK = {
  quiz(t, h) {
    const bd = $('#bd'); if (bd) drawBoard(bd, { pos: parseFen(t.fen), orient: 'w' });
    else { const p = $('#bd-pic'); if (p) drawBoard(p, { pos: parseFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w') }); }
    $('#ctl').innerHTML = `<div class="opts">${t.opts.map((o, k) => `<button type="button" class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
    $('#ctl').onclick = e => {
      const b = e.target.closest('.opt'); if (!b || h.st.solved || h.st.failed) return;
      const k = +b.dataset.k;
      if (k === t.a) { b.classList.add('good'); h.finish(true); }
      else { b.classList.add('bad'); b.disabled = true; h.wrong('Нет, подумай ещё.', () => { document.querySelector(`.opt[data-k="${t.a}"]`).classList.add('good'); h.finish(false); }); }
    };
    h.hint = () => {
      const wr = [...document.querySelectorAll('.opt')].filter(b => +b.dataset.k !== t.a && !b.disabled);
      if (wr.length > 1) { const b = pick(wr); b.disabled = true; b.classList.add('off'); h.fb('Один неверный ответ убран. Выбери из оставшихся.', ''); }
      else h.fb(t.hint || 'Вспомни, что говорилось в уроке. Прочитай вопрос ещё раз.', '');
    };
  },
  find(t, h) {
    const pos = parseFen(t.fen), found = new Set(), cls = {};
    const bd = $('#bd');
    const draw = () => drawBoard(bd, { pos, orient: 'w', cls, tap });
    function tap(sq) {
      if (h.st.solved || h.st.failed) return;
      if (t.ans.includes(sq)) { found.add(sq); cls[sq] = 'good'; draw(); if (found.size === t.ans.length) h.finish(true); else h.fb('Есть! Найди ещё.', 'good'); }
      else { cls[sq] = 'wrong'; draw(); setTimeout(() => { if (cls[sq] === 'wrong') { delete cls[sq]; draw(); } }, 700);
        h.wrong('Это клетка ' + sq + '. Попробуй ещё!', () => { t.ans.forEach(a => cls[a] = 'miss'); draw(); h.finish(false); }); }
    }
    h.hint = () => { const a = t.ans.find(x => !found.has(x)); if (a) { cls[a] = 'hint'; draw(); h.fb('Посмотри на подсвеченную клетку.', ''); } };
    draw();
  },
  squares(t, h) {
    const pos = parseFen(t.fen), target = new Set(geomTargets(pos, t.from)), marked = new Set();
    const bd = $('#bd'); let cls = {};
    const draw = () => { const c = Object.assign({}, cls); c[t.from] = 'sel'; marked.forEach(s => c[s] = c[s] || 'mark'); drawBoard(bd, { pos, orient: 'w', cls: c, tap }); };
    function tap(sq) { if (h.st.solved || h.st.failed || sq === t.from) return; cls = {}; marked.has(sq) ? marked.delete(sq) : marked.add(sq); draw(); }
    $('#ctl').innerHTML = `<p class="note">Нажимай на клетки, чтобы отметить их. Потом нажми «Проверить».</p><div class="row"><button class="btn blue" id="chk" type="button">Проверить</button></div>`;
    $('#chk').onclick = () => {
      if (h.st.solved || h.st.failed) return;
      const extra = [...marked].filter(s => !target.has(s)), miss = [...target].filter(s => !marked.has(s));
      if (!extra.length && !miss.length) { cls = {}; marked.forEach(s => cls[s] = 'good'); draw(); h.finish(true); $('#chk').hidden = true; return; }
      cls = {}; extra.forEach(s => cls[s] = 'wrong'); draw();
      const msg = (extra.length ? 'Красные клетки лишние. ' : '') + (miss.length ? 'Ещё не все клетки найдены.' : '');
      h.wrong(msg, () => { cls = {}; target.forEach(s => cls[s] = marked.has(s) ? 'good' : 'miss'); extra.forEach(s => cls[s] = 'wrong'); draw(); $('#chk').hidden = true; h.finish(false); });
    };
    h.hint = () => {
      const miss = [...target].filter(x => !marked.has(x)), ex = [...marked].filter(x => !target.has(x));
      cls = {};
      if (ex.length) { ex.forEach(x => cls[x] = 'wrong'); draw(); h.fb('Красные клетки — лишние. Нажми на них, чтобы убрать.', ''); }
      else if (miss.length) { cls[miss[0]] = 'dot'; draw(); h.fb('Сюда фигура тоже может пойти. Отметь эту клетку.', ''); }
      else { draw(); h.fb(target.size ? 'Всё отмечено верно — нажми «Проверить».' : 'Фигуре некуда пойти. Ничего не отмечай и нажми «Проверить».', ''); }
    };
    draw();
  },
  star(t, h) {
    const pos = parseFen(t.fen), stars = new Set(t.stars); let cur = t.from, moves = 0, showDots = false;
    const bd = $('#bd');
    const draw = () => { const c = {}; c[cur] = 'sel'; if (showDots) geomTargets(pos, cur).forEach(s => c[s] = 'dot'); drawBoard(bd, { pos, orient: 'w', cls: c, stars, tap }); };
    function tap(sq) {
      if (h.st.solved) return;
      if (sq === cur) return;
      if (!geomTargets(pos, cur).includes(sq)) { showDots = true; draw(); h.fb('Так эта фигура не ходит. Точки показывают, куда можно.', 'bad'); return; }
      pos[sq] = pos[cur]; delete pos[cur]; cur = sq; moves++;
      if (stars.has(sq)) { stars.delete(sq); h.fb(stars.size ? 'Звезда! Осталось: ' + stars.size : '', 'good'); }
      draw();
      if (!stars.size) h.finish(true);
    }
    $('#ctl').innerHTML = `<p class="note">Нажимай на клетку, куда пойдёт фигура.</p>`;
    h.hint = () => { showDots = true; draw(); h.fb('Точки показывают, куда может пойти фигура.', ''); };
    if (novice()) showDots = true;
    draw();
  },
  move(t, h) { moveTask(t, h); }
};

function moveTask(t, h) {
  const g = new Chess(t.fen);
  const orient = fenToMove(t.fen);
  const bd = $('#bd');
  let sel = null, cls = {}, last = null, busy = false;
  const lessonDots = h.cfg.mode !== 'test';
  const checkSq = () => { if (!g.in_check()) return null; const b = g.board(); for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const p = b[r][f]; if (p && p.type === 'k' && p.color === g.turn()) return FILES[f] + (8 - r); } return null; };
  function draw() {
    const c = Object.assign({}, cls);
    if (last) { c[last[0]] = (c[last[0]] || '') + ' last'; c[last[1]] = (c[last[1]] || '') + ' last'; }
    const k = checkSq(); if (k) c[k] = (c[k] || '') + ' check';
    if (sel) { c[sel] = 'sel'; if (lessonDots) g.moves({ square: sel, verbose: true }).forEach(m => c[m.to] = (c[m.to] || '') + (m.captured ? ' cap' : ' dot')); }
    drawBoard(bd, { pos: parseFen(g.fen()), orient, cls: c, tap, drag: g.turn() });
  }
  let phase = 1, safeSet = null;
  // для «безопасного хода»: засчитываем ходы, после которых материал не теряется даже с учётом ответа соперника
  function safeMoves() {
    if (safeSet) return safeSet;
    const g0 = new Chess(t.fen), st = matOf(g0), vals = moveValues(g0, m => !t.piece || m.piece === t.piece);
    const best = Math.max(...vals.map(x => x.v)), lim = Math.min(st, best) - 50;
    safeSet = new Set(vals.filter(x => x.v >= lim && x.v > -5e4).map(x => x.m.from + x.m.to + (x.m.promotion || '')));
    return safeSet;
  }
  const isSafe = u => safeMoves().has(u);
  function solutions() {
    const ms = g.moves({ verbose: true }).filter(m => !t.piece || m.piece === t.piece);
    const uci = m => m.from + m.to + (m.promotion || '');
    if (t.goal === 'list') return t.ans.map(a => ({ from: a.slice(0, 2), to: a.slice(2, 4) }));
    const goal = t.goal === 'mate2' ? (phase === 2 ? 'mate' : 'mate2') : t.goal;
    return ms.filter(m => { g.move(m); const ok = goal === 'mate' ? g.in_checkmate() : goal === 'check' ? g.in_check() : goal === 'safe' ? isSafe(m.from + m.to + (m.promotion || '')) : goal === 'mate2' ? forcedMate1(g) : true; g.undo(); return ok; }).map(m => ({ from: m.from, to: m.to, u: uci(m) }));
  }
  function showAnswer() { const s = solutions()[0]; if (s) { cls = {}; cls[s.from] = 'hint'; cls[s.to] = 'hint'; sel = null; draw(); } h.finish(false); }
  let hintLvl = 0;
  h.hint = auto => {
    if (busy) return; const s = solutions()[0]; if (!s) return;
    const full = !auto && hintLvl++ >= 1;
    cls = {}; cls[s.from] = 'hint'; if (full) cls[s.to] = 'hint'; sel = null; draw();
    h.fb((t.hint ? t.hint + ' ' : '') + (full ? 'Сходи с синей клетки на синюю.' : 'Синяя клетка — этой фигурой нужно ходить.'), '');
  };
  function attempt(m) {
    const mv = g.move(m); if (!mv) return; sound(mv.captured ? 'cap' : 'move');
    const u = mv.from + mv.to + (mv.promotion || '');
    let ok = false, msg = t.hint || 'Не то. Подумай ещё!', warnSq = null;
    if (t.piece && mv.piece !== t.piece) { g.undo(); h.fb('В этом задании нужно сходить: ' + PN[t.piece] + '.', 'bad'); sel = null; draw(); return; }
    if (t.goal === 'mate2' && phase === 2) { ok = g.in_checkmate(); if (!ok) msg = g.in_check() ? 'Это шах, но не мат. Ищи мат!' : 'Здесь есть мат в один ход. Найди его!'; }
    else if (t.goal === 'mate2') {
      if (g.in_checkmate()) ok = true;
      else if (forcedMate1(g)) {
        last = [mv.from, mv.to]; sel = null; cls = {}; draw(); busy = true;
        h.fb('Хороший ход! Теперь соперник отвечает…', 'good');
        setTimeout(() => {
          const rs = g.moves({ verbose: true }); const r = rs[Math.floor(Math.random() * rs.length)];
          g.move(r); last = [r.from, r.to]; phase = 2; busy = false; draw();
          h.fb('Соперник сыграл ' + ruSan(r.san) + '. Теперь поставь мат!', '');
          const q = $('#q'); if (q) q.textContent = 'Соперник ответил ' + ruSan(r.san) + '. Поставь мат!';
          if (S.auto) speak('Теперь поставь мат!');
        }, 800);
        return;
      } else msg = g.in_check() ? 'Шах есть, но после ответа соперника мата не будет. Подумай ещё.' : (t.hint || 'После этого хода соперник спасётся. Подумай ещё.');
    }
    else if (t.goal === 'safe') {
      g.undo(); ok = isSafe(u); g.move(mv);
      if (!ok) {
        const d = dangers(g), mm = mateMoves(g);
        if (mm.length) msg = 'Осторожно! После этого хода соперник ставит мат.';
        else if (d.length) { msg = 'Теперь соперник возьмёт ' + PNacc[d[0].p] + ' на ' + d[0].sq + '. Найди безопасный ход.'; warnSq = d[0].sq; }
        else { const r = punishReply(g); if (r) { msg = 'Осторожно! Соперник ответит ' + ruSan(r.san) + (r.san.includes('+') ? ' — шах, и потом заберёт фигуру.' : ' — и ты потеряешь фигуру.') + ' Найди ход надёжнее.'; warnSq = r.to; } }
      }
    }
    else if (t.goal === 'mate') { ok = g.in_checkmate(); if (!ok && g.in_stalemate()) msg = 'Это пат — ничья! Нужен шах, от которого нельзя спастись.'; else if (!ok && g.in_check()) msg = 'Это шах, но король может спастись. Ищи мат!'; }
    else if (t.goal === 'check') ok = g.in_check();
    else if (t.goal === 'any') ok = true;
    else ok = t.ans.includes(u) || (t.ans.includes(u.slice(0, 4)) && !mv.promotion);
    last = [mv.from, mv.to]; sel = null; cls = {}; if (warnSq) cls[warnSq] = 'wrong'; draw();
    if (ok) { h.finish(true); return; }
    if (warnSq) h.fb(msg, 'bad');
    busy = true;
    setTimeout(() => { g.undo(); last = null; busy = false; cls = {}; draw(); h.wrong(msg, showAnswer); }, warnSq ? 1500 : 900);
  }
  function tap(sq) {
    if (busy || h.st.solved || h.st.failed) return;
    const p = g.get(sq);
    if (sel) {
      const ms = g.moves({ square: sel, verbose: true }).filter(m => m.to === sq);
      if (ms.length) {
        if (ms.some(m => m.promotion)) { promo(c => attempt({ from: sel, to: sq, promotion: c })); return; }
        attempt({ from: sel, to: sq }); return;
      }
      if (p && p.color === g.turn()) { sel = sq; draw(); return; }
      const pc = g.get(sel);
      sel = null; draw();
      h.fb(g.in_check() ? 'Королю шах! Сначала спаси короля.' : (pc && pc.type === 'k' && pinnedHint(sel, sq)) || 'Так ходить нельзя. Выбери другой ход.', 'bad');
      return;
    }
    if (p && p.color === g.turn()) { sel = sq; draw(); h.fb('', ''); }
  }
  function pinnedHint() { return 'Туда король пойти не может — там его побьют.'; }
  function promo(cb) {
    const white = g.turn() === 'w';
    const ctl = $('#ctl');
    ctl.innerHTML = `<p><b>Во что превратить пешку?</b></p><div class="promo">${['q', 'r', 'b', 'n'].map(c => `<button type="button" data-c="${c}" aria-label="${pieceName(white ? c.toUpperCase() : c)}" style="color:${white ? '#fff' : '#1d1d1d'};-webkit-text-stroke:1.2px #1d1d1d">${GL[c]}${VS}</button>`).join('')}</div>`;
    ctl.onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; ctl.innerHTML = ''; ctl.onclick = null; cb(b.dataset.c); };
  }
  $('#ctl').innerHTML = `<p class="note">${orient === 'b' ? 'Ты играешь чёрными. ' : ''}Нажми на свою фигуру, потом на клетку, куда она пойдёт.</p>`;
  draw();
}

// ============ экраны ============
function go(v, arg) { document.body.dataset.age = S ? AG().id : ''; if (user && v !== view) track('view', { to: v, arg: arg && typeof arg === 'object' ? JSON.stringify(arg) : String(arg || '') }); if (['home', 'map', 'parent', 'puzzles', 'test', 'module', 'welcome'].includes(v)) RUN = null; view = v; stopSpeak(); window.scrollTo(0, 0); chips(); (V[v] || V.home)(arg); }
$('#home-btn').onclick = () => go('home');

const HERO_FEN = 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';
const V = {
  loading() {
    app.innerHTML = '<div class="card done-box"><h1>Загружаю твой прогресс…</h1><p class="mute">Секунду.</p></div>';
  },
  run() {},
  welcome() {
    view = 'welcome';
    app.innerHTML = `
      <div class="card" style="max-width:760px;margin:0 auto">
        <h1>Добро пожаловать!</h1>
        <p class="big">Я — шахматный наставник. Каждый день я буду давать тебе занятие: немного нового и повторение. Начнём?</p>
        <div class="field"><label for="f-name">Как тебя зовут?</label><input id="f-name" autocomplete="off" maxlength="30" value="${esc(S.name)}"></div>
        <div class="field"><label for="f-age">Сколько лет ученику?</label><select id="f-age">${AGE_OPT()}</select></div>
        <div class="field"><label for="f-tour">Дата турнира, если есть (заполняет взрослый)</label><input id="f-tour" type="date" value="${esc(S.tour)}"></div>
        <div class="choose">
          <button class="pick" id="b-zero" type="button"><span class="ic">${GL.p}${VS}</span><b>Я только начинаю</b><span>Научу всему с самого начала: как стоят фигуры и как они ходят. Будет много подсказок.</span></button>
          <button class="pick" id="b-test" type="button"><span class="ic">${GL.n}${VS}</span><b>Я уже умею играть</b><span>Сначала проверю, что ты знаешь. Начнём с лёгких заданий. Остановимся там, где станет трудно.</span></button>
        </div>
      </div>`;
    const keep = () => { S.name = $('#f-name').value.trim(); S.tour = $('#f-tour').value; const y = +$('#f-age').value; if (y) setAge(y); };
    $('#b-test').onclick = () => { keep(); S.lvl = 'test'; save(); go('test'); };
    $('#b-zero').onclick = () => { keep(); S.lvl = 'zero'; S.placed = true; S.known = {}; S.plan = null; save(); track('start_zero'); go('home'); };
  },
  home() {
    if (!S.placed) return V.welcome();
    fixOwn(); const p = ensurePlan();
    const doneN = p.done.filter(Boolean).length, all = p.steps.length, cur = p.done.findIndex(d => !d);
    const stk = streak(), finished = cur < 0;
    app.innerHTML = `
      <div class="today">
        <div class="hi">
          <h1>${S.name ? 'Привет, ' + esc(S.name) + '!' : 'Привет, шахматист!'}</h1>
          <div class="stats">
            <div class="stat"><b>★ ${totalStars()}</b><span>звёзд</span></div>
            <div class="stat"><b>${stk}</b><span>${plural(stk, 'день', 'дня', 'дней')} подряд</span></div>
          </div>
        </div>
        <div class="card daycard">
          <div class="dayhead"><h2 style="margin:0">${finished ? 'Занятие на сегодня выполнено!' : 'Занятие на сегодня'}</h2><span class="cnt">${doneN} из ${all}</span></div>
          <div class="bar big"><i style="width:${Math.round(doneN / all * 100)}%"></i></div>
          <ol class="route">${p.steps.map((st, k) => { const x = stepInfo(st); const d = p.done[k], c = k === cur;
            return `<li class="${d ? 'done' : ''} ${c ? 'cur' : ''}"><span class="ic">${d ? '\u2713' : x.ic}</span><span class="tx"><b>${esc(x.title)}</b><span>${esc(x.sub)}</span></span></li>`; }).join('')}</ol>
          ${finished ? `<p class="big" style="margin:12px 0 0">Молодец! Завтра будет новое занятие. А сейчас можно поиграть или решить задачи.</p>`
            : `<button class="btn huge" id="b-cont" type="button">${p.pos || doneN ? 'Продолжить' : 'Начать занятие'} ▶</button>`}
        </div>
      </div>
      ${ageNow() ? '' : `<div class="card" id="age-ask" style="margin-top:16px"><b>Сколько лет ученику?</b> <span class="mute">Подстрою занятия под возраст. Лучше, если ответит взрослый.</span><div class="lvl" style="margin-top:10px">${[5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(v => `<button type="button" data-y="${v}">${v === 14 ? '14+' : v}</button>`).join('')}</div></div>`}
      <h2>${finished ? 'Можно ещё' : 'Дополнительно — после занятия'}</h2>
      <div class="tools ${finished ? '' : 'locked'}">
        <button class="tool" id="t-play" type="button"><span class="ic">${GL.n}${VS}</span><span><b>Играть с компьютером</b><span>С тренером, турнирная с часами или «Пешечный бой»</span></span></button>
        <button class="tool" id="t-puz" type="button"><span class="ic">${GL.q}${VS}</span><span><b>Задачи</b><span>${knowsMate() ? 'По твоему уровню, темы и «Штурм» · рейтинг ' + pzRate() : '6 заданий на повторение'}</span></span></button>
      </div>
      ${finished ? '' : '<p class="mute" style="margin-top:8px">Откроется, когда закончишь занятие на сегодня.</p>'}
      <div class="row" style="margin-top:22px">
        <button class="btn sec" id="t-map" type="button">Все уроки и дебюты</button>
        <button class="btn sec" id="t-par" type="button">Для родителей</button>
      </div>`;
    const aa = $('#age-ask'); if (aa) aa.onclick = e => { const x = e.target.closest('[data-y]'); if (x) { setAge(+x.dataset.y); go('home'); } };
    const b = $('#b-cont'); if (b) b.onclick = () => { restAt = Date.now(); badRow = 0; continuePlan(); };
    const lock = el => { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 400); };
    $('#t-play').onclick = e => finished ? go('play') : lock(e.currentTarget);
    $('#t-puz').onclick = e => finished ? go('puzzles') : lock(e.currentTarget);
    $('#t-map').onclick = () => go('map');
    $('#t-par').onclick = () => go('parent');
  },
  map() {
    const nx = nextLesson(1), nx2 = nextLesson(2);
    app.innerHTML = `
      <h1>Все уроки</h1>
      <p class="mute">Каждый день наставник сам выбирает уроки в «Занятие на сегодня». Здесь можно повторить любой пройденный урок.</p>
      ${[1, 2].map(tr => `<h2>${tr === 1 ? 'Основы' : 'Мастерство: учимся думать'}</h2>
      ${tr === 2 ? '<p class="mute">Как думать перед ходом, стратегия, мат в 2 хода и важные эндшпили.' + (modOpen(C.findIndex(x => trackOf(x) === 2)) ? '' : ' Откроется, когда пройдена ступень «Как ходят фигуры».') + '</p>' : ''}
      <div class="path">${C.map((m, i) => {
        if (trackOf(m) !== tr) return '';
        const done = modDone(m), open = modOpen(i), cur = (nx && nx.m === m) || (nx2 && nx2.m === m);
        const n = C.filter(x => trackOf(x) === tr).indexOf(m) + 1;
        return `<button type="button" class="mod ${done ? 'done' : ''} ${cur ? 'cur' : ''} ${open ? '' : 'lock'}" data-m="${i}">
          <span class="ic">${GL[m.icon.toLowerCase()]}${VS}</span>
          <span style="flex:1"><span class="mute" style="font-size:13px">Ступень ${n}${S.known[m.id] ? ' · уже знаешь' : ''}</span><b>${esc(m.title)}</b><span class="bar"><i style="width:${Math.round(modProgress(m) * 100)}%"></i></span></span>
        </button>`; }).join('')}</div>`).join('')}
      <h2>Дебюты: учим наизусть</h2>
      <p class="mute">Дебют — это начало партии. Сыграй дебют по памяти без ошибок 3 раза — и он выучен. Дебюты появятся в занятии после ступени «Как начинать партию».</p>
      <div class="path" id="op-list">${OP.map(o => opCard(o)).join('')}</div>
      <div class="row" style="margin-top:20px"><button class="btn" id="hm" type="button">На главную</button></div>`;
    $('#op-list').onclick = e => { const b = e.target.closest('.mod'); if (b) go('opening', b.dataset.o); };
    $('#hm').onclick = () => go('home');
    app.querySelectorAll('.path').forEach(el => { if (el.id === 'op-list') return; el.onclick = e => {
      const b = e.target.closest('.mod'); if (!b) return; const i = +b.dataset.m;
      if (!modOpen(i)) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); return; }
      go('module', i);
    }; });
  },
  module(i) {
    const m = C[i];
    app.innerHTML = `
      <p class="mute" style="margin:0">${trackOf(m) === 2 ? 'Мастерство' : 'Основы'} · ступень ${C.filter(x => trackOf(x) === trackOf(m)).indexOf(m) + 1}</p>
      <h1>${esc(m.title)}</h1>
      ${S.known[m.id] ? '<p class="mute">Проверка показала, что ты это уже знаешь. Можно повторить.</p>' : ''}
      <div class="path" style="margin-top:16px">${m.lessons.map((l, k) => { const r = S.les[l.id]; return `
        <button type="button" class="mod ${r && r.done ? 'done' : ''}" data-l="${k}">
          <span class="ic">${k + 1}</span>
          <span style="flex:1"><b>${esc(l.title)}</b><span class="mute" style="font-size:14px">${r && r.done ? 'Пройден · звёзд: ' + r.stars + ' из ' + l.tasks.length : l.tasks.length + ' ' + plural(l.tasks.length, 'задание', 'задания', 'заданий')}</span></span>
        </button>`; }).join('')}</div>
      <div class="row" style="margin-top:20px"><button class="btn sec" id="back" type="button">Все уроки</button><button class="btn sec" id="hm2" type="button">На главную</button></div>`;
    app.querySelectorAll('.mod .ic').forEach(e => e.style.fontFamily = 'Nunito');
    $('#back').onclick = () => go('map'); $('#hm2').onclick = () => go('home');
    app.querySelector('.path').onclick = e => { const b = e.target.closest('.mod'); if (b) go('intro', { mi: i, li: +b.dataset.l }); };
  },
  intro({ mi, li }) {
    const m = C[mi], l = m.lessons[li];
    const demo = l.tasks.find(t => t.fen && t.t !== 'quiz') || l.tasks.find(t => t.fen);
    app.innerHTML = `
      <div class="lesson">
        <div>${demo ? '<div class="board" id="bd"></div>' : ''}</div>
        <div class="intro">
          <p class="mute" style="margin:0">${esc(m.title)} · урок ${li + 1}</p>
          <h1>${esc(l.title)}</h1>
          ${l.text.map(p => `<p>${esc(p)}</p>`).join('')}
          <div class="row" style="margin-top:16px">
            ${sayBtn('say-l', 'Прочитать вслух')}
            <button class="btn" id="start" type="button">Начать задания</button>
          </div>
        </div>
      </div>`;
    if (demo) {
      const pos = parseFen(demo.fen), cls = {};
      if (demo.t === 'squares') { cls[demo.from] = 'sel'; geomTargets(pos, demo.from).forEach(s => cls[s] = 'dot'); }
      drawBoard($('#bd'), { pos, orient: demo.t === 'move' ? fenToMove(demo.fen) : 'w', cls, stars: demo.stars ? new Set(demo.stars) : null });
    }
    const all = l.title + '. ' + l.text.join(' ');
    $('#say-l') && ($('#say-l').onclick = () => speak(all));
    if (S.auto) speak(all);
    $('#start').onclick = () => runLesson(mi, li, 0, []);
  },
  test() {
    const P = window.PLACEMENT;
    app.innerHTML = `<div class="card done-box"><h1>Проверка уровня</h1>
      <p class="big">Задания идут от самых простых к сложным. Если не знаешь ответ — нажми «Не знаю». Когда станет трудно, проверка закончится сама. Это не экзамен, а знакомство!</p>
      <button class="btn" id="go" type="button">Начать</button></div>`;
    // Останавливаемся, когда не сданы две ступени подряд: дальше ребёнку будет только труднее.
    const stop = (res, i) => {
      if (P[i + 1] && P[i + 1].m === P[i].m) return false;
      const mods = []; P.slice(0, i + 1).forEach((t, k) => { let x = mods.find(z => z.m === t.m); if (!x) mods.push(x = { m: t.m, ok: true }); x.ok = x.ok && !!res[k]; });
      return mods.length >= 2 && !mods[mods.length - 1].ok && !mods[mods.length - 2].ok;
    };
    $('#go').onclick = () => runTasks(P, { title: 'Проверка уровня', mode: 'test', stop, done: res => {
      const byMod = {};
      P.forEach((t, k) => { byMod[t.m] = (byMod[t.m] !== false) && !!res[k]; });
      S.known = {}; let start = null;
      for (const m of C) { if (!(m.id in byMod)) { if (start === null) start = m; continue; } if (byMod[m.id] && start === null) S.known[m.id] = true; else if (start === null) start = m; }
      S.placed = true; S.plan = null; if (!S.lvl) S.lvl = 'test'; markDay(); save();
      const right = res.filter(Boolean).length, asked = res.length;
      track('test_done', { right, of: P.length, known: Object.keys(S.known).join(' ') });
      app.innerHTML = `<div class="card">
        <h1>Готово! Правильных ответов: ${right} из ${asked}</h1>
        <p class="big">${start ? 'Начинаем со ступени «' + esc(start.title) + '».' : 'Ты знаешь всё, что проверяли! Повтори правила турнира и решай задачи.'}</p>
        <table><tbody>${C.map(m => `<tr><td>${esc(m.title)}</td><td>${m.id in byMod ? (byMod[m.id] ? 'Знаешь' : 'Будем учить') : 'Будем учить'}</td></tr>`).join('')}</tbody></table>
        <p class="mute" style="margin-top:12px">Каждый день на главном экране будет «Занятие на сегодня» — начнём с того, что ещё не знаешь.</p>
        <div class="row" style="margin-top:18px"><button class="btn" id="hm" type="button">К занятию</button></div></div>`;
      if (S.auto) speak('Готово! Правильных ответов ' + right + ' из ' + asked + '.');
      $('#hm').onclick = () => go('home');
    } });
  },
  puzzles(a) {
    if (a !== 'mix' && knowsMate()) return puzzleMenu();
    const pool = [];
    C.forEach(m => m.lessons.forEach(l => { if (S.known[m.id] || learned(l)) l.tasks.forEach((t, k) => { if (t.t !== 'quiz' || t.fen) pool.push(l.id + '#' + k); });
      if (S.known[m.id] || learned(l)) pool.push(...shuffle(Object.keys(TASKS).filter(id => id.startsWith(l.id + '#x'))).slice(0, 2)); }));
    const mates = modDoneId('mate') || S.known.mate ? shuffle(Object.keys(TASKS).filter(id => id.startsWith('pool#'))).slice(0, 3) : [];
    let ids = shuffle(pool).slice(0, 6 - mates.length).concat(mates);
    if (ids.length < 6) ids = ids.concat(shuffle(C[1].lessons.flatMap(l => l.tasks.map((t, k) => l.id + '#' + k))).slice(0, 6 - ids.length));
    let set = ids.map(id => taskOf(mirrorTask(TASKS[id].t) && Math.random() < 0.5 ? id + '~m' : id) || taskOf(id));
    set = shuffle(set);
    runTasks(set, { title: 'Задачи дня', mode: 'puzzle', done: res => {
      const n = res.filter(Boolean).length; S.puz += n; markDay(); save(); track('puzzles_done', { n, of: set.length });
      app.innerHTML = `<div class="done-box card"><div class="st pop">${'★'.repeat(Math.max(1, Math.round(n / set.length * 3)))}</div>
        <h1>Задачи решены!</h1><p class="big">С первой попытки: <b>${n}</b> из ${set.length}. Звёзд добавлено: ${n}.</p>
        <div class="row" style="justify-content:center"><button class="btn" id="more" type="button">Ещё задачи</button><button class="btn sec" id="hm" type="button">На главную</button></div></div>`;
      $('#more').onclick = () => go('puzzles', 'mix'); $('#hm').onclick = () => go('home');
    } });
  },
  play(o) { playView(o); },
  opening(id) { openingView(OP.find(o => o.id === id) || OP[0]); },
  parent() { parentView(); }
};

// Урок: задания по порядку. start/res0 — продолжить с места, где остановились.
function runLesson(mi, li, start, res0) {
  const m = C[mi], l = m.lessons[li];
  const tasks = l.tasks.map((t, k) => Object.assign({}, t, { _id: l.id + '#' + k }));
  runTasks(tasks, { id: l.id, title: l.title, mode: 'lesson', start, res0, done: res => {
    const stars = res.filter(Boolean).length; const prev = S.les[l.id];
    track('lesson_done', { id: l.id, stars, of: l.tasks.length });
    S.les[l.id] = { done: true, stars: Math.max(stars, prev ? prev.stars : 0), at: today() };
    markDay(); save();
    const wasPlan = planDone();
    const nextL = m.lessons[li + 1] ? { mi, li: li + 1 } : (C[mi + 1] ? { mi: mi + 1, li: 0 } : null);
    app.innerHTML = `<div class="done-box card">
      <div class="st pop">${'★'.repeat(Math.max(1, Math.round(stars / l.tasks.length * 3)))}</div>
      <h1>Урок пройден!</h1>
      <p class="big">Звёзд за урок: <b>${stars}</b> из ${l.tasks.length}</p>
      <div class="row" style="justify-content:center">
        ${wasPlan ? afterStepButtons(true) : (nextL ? '<button class="btn" id="nx" type="button">Следующий урок</button>' : '') + '<button class="btn sec" id="again" type="button">Пройти ещё раз</button><button class="btn sec" id="hm" type="button">На главную</button>'}
      </div></div>`;
    if (S.auto) speak('Урок пройден! Молодец!'); survey(Math.max(1, Math.round(stars / l.tasks.length * 3)), l.id);
    if (wasPlan) return wireAfter();
    if (nextL) $('#nx').onclick = () => go('intro', nextL);
    $('#again').onclick = () => go('intro', { mi, li });
    $('#hm').onclick = () => go('home');
  } });
}

// ============ задачи по уровню (puzzles.js, база Lichess) ============
// У ученика есть рейтинг задач S.pz.r, как в шахматах: решил — растёт, ошибся — падает. Задачи подбираются рядом с ним.
const THEMES = { m1: 'Мат в 1 ход', m2: 'Мат в 2 хода', fk: 'Вилка', pn: 'Связка', sk: 'Сквозной удар', da: 'Открытое нападение', hg: 'Незащищённая фигура', tr: 'Поймай фигуру', br: 'Мат по последней линии', df: 'Отвлеки защитника', pr: 'Проведи пешку', eg: 'Эндшпиль', dm: 'Найди защиту' };
const THEME_IC = { m1: 'k', m2: 'k', fk: 'n', pn: 'b', sk: 'b', da: 'r', hg: 'q', tr: 'q', br: 'r', df: 'q', pr: 'p', eg: 'k', dm: 'r' };
let PUZ = null, puzWait = null; const PUZ_BY = {};
const VER = (document.currentScript && /v=(\d+)/.exec(document.currentScript.src) || [0, '0'])[1];
function loadPuz() {
  if (PUZ) return Promise.resolve(PUZ);
  return puzWait || (puzWait = new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'puzzles.js?v=' + VER;
    s.onload = () => { PUZ = window.PUZ_RAW.trim().split('\n').map(l => { const [id, fen, mv, r, th] = l.split('|'); return PUZ_BY[id] = { id, fen: fen + ' 0 1', mv: mv.split(' '), r: +r, th: th.split(' ') }; }); window.PUZ_RAW = ''; ok(PUZ); };
    s.onerror = () => { puzWait = null; s.remove(); no(new Error('puzzles')); };
    document.head.appendChild(s);
  }));
}
const knowsMate = () => modDoneId('mate');
// Первый рейтинг — по числу пройденных уроков, дальше он сам быстро подстроится.
function pzRate() { if (!S.pz.r) S.pz.r = Math.min(750, 420 + 10 * Object.values(S.les).filter(x => x.done).length + 25 * Object.keys(S.known).length); return S.pz.r; }
function pickPuz(n, theme, skip) {
  const r = pzRate(), aim = AG().aim + tune().aim, far = deep() * 2, seen = new Set(S.pz.seen.concat(skip || [])), out = [];
  // каждая третья — на тему, которая пока получается хуже всего
  const weak = Object.keys(S.pz.th).filter(t => S.pz.th[t][1] > 0 && THEMES[t]).sort((a, b) => S.pz.th[b][1] / (S.pz.th[b][0] + S.pz.th[b][1]) - S.pz.th[a][1] / (S.pz.th[a][0] + S.pz.th[a][1]))[0];
  for (let i = 0; i < n; i++) {
    const want = r + aim + (n > 1 ? Math.round(170 * i / (n - 1)) - 85 : 0), th = theme || (i % 3 === 2 ? weak : null); let c = [];
    for (let w = 50; w <= 1600 && c.length < 6; w *= 2) { c = PUZ.filter(p => Math.abs(p.r - want) <= w && (p.mv.length <= far || w > 400) && !seen.has(p.id) && (!th || p.th.includes(th))); if (th && !theme && w > 400) break; }
    if (!c.length) c = PUZ.filter(p => (!theme || p.th.includes(theme)) && !out.includes(p)); if (!c.length) break;
    const p = pick(c); out.push(p); seen.add(p.id);
  }
  return out;
}
function loadPuzT() { return loadPuz().then(() => Array.from({ length: 10 }, () => pickPuz(6)).flat().map(p => ({ r: p.r, n: p.mv.length / 2 }))); } // для tests/browser/age.js
function puzTask(p) {
  const side = p.fen.split(' ')[1] === 'w' ? 'чёрных' : 'белых', n = p.mv.length / 2, th = p.th;
  const q = th.includes('m1') ? 'мат в 1 ход' : th.includes('m2') ? 'мат в 2 хода' : 'найди лучший ход' + (n > 1 ? '. Здесь нужно ' + n + ' ' + plural(n, 'ход', 'хода', 'ходов') : '');
  const main = th.find(t => THEMES[t] && !['m1', 'm2'].includes(t));
  return { t: 'line', _id: 'lp#' + p.id, fen: p.fen, mv: p.mv, r: p.r, th, q: 'Ход ' + side + ': ' + q + '.', hint: main ? 'Тема: «' + THEMES[main].toLowerCase() + '».' : 'Посмотри на все шахи и взятия.' };
}
function ratePuz(t, clean) {
  const z = S.pz, r = pzRate(), k = z.n < 20 ? 48 : 24, e = 1 / (1 + Math.pow(10, (t.r - r) / 400));
  z.r = Math.max(300, Math.round(r + k * ((clean ? 1 : 0) - e))); z.n++; z.best = Math.max(z.best || 0, z.r); z.h[today()] = z.r;
  const id = t._id.slice(3); z.seen = z.seen.filter(x => x !== id).concat(id).slice(-400);
  t.th.forEach(x => { const a = z.th[x] || (z.th[x] = [0, 0]); a[clean ? 0 : 1]++; });
}
// ---- «Мои ошибки»: не решённые задачи и промахи из своих партий, повторяются через 1, 2, 4 и 7 дней ----
function ownAdd(id, d) {
  const w = S.own[id]; S.own[id] = Object.assign({}, d, { box: 0, due: addDays(1), at: Date.now(), n: (w ? w.n || 0 : 0) + 1 });
  const ids = Object.keys(S.own); if (ids.length > 60) ids.sort((a, b) => (S.own[b].box >= 4) - (S.own[a].box >= 4) || S.own[a].at - S.own[b].at).slice(0, ids.length - 60).forEach(x => delete S.own[x]);
}
// Годится ли промах из партии в задачи и какие ходы верные. Оцениваем ВСЕ ходы точно (без margin): верны все выигрывающие,
// а если и сыгранный ход выигрывал — это не ошибка. null — задачи не будет.
function ownAns(fen, u) {
  return Eng.all(fen, { ms: 500, margin: 3e4 }).then(r => {
    const l = r.list, x = l.find(y => y.u === u), W = 700; if (!x || l.length < 2) return null;
    const top = l[0].cp, m1 = l.filter(y => y.cp === Eng.MATE - 1).map(y => y.u);
    if (m1.length) return m1.includes(u) ? null : { ans: m1, m1: 1, v: 2 };
    if (top < -500 || top - x.cp < 200 || x.cp > W - 200 && top >= W) return null;
    const lim = top >= W ? W : top - 100, ans = l.filter(y => y.cp >= lim).map(y => y.u); return ans.length <= 5 ? { ans, v: 2 } : null;
  });
}
// задачи из партий, записанные до v11, перепроверяем: в них мог не засчитываться второй правильный ход
let fixing = false;
function fixOwn() {
  const ids = Object.keys(S.own || {}).filter(k => S.own[k].ans && S.own[k].v !== 2); if (fixing || !ids.length) return Promise.resolve(0); fixing = true;
  return ids.reduce((p, k) => p.then(() => { const o = S.own[k], m = new Chess(o.fen).moves({ verbose: true }).find(x => ruSan(x.san) === o.was); return (m ? ownAns(o.fen, m.from + m.to + (m.promotion || '')) : Promise.resolve(null)).then(a => { const c = S.own[k]; if (!c || c.fen !== o.fen || c.v === 2) return; S.own[k] = Object.assign({}, c, a || { bad: 1, box: 4, v: 2 }, { at: Date.now() }); }); }), Promise.resolve())
    .then(() => { fixing = false; save(); return ids.length; }, e => { fixing = false; track('error', { msg: 'fixOwn: ' + e.message }); return 0; });
}
function ownTask(id) {
  const o = S.own[id]; if (!o || o.bad) return null;
  if (o.mv) return Object.assign(puzTask({ id, fen: o.fen, mv: o.mv, r: o.r, th: o.th || [] }), { _id: 'own#' + id });
  return { t: 'move', _id: 'own#' + id, own: true, q: 'Это твоя партия. Ты сыграл ' + o.was + '. ' + (o.m1 ? 'А здесь был мат в один ход! Найди его.' : 'Найди ход лучше!'), fen: o.fen, goal: 'list', ans: o.ans, hint: o.m1 ? 'Каким ходом можно объявить шах? Убежит ли король?' : o.why || 'Посмотри, что соперник может побить, и что можешь побить ты.' };
}
const ownDue = () => { const td = today(); return Object.keys(S.own).filter(k => S.own[k].box < 4 && S.own[k].due <= td).sort((a, b) => S.own[a].due.localeCompare(S.own[b].due)); };
function ownLearn(id, clean) {
  const o = S.own[id]; if (!o) return;
  if (!clean) Object.assign(o, { box: 0, due: addDays(1), at: Date.now(), n: (o.n || 0) + 1 });
  else if (isoD(new Date(o.at || 0)) !== today()) { o.box++; o.due = addDays(GAP[o.box] || 30); o.at = Date.now(); }
}
// Объяснение словами, чем плох ход: g — позиция после него, pv — лучший ответ соперника и продолжение (от движка).
function whyBad(g, r) {
  if (!r || !r.pv || !r.pv.length) return null;
  const h = new Chess(g.fen()), me = h.turn() === 'w' ? 'b' : 'w', first = h.move(r.pv[0], { sloppy: true }); if (!first) return null;
  const a = ruSan(first.san);
  if (r.cp > Eng.MATE - 100) { const n = Math.ceil((Eng.MATE - r.cp) / 2); return { sq: first.to, from: first.from, big: 9999, text: 'соперник ответит ' + a + (n <= 1 ? ' — это мат!' : ' и поставит мат в ' + n + ' ' + plural(n, 'ход', 'хода', 'ходов') + '.') }; }
  // что чужая дальнобойная фигура видит сквозь нашу
  let line = '';
  if ('bqr'.includes(first.piece) || first.promotion) {
    const D = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] }; D.q = D.b.concat(D.r);
    for (const [dx, dy] of D[first.promotion || first.piece] || []) { let x = FILES.indexOf(first.to[0]) + dx, y = +first.to[1] + dy, f = null;
      while (x >= 0 && x < 8 && y > 0 && y < 9) { const sq = FILES[x] + y, p = h.get(sq); if (p) { if (p.color !== me) break; if (!f) { if (p.type === 'p') break; f = [p.type, sq]; } else { const A = f[0] === 'k' ? 1e4 : VAL[f[0]], Z = p.type === 'k' ? 1e4 : VAL[p.type]; if (p.type !== 'p') line = Z > A ? 'Это связка: ' + PN[f[0]] + ' на ' + f[1] + ' не может уйти, за ним ' + PN[p.type] + '.' : A > Z ? 'Это сквозной удар: ' + PN[f[0]] + ' уйдёт, и откроется ' + PN[p.type] + ' на ' + sq + '.' : ''; break; } } x += dx; y += dy; }
      if (line) break; }
  }
  // считаем, что будет потеряно
  let bal = 0, lost = null; const take = m => { if (!m || !m.captured) return; const v = VAL[m.captured]; if (m.color === me) bal += v; else { bal -= v; if (!lost || v > VAL[lost]) lost = m.captured; } };
  take(first); for (const u of r.pv.slice(1, 6)) { const m = h.move(u, { sloppy: true }); if (!m) break; take(m); }
  if (!lost || bal > -150) return line ? { sq: first.to, from: first.from, big: -bal, text: 'соперник ответит ' + a + '. ' + line } : null;
  return { sq: first.to, from: first.from, big: -bal, text: 'соперник ответит ' + a + (line ? '. ' + line : first.captured === lost ? ' и заберёт ' + PNacc[lost] + '.' : ', и скоро ты потеряешь ' + PNacc[lost] + '.') };
}
// Задание «линия»: соперник ходит, ученик отвечает, и так до конца решения.
TASK.line = (t, h) => {
  const g = new Chess(t.fen), me = g.turn() === 'w' ? 'b' : 'w', bd = $('#bd'); let k = 0, sel = null, last = null, cls = {}, busy = true, hl = 0; const alive = () => $('#bd') === bd;
  const draw = () => {
    const c = Object.assign({}, cls); if (last) last.forEach(s => c[s] = (c[s] || '') + ' last');
    if (g.in_check()) { const b = g.board(); for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const p = b[r][f]; if (p && p.type === 'k' && p.color === g.turn()) c[FILES[f] + (8 - r)] = (c[FILES[f] + (8 - r)] || '') + ' check'; } }
    if (sel) { c[sel] = 'sel'; g.moves({ square: sel, verbose: true }).forEach(m => c[m.to] = (c[m.to] || '') + (m.captured ? ' cap' : ' dot')); }
    drawBoard(bd, { pos: parseFen(g.fen()), orient: me, cls: c, tap, drag: me });
  };
  const auto = () => { const m = g.move(t.mv[k++], { sloppy: true }); last = [m.from, m.to]; cls = {}; sel = null; sound(m.captured ? 'cap' : 'move'); draw(); return m; };
  const show = () => { busy = true; const step = () => { if (!alive()) return; if (k >= t.mv.length) { h.finish(false); return; } auto(); setTimeout(step, 900); }; step(); };
  h.hint = () => { if (busy) return; const u = t.mv[k]; cls = { [u.slice(0, 2)]: 'hint' }; if (hl++) cls[u.slice(2, 4)] = 'hint'; sel = null; draw(); h.fb(hl === 1 ? t.hint + ' Ходи фигурой на синей клетке.' : 'Сходи с синей клетки на синюю.', ''); };
  function attempt(m) {
    const v = g.move(m); if (!v) return; const u = v.from + v.to + (v.promotion || ''); last = [v.from, v.to]; sel = null; cls = {}; sound(v.captured ? 'cap' : 'move');
    if (u === t.mv[k] || g.in_checkmate()) {
      k = g.in_checkmate() ? t.mv.length : k + 1; draw(); if (k >= t.mv.length) { h.finish(true); return; }
      busy = true; h.fb('Верно! Соперник отвечает…', 'good'); setTimeout(() => { if (!alive()) return; auto(); busy = false; h.fb('Теперь твой ход. Продолжай!', ''); }, 700); return;
    }
    busy = true; draw();
    const mateQ = t.th.includes('m1') || t.th.includes('m2');
    Promise.race([h.cfg.fast ? null : Eng.best(g.fen(), { ms: 250 }), new Promise(r => setTimeout(r, 900))]).then(r => {
      if (!alive()) return; const w = r && whyBad(g, r);
      const msg = w && w.big >= 150 ? 'Не лучший ход: ' + w.text : mateQ ? (g.in_check() ? 'Шах есть, но это ещё не решение. Ищи мат!' : 'Здесь есть мат. Проверь все шахи!') : 'Можно лучше! ' + t.hint;
      if (w && w.big >= 150) { cls = { [w.from]: 'hint', [w.sq]: 'wrong' }; draw(); }
      setTimeout(() => { if (!alive()) return; g.undo(); last = null; cls = {}; busy = false; draw(); }, h.cfg.fast ? 300 : 1300);
      h.wrong(msg, show);
    });
  }
  function tap(sq) {
    if (busy || h.st.solved || h.st.failed) return; const p = g.get(sq);
    if (sel) { const ms = g.moves({ square: sel, verbose: true }).filter(m => m.to === sq);
      if (ms.length) { if (ms.some(m => m.promotion)) { const from = sel, w = me === 'w'; $('#ctl').innerHTML = promoHtml(w); $('#ctl').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; $('#ctl').innerHTML = ''; $('#ctl').onclick = null; attempt({ from, to: sq, promotion: b.dataset.c }); }; return; } attempt({ from: sel, to: sq }); return; }
      if (!(p && p.color === me)) { sel = null; draw(); h.fb(g.in_check() ? 'Королю шах! Сначала спаси короля.' : 'Так ходить нельзя.', 'bad'); return; } }
    if (p && p.color === me) { sel = sq; cls = {}; draw(); }
  }
  draw(); setTimeout(() => { if (!alive()) return; auto(); busy = false; }, h.cfg.fast ? 250 : 700);
};
const promoHtml = white => `<p><b>Во что превратить пешку?</b></p><div class="promo">${['q', 'r', 'b', 'n'].map(c => `<button type="button" data-c="${c}" aria-label="${pieceName(white ? c.toUpperCase() : c)}" style="color:${white ? '#fff' : '#1d1d1d'};-webkit-text-stroke:1.2px #1d1d1d">${GL[c]}${VS}</button>`).join('')}</div>`;
// Экран «Задачи»
function puzzleMenu() {
  const r = pzRate(), due = Object.keys(S.own).filter(k => S.own[k].box < 4).length;
  app.innerHTML = `<h1>Задачи</h1>
    <div class="stats"><div class="stat"><b>${r}</b><span>твой рейтинг задач</span></div><div class="stat"><b>${S.pz.best || r}</b><span>лучший рейтинг</span></div><div class="stat"><b>${S.storm || 0}</b><span>рекорд «Штурма»</span></div></div>
    <div class="tools">
      <button class="tool" id="z-go" type="button"><span class="ic">${GL.q}${VS}</span><span><b>Задачи по твоему уровню</b><span>6 задач: от лёгкой к трудной</span></span></button>
      <button class="tool" id="z-own" type="button" ${due ? '' : 'disabled style="opacity:.5"'}><span class="ic">\u21BB</span><span><b>Мои ошибки</b><span>${due ? 'Ждут тебя: ' + due : 'Пока пусто. Отлично!'}</span></span></button>
      <button class="tool" id="z-storm" type="button"><span class="ic">${GL.n}${VS}</span><span><b>Штурм</b><span>${AG().clock ? '3 минуты, 3 ошибки. Сколько решишь?' : '15 задач без часов, до 3 ошибок'}</span></span></button>
      <button class="tool" id="z-mix" type="button"><span class="ic">${GL.p}${VS}</span><span><b>Повторение уроков</b><span>6 заданий из пройденного</span></span></button>
    </div>
    <h2>Выбери тему</h2>
    <div class="path" id="z-th">${Object.keys(THEMES).map(t => { const a = S.pz.th[t] || [0, 0], n = a[0] + a[1]; return `<button type="button" class="mod" data-t="${t}"><span class="ic">${GL[THEME_IC[t]]}${VS}</span><span style="flex:1"><b>${THEMES[t]}</b><span class="mute" style="font-size:14px">${n ? 'Решено чисто: ' + a[0] + ' из ' + n : 'Ещё не решал'}</span></span></button>`; }).join('')}</div>
    <div class="row" style="margin-top:20px"><button class="btn sec" id="hm" type="button">На главную</button></div>`;
  $('#hm').onclick = () => go('home'); $('#z-mix').onclick = () => go('puzzles', 'mix');
  $('#z-go').onclick = () => puzRun(null); $('#z-storm').onclick = stormView; $('#z-own').onclick = () => ownRun();
  $('#z-th').onclick = e => { const b = e.target.closest('[data-t]'); if (b) puzRun(b.dataset.t); };
}
const noPuz = () => { app.innerHTML = '<div class="card done-box"><h1>Задачи не загрузились</h1><p>Проверь интернет и попробуй ещё раз.</p><button class="btn" id="hm" type="button">На главную</button></div>'; $('#hm').onclick = () => go('home'); };
function puzRun(theme) {
  loadPuz().then(() => { const r0 = pzRate(); go('run');
    runTasks(pickPuz(6, theme).map(puzTask), { title: theme ? THEMES[theme] : 'Задачи по твоему уровню', mode: 'puzzle', done: res => {
      const n = res.filter(Boolean).length; S.puz += n; markDay(); save(); track('puzzles_done', { n, of: res.length, r: S.pz.r, theme: theme || '' });
      app.innerHTML = `<div class="done-box card"><div class="st pop">${'★'.repeat(Math.max(1, Math.round(n / res.length * 3)))}</div><h1>Задачи решены!</h1><p class="big">С первой попытки: <b>${n}</b> из ${res.length}. Рейтинг: ${r0} → <b>${S.pz.r}</b></p><div class="row" style="justify-content:center"><button class="btn" id="more" type="button">Ещё задачи</button><button class="btn sec" id="hm" type="button">Другие темы</button></div></div>`;
      $('#more').onclick = () => puzRun(theme); $('#hm').onclick = () => go('puzzles'); } });
  }).catch(noPuz);
}
function ownRun(ids) {
  ids = ids || ownDue().concat(Object.keys(S.own).filter(k => S.own[k].box < 4 && S.own[k].due > today())).slice(0, 6);
  const ts = ids.map(ownTask).filter(Boolean); if (!ts.length) return go('home'); go('run');
  runTasks(ts, { title: 'Мои ошибки', mode: 'review', done: res => { const n = res.filter(Boolean).length; markDay(); save(); track('own_done', { n, of: res.length }); doneBox(n, res.length, 'Ошибки исправлены!', 'С первой попытки: <b>' + n + '</b> из ' + res.length + '. Они ещё вернутся на повторение, чтобы запомнить навсегда.', false); } });
}
// «Штурм»: 3 минуты или 3 ошибки, задачи от самых лёгких. На рейтинг не влияет.
function stormView() {
  loadPuz().then(() => {
    go('run'); let n = 0, bad = 0, over = false; const tk = AG().clock, end = Date.now() + 180000, used = new Set();
    const left = () => tk ? Math.max(0, Math.ceil((end - Date.now()) / 1000)) : 15 - n - bad;
    const fin = () => { if (over) return; over = true; clearInterval(tm); const rec = n > (S.storm || 0); if (rec) S.storm = n; S.puz += Math.floor(n / 3); markDay(); save(); track('storm_end', { n, bad });
      app.innerHTML = `<div class="done-box card"><div class="st pop">${'★'.repeat(Math.min(3, 1 + Math.floor(n / 8)))}</div><h1>${rec ? 'Новый рекорд!' : 'Штурм окончен!'}</h1><p class="big">Решено задач: <b>${n}</b>. Рекорд: ${S.storm || 0}</p><div class="row" style="justify-content:center"><button class="btn" id="more" type="button">Ещё раз</button><button class="btn sec" id="hm" type="button">К задачам</button></div></div>`; $('#more').onclick = stormView; $('#hm').onclick = () => go('puzzles'); };
    const head = () => { const e = $('#st-h'); if (e) e.textContent = !tk ? `Решено ${n} · ошибок ${bad} из 3` : `${Math.floor(left() / 60)}:${String(left() % 60).padStart(2, '0')} · решено ${n} · ошибок ${bad} из 3`; };
    const tm = setInterval(() => { if (!$('#st-h')) { clearInterval(tm); over = true; return; } head(); if (!left()) fin(); }, 250);
    const next = () => {
      if (over) return; if (!left() || bad >= 3) return fin();
      const want = 400 + n * 28, c = PUZ.filter(p => Math.abs(p.r - want) < 90 && p.mv.length <= 4 && !used.has(p.id)); const p = pick(c.length ? c : PUZ); used.add(p.id);
      const t = puzTask(p), st = { solved: false, failed: false, tries: 0 };
      app.innerHTML = `<div class="lesson"><div><div class="board" id="bd"></div></div><div class="panel"><p class="mute" style="margin:0">Штурм</p><div class="q" id="st-h"></div><p class="big" id="q">${esc(t.q)}</p><div id="ctl"></div><div class="fb" id="fb" role="status"></div><div class="row"><button class="btn sec" id="quit" type="button">Закончить</button></div></div></div>`;
      head(); $('#quit').onclick = fin;
      const fb = (m, c) => { const e = $('#fb'); if (e) { e.textContent = m; e.className = 'fb ' + (c || ''); } };
      TASK.line(t, { st, cfg: { fast: true, mode: 'storm' }, hint: null, fb, finish: ok => { if (st.solved || st.failed) return; st[ok ? 'solved' : 'failed'] = true; if (ok) { n++; sound('ok'); } setTimeout(next, ok ? 350 : 700); },
        wrong: () => { if (st.failed) return; st.failed = true; bad++; sound('bad'); ownAdd(p.id, { fen: p.fen, mv: p.mv, r: p.r, th: p.th }); head(); fb('Ошибка! Эта задача вернётся на повторение.', 'bad'); setTimeout(next, 900); } });
    };
    next();
  }).catch(noPuz);
}
// ============ звуки (без файлов, через Web Audio) ============
let AC = null;
function sound(k) {
  if (S.snd === false) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    const N = { move: [[190, 0, .05]], cap: [[150, 0, .05], [95, .04, .07]], ok: [[523, 0, .09], [659, .09, .09], [784, .18, .16]], bad: [[220, 0, .12], [175, .12, .18]], end: [[392, 0, .12], [523, .12, .12], [659, .24, .25]] }[k];
    for (const [f, t, d] of N) { const o = AC.createOscillator(), v = AC.createGain(), s = AC.currentTime + t; o.type = k === 'move' || k === 'cap' ? 'triangle' : 'sine'; o.frequency.value = f; v.gain.setValueAtTime(.0001, s); v.gain.exponentialRampToValueAtTime(.16, s + .008); v.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(v); v.connect(AC.destination); o.start(s); o.stop(s + d + .02); }
  } catch (e) {}
}
// ============ перетаскивание фигур (нажатиями тоже можно) ============
let DR = null, drAt = 0;
document.addEventListener('pointerdown', e => {
  const q = e.target.closest && e.target.closest('.sq'), bd = q && q.closest('.board'); if (!bd || !bd._drag || e.button) return;
  const pc = q.querySelector('.pc'); if (!pc || !pc.classList.contains(bd._drag)) return; DR = { bd, from: q.dataset.sq, x: e.clientX, y: e.clientY, id: e.pointerId, g: null };
}, true);
document.addEventListener('pointermove', e => {
  if (!DR || e.pointerId !== DR.id) return;
  if (!DR.g) {
    if (Math.hypot(e.clientX - DR.x, e.clientY - DR.y) < 9) return;
    const q = DR.bd.querySelector(`[data-sq="${DR.from}"]`), pc = q && q.querySelector('.pc'); if (!pc || !DR.bd._tap) { DR = null; return; }
    const g = pc.cloneNode(true), b = q.getBoundingClientRect(); g.classList.add('ghost'); g.style.width = g.style.height = b.width * 1.15 + 'px'; g.style.fontSize = b.width * .95 + 'px'; document.body.appendChild(g); DR.g = g;
    DR.bd._tap(DR.from); const q2 = DR.bd.querySelector(`[data-sq="${DR.from}"] .pc`); if (q2) q2.style.opacity = .25;
  }
  DR.g.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-60%)`;
}, true);
const drEnd = e => {
  if (!DR || e.pointerId !== DR.id) return; const d = DR; DR = null; if (!d.g) return; d.g.remove(); drAt = Date.now();
  const q0 = d.bd.querySelector(`[data-sq="${d.from}"] .pc`); if (q0) q0.style.opacity = '';
  const el = e.type === 'pointerup' && document.elementFromPoint(e.clientX, e.clientY), q = el && el.closest('.sq');
  if (q && q.closest('.board') === d.bd && q.dataset.sq !== d.from && d.bd._tap) d.bd._tap(q.dataset.sq);
};
document.addEventListener('pointerup', drEnd, true); document.addEventListener('pointercancel', drEnd, true);

// ============ игра с компьютером ============
// Думает engine.js в фоновом потоке. Во время хода ребёнка он заранее оценивает все его ходы — поэтому тренер отвечает сразу.
const PAWNS_FEN = '4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1';
const LEVELS = ['', 'Малыш', 'Пешка', 'Конь', 'Слон', 'Ладья', 'Ферзь', 'Король', 'Чемпион'];
const gameKey = () => 'chess-game-' + (user ? user.id : '');
const gameSaved = () => { try { const x = JSON.parse(localStorage.getItem(gameKey()) || 'null'); return x && x.date === today() && x.moves.length ? x : null; } catch (e) { return null; } };
function playView(opts) {
  opts = opts || {};
  const P = { color: 'w', lvl: opts.lvl || S.glvl || 1, dots: true, coach: true, mode: opts.mode || 'normal', tour: opts.tour || null };
  let g = new Chess(), fen0 = g.fen(), sel = null, last = null, thinking = false, over = false, hint = null, hintN = 0, marks = {}, review = [], chance = null, warned = null, warnedE = null;
  let gid = 0, ana = null, blun = [], good = 0, seenN = 0, clock = null, timer = 0, touched = null, press = false, nice = '';
  const uciOf = m => m.from + m.to + (m.promotion || ''), hist = () => g.history({ verbose: true }).map(uciOf);
  const vsRu = () => 'Сила: ' + LEVELS[P.lvl];
  function setup() {
    clearInterval(timer); gid++;
    const sv = gameSaved(), kind = P.tour ? 'tour' : P.mode, on = (a, b) => a === b ? 'on' : '';
    app.innerHTML = `<div class="card" style="max-width:680px">
      <h1>Игра с компьютером</h1>
      ${sv ? '<div class="row" style="margin-bottom:14px"><button class="btn blue" id="resume" type="button">Продолжить начатую партию</button></div>' : ''}
      <p class="mute">Играй, как на турнире: думай перед каждым ходом. «Что хочет соперник? Что могу я? Не зеваю ли я?»</p>
      <p><b>Игра</b></p><div class="lvl" id="md"><button type="button" data-v="normal" class="${on(kind, 'normal')}">Обычная партия</button><button type="button" data-v="tour" class="${on(kind, 'tour')}">Турнирная партия</button><button type="button" data-v="pawns" class="${on(kind, 'pawns')}">Пешечный бой</button></div>
      <p class="note" style="margin:6px 0 0" id="md-t"></p>
      <div id="tm-box"><p style="margin-top:14px"><b>Время каждому</b></p><div class="lvl" id="tm">${[5, 10, 15, 30].map(v => `<button type="button" data-v="${v}" class="${v === (P.tour ? P.tour.min : AG().tour) ? 'on' : ''}">${v} минут</button>`).join('')}</div></div>
      <p style="margin-top:14px"><b>Твой цвет</b></p><div class="lvl" id="col"><button type="button" data-v="w" class="${on(P.color, 'w')}">Белые</button><button type="button" data-v="b" class="${on(P.color, 'b')}">Чёрные</button></div>
      <p style="margin-top:14px"><b>Сила компьютера</b> <span class="note">— от самого лёгкого к самому сильному</span></p><div class="lvl" id="lv">${LEVELS.slice(1).map((n, i) => `<button type="button" data-v="${i + 1}" class="${on(P.lvl, i + 1)}">${n}</button>`).join('')}</div>
      <div id="tr-box"><p style="margin-top:14px"><b>Тренер рядом</b> <span class="note">— остановит, если ты зеваешь фигуру, вилку или связку, и разберёт партию</span></p><div class="lvl" id="co"><button type="button" data-v="1" class="${P.coach ? 'on' : ''}">Да</button><button type="button" data-v="0" class="${P.coach ? '' : 'on'}">Нет</button></div>
      <p style="margin-top:14px"><b>Показывать, куда можно ходить</b></p><div class="lvl" id="dt"><button type="button" data-v="1" class="${P.dots ? 'on' : ''}">Да</button><button type="button" data-v="0" class="${P.dots ? '' : 'on'}">Нет, как на турнире</button></div></div>
      <div class="row" style="margin-top:20px"><button class="btn" id="start" type="button">Начать партию</button><button class="btn sec" id="hm" type="button">На главную</button></div></div>`;
    const kindUi = k => { $('#tm-box').hidden = k !== 'tour'; $('#tr-box').hidden = k === 'tour';
      $('#md-t').textContent = k === 'pawns' ? 'Только пешки и короли. Кто первым проведёт пешку до последней горизонтали — победил.' : k === 'tour' ? 'Всё как на настоящем турнире: часы, «тронул — ходи», ход назад вернуть нельзя, подсказок нет. Тренер молчит, а после партии делает разбор.' : 'Тренер помогает во время партии.'; };
    const grp = (id, fn) => $('#' + id).onclick = e => { const b = e.target.closest('button'); if (!b) return; $('#' + id).querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); fn(b.dataset.v); };
    let min = P.tour ? P.tour.min : AG().tour;
    grp('md', v => { P.mode = v === 'pawns' ? 'pawns' : 'normal'; P.tour = v === 'tour' ? { min } : null; kindUi(v); });
    grp('tm', v => { min = +v; if (P.tour) P.tour.min = min; });
    grp('col', v => P.color = v); grp('lv', v => P.lvl = +v); grp('dt', v => P.dots = v === '1'); grp('co', v => P.coach = v === '1');
    kindUi(kind); $('#start').onclick = () => start(); $('#hm').onclick = () => go('home'); if (sv) $('#resume').onclick = () => start(sv);
  }
  const hints = () => P.dots && !P.tour;
  function keepGame() { try { if (over) localStorage.removeItem(gameKey()); else localStorage.setItem(gameKey(), JSON.stringify({ date: today(), P, fen0, moves: hist(), review, blun, good, seenN, clock: clock && { w: clock.w, b: clock.b } })); } catch (e) {} }
  function start(sv) {
    if (sv) Object.assign(P, sv.P);
    track(sv ? 'game_resume' : 'game_start', { color: P.color, lvl: P.lvl, coach: P.coach, dots: P.dots, mode: P.mode, tour: P.tour ? P.tour.min : 0 });
    clearInterval(timer); gid++; g = new Chess(sv ? sv.fen0 : P.mode === 'pawns' ? PAWNS_FEN : undefined); fen0 = g.fen();
    sel = null; last = null; over = false; thinking = false; press = false; touched = null; hint = null; hintN = 0; marks = {}; chance = null; warned = warnedE = null; ana = null;
    review = sv ? sv.review : []; blun = sv ? sv.blun : []; good = sv ? sv.good : 0; seenN = sv ? sv.seenN : 0;
    if (sv) for (const u of sv.moves) { const m = g.move(u, { sloppy: true }); if (m) last = [m.from, m.to]; }
    clock = P.tour ? Object.assign({ w: P.tour.min * 6e4, b: P.tour.min * 6e4 }, sv && sv.clock, { t: Date.now() }) : null;
    app.innerHTML = `<div class="lesson"><div>${clock ? '<div class="clk" id="ck-o"></div>' : ''}<div class="board" id="bd"></div>${clock ? '<div class="clk" id="ck-m"></div>' : ''}</div>
      <div class="panel"><h1>${P.mode === 'pawns' ? 'Пешечный бой' : P.tour ? 'Турнирная партия' : 'Партия'}</h1>${P.mode === 'pawns' ? '<p class="note">Проведи пешку до последней горизонтали раньше соперника. Короли тоже могут бить пешки!</p>' : ''}<p class="mute">Ты играешь ${P.color === 'w' ? 'белыми' : 'чёрными'} · ${vsRu()}${P.tour ? ' · тронул — ходи' : P.coach ? ' · тренер рядом' : ''}</p>
      <div class="fb" id="fb" role="status"></div><div id="ctl"></div>
      ${P.tour ? `<div class="row"><button class="btn blue" id="press" type="button" disabled>Нажать на часы</button><button class="btn sec" id="resign" type="button">Сдаться</button></div>`
        : `<div class="row"><button class="btn blue" id="threat" type="button">Что хочет соперник?</button><button class="btn sec" id="hint" type="button">Подсказка</button></div>
      <div class="row" style="margin-top:10px"><button class="btn sec" id="undo" type="button">Вернуть ход</button><button class="btn sec" id="new" type="button">Новая партия</button></div>`}
      <p class="note" style="margin-top:14px">Ходов сделано: <span id="mn">0</span></p>
      <details class="note"><summary style="min-height:32px;cursor:pointer">Запись партии</summary><div id="nt" style="font-size:16px;line-height:1.7"></div></details>
      <div id="rev"></div></div></div>`;
    const bd = $('#bd');
    if (P.tour) {
      $('#press').onclick = pressClock;
      $('#resign').onclick = () => { if (over) return; $('#ctl').innerHTML = '<p><b>Точно сдаёшься?</b> Соперник тоже может ошибиться!</p><div class="row" style="margin-bottom:10px"><button class="btn" id="rs-no" type="button">Играю дальше</button><button class="btn sec" id="rs-yes" type="button">Да, сдаюсь</button></div>'; $('#rs-no').onclick = () => { $('#ctl').innerHTML = ''; }; $('#rs-yes').onclick = () => { $('#ctl').innerHTML = ''; if (!over) endGame('Ты сдался. Посмотри разбор — там подсказки на будущее.', 'l'); }; };
      timer = setInterval(() => { if ($('#bd') !== bd) return clearInterval(timer); tickClock(); }, 200);
    } else {
      $('#hint').onclick = askHint;
      $('#threat').onclick = () => { track('threat', { n: moveNum() }); showThreats(); };
      $('#undo').onclick = () => { if (thinking || $('#c-undo')) return; track('game_undo', { n: moveNum() }); g.undo(); if (g.turn() !== P.color) g.undo(); over = false; last = null; sel = null; hint = null; marks = {}; $('#ctl').innerHTML = ''; draw(); if (g.turn() !== P.color) return compute(); say(''); scan(); keepGame(); };
      $('#new').onclick = setup;
    }
    draw(); status(); if (over) return;
    if (sv) say('Продолжаем партию!', 'good');
    if (g.turn() !== P.color) compute(); else scan();
  }
  const moveNum = () => Math.floor(g.history().length / 2) + 1;
  const say = (m, c) => { const e = $('#fb'); if (e) { e.textContent = m; e.className = 'fb ' + (c || ''); } };
  // ---- часы ----
  const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const running = () => over ? null : press ? P.color : g.turn(); // пока часы не нажаты, идёт твоё время
  function tickClock() {
    if (!clock || over) return; const now = Date.now(), r = running(); clock[r] -= now - clock.t; clock.t = now; showClock();
    if (clock[r] <= 0) { const me = r === P.color, foe = me ? (P.color === 'w' ? 'b' : 'w') : P.color, can = g.board().flat().some(p => p && p.color === foe && p.type !== 'k');
      press = false; const e = $('#press'); if (e) e.disabled = true;
      endGame(!can ? 'Время вышло, но ставить мат нечем — ничья.' : me ? 'Твоё время вышло. На турнире это поражение — следи за часами!' : 'У соперника вышло время — ты победил!', !can ? 'd' : me ? 'l' : 'w'); }
  }
  function showClock() {
    const o = P.color === 'w' ? 'b' : 'w', r = running(); [['#ck-o', o, 'Соперник'], ['#ck-m', P.color, 'Ты']].forEach(([id, c, n]) => { const e = $(id); if (e) { e.innerHTML = `<span>${n}</span><b>${fmt(clock[c])}</b>`; e.className = 'clk' + (r === c ? ' on' : '') + (clock[c] < 6e4 ? ' low' : ''); } });
  }
  function pressClock() { if (!press || over) return; tickClock(); if (over) return; press = false; $('#press').disabled = true; $('#press').classList.remove('pulse'); sound('move'); say(''); status(); if (!over) compute(); }
  function kingSq() { if (!g.in_check()) return null; const b = g.board(); for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const p = b[r][f]; if (p && p.type === 'k' && p.color === g.turn()) return FILES[f] + (8 - r); } return null; }
  function draw() {
    const c = Object.assign({}, marks);
    if (last) { c[last[0]] = (c[last[0]] || '') + ' last'; c[last[1]] = (c[last[1]] || '') + ' last'; }
    if (hint) hint.forEach(s => c[s] = 'hint');
    const k = kingSq(); if (k) c[k] = (c[k] || '') + ' check';
    if (sel) { c[sel] = 'sel'; if (hints()) g.moves({ square: sel, verbose: true }).forEach(m => c[m.to] = (c[m.to] || '') + (m.captured ? ' cap' : ' dot')); }
    drawBoard($('#bd'), { pos: parseFen(g.fen()), orient: P.color, cls: c, tap, drag: over ? '' : P.color });
    const mn = $('#mn'), h = g.history(); if (mn) mn.textContent = Math.ceil(h.length / 2);
    const nt = $('#nt'); if (nt) { let s = ''; for (let i = 0; i < h.length; i += 2) s += `${i / 2 + 1}. ${esc(ruSan(h[i]))}${h[i + 1] ? ' ' + esc(ruSan(h[i + 1])) : ''}&nbsp; `; nt.innerHTML = s || 'Здесь появятся ходы — так их записывают на турнире.'; }
    if (clock) showClock();
  }
  // что было возможно перед ходом ребёнка: быстро — мат и взятия, в фоне — оценка всех ходов движком
  function scan() {
    chance = null; if (over || g.turn() !== P.color) return;
    const fen = g.fen(); if (P.mode === 'normal' && (!ana || ana.fen !== fen)) { const a = ana = { fen, list: null }; a.p = Eng.all(fen0, { ms: 450, margin: 300, moves: hist() }).then(r => { a.list = r.list; a.depth = r.depth; }, () => { a.list = []; }); }
    const mm = mateMoves(g); if (mm.length) { chance = { kind: 'mate', m: mm[0], fen }; return; }
    let best = null;
    for (const m of g.moves({ verbose: true })) {
      if (!m.captured) continue;
      const gain = captureGain(g, m);
      if (gain >= 200 && (!best || gain > best.gain)) best = { m, gain };
    }
    if (best) chance = { kind: 'take', m: best.m, gain: best.gain, fen };
  }
  // подсказка в два шага: сначала какой фигурой, потом куда
  function askHint() {
    if (over || thinking || g.turn() !== P.color || $('#c-undo')) return; const id = gid, fen = g.fen(); track('game_hint', { n: moveNum() });
    Eng.best(fen0, { ms: 300, moves: hist() }).then(r => { if (id !== gid || fen !== g.fen() || !r.best || !$('#bd')) return; const full = hintN === fen; hintN = fen; hint = full ? [r.best.slice(0, 2), r.best.slice(2, 4)] : [r.best.slice(0, 2)]; marks = {}; sel = null; draw(); say(full ? 'Сходи с синей клетки на синюю. А почему этот ход хороший?' : 'Подумай, куда пойти этой фигурой. Если трудно — нажми «Подсказка» ещё раз.'); });
  }
  function markFork(f) { f.ts.forEach(t => marks[t.sq] = 'wrong'); marks[f.r.from] = marks[f.r.to] = 'hint'; }
  function showThreats() {
    if (over || thinking || g.turn() !== P.color) return;
    if (g.in_check()) { say('Тебе шах! Сначала спаси короля.', 'bad'); return; }
    const n = nullMove(g); if (!n) return;
    marks = {}; hint = null;
    const mm = mateMoves(n), ds = dangers(n), fk = mm.length || ds.length || P.mode === 'pawns' ? null : forkReply(n);
    let msg;
    if (mm.length) { marks[mm[0].to] = 'wrong'; msg = 'Соперник угрожает мат ходом ' + ruSan(mm[0].san) + '! Защищайся.'; }
    else if (ds.length) { ds.forEach(d => marks[d.sq] = 'wrong'); msg = 'Соперник может взять: ' + ds.map(d => PNacc[d.p] + ' на ' + d.sq).join(', ') + '. Спаси!'; }
    else if (fk) { markFork(fk); msg = 'Соперник хочет сделать ' + forkText(fk) + ' Защищайся.'; }
    else msg = 'Прямых угроз нет. Подумай: какую фигуру улучшить? Что атаковать?';
    draw(); say(msg, mm.length || ds.length || fk ? 'bad' : 'good'); if (S.auto) speak(msg);
  }
  // сила соперника подстраивается: две победы подряд — сильнее, три поражения подряд — легче
  function adapt(res) {
    if (P.mode !== 'normal' || P.lvl !== (S.glvl || 1)) return '';
    S.gst = res === 'w' ? Math.max(1, (S.gst || 0) + 1) : res === 'l' ? Math.min(-1, (S.gst || 0) - 1) : 0;
    if (S.gst >= 2 && P.lvl < LEVELS.length - 1) { S.gst = 0; S.glvl = P.lvl + 1; return ' Две победы подряд! Следующий соперник сильнее: «' + LEVELS[S.glvl] + '».'; }
    if (S.gst <= -3 && P.lvl > 1) { S.gst = 0; S.glvl = P.lvl - 1; return ' Следующий соперник будет полегче: «' + LEVELS[S.glvl] + '».'; }
    return '';
  }
  function endGame(msg, res) {
    over = true; clearInterval(timer); thinking = false; msg += adapt(res); sound('end');
    say(msg, res === 'w' ? 'good' : res === 'l' ? 'bad' : '');
    if (P.mode === 'normal') S.games[res]++;
    // свои промахи — в «Мои ошибки»: самые дорогие, не больше трёх за партию
    const own = blun.slice().sort((a, b) => b.drop - a.drop).slice(0, 3); own.forEach((b, i) => ownAdd('g' + Date.now().toString(36) + i, { fen: b.fen, was: b.was, ans: b.ans, why: b.why, v: 2, m1: b.m1 })); blun = [];
    if (P.tour) S.tq = (S.tq || 0) + 1;
    markDay(); save(); keepGame(); if (S.auto) speak(msg); draw();
    track('game_end', { res, moves: g.history().length, lvl: P.lvl, color: P.color, coach: P.coach, review: review.length, mode: P.mode, tour: P.tour ? P.tour.min : 0, good, of: seenN, pgn: g.pgn() });
    const wasPlan = planDone();
    $('#ctl').innerHTML = `<div class="row" style="margin-bottom:10px">${wasPlan ? afterStepButtons(true) : '<button class="btn" id="again" type="button">Сыграть ещё</button><button class="btn sec" id="hm" type="button">На главную</button>'}</div>`; wireAfter(); const ag = $('#again'); if (ag) ag.onclick = setup;
    const rs = $('#resign'); if (rs) rs.disabled = true; if (wasPlan && !planLeft()) survey(1);
    if (P.mode === 'normal') showReview(own.length);
  }
  function status() {
    const lm = g.history({ verbose: true }).slice(-1)[0];
    if (P.mode === 'pawns' && lm && lm.promotion) { const youWin = lm.color === P.color; return endGame(youWin ? 'Твоя пешка стала ферзём — ты победил!' : 'Пешка соперника дошла первой. Сыграем ещё?', youWin ? 'w' : 'l'); }
    if (P.mode === 'pawns' && g.game_over() && !g.in_checkmate()) return endGame('Ничья — никто не провёл пешку.', 'd');
    if (g.game_over()) {
      let msg, res;
      if (g.in_checkmate()) { const youWin = g.turn() !== P.color; msg = youWin ? 'Мат! Ты победил!' : 'Тебе поставили мат. Ничего, в следующий раз получится!'; res = youWin ? 'w' : 'l'; }
      else { msg = g.in_stalemate() ? 'Пат — ничья.' : g.insufficient_material() ? 'Ничья: мало фигур, чтобы поставить мат.' : g.in_threefold_repetition() ? 'Ничья: позиция повторилась три раза.' : 'Ничья.'; res = 'd'; }
      return endGame(msg, res);
    }
    if (g.in_check()) say(g.turn() === P.color ? 'Тебе шах! Спаси короля.' : 'Шах!', g.turn() === P.color ? 'bad' : 'good');
  }
  function showReview(own) {
    if (!P.coach && !P.tour) return;
    const el = $('#rev'); if (!el) return;
    const head = seenN ? `<p class="big" style="margin-bottom:8px">Хороших ходов: <b>${good}</b> из ${seenN}</p>` : '';
    if (!review.length) { el.innerHTML = `<div class="card" style="margin-top:14px"><h2 style="margin-top:0">Разбор тренера</h2>${head}<p>Ты не зевал фигуры и не пропускал взятия. Отличная партия!</p></div>`; return; }
    el.innerHTML = `<div class="card" style="margin-top:14px"><h2 style="margin-top:0">Разбор тренера</h2>${head}
      ${own ? '<p>' + (own === 1 ? 'Одна позиция из этой партии вернётся завтра' : own + ' позиции из этой партии вернутся завтра') + ' в разминке: исправишь свою ошибку.</p>' : ''}
      <p class="mute">Нажми на момент, чтобы увидеть его на доске.</p>
      <div class="opts">${review.map((r, k) => `<button type="button" class="opt" data-r="${k}" style="font-size:16px">Ход ${r.n}: ${esc(r.text)}</button>`).join('')}</div>
      <div class="row" style="margin-top:10px"><button class="btn sec" id="rv-back" type="button">Вернуть итог партии</button></div></div>`;
    el.querySelector('.opts').onclick = e => {
      const b = e.target.closest('[data-r]'); if (!b) return; const r = review[+b.dataset.r];
      const c = {}; c[r.from] = 'hint'; c[r.to] = 'hint';
      drawBoard($('#bd'), { pos: parseFen(r.fen), orient: P.color, cls: c });
      $('#bd').scrollIntoView({ block: 'nearest' }); say(r.text, ''); if (S.auto) speak(r.text);
    };
    $('#rv-back').onclick = () => { marks = {}; draw(); };
  }
  function compute() {
    const id = gid, bd = $('#bd'), t0 = Date.now(); thinking = true; say('Компьютер думает…'); keepGame();
    Eng.play(fen0, { lvl: P.lvl, moves: hist() }).catch(() => null).then(u => setTimeout(() => {
      if (id !== gid || over || $('#bd') !== bd) return;
      const m = (u && g.move(u, { sloppy: true })) || g.move(pick(g.moves())); if (m) { last = [m.from, m.to]; sound(m.captured ? 'cap' : 'move'); }
      // соперник-компьютер тратит время, как человек: время с его часов списывается, а ждать не нужно
      if (clock) { const o = P.color === 'w' ? 'b' : 'w'; tickClock(); if (over) return; clock[o] = Math.max(Math.min(clock[o], 2e4), clock[o] - P.tour.min * 6e4 / 45 * (0.3 + Math.random() * 1.2)); clock.t = Date.now(); }
      thinking = false; touched = null; say(nice, 'good'); nice = ''; marks = {}; draw(); status(); if (!over) { scan(); keepGame(); }
    }, Math.max(0, 350 - (Date.now() - t0))));
  }
  const pass = () => { status(); if (over) return; if (P.tour) { press = true; const b = $('#press'); b.disabled = false; b.classList.add('pulse'); say('Ход сделан. Нажми на часы!', ''); draw(); } else compute(); };
  function warn(key, text, kept, mv, moveNo, fenBefore) {
    thinking = false; const ask = AG().ask, m0 = marks; if (AG().warm) text = text.replace(/^Стоп!/, 'Подожди-ка!'); let shown = text;
    if (ask) { marks = {}; shown = 'Стоп! Этот ход опасен. Найди сам: что ответит соперник?'; }
    draw(); say(shown, 'bad'); sound('bad'); if (S.auto) speak(shown);
    track('coach_warn', { text, fen: fenBefore, mv: mv.from + mv.to, n: moveNo });
    $('#ctl').innerHTML = `<div class="row" style="margin-bottom:10px"><button class="btn" id="c-undo" type="button">Вернуть ход и подумать</button><button class="btn sec" id="c-keep" type="button">Оставить ход</button>${ask ? '<button class="btn sec" id="c-why" type="button">Показать</button>' : ''}</div>`;
    if (ask) $('#c-why').onclick = e => { e.target.hidden = true; marks = m0; draw(); say(text, 'bad'); track('coach_why', { n: moveNo }); };
    $('#c-undo').onclick = () => { track('coach_undo', { n: moveNo }); $('#ctl').innerHTML = ''; g.undo(); last = null; marks = {}; draw(); say('Хорошо! Подумай ещё. Нажми «Что хочет соперник?», если нужно.', ''); scan(); };
    $('#c-keep').onclick = () => { track('coach_keep', { n: moveNo }); $('#ctl').innerHTML = ''; if (key[0] === 'e' && key.length === 5) warnedE = key; else warned = key; review.push({ n: moveNo, fen: fenBefore, from: mv.from, to: mv.to, text: kept }); marks = {}; draw(); say(''); pass(); };
  }
  function makeMove(m) {
    active(); const before = chance, fenBefore = g.fen(), moveNo = moveNum(), A = ana && ana.fen === fenBefore ? ana : null, id = gid;
    const mv = g.move(m); if (!mv) return; if (clock) tickClock(); if (over) return;
    last = [mv.from, mv.to]; sel = null; hint = null; marks = {}; sound(mv.captured ? 'cap' : 'move'); draw(); say('');
    const coach = P.coach && !P.tour, calm = !g.game_over() && !(P.mode === 'pawns' && mv.promotion); let noted = false;
    const note = (fen, a, b, text) => { noted = true; if (!review.some(r => r.fen === fen && r.text === text)) review.push({ n: moveNo, fen, from: a, to: b, text }); };
    if ((P.coach || P.tour) && !g.game_over()) {
      // упущенная возможность
      if (before && before.kind === 'mate') note(fenBefore, before.m.from, before.m.to, 'Был мат в 1 ход: ' + ruSan(before.m.san) + '.');
      else if (before && before.kind === 'take') {
        const got = mv.captured ? VAL[mv.captured] : 0;
        if (got < before.gain - 100) note(fenBefore, before.m.from, before.m.to, 'Можно было выиграть ' + PNacc[before.m.captured] + ': ' + ruSan(before.m.san) + '.');
      }
    }
    if (coach && calm) {
      // зевок после хода
      const gained = (mv.captured ? VAL[mv.captured] : 0) + (mv.promotion ? VAL[mv.promotion] - 100 : 0);
      const mm = mateMoves(g), ds = dangers(g).filter(d => d.loss - gained >= 200);
      // вилка после ответа соперника: предупреждаем, только если этот ход хуже, чем можно было сходить
      let fk = mm.length || ds.length || P.mode === 'pawns' ? null : forkReply(g);
      if (fk) {
        const had = matOf(new Chess(fenBefore));
        g.undo(); if (had + fk.v < FORK_MIN || !canKeep(g, FORK_MIN - fk.v)) fk = null; g.move(m);
      }
      const key = mm.length ? 'mate' : ds.length ? ds[0].sq + ds[0].p : fk ? 'fork' + fk.r.from + fk.r.to : null;
      if (key && key !== warned) {
        judge(A, mv, fenBefore, moveNo, id, true);
        const text = fk ? 'Стоп! Соперник сделает ' + forkText(fk) + ' Спасти обе цели не получится.' : mm.length ? 'Стоп! После этого хода соперник поставит мат: ' + ruSan(mm[0].san) + '.' : 'Стоп! Соперник возьмёт ' + PNacc[ds[0].p] + ' на ' + ds[0].sq + (ds[0].back ? ' — ты отдашь больше, чем получишь.' : ' — ' + (['r', 'p'].includes(ds[0].p) ? 'она' : 'он') + ' без защиты.');
        if (fk) markFork(fk); else if (mm.length) marks[mm[0].to] = 'wrong'; else marks[ds[0].sq] = 'wrong';
        return warn(key, text, fk ? 'Этот ход позволил сделать ' + forkText(fk) : 'Этот ход оставил ' + (mm.length ? 'мат в 1 ход' : PNacc[ds[0].p] + ' под ударом') + '.', mv, moveNo, fenBefore);
      }
      warned = key;
    }
    if (!A || !calm) { if (A && g.in_checkmate()) { good++; seenN++; } return pass(); }
    // глубокая проверка движком: связки, сквозные удары, комбинации — то, что простые правила не видят
    if (P.tour) { judge(A, mv, fenBefore, moveNo, id, false, noted); return pass(); }
    thinking = true;
    judge(A, mv, fenBefore, moveNo, id, false, noted).then(w => {
      if (id !== gid || over || !$('#bd')) return; thinking = false;
      const key = w && 'e' + w.from + w.sq; if (!coach || !w || w.big < 200 || key === warnedE) return pass();
      marks[w.from] = 'hint'; marks[w.sq] = 'wrong'; review = review.filter(r => r.eng !== fenBefore);
      warn(key, 'Стоп! Подумай: ' + w.text, 'После этого хода ' + w.text, mv, moveNo, fenBefore);
    });
  }
  // Оценка хода движком: считает хорошие ходы, собирает промахи для «Моих ошибок», возвращает объяснение грубой ошибки.
  async function judge(A, mv, fenBefore, moveNo, id, warnedNow, noted) {
    if (!A) return null; const after = g.fen(), u = uciOf(mv); await A.p; if (id !== gid || !A.list || !A.list.length) return null;
    const L = A.list, top = L[0].cp, x = L.find(y => y.u === u); if (!x) return null; let mine = x.cp, r = null;
    // ходы сильно хуже лучшего движок оценивает грубо («не лучше, чем…»): если всё ещё похоже на выигрыш — считаем точно
    if (x.cp > 900 && top - x.cp >= 60) { r = await Eng.best(after, { ms: 200 }); if (id !== gid) return null; mine = Math.min(x.cp, -r.cp); }
    const drop = mine > 900 && top < Eng.MATE - 1 ? 0 : top - mine;
    if (!A.cnt) { A.cnt = true; seenN++; if (drop < 60 && !warnedNow) { good++; if (AG().warm && P.coach && !P.tour && good % 3 === 1) nice = pick(['Хороший ход!', 'Фигуры защищены, молодец!', 'Вот это внимание!', 'Отличная мысль!']); } } // считаем только первую попытку
    if (drop < 200 || top < -500) return null;
    if (!r) { r = await Eng.best(after, { ms: 200 }); if (id !== gid) return null; }
    const w = whyBad(new Chess(after), r), b = new Chess(fenBefore).move(L[0].u, { sloppy: true });
    if (!w && drop < 250) return null;
    const why = w ? 'После ' + ruSan(mv.san) + ' ' + w.text : '';
    ownAns(fenBefore, u).then(a => {
      if (!a || id !== gid || blun.some(y => y.fen === fenBefore)) return; const o = Object.assign({ fen: fenBefore, was: ruSan(mv.san), drop, why }, a);
      if (over) { ownAdd('g' + Date.now().toString(36), o); save(); } else blun.push(o); // партия могла закончиться, пока движок считал
    }, () => {});
    if (!warnedNow && !noted && b) { review.push({ n: moveNo, fen: fenBefore, from: b.from, to: b.to, eng: fenBefore, text: (w ? 'После ' + ruSan(mv.san) + ' ' + w.text + ' ' : '') + 'Лучше было ' + ruSan(b.san) + '.' }); keepGame(); }
    return w;
  }
  function tap(sq) {
    if (over || thinking || press || g.turn() !== P.color || $('#c-undo')) return;
    const p = g.get(sq);
    if (sel) {
      const ms = g.moves({ square: sel, verbose: true }).filter(m => m.to === sq);
      if (ms.length) {
        if (ms.some(m => m.promotion)) {
          const from = sel, white = P.color === 'w';
          $('#ctl').innerHTML = promoHtml(white);
          $('#ctl').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; $('#ctl').innerHTML = ''; $('#ctl').onclick = null; makeMove({ from, to: sq, promotion: b.dataset.c }); };
          return;
        }
        makeMove({ from: sel, to: sq }); return;
      }
      if (touched && sq !== sel) { say('Тронул — ходи! Ты уже взялся за ' + PNacc[g.get(touched).type] + ' на ' + touched + '. Сделай ход этой фигурой.', 'bad'); return; }
      if (p && p.color === P.color) { sel = sq; draw(); return; }
      sel = null; draw(); say(g.in_check() ? 'Королю шах! Сначала спаси короля.' : 'Так ходить нельзя.', 'bad'); return;
    }
    if (p && p.color === P.color) { sel = sq; marks = {}; hint = null; if (P.tour && g.moves({ square: sq }).length) touched = sq; draw(); if (P.tour && !touched) { sel = null; say('Эта фигура сейчас ходить не может. Выбери другую.', ''); draw(); } }
  }
  const sv = opts.auto && gameSaved();
  if (opts.auto) start(sv && sv.P.mode === P.mode && !!sv.P.tour === !!P.tour ? sv : null); else setup();
}

// ============ дебюты ============
function opCard(o) {
  const r = repOf(o.id), n = Math.min(3, r.clean);
  return `<button type="button" class="mod ${n >= 3 ? 'done' : ''}" data-o="${o.id}">
    <span class="ic">${GL[o.side === 'w' ? 'p' : 'n']}${VS}</span>
    <span style="flex:1"><span class="mute" style="font-size:13px">${o.side === 'w' ? 'Белыми' : 'Чёрными'}${n >= 3 ? ' · выучено' : ''}</span><b>${esc(o.title)}</b>
    <span class="bar"><i style="width:${Math.round(n / 3 * 100)}%"></i></span></span></button>`;
}
function openingView(o) {
  const r = repOf(o.id);
  app.innerHTML = `<div class="lesson"><div><div class="board" id="bd"></div></div>
    <div class="intro"><p class="mute" style="margin:0">Дебют · ${o.side === 'w' ? 'играешь белыми' : 'играешь чёрными'}</p>
      <h1>${esc(o.title)}</h1><p>${esc(o.idea)}</p>
      <p class="mute">Сыграно по памяти без ошибок: <b>${Math.min(3, r.clean)} из 3</b>${r.clean >= 3 ? ' — дебют выучен!' : ''}</p>
      <div class="row" style="margin-top:12px">${sayBtn('say-o', 'Слушать')}<button class="btn" id="watch" type="button">Смотреть ходы</button><button class="btn blue" id="prac" type="button">Играть по памяти</button></div>
      <div class="row" style="margin-top:10px"><button class="btn sec" id="hm" type="button">На главную</button></div></div></div>`;
  const g = new Chess(); o.moves.forEach(([sn]) => g.move(sn));
  drawBoard($('#bd'), { pos: parseFen(g.fen()), orient: o.side });
  $('#say-o') && ($('#say-o').onclick = () => speak(o.title + '. ' + o.idea));
  if (S.auto) speak(o.title + '. ' + o.idea);
  $('#watch').onclick = () => openingWatch(o);
  $('#prac').onclick = () => openingPractice(o);
  $('#hm').onclick = () => go('home');
}
function opLine(o, k, mv) { return `${Math.floor(k / 2) + 1}${k % 2 ? '…' : '.'} ${ruSan(mv.san)} — ${o.moves[k][1]}`; }
function openingWatch(o) {
  stopSpeak();
  let k = 0; const g = new Chess(); const hist = [];
  app.innerHTML = `<div class="lesson"><div><div class="board" id="bd"></div></div>
    <div class="panel"><p class="mute" style="margin:0">Смотрим дебют</p><h1>${esc(o.title)}</h1>
      <div class="q" id="cm" style="min-height:90px">Нажимай «Дальше», чтобы увидеть ходы.</div>
      <div class="row">${sayBtn('say-m', 'Слушать')}<button class="btn sec" id="prev" type="button">Назад</button><button class="btn" id="next" type="button">Дальше</button></div>
      <div class="row" style="margin-top:10px"><button class="btn blue" id="prac" type="button">Играть по памяти</button><button class="btn sec" id="back" type="button">К дебюту</button></div></div></div>`;
  let text = '';
  function draw(lastMv) { const c = {}; if (lastMv) { c[lastMv.from] = 'last'; c[lastMv.to] = 'last'; } drawBoard($('#bd'), { pos: parseFen(g.fen()), orient: o.side, cls: c }); }
  function step() {
    if (k >= o.moves.length) { text = 'Дебют закончился. ' + o.plan; $('#cm').textContent = text; if (S.auto) speak(text); return; }
    const mv = g.move(o.moves[k][0]); hist.push(mv); text = opLine(o, k, mv); $('#cm').textContent = text; k++; draw(mv); if (S.auto) speak(o.moves[k - 1][1]);
  }
  $('#next').onclick = step;
  $('#prev').onclick = () => { if (!k) return; g.undo(); hist.pop(); k--; const lm = hist[hist.length - 1]; text = k ? opLine(o, k - 1, lm) : 'Начальная позиция.'; $('#cm').textContent = text; draw(lm); };
  $('#say-m') && ($('#say-m').onclick = () => speak(text.replace(/^[^—]*— /, '')));
  $('#prac').onclick = () => openingPractice(o);
  $('#back').onclick = () => go('opening', o.id);
  draw();
}
function openingPractice(o) {
  stopSpeak();
  const g = new Chess(); let k = 0, mistakes = 0, tries = 0, sel = null, last = null, busy = false, hintCls = {};
  app.innerHTML = `<div class="lesson"><div><div class="board" id="bd"></div></div>
    <div class="panel"><p class="mute" style="margin:0">Играем дебют по памяти</p><h1>${esc(o.title)}</h1>
      <div class="steps">${o.moves.map(() => '<i></i>').join('')}</div>
      <div class="q" id="cm" style="min-height:80px"></div>
      <div class="fb" id="fb" role="status"></div><div id="ctl"></div>
      <div class="row"><button class="btn sec" id="peek" type="button">Подсказка</button><button class="btn sec" id="back" type="button">Выйти</button></div></div></div>`;
  const fb = (m, c) => { const e = $('#fb'); e.textContent = m; e.className = 'fb ' + (c || ''); };
  const steps = () => app.querySelectorAll('.steps i').forEach((e, j) => e.className = j < k ? 'ok' : j === k ? 'on' : '');
  const bookMove = () => { const mv = g.move(o.moves[k][0]); g.undo(); return mv; };
  function draw() {
    const c = Object.assign({}, hintCls);
    if (last) { c[last[0]] = (c[last[0]] || '') + ' last'; c[last[1]] = (c[last[1]] || '') + ' last'; }
    if (sel) { c[sel] = 'sel'; g.moves({ square: sel, verbose: true }).forEach(m => c[m.to] = (c[m.to] || '') + (m.captured ? ' cap' : ' dot')); }
    drawBoard($('#bd'), { pos: parseFen(g.fen()), orient: o.side, cls: c, tap });
  }
  function next() {
    steps();
    if (k >= o.moves.length) return done();
    if (g.turn() !== o.side) {
      busy = true;
      setTimeout(() => { const mv = g.move(o.moves[k][0]); last = [mv.from, mv.to]; $('#cm').textContent = opLine(o, k, mv); if (S.auto) speak(o.moves[k][1]); k++; busy = false; draw(); next(); }, 700);
    } else { tries = 0; hintCls = {}; fb('Твой ход. Вспомни, как здесь ходят!', ''); }
  }
  function attempt(m) {
    const want = bookMove(); const mv = g.move(m); if (!mv) return;
    last = [mv.from, mv.to]; sel = null;
    if (mv.from === want.from && mv.to === want.to) {
      hintCls = {}; $('#cm').textContent = opLine(o, k, mv); fb(praise(), 'good'); if (S.auto) speak(o.moves[k][1]); k++; draw(); next(); return;
    }
    mistakes++; tries++; draw(); busy = true;
    track('op_wrong', { id: o.id, k, want: want.from + want.to, got: mv.from + mv.to, n: tries });
    setTimeout(() => { g.undo(); last = null; busy = false; hintCls = {}; hintCls[want.from] = 'hint'; if (tries >= 2) hintCls[want.to] = 'hint'; draw();
      fb(tries >= 2 ? 'Смотри подсказку: сходи с синей клетки на синюю.' : 'В этом дебюте здесь ходят по-другому. Синяя клетка — какой фигурой ходить.', 'bad'); }, 800);
  }
  function tap(sq) {
    if (busy || k >= o.moves.length || g.turn() !== o.side) return;
    const p = g.get(sq);
    if (sel) {
      const ms = g.moves({ square: sel, verbose: true }).filter(m => m.to === sq);
      if (ms.length) { attempt({ from: sel, to: sq, promotion: 'q' }); return; }
      if (p && p.color === g.turn()) { sel = sq; draw(); return; }
      sel = null; draw(); return;
    }
    if (p && p.color === g.turn()) { sel = sq; draw(); }
  }
  function done() {
    const r = Object.assign({ clean: 0, runs: 0 }, S.rep[o.id]); r.runs++; if (!mistakes) r.clean++; r.last = today(); S.rep[o.id] = r; markDay(); save(); track('op_done', { id: o.id, mistakes });
    const wasPlan = planDone();
    const msg = mistakes ? 'Дебют сыгран! Ошибок: ' + mistakes + '. Повтори ещё раз — и получится без ошибок.' : (r.clean >= 3 ? 'Без ошибок! Дебют выучен!' : 'Без ошибок! Ещё ' + (3 - r.clean) + ' — и дебют выучен.');
    $('#ctl').innerHTML = `<div class="card" style="margin:6px 0 12px"><p class="big" style="margin:0 0 8px"><b>${esc(msg)}</b></p><p style="margin:0">${esc(o.plan)}</p></div>
      <div class="row">${wasPlan ? afterStepButtons(true) : '<button class="btn" id="again" type="button">Ещё раз</button><button class="btn sec" id="hm" type="button">На главную</button>'}</div>`;
    fb('', ''); if (S.auto) speak(msg + ' ' + o.plan);
    if (wasPlan) wireAfter(); else { $('#again').onclick = () => openingPractice(o); $('#hm').onclick = () => go('home'); }
    $('#peek').hidden = true; $('#back').hidden = true;
  }
  $('#peek').onclick = () => { if (busy || k >= o.moves.length || g.turn() !== o.side) return; const want = bookMove(); track('op_peek', { id: o.id, k }); hintCls = {}; hintCls[want.from] = 'hint'; hintCls[want.to] = 'hint'; mistakes++; draw(); fb('Подсказка: с синей клетки на синюю.', ''); };
  $('#back').onclick = () => go('opening', o.id);
  draw(); next();
}

// ============ для родителей ============
// Родителям: что наставник изменил под возраст и что советует по последним заданиям
function ageReport() {
  const a = AG(), y = ageNow(), rc = S.rc || [], ok = rc.length ? Math.round(rc.reduce((x, v) => x + v, 0) / rc.length * 100) : 0;
  if (!y) return '<h2>Возраст</h2><p class="mute">Укажите возраст в настройках — наставник подстроит длину занятий, паузы, подсказки и тон.</p>';
  const aim = Math.round(100 / (1 + Math.pow(10, a.aim / 400)) / 5) * 5, L = [
    `Занятие — ${a.mins} минут${(S.mins || 15) !== a.mins ? ' (у вас выбрано ' + (S.mins || 15) + ')' : ''}, пауза-разминка через ${a.rest} минут.`,
    `Новых уроков в день — не больше ${a.les}.${a.t2 ? '' : ' Стратегия — после основ.'}`,
    `Задачи: обычно на ${Math.min(5, deep())} ${plural(Math.min(5, deep()), 'ход', 'хода', 'ходов')} вперёд, чтобы примерно ${aim}% получалось с первого раза.`,
    a.warm ? 'Сначала поддержка, потом объяснение; тренер хвалит хорошие ходы.' : a.ask ? 'Тренер сначала просит самому найти опасность, потом объясняет.' : 'Тренер сразу объясняет, в чём ошибка.',
    a.clock ? '«Штурм» — на время.' : '«Штурм» — без часов. Часы только в турнирной партии.' ];
  let tip = ''; if (rc.length >= 15) tip = ok >= 90 ? 'Даётся очень легко. Можно добавить 5–10 минут или открыть уровень соперника выше.' : ok >= 55 ? 'Нагрузка подходит.' : 'Сейчас трудно. Сократите занятие, побудьте рядом и хвалите за старание — наставник уже даёт задачи легче.';
  return `<h2>Подстройка под возраст: ${a.name}</h2><ul class="plan">${L.map(x => '<li>' + x + '</li>').join('')}</ul>${tip ? `<p><b>Совет:</b> ${tip} <span class="mute">С первого раза решено ${ok}% из последних ${rc.length}.</span></p>` : ''}<p class="note">Возраст задаёт форму занятия, а трудность — ответы ребёнка: сильный малыш получит трудные задачи. Это ориентиры, а не диагноз.</p>`;
}
// Родителям: наблюдения за две недели и что наставник уже сделал — записывать ничего не нужно
function watchReport() {
  const o = (S.obs || []).filter(x => daysTo(x.d) >= -14), f = (S.fb || []).filter(x => daysTo(x.d) >= -14), t = tune(), by = k => o.filter(x => x.k === k), L = [], ttl = sk => { const x = lessonById(sk); return x ? x.l.title : sk; };
  const top = k => { const c = {}; by(k).forEach(x => c[x.x] = (c[x.x] || 0) + 1); return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => '«' + esc(x[0]) + '»').join(', '); };
  const ws = weakSkills().slice(0, 3), won = Object.keys(S.sk).filter(k => S.sk[k].bad > 0 && (S.sk[k].run || 0) >= 4);
  if (by('stuck').length) L.push('<b>Застревал:</b> ' + top('stuck') + '. Такие задания вернутся.');
  if (ws.length) L.push('<b>Подтягиваем сейчас:</b> ' + ws.map(k => '«' + esc(ttl(k)) + '»').join(', ') + '. В каждой разминке — новые задания на эти темы.');
  if (won.length) L.push('<b>Уже подтянуто:</b> ' + won.slice(-4).map(k => '«' + esc(ttl(k)) + '»').join(', ') + '.');
  if (by('guess').length) L.push('<b>Торопился и угадывал:</b> ' + top('guess') + '. ' + (t.guess >= 2 ? 'Меняю трудность задач.' : 'Напоминаю: сначала посмотри.'));
  if (t.tired >= 2) L.push('<b>Устаёт:</b> занятие короче на 20%, паузы чаще.'); else if (by('tired').length) L.push('<b>К концу занятия ошибок стало больше.</b> Если повторится — сокращу занятие.');
  if (by('quit').length) L.push('<b>Выходил посреди задания:</b> ' + top('quit') + '.');
  if (f.length) { const c = (k, v) => f.filter(x => x[k] === v).length, un = f.filter(x => x.a === 'half' || x.a === 'unclear'), lk = ['les', 'puz', 'game'].map(v => [c('a', v), { les: 'уроки', puz: 'задачи', game: 'партии' }[v]]).sort((a, b) => b[0] - a[0])[0];
    L.push(`<b>Ответы ребёнка</b> (${f.length}): легко — ${c('h', 'easy')}, в самый раз — ${c('h', 'ok')}, трудно — ${c('h', 'hard')}.${t.aim ? ' Задачи стали ' + (t.aim > 0 ? 'труднее.' : 'легче.') : ''}${un.length ? ' Непонятным было: ' + [...new Set(un.map(x => '«' + esc(ttl(x.x)) + '»'))].join(', ') + ' — повторим.' : ''}${lk[0] ? ' Больше нравятся ' + lk[1] + '.' : ''}`); }
  return '<h2>Что заметил наставник</h2>' + (L.length ? '<ul class="plan">' + L.map(x => '<li>' + x + '</li>').join('') + '</ul>' : '<p class="mute">Пока мало занятий. Наставник сам заметит, где трудно, скучно или нужен отдых, и изменит занятия.</p>');
}
// Отчёт о задачах: рейтинг по дням, сильные и слабые темы, очередь ошибок
function puzReport() {
  const z = S.pz, days = Object.keys(z.h).sort().slice(-30), own = Object.values(S.own);
  const wait = own.filter(x => x.box < 4).length, fixed = own.length - wait;
  const q = `<p class="mute">«Мои ошибки» (промахи из партий и нерешённые задачи): ждут повторения <b>${wait}</b>, выучено <b>${fixed}</b>. Турнирных партий сыграно: <b>${S.tq || 0}</b>. Рекорд «Штурма»: <b>${S.storm || 0}</b>.</p>`;
  if (!z.n) return '<p class="mute">Задачи по уровню откроются, когда ребёнок пройдёт ступень про мат.</p>' + q;
  const v = days.map(d => z.h[d]), lo = Math.min(...v) - 20, hi = Math.max(...v) + 20, W = 320, H = 90, X = i => days.length < 2 ? W / 2 : 6 + i * (W - 12) / (days.length - 1), Y = y => H - 6 - (y - lo) / (hi - lo) * (H - 12);
  const line = days.length > 1 ? `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:420px;display:block" role="img" aria-label="Рейтинг задач: было ${v[0]}, стало ${v[v.length - 1]}"><polyline points="${v.map((y, i) => X(i).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ')}" fill="none" stroke="var(--band)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(v.length - 1)}" cy="${Y(v[v.length - 1])}" r="5" fill="var(--acc)"/></svg><p class="note">За ${days.length} ${plural(days.length, 'день', 'дня', 'дней')} с задачами: ${v[0]} → ${v[v.length - 1]}</p>` : '';
  const th = Object.keys(z.th).filter(t => THEMES[t]).map(t => [t, z.th[t][0], z.th[t][0] + z.th[t][1]]).sort((a, b) => a[1] / a[2] - b[1] / b[2]);
  return `<p class="big">Рейтинг задач: <b>${z.r}</b> <span class="mute" style="font-size:16px">(лучший ${z.best}, решал ${z.n} ${plural(z.n, 'задачу', 'задачи', 'задач')})</span></p>${line}
    <div class="scroll"><table><thead><tr><th>Тема</th><th>Чисто</th></tr></thead><tbody>${th.map(x => `<tr><td>${THEMES[x[0]]}</td><td>${x[1]} из ${x[2]}</td></tr>`).join('')}</tbody></table></div>${q}`;
}
function parentView() {
  const d = daysTo(S.tour);
  const allL = C.reduce((s, m) => s + m.lessons.length, 0);
  const left = C.filter(m => !S.known[m.id]).reduce((s, m) => s + m.lessons.filter(l => !(S.les[l.id] && S.les[l.id].done)).length, 0);
  const practiced = Object.keys(S.days).length;
  const perDay = d && d > 0 ? Math.max(1, Math.ceil(left / Math.max(1, d - 7))) : null;
  app.innerHTML = `
    <h1>Для родителей</h1>
    <div class="lesson">
      <div class="card">
        <h2 style="margin-top:0">Занятие на сегодня</h2>
        ${(() => { const p = ensurePlan(); return `<ol class="plan">${p.steps.map((st, k) => '<li>' + (p.done[k] ? '✓ ' : '') + esc(stepInfo(st).title) + ' <span class="mute">— ' + esc(stepInfo(st).sub) + '</span></li>').join('')}</ol>`; })()}
        <p class="mute">Каждый день наставник сам составляет занятие: новые уроки по порядку и разминка. Около 30% занятия — новые задания на темы, где были ошибки, и сами старые ошибки. Когда ребёнок узнал, что такое мат, добавляются задачи точно по его уровню. Ошибка возвращается через 1, 2, 4 и 7 дней; решил чисто 4 раза — выучено. Игра и задачи открываются после занятия.</p>
        ${watchReport()}
        ${ageReport()}
        <h2>В чём трудности</h2>
        ${(() => { const ws = weakSkills().slice(0, 6); const q = Object.values(S.weak).filter(w => w.box < 4).length;
          return ws.length ? `<div class="scroll"><table><thead><tr><th>Тема</th><th>Чисто</th><th>С ошибкой</th></tr></thead><tbody>${ws.map(k => { const x = lessonById(k); return `<tr><td>${esc(x ? x.m.title + ' · ' + x.l.title : k)}</td><td>${S.sk[k].ok}</td><td>${S.sk[k].bad}</td></tr>`; }).join('')}</tbody></table></div><p class="mute">Заданий ждут повторения: <b>${q}</b>.</p>` : '<p class="mute">Пока ошибок нет — или занятий ещё не было.</p>'; })()}
        <h2>План до турнира</h2>
        ${d !== null && d >= 0 ? `<p class="big">До турнира <b>${d} ${plural(d, 'день', 'дня', 'дней')}</b>. Осталось уроков: <b>${left}</b> из ${allL}.</p>` : `<p class="big">Укажите дату турнира ниже — наставник рассчитает план. Осталось уроков: <b>${left}</b> из ${allL}.</p>`}
        <ul class="plan">
          <li>Каждый день — «Занятие на сегодня» (${S.mins || 15} минут). Чтобы успеть к турниру, нужно проходить ${perDay ? '<b>' + perDay + ' ' + plural(perDay, 'урок', 'урока', 'уроков') + '</b>' : 'один урок'} в день. Если не успеваете — увеличьте время занятия в настройках.</li>
          <li>В партиях держите включённым «Тренер рядом»: он останавливает при зевке и после партии показывает разбор. Разберите его вместе с ребёнком.</li>
          <li>Учите дебюты по одному: сначала «Итальянская партия» за белых и «Чёрными против 1.e4», потом остальные.</li>
          <li>2–3 раза в неделю — партия с компьютером. Уровней восемь, от «Малыша» до «Чемпиона»: после двух побед подряд соперник сам становится сильнее, после трёх поражений — легче.</li>
          <li>За полтора месяца до турнира в занятиях появляются турнирные партии: с часами, «тронул — ходи», без подсказок.</li>
          <li>За неделю до турнира — только повторение: задачи дня, мат в один ход, правила турнира, партии без подсказок ходов.</li>
          <li>Лучше каждый день понемногу, чем один раз долго. Хвалите за старание, а не только за победы.</li>
        </ul>
        <h2>Прогресс</h2>
        <div class="scroll"><table><thead><tr><th>Ступень</th><th>Уроки</th><th>Звёзды</th></tr></thead><tbody>
          ${C.map(m => { const dn = m.lessons.filter(l => S.les[l.id] && S.les[l.id].done).length; const st = m.lessons.reduce((s, l) => s + ((S.les[l.id] && S.les[l.id].stars) || 0), 0); const mx = m.lessons.reduce((s, l) => s + l.tasks.length, 0);
            return `<tr><td>${esc(m.title)}</td><td>${S.known[m.id] ? 'знает по проверке' : dn + ' из ' + m.lessons.length}</td><td>${st} из ${mx}</td></tr>`; }).join('')}
        </tbody></table></div>
        <h2>Задачи и ошибки</h2>
        ${puzReport()}
        <h2>Дебюты</h2>
        <div class="scroll"><table><thead><tr><th>Дебют</th><th>Без ошибок</th><th>Всего раз</th></tr></thead><tbody>
          ${OP.map(o => { const r = repOf(o.id); return `<tr><td>${esc(o.title)}</td><td>${Math.min(3, r.clean)} из 3${r.clean >= 3 ? ' · выучен' : ''}</td><td>${r.runs}</td></tr>`; }).join('')}
        </tbody></table></div>
        <p style="margin-top:14px">Дней занятий: <b>${practiced}</b> · Задач дня решено: <b>${S.puz}</b> · Партии: победы ${S.games.w}, ничьи ${S.games.d}, поражения ${S.games.l}</p>
      </div>
      <div class="card">
        <h2 style="margin-top:0">Журнал занятий</h2>
        <p class="mute">Каждое действие записывается на сервер. Здесь — где были трудности за последние 30 дней.</p>
        <div class="row"><button class="btn sec" id="p-log" type="button">Показать</button></div>
        <div id="p-logbox"></div>
      </div>
      <div class="card">
        <h2 style="margin-top:0">Настройки</h2>
        <div class="field"><label for="p-name">Имя ребёнка</label><input id="p-name" maxlength="30" autocomplete="off" value="${esc(S.name)}"></div>
        <div class="field"><label for="p-age">Возраст</label><select id="p-age">${AGE_OPT()}</select></div>
        <div class="field"><label for="p-tour">Дата турнира</label><input id="p-tour" type="date" value="${esc(S.tour)}"></div>
        <div class="field"><label for="p-mins">Время занятия в день</label><select id="p-mins">${[10, 15, 20, 30].map(v => `<option value="${v}" ${(S.mins || 15) === v ? 'selected' : ''}>${v} минут</option>`).join('')}</select></div>
        <div class="field"><label for="p-lvl">Подсказки</label><select id="p-lvl"><option value="zero" ${S.lvl === 'zero' ? 'selected' : ''}>Новичок: подсказка сразу после ошибки</option><option value="test" ${S.lvl !== 'zero' ? 'selected' : ''}>Обычно: подсказка по кнопке</option></select></div>
        <div class="field"><label for="p-auto">Озвучка уроков и заданий</label><select id="p-auto"><option value="1" ${S.auto ? 'selected' : ''}>Читать вслух автоматически</option><option value="0" ${S.auto ? '' : 'selected'}>Только по кнопке «Слушать»</option></select></div>
        <div class="field"><label for="p-snd">Звуки ходов</label><select id="p-snd"><option value="1" ${S.snd === false ? '' : 'selected'}>Включены</option><option value="0" ${S.snd === false ? 'selected' : ''}>Выключены</option></select></div>
        <div class="field"><label for="p-open">Доступ к ступеням</label><select id="p-open"><option value="0" ${S.openAll ? '' : 'selected'}>По порядку (рекомендуется)</option><option value="1" ${S.openAll ? 'selected' : ''}>Открыть все ступени</option></select></div>
        <div class="row" style="margin-top:10px"><button class="btn sec" id="p-test" type="button">Пройти проверку уровня заново</button></div>
        <div class="row" style="margin-top:10px"><button class="btn sec" id="p-reset" type="button">Сбросить весь прогресс</button></div>
        <div class="row" style="margin-top:10px"><button class="btn sec" id="p-out" type="button">Выйти из аккаунта</button></div>
        <div id="p-conf"></div>
        <p class="note" style="margin-top:14px">Прогресс хранится в аккаунте ${esc(user ? user.email : '')}. С любого телефона: откройте сайт и войдите с этой почтой и паролем — прогресс объединится.</p>
      </div>
    </div>
    <div class="row" style="margin-top:20px"><button class="btn" id="hm" type="button">На главную</button></div>`;
  $('#p-name').onchange = e => { S.name = e.target.value.trim(); save(); };
  $('#p-age').onchange = e => { const y = +e.target.value; if (y) setAge(y); else { S.age = null; save(); } parentView(); };
  $('#p-tour').onchange = e => { S.tour = e.target.value; save(); parentView(); };
  $('#p-auto').onchange = e => { S.auto = e.target.value === '1'; save(); };
  $('#p-mins').onchange = e => { S.mins = +e.target.value; if (S.plan && !S.plan.done.some(Boolean)) S.plan = null; save(); parentView(); };
  $('#p-lvl').onchange = e => { S.lvl = e.target.value; save(); };
  $('#p-snd').onchange = e => { S.snd = e.target.value === '1'; save(); sound('move'); };
  $('#p-open').onchange = e => { S.openAll = e.target.value === '1'; save(); };
  $('#p-test').onclick = () => go('test');
  $('#p-log').onclick = showLog;
  $('#p-out').onclick = async () => { track('logout'); await pushDb(); await flushLog(); try { await sb.auth.signOut(); } catch (e) {} user = null; V.login(); };
  $('#p-reset').onclick = () => {
    $('#p-conf').innerHTML = `<div class="card" style="margin-top:10px;box-shadow:inset 0 0 0 2px var(--bad)"><p><b>Точно сбросить?</b> Звёзды и пройденные уроки удалятся.</p><div class="row"><button class="btn" id="p-yes" type="button" style="background:var(--bad);color:#fff">Да, сбросить</button><button class="btn sec" id="p-no" type="button">Отмена</button></div></div>`;
    $('#p-yes').onclick = () => { const keep = { name: S.name, tour: S.tour, age: S.age, resetAt: Date.now() }; S = Object.assign(fresh(), keep); save(); go('welcome'); };
    $('#p-no').onclick = () => { $('#p-conf').innerHTML = ''; };
  };
  $('#hm').onclick = () => go('home');
}

async function showLog() {
  const box = $('#p-logbox'); box.innerHTML = '<p>Загружаю…</p>';
  await flushLog();
  const since = new Date(Date.now() - 30 * 864e5).toISOString();
  const { data, error } = await sb.from('events').select('at,type,data').eq('user_id', user.id).gte('at', since).order('at', { ascending: false }).limit(5000);
  if (error) { box.innerHTML = '<p>Не удалось загрузить журнал: ' + esc(error.message) + '</p>'; return; }
  const rows = data || [], hard = {}, ops = {}, errs = {};
  const cnt = t => rows.filter(r => r.type === t).length;
  for (const r of rows) {
    const d = r.data || {};
    if (r.type === 'task' || r.type === 'wrong' || r.type === 'skip') {
      const k = (d.title || '') + ' · ' + (d.q || ''); const h = hard[k] || (hard[k] = { k, wrong: 0, tries: 0, ok: 0, skip: 0, taps: [] });
      if (r.type === 'wrong') { h.wrong++; if (d.taps && h.taps.length < 3) h.taps.push(d.taps); }
      if (r.type === 'task') { h.tries++; if (d.ok) h.ok++; }
      if (r.type === 'skip') h.skip++;
    }
    if (r.type === 'op_wrong') { const o = OP.find(x => x.id === d.id); const k = (o ? o.title : d.id) + ', ход ' + (Math.floor(d.k / 2) + 1); ops[k] = (ops[k] || 0) + 1; }
    if (r.type === 'error') { const k = (d.msg || '') + (d.src ? ' (' + d.src + ':' + d.line + ')' : ''); errs[k] = (errs[k] || 0) + 1; }
  }
  const top = Object.values(hard).filter(h => h.wrong || h.skip).sort((a, b) => (b.wrong + b.skip) - (a.wrong + a.skip)).slice(0, 12);
  const opTop = Object.entries(ops).sort((a, b) => b[1] - a[1]).slice(0, 8), errTop = Object.entries(errs).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const days = new Set(rows.map(r => r.at.slice(0, 10))).size;
  box.innerHTML = `<p style="margin-top:12px">Записей: <b>${rows.length}</b> · дней: <b>${days}</b> · заданий решено: <b>${cnt('task')}</b> · ошибок в заданиях: <b>${cnt('wrong')}</b> · партий: <b>${cnt('game_end')}</b> · предупреждений тренера: <b>${cnt('coach_warn')}</b> (вернул ход: ${cnt('coach_undo')})</p>
    <h3>Трудные задания</h3>${top.length ? `<div class="scroll"><table><thead><tr><th>Задание</th><th>Ошибок</th><th>«Не знаю»</th><th>Решено</th></tr></thead><tbody>${top.map(h => `<tr><td>${esc(h.k)}${h.taps.length ? '<br><span class="note">нажимал: ' + esc(h.taps.join(' / ')) + '</span>' : ''}</td><td>${h.wrong}</td><td>${h.skip}</td><td>${h.ok} из ${h.tries}</td></tr>`).join('')}</tbody></table></div>` : '<p>Пока ошибок нет.</p>'}
    <h3>Ошибки в дебютах</h3>${opTop.length ? '<ul>' + opTop.map(([k, n]) => `<li>${esc(k)} — ${n}</li>`).join('') + '</ul>' : '<p>Пока ошибок нет.</p>'}
    <h3>Ошибки сайта</h3>${errTop.length ? '<ul>' + errTop.map(([k, n]) => `<li>${esc(k)} — ${n}</li>`).join('') + '</ul>' : '<p>Ошибок сайта не было.</p>'}`;
}

// ============ вход ============
const AUTH_ERR = m => {
  m = String(m || '');
  if (/Invalid login credentials/i.test(m)) return 'Неверная почта или пароль.';
  if (/already registered|already been registered/i.test(m)) return 'Эта почта уже зарегистрирована. Нажмите «Войти».';
  if (/Email not confirmed/i.test(m)) return 'Почта ещё не подтверждена. Откройте письмо и нажмите ссылку в нём.';
  if (/Password should be at least|weak/i.test(m)) return 'Пароль слишком простой: нужно не меньше 8 символов.';
  if (/rate limit|too many/i.test(m)) return 'Слишком много попыток. Подождите минуту.';
  if (/invalid.*email|Unable to validate email/i.test(m)) return 'Проверьте адрес почты.';
  if (/fetch|network/i.test(m)) return 'Нет связи с сервером. Проверьте интернет.';
  return 'Не получилось: ' + m;
};
function loginView(mode = 'in') {
  view = 'login'; stopSpeak();
  $('#chip-stars').hidden = true; $('#chip-days').hidden = true;
  const up = mode === 'up';
  app.innerHTML = `
    <section class="hero">
      <div>
        <h1>${up ? 'Регистрация ученика' : 'Вход для ученика'}</h1>
        <p class="big">${up ? 'Регистрирует родитель. Почта и пароль — это вход для ребёнка с любого телефона.' : 'Войди с почтой и паролем — и продолжай с того места, где остановился. На любом телефоне.'}</p>
        <form class="card" id="f-auth" style="margin:18px 0" novalidate>
          ${up ? '<div class="field"><label for="a-name">Имя ребёнка</label><input id="a-name" autocomplete="off" maxlength="30"></div>' : ''}
          <div class="field"><label for="a-mail">Почта</label><input id="a-mail" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false"></div>
          <div class="field"><label for="a-pass">Пароль${up ? ' (не меньше 8 символов)' : ''}</label><input id="a-pass" type="password" autocomplete="${up ? 'new-password' : 'current-password'}"></div>
          ${up ? '<label class="row" style="gap:10px;align-items:flex-start;margin:4px 0 12px"><input id="a-ok" type="checkbox" style="width:24px;height:24px;flex:none;margin-top:2px"><span>Я родитель или законный представитель ребёнка и согласен(на), что сайт хранит имя ребёнка, почту и прогресс обучения.</span></label>' : ''}
          <div class="fb bad" id="a-err" role="alert" style="margin-top:0"></div>
          <div class="row"><button class="btn" id="a-go" type="submit">${up ? 'Зарегистрироваться' : 'Войти'}</button>
          <button class="btn sec" id="a-sw" type="button">${up ? 'У меня уже есть аккаунт' : 'Создать аккаунт'}</button></div>
        </form>
      </div>
      <div class="board art" id="bd-hero" aria-hidden="true"></div>
    </section>`;
  drawBoard($('#bd-hero'), { pos: parseFen(HERO_FEN), orient: 'w' });
  $('#a-sw').onclick = () => loginView(up ? 'in' : 'up');
  const err = t => { $('#a-err').textContent = t || ''; };
  $('#f-auth').oninput = () => err('');
  $('#f-auth').onsubmit = async e => {
    e.preventDefault(); err('');
    const email = $('#a-mail').value.trim(), password = $('#a-pass').value;
    if (!/^\S+@\S+\.\S+$/.test(email)) return err('Проверьте адрес почты.');
    if (up && password.length < 8) return err('Пароль слишком простой: нужно не меньше 8 символов.');
    if (!password) return err('Введите пароль.');
    if (up && !$('#a-ok').checked) return err('Отметьте согласие родителя.');
    const btn = $('#a-go'); btn.disabled = true; btn.textContent = 'Подождите…';
    try {
      if (up) {
        const name = $('#a-name').value.trim();
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { child_name: name }, emailRedirectTo: location.origin + location.pathname } });
        if (error) throw error;
        if (!data.session) { app.innerHTML = `<div class="card done-box"><h1>Почти готово</h1><p class="big">Мы отправили письмо на ${esc(email)}. Откройте его и нажмите ссылку, потом войдите здесь.</p><button class="btn" id="a-back" type="button">Ко входу</button></div>`; $('#a-back').onclick = () => loginView('in'); return; }
        await enter(data.session.user, name);
      } else {
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await enter(data.session.user);
      }
    } catch (x) { err(AUTH_ERR(x && x.message)); btn.disabled = false; btn.textContent = up ? 'Зарегистрироваться' : 'Войти'; }
  };
}
V.login = loginView;
async function enter(u, name) {
  const again = user && user.id === u.id;
  user = u; KEY = 'chessMentorProgress:' + u.id; loadLocal();
  LOGKEY = 'chessMentorLog:' + u.id; loadLog();
  if (!again) track('open', { ua: navigator.userAgent, w: innerWidth, h: innerHeight });
  const nm = name || (u.user_metadata && u.user_metadata.child_name) || '';
  if (nm && !S.name) S.name = nm;
  chips(); go('loading');
  // сначала подтягиваем прогресс с сервера, чтобы с любого устройства продолжить с того же места
  await Promise.race([pullDb(), new Promise(r => setTimeout(r, 6000))]);
  if (view === 'loading') go('home');
  importFromLink();
}
window.addEventListener('hashchange', () => { if (user) importFromLink(); });
// Перенос прогресса ссылкой вида #import=<base64>: добавляет пройденное, ничего не стирает.
function importFromLink() {
  const m = /^#import=([A-Za-z0-9_-]+)$/.exec(location.hash || '');
  if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  let d;
  try {
    const b = atob(m[1].replace(/-/g, '+').replace(/_/g, '/'));
    d = JSON.parse(decodeURIComponent(Array.from(b, c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join('')));
  } catch (e) { alert('Ссылка для переноса повреждена.'); return; }
  const pick = { ts: 0, placed: !!d.placed, known: {}, les: {}, days: {}, rep: {}, games: d.games || {}, puz: +d.puz || 0 };
  for (const [k, v] of Object.entries(d.known || {})) if (/^\w+$/.test(k)) pick.known[k] = !!v;
  for (const [k, v] of Object.entries(d.les || {})) if (/^\w+$/.test(k) && v) pick.les[k] = { done: !!v.done, stars: Math.min(5, +v.stars || 0), at: String(v.at || '').slice(0, 10) };
  for (const [k, v] of Object.entries(d.days || {})) if (/^\d{4}-\d\d-\d\d$/.test(k)) pick.days[k] = +v || 0;
  const before = Object.values(S.les || {}).filter(x => x.done).length;
  S = mergeProgress(S, pick); save();
  const after = Object.values(S.les || {}).filter(x => x.done).length;
  go('home');
  alert('Прогресс перенесён: пройдено уроков — ' + after + (after > before ? ' (добавлено ' + (after - before) + ')' : '') + '.');
}
// Сайт открывается и без интернета: файлы сохраняет sw.js, прогресс отправится, когда связь вернётся.
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js?v=' + VER).catch(() => {}));
async function boot() {
  if (window.noBoot) return; // какой-то файл не загрузился: index.html сам попробует ещё раз
  try { sessionStorage.removeItem('retry'); } catch (e) {}
  if (!sb) {
    app.innerHTML = '<div class="card"><h1>Сайт ещё не подключён к серверу</h1><p>В файле config.js нужно указать адрес и ключ проекта Supabase. Инструкция — в файле README.md.</p></div>';
    return;
  }
  try {
    const { data } = await sb.auth.getSession();
    if (data && data.session) await enter(data.session.user); else loginView('in');
  } catch (e) { loginView('in'); }
  sb.auth.onAuthStateChange((ev, s) => {
    if (ev === 'SIGNED_OUT') { user = null; loginView('in'); }
    else if (ev === 'SIGNED_IN' && s && !user) enter(s.user);
  });
}
boot();
}
