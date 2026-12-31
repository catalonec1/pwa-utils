/* Text diff logic. Pure functions, no DOM.
   Myers O(ND) diff on lines (after trimming the common head and tail), word/char diff inside changed lines,
   unified patch output. */
(function (global) {
  'use strict';
  const MAX_D = 3000; // beyond this many edits the rest is shown as one replaced block

  /* generic Myers diff of two arrays of keys → list of ['=', i, j] / ['-', i] / ['+', j] */
  function myers(a, b) {
    const out = [];
    let s = 0;
    while (s < a.length && s < b.length && a[s] === b[s]) s++;
    let ea = a.length, eb = b.length;
    while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) { ea--; eb--; }
    for (let i = 0; i < s; i++) out.push(['=', i, i]);
    const A = a.slice(s, ea), B = b.slice(s, eb), n = A.length, m = B.length;
    const mid = [];
    if (n === 0) for (let j = 0; j < m; j++) mid.push(['+', s + j]);
    else if (m === 0) for (let i = 0; i < n; i++) mid.push(['-', s + i]);
    else {
      const max = Math.min(n + m, MAX_D), off = max + 1;
      let v = new Int32Array(2 * max + 3), trace = [], found = -1;
      for (let d = 0; d <= max && found < 0; d++) {
        trace.push(v.slice(off - d - 1, off + d + 2));
        for (let k = -d; k <= d; k += 2) {
          let x = (k === -d || (k !== d && v[off + k - 1] < v[off + k + 1])) ? v[off + k + 1] : v[off + k - 1] + 1;
          let y = x - k;
          while (x < n && y < m && A[x] === B[y]) { x++; y++; }
          v[off + k] = x;
          if (x >= n && y >= m) { found = d; break; }
        }
      }
      if (found < 0) { // too different: one block
        for (let i = 0; i < n; i++) mid.push(['-', s + i]);
        for (let j = 0; j < m; j++) mid.push(['+', s + j]);
      } else {
        let x = n, y = m;
        const rev = [];
        for (let d = found; d > 0; d--) {
          const tv = trace[d], at = k => tv[k + d + 1]; // state after step d-1, k in [-d-1, d+1]
          const k = x - y;
          const down = k === -d || (k !== d && at(k - 1) < at(k + 1));
          const pk = down ? k + 1 : k - 1, px = at(pk), py = px - pk;
          while (x > px && y > py) { rev.push(['=', s + x - 1, s + y - 1]); x--; y--; }
          if (down) { rev.push(['+', s + y - 1]); y--; } else { rev.push(['-', s + x - 1]); x--; }
        }
        while (x > 0 && y > 0) { rev.push(['=', s + x - 1, s + y - 1]); x--; y--; }
        for (let i = rev.length - 1; i >= 0; i--) mid.push(rev[i]);
      }
    }
    out.push(...mid);
    for (let i = 0; ea + i < a.length; i++) out.push(['=', ea + i, eb + i]);
    return out;
  }

  function splitLines(t) {
    if (t === '') return [];
    const l = String(t).replace(/\r\n?/g, '\n').split('\n');
    if (l[l.length - 1] === '') l.pop();
    return l;
  }
  function norm(line, o) {
    let s = line;
    if (o.ws) s = s.replace(/\s+/g, ' ').trim();
    else if (o.trail) s = s.replace(/\s+$/, '');
    if (o.ic) s = s.toLowerCase();
    return s;
  }

  /* line diff → rows: { t: '='|'-'|'+', a: lineNo|null, b: lineNo|null, text } */
  function diffLines(ta, tb, o) {
    o = o || {};
    let la = splitLines(ta), lb = splitLines(tb);
    let ia = la.map((_, i) => i), ib = lb.map((_, i) => i);
    if (o.blank) { ia = ia.filter(i => la[i].trim()); ib = ib.filter(i => lb[i].trim()); }
    const ka = ia.map(i => norm(la[i], o)), kb = ib.map(i => norm(lb[i], o));
    const rows = [];
    for (const e of myers(ka, kb)) {
      if (e[0] === '=') rows.push({ t: '=', a: ia[e[1]] + 1, b: ib[e[2]] + 1, text: lb[ib[e[2]]], old: la[ia[e[1]]] });
      else if (e[0] === '-') rows.push({ t: '-', a: ia[e[1]] + 1, b: null, text: la[ia[e[1]]] });
      else rows.push({ t: '+', a: null, b: ib[e[1]] + 1, text: lb[ib[e[1]]] });
    }
    return rows;
  }
  function stats(rows) {
    const s = { add: 0, del: 0, same: 0 };
    for (const r of rows) r.t === '+' ? s.add++ : r.t === '-' ? s.del++ : s.same++;
    return s;
  }

  /* tokens for inline diff */
  function tokens(s, mode) { return mode === 'char' ? Array.from(s) : s.match(/[\p{L}\p{N}_]+|\s+|[^\p{L}\p{N}_\s]/gu) || []; }
  /* inline diff of two lines → { a: [[text, changed]], b: [[text, changed]] } */
  function inline(x, y, mode) {
    const A = tokens(x, mode), B = tokens(y, mode), ra = [], rb = [];
    const push = (arr, t, c) => { if (arr.length && arr[arr.length - 1][1] === c) arr[arr.length - 1][0] += t; else arr.push([t, c]); };
    for (const e of myers(A, B)) {
      if (e[0] === '=') { push(ra, A[e[1]], false); push(rb, B[e[2]], false); }
      else if (e[0] === '-') push(ra, A[e[1]], true);
      else push(rb, B[e[1]], true);
    }
    return { a: ra, b: rb };
  }

  /* share of characters kept by the word diff (0..1) */
  function similar(x, y) {
    if (!x.length && !y.length) return 1;
    const r = inline(x, y, 'word');
    let same = 0;
    for (const [t, c] of r.a) if (!c) same += t.length;
    return 2 * same / (x.length + y.length);
  }

  /* side-by-side pairs: consecutive -/+ blocks are paired line by line */
  function pairs(rows) {
    const out = [];
    for (let i = 0; i < rows.length;) {
      if (rows[i].t === '=') { out.push({ l: rows[i], r: rows[i] }); i++; continue; }
      const del = [], ins = [];
      while (i < rows.length && rows[i].t === '-') del.push(rows[i++]);
      while (i < rows.length && rows[i].t === '+') ins.push(rows[i++]);
      // pair each removed line with the next similar added line; the rest stay one-sided
      let j = 0;
      del.forEach((d, di) => {
        let k = j;
        while (k < ins.length && similar(d.text, ins[k].text) < 0.4) k++;
        if (k >= ins.length && j < ins.length && del.length - di <= ins.length - j) k = j; // nothing similar: keep the order
        if (k < ins.length) { for (; j < k; j++) out.push({ l: null, r: ins[j] }); out.push({ l: d, r: ins[j++] }); }
        else out.push({ l: d, r: null });
      });
      for (; j < ins.length; j++) out.push({ l: null, r: ins[j] });
    }
    return out;
  }

  /* unified diff with `ctx` context lines */
  function unified(rows, nameA, nameB, ctx) {
    ctx = ctx == null ? 3 : ctx;
    const changed = rows.map(r => r.t !== '=');
    if (!changed.some(Boolean)) return '';
    const out = ['--- ' + (nameA || 'a'), '+++ ' + (nameB || 'b')];
    let i = 0;
    while (i < rows.length) {
      if (!changed[i]) { i++; continue; }
      let start = Math.max(0, i - ctx), end = i;
      for (;;) {
        while (end < rows.length && changed[end]) end++;
        let next = end;
        while (next < rows.length && !changed[next]) next++;
        if (next < rows.length && next - end <= 2 * ctx) { end = next; continue; }
        end = Math.min(rows.length, end + ctx);
        break;
      }
      const h = rows.slice(start, end);
      let aStart = 0, bStart = 0, aLen = 0, bLen = 0;
      // first line numbers: count lines before the hunk
      for (let k = 0; k < start; k++) { if (rows[k].t !== '+') aStart++; if (rows[k].t !== '-') bStart++; }
      for (const r of h) { if (r.t !== '+') aLen++; if (r.t !== '-') bLen++; }
      out.push(`@@ -${aLen ? aStart + 1 : aStart}${aLen === 1 ? '' : ',' + aLen} +${bLen ? bStart + 1 : bStart}${bLen === 1 ? '' : ',' + bLen} @@`);
      for (const r of h) out.push((r.t === '=' ? ' ' : r.t) + (r.t === '-' || r.t === '=' && r.old != null ? (r.t === '-' ? r.text : r.old) : r.text));
      i = end;
    }
    return out.join('\n') + '\n';
  }

  /* apply a unified diff to a text. Each hunk is matched on its context and removed lines, first at the
     line number from the @@ header, then at the nearest place above or below (offset). Returns
     { text, applied, failed: [hunk numbers], offsets: [] } or null when the patch has no hunks. */
  function applyPatch(text, patch) {
    const eol = /\r\n/.test(text) ? '\r\n' : '\n';
    const lines = String(text).split(/\r?\n/);
    const endNl = lines.length > 1 && lines[lines.length - 1] === '';
    if (endNl) lines.pop();
    const hunks = [];
    let cur = null;
    const pl = String(patch).split(/\r?\n/);
    while (pl.length && pl[pl.length - 1] === '') pl.pop();
    for (const l of pl) {
      const m = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(l);
      if (m) { cur = { start: +m[1], old: [], neu: [] }; hunks.push(cur); continue; }
      if (!cur || /^(---|\+\+\+) /.test(l) && !cur.old.length && !cur.neu.length) continue;
      if (l.startsWith('\\')) continue; // "\ No newline at end of file"
      const c = l[0], body = l.slice(1);
      if (c === ' ' || l === '') { cur.old.push(body); cur.neu.push(body); }
      else if (c === '-') cur.old.push(body);
      else if (c === '+') cur.neu.push(body);
    }
    if (!hunks.length) return null;
    const out = lines.slice(), failed = [], offsets = [];
    let shift = 0, applied = 0;
    const at = (pos, h) => { if (pos < 0 || pos + h.old.length > out.length) return false; for (let k = 0; k < h.old.length; k++) if (out[pos + k] !== h.old[k]) return false; return true; };
    hunks.forEach((h, n) => {
      const want = Math.max(0, (h.old.length ? h.start - 1 : h.start) + shift);
      let pos = -1;
      for (let d = 0; d <= out.length && pos < 0; d++) { if (at(want - d, h)) pos = want - d; else if (d && at(want + d, h)) pos = want + d; }
      if (pos < 0) { failed.push(n + 1); return; }
      if (pos !== want) offsets.push({ hunk: n + 1, by: pos - want });
      out.splice(pos, h.old.length, ...h.neu);
      shift += h.neu.length - h.old.length + (pos - want);
      applied++;
    });
    return { text: out.join(eol) + (endNl ? eol : ''), applied, failed, offsets };
  }

  const api = { similar, myers, splitLines, diffLines, stats, tokens, inline, pairs, unified, applyPatch };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.DiffKit = api;
})(typeof window !== 'undefined' ? window : globalThis);
