// Шахматный движок «Наставника»: свой, без чужого кода. Работает в фоновом потоке (Web Worker),
// поэтому страница не зависает, пока компьютер думает или тренер проверяет ход.
// ChessEngineFactory() — сам движок (его же проверяют тесты в node), Eng — обёртка для страницы.
function ChessEngineFactory() {
  'use strict';
  const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, MATE = 30000, INF = 32000;
  const VAL = [0, 100, 320, 330, 500, 900, 0];
  const CH = ' pnbrqk', FL = 'abcdefgh';
  const KN = [33, 31, 18, 14, -33, -31, -18, -14], KI = [1, -1, 16, -16, 17, 15, -17, -15], BD = [17, 15, -17, -15], RD = [1, -1, 16, -16];
  // Таблицы ценности полей (упрощённая оценка Т. Михневского), первая строка — 8-я горизонталь
  const T = {
    1: [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
    2: [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
    3: [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
    4: [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
    5: [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
    6: [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
    7: [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50]
  };
  // PST[фигура][клетка 0x88] для белых (1..6, 7 — король в эндшпиле) и чёрных (9..15)
  const PST = [];
  for (let p = 0; p < 16; p++) PST.push(new Int16Array(128));
  for (let t = 1; t <= 7; t++) for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { PST[t][r * 16 + f] = T[t][(7 - r) * 8 + f]; PST[t + 8][r * 16 + f] = T[t][r * 8 + f]; }
  let seed = 88172645; const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
  const ZL = [], ZH = []; for (let p = 0; p < 16; p++) { ZL.push(Int32Array.from({ length: 128 }, rnd)); ZH.push(Int32Array.from({ length: 128 }, rnd)); }
  const CL = Int32Array.from({ length: 16 }, rnd), CHH = Int32Array.from({ length: 16 }, rnd), EL = Int32Array.from({ length: 128 }, rnd), EH = Int32Array.from({ length: 128 }, rnd), SL = rnd(), SH = rnd();

  const bd = new Int8Array(128); let side = 0, castle = 0, ep = -1, half = 0, hl = 0, hh = 0; const kings = [0, 0];
  let st = [], rep = [];
  const CMASK = new Uint8Array(128).fill(15); CMASK[0] = 13; CMASK[4] = 12; CMASK[7] = 14; CMASK[112] = 7; CMASK[116] = 3; CMASK[119] = 11;
  const sqN = s => (s.charCodeAt(1) - 49) * 16 + s.charCodeAt(0) - 97, sqS = s => FL[s & 7] + ((s >> 4) + 1);
  const put = (s, p) => { bd[s] = p; hl ^= ZL[p][s]; hh ^= ZH[p][s]; }, rem = s => { const p = bd[s]; hl ^= ZL[p][s]; hh ^= ZH[p][s]; bd[s] = 0; return p; };

  function load(fen) {
    bd.fill(0); hl = hh = 0; st = []; rep = []; kings[0] = kings[1] = -1;
    const f = fen.split(' ');
    f[0].split('/').forEach((row, i) => { let x = 0; for (const c of row) { if (c >= '1' && c <= '8') x += +c; else { const t = CH.indexOf(c.toLowerCase()), col = c === c.toLowerCase() ? 8 : 0, s = (7 - i) * 16 + x++; put(s, t | col); if (t === K) kings[col >> 3] = s; } } });
    side = f[1] === 'b' ? 1 : 0; if (side) { hl ^= SL; hh ^= SH; }
    castle = 0; for (const [c, b] of [['K', 1], ['Q', 2], ['k', 4], ['q', 8]]) if ((f[2] || '').includes(c)) castle |= b;
    if (bd[4] !== K) castle &= 12; if (bd[116] !== K + 8) castle &= 3; if (bd[7] !== R) castle &= 14; if (bd[0] !== R) castle &= 13; if (bd[119] !== R + 8) castle &= 11; if (bd[112] !== R + 8) castle &= 7;
    hl ^= CL[castle]; hh ^= CHH[castle];
    ep = f[3] && f[3] !== '-' ? sqN(f[3]) : -1; if (ep >= 0) { hl ^= EL[ep]; hh ^= EH[ep]; }
    half = +f[4] || 0;
  }
  // бьёт ли сторона by (0/1) клетку s
  function attacked(s, by) {
    const c = by << 3, d = by ? 16 : -16;
    let t = s + d - 1; if (!(t & 136) && bd[t] === (P | c)) return true; t = s + d + 1; if (!(t & 136) && bd[t] === (P | c)) return true;
    for (let i = 0; i < 8; i++) { t = s + KN[i]; if (!(t & 136) && bd[t] === (N | c)) return true; t = s + KI[i]; if (!(t & 136) && bd[t] === (K | c)) return true; }
    for (let i = 0; i < 4; i++) { t = s + BD[i]; while (!(t & 136)) { const p = bd[t]; if (p) { if (p === (B | c) || p === (Q | c)) return true; break; } t += BD[i]; } }
    for (let i = 0; i < 4; i++) { t = s + RD[i]; while (!(t & 136)) { const p = bd[t]; if (p) { if (p === (R | c) || p === (Q | c)) return true; break; } t += RD[i]; } }
    return false;
  }
  const inCheck = () => attacked(kings[side], side ^ 1);
  // ход: откуда | куда<<7 | превращение<<14 | 1<<17 взятие на проходе | 2<<17 рокировка | 4<<17 двойной шаг
  function gen(caps) {
    const out = [], c = side << 3, fwd = side ? -16 : 16, home = side ? 6 : 1, last = side ? 0 : 7;
    for (let s = 0; s < 120; s++) {
      if (s & 136) { s += 7; continue; }
      const p = bd[s]; if (!p || (p & 8) !== c) continue; const t = p & 7;
      if (t === P) {
        let d = s + fwd;
        if (!bd[d]) {
          if (d >> 4 === last) { for (let q = Q; q >= N; q--) if (!caps || q === Q) out.push(s | d << 7 | q << 14); }
          else if (!caps) { out.push(s | d << 7); if (s >> 4 === home && !bd[d + fwd]) out.push(s | (d + fwd) << 7 | 4 << 17); }
        }
        for (let k = -1; k < 2; k += 2) { d = s + fwd + k; if (d & 136) continue;
          if (bd[d] && (bd[d] & 8) !== c) { if (d >> 4 === last) { for (let q = Q; q >= N; q--) out.push(s | d << 7 | q << 14); } else out.push(s | d << 7); }
          else if (d === ep) out.push(s | d << 7 | 1 << 17); }
      } else if (t === N || t === K) {
        const D = t === N ? KN : KI;
        for (let i = 0; i < 8; i++) { const d = s + D[i]; if (d & 136) continue; const x = bd[d]; if (x ? (x & 8) !== c : !caps) out.push(s | d << 7); }
        if (t === K && !caps) {
          const ks = side ? 4 : 1, qs = side ? 8 : 2, o = side ^ 1;
          if ((castle & ks) && !bd[s + 1] && !bd[s + 2] && !attacked(s, o) && !attacked(s + 1, o)) out.push(s | (s + 2) << 7 | 2 << 17);
          if ((castle & qs) && !bd[s - 1] && !bd[s - 2] && !bd[s - 3] && !attacked(s, o) && !attacked(s - 1, o)) out.push(s | (s - 2) << 7 | 2 << 17);
        }
      } else {
        for (let g = 0; g < 2; g++) { if ((g === 0 && t === R) || (g === 1 && t === B)) continue; const D = g ? RD : BD;
          for (let i = 0; i < 4; i++) { let d = s + D[i]; while (!(d & 136)) { const x = bd[d]; if (x) { if ((x & 8) !== c) out.push(s | d << 7); break; } if (!caps) out.push(s | d << 7); d += D[i]; } } }
      }
    }
    return out;
  }
  function make(m) {
    const a = m & 127, b = m >> 7 & 127, pr = m >> 14 & 7, fl = m >> 17, c = side << 3;
    st.push(castle, ep, half, hl, hh, 0); rep.push(hl);
    hl ^= CL[castle]; hh ^= CHH[castle]; if (ep >= 0) { hl ^= EL[ep]; hh ^= EH[ep]; }
    let cap = 0; const p = rem(a);
    if (fl === 1) cap = rem(b + (side ? 16 : -16)); else if (bd[b]) cap = rem(b);
    put(b, pr ? pr | c : p); st[st.length - 1] = cap;
    if ((p & 7) === K) { kings[side] = b; if (fl === 2) { if (b > a) put(b - 1, rem(b + 1)); else put(b + 1, rem(b - 2)); } }
    castle &= CMASK[a] & CMASK[b]; ep = fl === 4 ? (a + b) >> 1 : -1; half = cap || (p & 7) === P ? 0 : half + 1;
    hl ^= CL[castle]; hh ^= CHH[castle]; if (ep >= 0) { hl ^= EL[ep]; hh ^= EH[ep]; }
    side ^= 1; hl ^= SL; hh ^= SH;
    if (attacked(kings[side ^ 1], side)) { unmake(m); return false; }
    return true;
  }
  function unmake(m) {
    const a = m & 127, b = m >> 7 & 127, fl = m >> 17; side ^= 1; const c = side << 3;
    const cap = st.pop(), h2 = st.pop(), h1 = st.pop(); half = st.pop(); ep = st.pop(); castle = st.pop(); rep.pop();
    const p = m >> 14 & 7 ? P | c : bd[b]; bd[b] = 0; bd[a] = p;
    if (fl === 1) bd[b + (side ? 16 : -16)] = cap; else if (cap) bd[b] = cap;
    if ((p & 7) === K) { kings[side] = a; if (fl === 2) { if (b > a) { bd[b + 1] = bd[b - 1]; bd[b - 1] = 0; } else { bd[b - 2] = bd[b + 1]; bd[b + 1] = 0; } } }
    hl = h1; hh = h2;
  }
  function makeNull() { st.push(castle, ep, half, hl, hh, 0); rep.push(hl); if (ep >= 0) { hl ^= EL[ep]; hh ^= EH[ep]; } ep = -1; side ^= 1; hl ^= SL; hh ^= SH; half++; }
  function unmakeNull() { side ^= 1; st.pop(); hh = st.pop(); hl = st.pop(); half = st.pop(); ep = st.pop(); castle = st.pop(); rep.pop(); }
  const uci = m => sqS(m & 127) + sqS(m >> 7 & 127) + (m >> 14 & 7 ? CH[m >> 14 & 7] : '');
  function legal() { return gen(false).filter(m => { if (!make(m)) return false; unmake(m); return true; }); }

  const pf = [new Int8Array(10), new Int8Array(10)], pr = [new Int8Array(10), new Int8Array(10)];
  function evaluate() {
    let mat = [0, 0], pos = [0, 0], np = 0, bs = [0, 0], pn = [0, 0]; pf[0].fill(0); pf[1].fill(0); pr[0].fill(0); pr[1].fill(7);
    for (let s = 0; s < 120; s++) { if (s & 136) { s += 7; continue; } const p = bd[s]; if (!p) continue; const t = p & 7, c = p >> 3; if (t === K) continue;
      mat[c] += VAL[t]; pos[c] += PST[p][s]; if (t === P) { pn[c]++; const f = (s & 7) + 1, r = s >> 4; pf[c][f]++; if (c) { if (r < pr[1][f]) pr[1][f] = r; } else if (r > pr[0][f]) pr[0][f] = r; } else { np += VAL[t]; if (t === B) bs[c]++; } }
    const eg = np <= 2600 ? 1 : np >= 5200 ? 0 : (5200 - np) / 2600;
    for (let c = 0; c < 2; c++) {
      const k = kings[c], b = c << 3; pos[c] += PST[K | b][k] * (1 - eg) + PST[7 | b][k] * eg; if (bs[c] > 1) pos[c] += 30;
      for (let f = 1; f < 9; f++) if (pf[c][f]) { if (pf[c][f] > 1) pos[c] -= 12; if (!pf[c][f - 1] && !pf[c][f + 1]) pos[c] -= 10;
        // проходная: чужих пешек впереди нет
        const r = pr[c][f]; let free = true; for (let j = f - 1; j < f + 2; j++) if (pf[c ^ 1][j]) { if (c === 0) { let worst = 0; for (let y = r + 1; y < 7; y++) if (j > 0 && j < 9 && bd[y * 16 + j - 1] === (P | 8)) worst = 1; if (worst) free = false; } else { let worst = 0; for (let y = r - 1; y > 0; y--) if (j > 0 && j < 9 && bd[y * 16 + j - 1] === P) worst = 1; if (worst) free = false; } }
        if (free) { const adv = c ? 6 - r : r - 1; pos[c] += adv * adv * (3 + 4 * eg) + 5; } }
    }
    let v = mat[0] + pos[0] - mat[1] - pos[1];
    // добить одинокого короля: прижать к краю и подвести своего
    for (let c = 0; c < 2; c++) if (!pn[c ^ 1] && mat[c ^ 1] < 400 && mat[c] - mat[c ^ 1] >= 400) { const k = kings[c ^ 1], o = kings[c]; const e = Math.max(Math.abs((k & 7) * 2 - 7), Math.abs((k >> 4) * 2 - 7)), ds = Math.abs((k & 7) - (o & 7)) + Math.abs((k >> 4) - (o >> 4)); v += (c ? -1 : 1) * (e * 12 + (14 - ds) * 6); }
    if (!pn[0] && !pn[1] && mat[0] < 400 && mat[1] < 400) return 0;
    return Math.round(side ? -v : v) + 8;
  }

  // ---- перебор ----
  const TS = 1 << 18, tl = new Int32Array(TS), th = new Int32Array(TS), tm = new Int32Array(TS), tv = new Int16Array(TS), td = new Int8Array(TS), tf = new Int8Array(TS);
  let nodes = 0, stop = false, deadline = 0; const kill = new Int32Array(256), hist = new Int32Array(16 * 128);
  const clearTT = () => { tf.fill(0); hist.fill(0); kill.fill(0); };
  const tick = () => { if ((++nodes & 1023) === 0 && Date.now() > deadline) stop = true; };
  const scoreMove = (m, hm, ply) => { if (m === hm) return 1e9; const c = bd[m >> 7 & 127], x = c || (m >> 17) === 1; if (x || m >> 14 & 7) return 1e7 + (x ? VAL[(c & 7) || P] * 10 - VAL[bd[m & 127] & 7] : 0) + (m >> 14 & 7) * 100; if (kill[ply * 2] === m) return 9e6; if (kill[ply * 2 + 1] === m) return 8e6; return hist[bd[m & 127] * 128 + (m >> 7 & 127)]; };
  function sorted(ms, hm, ply) { const k = ms.map(m => scoreMove(m, hm, ply)); return ms.map((m, i) => i).sort((a, b) => k[b] - k[a]).map(i => ms[i]); }
  function qs(a, b, ply) {
    tick(); if (stop) return 0; const chk = ply < 40 && inCheck();
    if (!chk) { const v = evaluate(); if (v >= b) return v; if (v > a) a = v; } else if (ply > 30) return evaluate();
    let any = false; const ms = sorted(gen(!chk), 0, ply);
    for (const m of ms) { if (!make(m)) continue; any = true; const v = -qs(-b, -a, ply + 1); unmake(m); if (stop) return 0; if (v >= b) return v; if (v > a) a = v; }
    return chk && !any ? -MATE + ply : a;
  }
  function isRep() { for (let i = rep.length - 2, n = 0; i >= 0 && n <= half; i -= 2, n += 2) if (rep[i] === hl) return true; return false; }
  function search(d, a, b, ply, nul) {
    if (ply && (half >= 100 || isRep())) return 0;
    const chk = inCheck(); if (chk) d++;
    if (d <= 0) return qs(a, b, ply); tick(); if (stop) return 0; if (ply > 60) return evaluate();
    const pvN = b - a > 1, i = hl & (TS - 1); let hm = 0;
    if (tf[i] && tl[i] === hl && th[i] === hh) { hm = tm[i]; if (ply && !pvN && td[i] >= d) { let v = tv[i]; if (v > MATE - 200) v -= ply; else if (v < -MATE + 200) v += ply; if (tf[i] === 1 || (tf[i] === 2 && v >= b) || (tf[i] === 3 && v <= a)) return v; } }
    if (nul && !chk && !pvN && d >= 3 && evaluate() >= b) { let big = false; for (let s = 0; s < 120; s++) { if (s & 136) { s += 7; continue; } const p = bd[s]; if (p && p >> 3 === side && (p & 7) > 1 && (p & 7) < 6) { big = true; break; } } if (big) { makeNull(); const v = -search(d - 3, -b, -b + 1, ply + 1, false); unmakeNull(); if (stop) return 0; if (v >= b && v < MATE - 200) return b; } }
    const a0 = a; let best = -INF, bm = 0, n = 0;
    for (const m of sorted(gen(false), hm, ply)) {
      const quiet = !bd[m >> 7 & 127] && !(m >> 14 & 7) && m >> 17 !== 1, pc = bd[m & 127]; if (!make(m)) continue; n++;
      let v; if (n === 1) v = -search(d - 1, -b, -a, ply + 1, true);
      else { const red = n > 4 && d >= 3 && quiet && !chk ? 1 + (n > 12 ? 1 : 0) : 0; v = -search(d - 1 - red, -a - 1, -a, ply + 1, true); if (v > a && red) v = -search(d - 1, -a - 1, -a, ply + 1, true); if (v > a && v < b) v = -search(d - 1, -b, -a, ply + 1, true); }
      unmake(m); if (stop) return 0;
      if (v > best) { best = v; bm = m; } if (v > a) a = v;
      if (a >= b) { if (quiet) { if (kill[ply * 2] !== m) { kill[ply * 2 + 1] = kill[ply * 2]; kill[ply * 2] = m; } hist[pc * 128 + (m >> 7 & 127)] += d * d; } break; }
    }
    if (!n) return chk ? -MATE + ply : 0;
    let sv = best; if (sv > MATE - 200) sv += ply; else if (sv < -MATE + 200) sv -= ply;
    tl[i] = hl; th[i] = hh; tm[i] = bm; tv[i] = sv; td[i] = d; tf[i] = best >= b ? 2 : best <= a0 ? 3 : 1;
    return best;
  }
  // позиции партии до текущей — чтобы видеть повторения; moves — ходы от fen
  function setup(fen, moves) { load(fen); for (const u of moves || []) { const m = legal().find(x => uci(x) === u); if (!m) break; make(m); } }
  function pvLine(n) { const out = [], done = []; for (let k = 0; k < n; k++) { const i = hl & (TS - 1); if (!tf[i] || tl[i] !== hl || th[i] !== hh || !tm[i]) break; const m = legal().find(x => x === tm[i]); if (!m || isRep()) break; make(m); done.push(m); out.push(uci(m)); } while (done.length) unmake(done.pop()); return out; }
  // Оценка всех ходов позиции. margin: ходы хуже лучшего более чем на margin оцениваются приблизительно («не лучше, чем…»).
  function all(fen, o) {
    o = o || {}; setup(fen, o.moves); clearTT(); nodes = 0; stop = false; deadline = Infinity; const t0 = Date.now(), margin = o.margin || 400;
    let list = legal().map(m => ({ m, u: uci(m), cp: 0 })), dep = 0; if (!list.length) return { list: [], depth: 0 };
    for (let d = 1; d <= (o.depth || 30); d++) {
      if (d > 1) deadline = t0 + (o.ms || 1e9); let best = -INF; const cur = [];
      for (const x of list) { make(x.m); const v = -search(d - 1, -INF, best === -INF ? INF : -(best - margin), 1, true); unmake(x.m); if (stop) break; cur.push({ m: x.m, u: x.u, cp: v }); if (v > best) best = v; }
      if (stop) break; list = cur.sort((a, b) => b.cp - a.cp); dep = d; if (Date.now() - t0 > (o.ms || 1e9) * 0.6 || Math.abs(best) > MATE - 200 && d > 2 * (MATE - Math.abs(best)) + 1) break;
    }
    return { list: list.map(x => ({ u: x.u, cp: x.cp })), depth: dep, nodes };
  }
  function best(fen, o) {
    o = o || {}; setup(fen, o.moves); clearTT(); nodes = 0; stop = false; deadline = Infinity; const t0 = Date.now(); let r = { best: null, cp: 0, depth: 0, pv: [] };
    const ms = legal(); if (!ms.length) return Object.assign(r, { cp: inCheck() ? -MATE : 0 });
    for (let d = 1; d <= (o.depth || 40); d++) { if (d > 1) deadline = t0 + (o.ms || 1e9); const v = search(d, -INF, INF, 0, false); if (stop) break; const pv = pvLine(Math.max(6, d)); r = { best: pv[0] || uci(ms[0]), cp: v, depth: d, pv, nodes }; if (Date.now() - t0 > (o.ms || 1e9) * 0.55 || Math.abs(v) > MATE - 200 && d > MATE - Math.abs(v)) break; }
    return r;
  }
  // Соперники: глубина, «температура» (насколько охотно берёт не лучший ход) и доля случайных ходов
  const LV = [null, { d: 1, t: 130, b: .35 }, { d: 1, t: 105, b: .2 }, { d: 1, t: 75, b: .09 }, { d: 2, t: 62, b: .075 }, { d: 2, t: 48, b: .045 }, { d: 3, t: 45, b: .03 }, { d: 3, t: 18, b: .005 }, { ms: 900 }];
  function play(fen, o) {
    const L = LV[o.lvl] || LV[1]; if (L.ms) return best(fen, { ms: L.ms, moves: o.moves }).best;
    const r = all(fen, { depth: L.d, ms: 1500, moves: o.moves, margin: 700 }).list; if (!r.length) return null;
    if (Math.random() < L.b) return r[Math.floor(Math.random() * r.length)].u;
    const w = r.map(x => Math.exp((x.cp - r[0].cp) / L.t)); let s = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < r.length; i++) { s -= w[i]; if (s <= 0) return r[i].u; } return r[0].u;
  }
  function perft(fen, d) { load(fen); const go = k => { if (!k) return 1; let n = 0; for (const m of gen(false)) { if (!make(m)) continue; n += go(k - 1); unmake(m); } return n; }; return go(d); }
  return { all, best, play, perft, MATE, levels: LV.length - 1 };
}
if (typeof module !== 'undefined') module.exports = ChessEngineFactory;
else window.Eng = (() => {
  let w = null, sync = null, id = 0; const wait = new Map();
  const local = (cmd, a) => { sync = sync || ChessEngineFactory(); return sync[cmd](...a); };
  try {
    const src = 'const E=(' + ChessEngineFactory.toString() + ')();onmessage=e=>{const[i,c,a]=e.data;let r=null;try{r=E[c](...a)}catch(x){postMessage([i,null,String(x)]);return}postMessage([i,r])}';
    w = new Worker(URL.createObjectURL(new Blob([src], { type: 'application/javascript' })));
    w.onmessage = e => { const [i, r, err] = e.data, p = wait.get(i); wait.delete(i); if (p) err ? p.no(new Error(err)) : p.ok(r); };
    w.onerror = () => { w = null; for (const p of wait.values()) p.ok(local(p.cmd, p.a)); wait.clear(); };
  } catch (e) { w = null; }
  const call = (cmd, ...a) => w ? new Promise((ok, no) => { wait.set(++id, { ok, no, cmd, a }); w.postMessage([id, cmd, a]); }) : new Promise(ok => setTimeout(() => ok(local(cmd, a)), 20));
  return { all: (f, o) => call('all', f, o), best: (f, o) => call('best', f, o), play: (f, o) => call('play', f, o), MATE: 30000, background: () => !!w };
})();
