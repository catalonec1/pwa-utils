/* Random picker logic. Pure functions, no DOM.
   Every random draw goes through a "source": a function that returns a uniform 32-bit unsigned integer.
   The default source uses crypto.getRandomValues; tests inject a fake one. */
(function (global) {
  'use strict';
  const U32 = 4294967296; // 2^32
  const M53 = 9007199254740992; // 2^53

  /* Sursa implicită: crypto.getRandomValues, citită în blocuri de 64 de valori. */
  let buf = new Uint32Array(0), pos = 0;
  function cryptoSource() {
    if (pos >= buf.length) { buf = new Uint32Array(64); global.crypto.getRandomValues(buf); pos = 0; }
    return buf[pos++];
  }

  /* Cea mai mare valoare (exclusiv) acceptată pentru n: un multiplu de n, deci fiecare rest apare la fel de des. */
  function limit(n) { return n <= U32 ? U32 - (U32 % n) : M53 - (M53 % n); }

  /* Întreg uniform în [0, n), fără bias de modulo (eșantionare cu respingere). n până la 2^53. */
  function randInt(n, src) {
    src = src || cryptoSource;
    if (!Number.isInteger(n) || n < 1 || n > M53) throw new RangeError('n out of range');
    if (n === 1) return 0;
    const lim = limit(n);
    let x;
    if (n <= U32) { do x = src() >>> 0; while (x >= lim); }
    else { do x = ((src() >>> 0) & 0x1fffff) * U32 + (src() >>> 0); while (x >= lim); }
    return x % n;
  }
  /* Întreg uniform în [min, max], inclusiv capetele; ordinea argumentelor nu contează. */
  function randRange(min, max, src) {
    if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max)) throw new RangeError('not a safe integer');
    if (min > max) [min, max] = [max, min];
    const span = max - min + 1;
    if (span > M53) throw new RangeError('range too large');
    return min + randInt(span, src);
  }

  /* Fisher–Yates, nu modifică lista primită. */
  function shuffle(list, src) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = randInt(i + 1, src); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  /* Liniile textului; cu weighted=true, „Nume *3” dă ponderea 3 (0 = exclus). */
  function parseList(text, weighted) {
    const out = [];
    String(text || '').split(/\r?\n/).forEach((raw, line) => {
      const t = raw.trim();
      if (!t) return;
      let name = t, w = 1;
      if (weighted) {
        const m = t.match(/^(.*?)\s*[*×]\s*(\d{1,6})$/);
        if (m && m[1]) { name = m[1]; w = Math.min(+m[2], 100000); }
      }
      out.push({ name, w, line });
    });
    return out;
  }

  /* Indicii a n elemente; unique=true fără repetări. Ponderile (w) contează; w=0 nu e ales niciodată. */
  function pick(items, n, unique, src) {
    const pool = items.map((it, i) => ({ i, w: it.w == null ? 1 : it.w })).filter(p => p.w > 0);
    const res = [];
    n = Math.max(0, Math.floor(n) || 0);
    if (unique) n = Math.min(n, pool.length);
    while (res.length < n && pool.length) {
      const total = pool.reduce((s, p) => s + p.w, 0);
      let r = randInt(total, src), k = 0;
      while (r >= pool[k].w) { r -= pool[k].w; k++; }
      res.push(pool[k].i);
      if (unique) pool.splice(k, 1);
    }
    return res;
  }

  function coin(src) { return randInt(2, src) === 0 ? 'heads' : 'tails'; }
  function dice(count, sides, src) {
    const rolls = [];
    for (let i = 0; i < count; i++) rolls.push(1 + randInt(sides, src));
    return { rolls, sum: rolls.reduce((s, x) => s + x, 0) };
  }

  /* Decizii rapide: da/nu și piatră-foarfecă-hârtie (aplicația joacă împotriva ta). */
  function yesNo(src) { return randInt(2, src) === 0 ? 'yes' : 'no'; }
  const RPS = ['rock', 'paper', 'scissors'];
  function rps(src) { return RPS[randInt(3, src)]; }
  /* 0 = egal, 1 = câștigă a, 2 = câștigă b. */
  function rpsWinner(a, b) {
    const i = RPS.indexOf(a), j = RPS.indexOf(b);
    if (i < 0 || j < 0) throw new RangeError('bad move');
    return i === j ? 0 : (i - j + 3) % 3 === 1 ? 1 : 2;
  }

  /* ---- Pro ---- */
  /* Turneu eliminatoriu: lista amestecată pe locuri, completată până la o putere a lui 2 cu „bye” (null),
     câte cel mult un bye în fiecare meci din primul tur. picks[r][m] = 0 (câștigă a), 1 (câștigă b) sau null. */
  function bracket(names, src) {
    const n = names.length;
    if (n < 2) return null;
    let size = 2; while (size < n) size *= 2;
    const order = shuffle(names, src), pairs = size / 2, byes = size - n, slots = [];
    const byeAt = new Set();
    for (let k = 0; k < byes; k++) byeAt.add(Math.floor(k * pairs / byes));
    let q = 0;
    for (let m = 0; m < pairs; m++) { slots.push(order[q++]); slots.push(byeAt.has(m) ? null : order[q++]); }
    const picks = [];
    for (let len = pairs; len >= 1; len /= 2) picks.push(new Array(len).fill(null));
    return { slots, picks };
  }
  /* Meciurile pe tururi: { a, b, w } — a/b null = încă nestabilit (sau bye în primul tur), w = câștigătorul sau null. */
  function bracketRounds(br) {
    const rounds = [];
    let prev = null;
    br.picks.forEach((row, r) => {
      const ms = row.map((p, m) => {
        const a = r ? prev[2 * m].w : br.slots[2 * m], b = r ? prev[2 * m + 1].w : br.slots[2 * m + 1];
        let w = null;
        if (r === 0 && b === null) w = a;
        else if (a !== null && b !== null && (p === 0 || p === 1)) w = p ? b : a;
        return { a, b, w };
      });
      rounds.push(ms); prev = ms;
    });
    return rounds;
  }
  function champion(br) { const rs = bracketRounds(br); return rs[rs.length - 1][0].w; }
  /* Alege câștigătorul unui meci; meciurile următoare de pe același drum se resetează dacă se schimbă ceva. */
  function bracketPick(br, r, m, side) {
    const picks = br.picks.map(x => x.slice()), ms = bracketRounds(br)[r][m];
    if (!ms || ms.a === null || ms.b === null || picks[r][m] === side) return br;
    picks[r][m] = side;
    for (let rr = r + 1, mm = m >> 1; rr < picks.length; rr++, mm >>= 1) picks[rr][mm] = null;
    return { slots: br.slots, picks };
  }
  /* Decide aleator toate meciurile rămase, tur cu tur. */
  function bracketRandom(br, src) {
    for (let r = 0; r < br.picks.length; r++) {
      const ms = bracketRounds(br)[r];
      ms.forEach((x, m) => { if (x.w === null && x.a !== null && x.b !== null) br = bracketPick(br, r, m, randInt(2, src)); });
    }
    return br;
  }
  /* Împarte lista în k echipe cu mărimi echilibrate (diferență de cel mult 1). bySize=true: k = câte persoane pe echipă. */
  function teams(list, k, bySize, src) {
    const n = list.length;
    if (!n) return [];
    k = Math.max(1, Math.floor(k) || 1);
    if (bySize) k = Math.ceil(n / k);
    k = Math.min(k, n);
    const mixed = shuffle(list, src), out = Array.from({ length: k }, () => []);
    mixed.forEach((x, i) => out[i % k].push(x));
    return out;
  }

  /* ---- Free 1.2: cărți de joc. Pachetul de 52 e amestecat o dată; tragi fără repetare până se termină. ---- */
  const SUITS = ['♠', '♥', '♦', '♣'], RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  function newDeck(src) { const d = []; for (const s of SUITS) for (const r of RANKS) d.push(r + s); return shuffle(d, src); }
  function drawCards(deck, n, src) {
    let d = Array.isArray(deck) && deck.length ? deck.slice() : newDeck(src), reshuffled = !(Array.isArray(deck) && deck.length);
    const out = [], k = Math.max(1, Math.min(52, Math.floor(n) || 1));
    for (let i = 0; i < k; i++) { if (!d.length) { d = newDeck(src); reshuffled = true; } out.push(d.pop()); }
    return { cards: out, deck: d, left: d.length, reshuffled };
  }
  function isRed(card) { return /[♥♦]$/.test(card); }

  /* ---- Pro 1.2: Secret Santa. Fiecare dăruiește cuiva, nimeni sie însuși, perechile excluse nu se trag.
     Rândurile de excludere: „Ana + Ion” (în ambele sensuri). Întoarce [[de la, pentru]] sau null dacă e imposibil. ---- */
  function parseExclusions(text) {
    const set = new Set();
    String(text || '').split(/\r?\n/).forEach(l => {
      const p = l.split(/\s*[+,;]\s*/).map(x => x.trim()).filter(Boolean);
      for (let i = 0; i < p.length; i++) for (let j = 0; j < p.length; j++) if (i !== j) set.add(p[i].toLowerCase() + '\u0000' + p[j].toLowerCase());
    });
    return set;
  }
  function secretSanta(names, exclusions, src) {
    const list = [...new Set((names || []).map(x => String(x).trim()).filter(Boolean))];
    if (list.length < 2) return null;
    const ex = exclusions instanceof Set ? exclusions : parseExclusions(exclusions);
    const bad = (a, b) => a === b || ex.has(a.toLowerCase() + '\u0000' + b.toLowerCase());
    for (let t = 0; t < 5000; t++) {
      const r = shuffle(list, src);
      if (list.every((g, i) => !bad(g, r[i]))) return list.map((g, i) => [g, r[i]]);
    }
    return null;
  }

  function cell(v) {
    let s = String(v);
    if (/^[=+\-@]/.test(s) && !/^-?\d/.test(s)) s = "'" + s;
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCsv(rows) {
    return 'time,type,result\r\n' + rows.map(h => [h.time, h.type, h.result].map(cell).join(',')).join('\r\n') + (rows.length ? '\r\n' : '');
  }

  const RandomPick = { newDeck, drawCards, isRed, parseExclusions, secretSanta, limit, randInt, randRange, shuffle, parseList, pick, coin, dice, yesNo, rps, rpsWinner, teams, bracket, bracketRounds, bracketPick, bracketRandom, champion, toCsv, cryptoSource };
  if (typeof module !== 'undefined' && module.exports) module.exports = RandomPick;
  else global.RandomPick = RandomPick;
})(typeof window !== 'undefined' ? window : globalThis);
