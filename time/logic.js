/* Timestamp converter logic. Pure functions, no DOM.
   A moment is kept as { ms, sub } : whole milliseconds since 1970-01-01T00:00:00Z plus the sub-millisecond
   part in nanoseconds (0..999999), so µs and ns inputs round-trip exactly. */
(function (global) {
  'use strict';
  const UNITS = ['s', 'ms', 'us', 'ns'];
  const MAX_MS = 8.64e15; // ECMAScript Date range

  /* unit from the number of integer digits (current-era timestamps): ≤11 s, 12–14 ms, 15–17 µs, 18+ ns */
  function detectUnit(digits) {
    const n = digits.replace(/^[-+]/, '').split(/[.,]/)[0].replace(/^0+(?=\d)/, '').length;
    return n <= 11 ? 's' : n <= 14 ? 'ms' : n <= 17 ? 'us' : 'ns';
  }

  /* numeric string in a unit → { ms, sub } using BigInt so nothing is lost */
  function fromNumber(str, unit) {
    const m = /^([-+]?)(\d+)(?:[.,](\d+))?$/.exec(str.trim());
    if (!m) return null;
    const scale = { s: 9, ms: 6, us: 3, ns: 0 }[unit];
    const frac = (m[3] || '').slice(0, scale).padEnd(scale, '0');
    let ns = BigInt(m[2] + frac);
    if (m[1] === '-') ns = -ns;
    let ms = ns / 1000000n, sub = ns % 1000000n;
    if (sub < 0n) { sub += 1000000n; ms -= 1n; }
    if (ms > BigInt(MAX_MS) || ms < -BigInt(MAX_MS)) return null;
    return { ms: Number(ms), sub: Number(sub) };
  }

  const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  /* ISO 8601 / RFC 3339 / RFC 2822 / "YYYY-MM-DD HH:MM[:SS]" (local unless a zone is given) */
  function fromText(str) {
    const s = str.trim();
    let m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:[.,](\d{1,9}))?)?)?\s*(Z|[+-]\d{2}:?\d{2})?$/i.exec(s);
    if (m) {
      const [, y, mo, d, h = '0', mi = '0', se = '0', fr = '', z] = m;
      if (+mo < 1 || +mo > 12 || +d < 1 || +d > 31 || +h > 23 || +mi > 59 || +se > 60) return null;
      const frac = fr.padEnd(9, '0'), msPart = +frac.slice(0, 3), sub = +frac.slice(3);
      let ms;
      if (z) {
        ms = Date.UTC(+y, +mo - 1, +d, +h, +mi, +se, msPart);
        if (z.toUpperCase() !== 'Z') { const sign = z[0] === '-' ? -1 : 1, zz = z.slice(1).replace(':', ''); ms -= sign * (+zz.slice(0, 2) * 60 + +zz.slice(2)) * 60000; }
      } else if (m[4] === undefined) ms = Date.UTC(+y, +mo - 1, +d); // date only = UTC midnight, like Date.parse
      else ms = new Date(+y, +mo - 1, +d, +h, +mi, +se, msPart).getTime();
      const chk = new Date(Date.UTC(+y, +mo - 1, +d));
      if (chk.getUTCDate() !== +d) return null;
      return { ms, sub, zone: z ? 'given' : m[4] === undefined ? 'utc' : 'local' };
    }
    m = /^(?:[a-z]{3},\s*)?(\d{1,2})\s+([a-z]{3})\s+(\d{4})\s+(\d{2}):(\d{2})(?::(\d{2}))?\s*(GMT|UTC|Z|[+-]\d{4})?$/i.exec(s);
    if (m) {
      const mo = MONTHS.indexOf(m[2].toLowerCase());
      if (mo < 0) return null;
      let ms = Date.UTC(+m[3], mo, +m[1], +m[4], +m[5], +(m[6] || 0));
      const z = m[7];
      if (z && /^[+-]/.test(z)) ms -= (z[0] === '-' ? -1 : 1) * (+z.slice(1, 3) * 60 + +z.slice(3)) * 60000;
      return { ms, sub: 0, zone: 'given' };
    }
    return null;
  }

  /* any input → { ms, sub, unit, kind } or null. unit 'auto' guesses from the digit count. */
  function parse(input, unit) {
    const s = String(input || '').trim();
    if (!s) return null;
    if (/^[-+]?\d+(?:[.,]\d+)?$/.test(s)) {
      const u = unit && unit !== 'auto' ? unit : detectUnit(s);
      const r = fromNumber(s, u);
      return r && Object.assign(r, { unit: u, kind: 'number' });
    }
    const t = fromText(s);
    return t && Object.assign(t, { kind: 'text' });
  }

  /* moment → integer string in a unit (truncated toward −∞, like floor) */
  function toUnit(mo, unit) {
    const ns = BigInt(mo.ms) * 1000000n + BigInt(mo.sub || 0);
    const div = { s: 1000000000n, ms: 1000000n, us: 1000n, ns: 1n }[unit];
    let q = ns / div;
    if (ns < 0n && ns % div !== 0n) q -= 1n;
    return q.toString();
  }

  const p2 = n => String(n).padStart(2, '0');
  function isoUTC(mo, digits) {
    const d = new Date(mo.ms);
    const fr = (String(((mo.ms % 1000) + 1000) % 1000).padStart(3, '0') + String(mo.sub || 0).padStart(6, '0')).slice(0, digits == null ? 3 : digits);
    return `${d.getUTCFullYear()}-${p2(d.getUTCMonth() + 1)}-${p2(d.getUTCDate())}T${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:${p2(d.getUTCSeconds())}${fr ? '.' + fr : ''}Z`;
  }
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function rfc2822(ms) {
    const d = new Date(ms);
    return `${DAYS[d.getUTCDay()]}, ${p2(d.getUTCDate())} ${MONTHS[d.getUTCMonth()][0].toUpperCase()}${MONTHS[d.getUTCMonth()].slice(1)} ${d.getUTCFullYear()} ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:${p2(d.getUTCSeconds())} +0000`;
  }

  /* wall-clock parts of a moment in an IANA zone (or the device zone when tz is empty) */
  function parts(ms, tz) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz || undefined, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short' });
    const o = {};
    for (const p of f.formatToParts(new Date(ms))) o[p.type] = p.value;
    return { y: +o.year, mo: +o.month, d: +o.day, h: +o.hour % 24, mi: +o.minute, s: +o.second, wd: DAYS.indexOf(o.weekday) };
  }
  /* offset of a zone from UTC at that moment, in minutes */
  function offset(ms, tz) {
    const p = parts(ms, tz);
    return Math.round((Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s) - Math.floor(ms / 1000) * 1000) / 60000);
  }
  function offsetStr(min) {
    const a = Math.abs(min);
    return (min < 0 ? '-' : '+') + p2(Math.floor(a / 60)) + ':' + p2(a % 60);
  }
  function validZone(tz) {
    try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return true; } catch (e) { return false; }
  }

  function isoWeek(y, mo, d) {
    const t = new Date(Date.UTC(y, mo - 1, d));
    const wd = (t.getUTCDay() + 6) % 7;
    t.setUTCDate(t.getUTCDate() - wd + 3);
    const y1 = t.getUTCFullYear(), jan4 = new Date(Date.UTC(y1, 0, 4));
    return { year: y1, week: 1 + Math.round(((t - jan4) / 864e5 - 3 + ((jan4.getUTCDay() + 6) % 7)) / 7) };
  }
  function dayOfYear(y, mo, d) { return Math.round((Date.UTC(y, mo - 1, d) - Date.UTC(y, 0, 1)) / 864e5) + 1; }

  /* biggest unit that fits: [value, unit] for Intl.RelativeTimeFormat */
  function relative(ms, now) {
    const diff = (ms - now) / 1000, a = Math.abs(diff);
    const steps = [[60, 'second', 1], [3600, 'minute', 60], [86400, 'hour', 3600], [604800, 'day', 86400], [2629800, 'week', 604800], [31557600, 'month', 2629800], [Infinity, 'year', 31557600]];
    for (const [lim, u, div] of steps) if (a < lim) return [Math.round(diff / div), u];
    return [0, 'second'];
  }

  /* custom pattern: YYYY YY MM M DD D HH H hh h mm ss SSS A ddd Z ZZ, [text] is literal */
  const TOKENS = /\[([^\]]*)]|YYYY|YY|MM|M|DD|D|HH|H|hh|h|mm|ss|SSS|A|ddd|ZZ|Z|X|x/g;
  function format(mo, pattern, tz) {
    const p = parts(mo.ms, tz), off = offset(mo.ms, tz), ms3 = ((mo.ms % 1000) + 1000) % 1000;
    const h12 = p.h % 12 || 12;
    const map = { YYYY: String(p.y).padStart(4, '0'), YY: p2(p.y % 100), MM: p2(p.mo), M: String(p.mo), DD: p2(p.d), D: String(p.d), HH: p2(p.h), H: String(p.h), hh: p2(h12), h: String(h12), mm: p2(p.mi), ss: p2(p.s), SSS: String(ms3).padStart(3, '0'), A: p.h < 12 ? 'AM' : 'PM', ddd: DAYS[p.wd], Z: offsetStr(off), ZZ: offsetStr(off).replace(':', ''), X: toUnit(mo, 's'), x: toUnit(mo, 'ms') };
    return pattern.replace(TOKENS, (t, lit) => lit !== undefined ? lit : map[t]);
  }

  /* SQL literals for a moment (UTC) */
  function sql(mo) {
    const iso = isoUTC(mo, 3).replace('T', ' ').replace('Z', '');
    const s = toUnit(mo, 's');
    return [
      ['Oracle', `TIMESTAMP '${iso} +00:00'`],
      ['Oracle (epoch)', `TIMESTAMP '1970-01-01 00:00:00 +00:00' + NUMTODSINTERVAL(${s}, 'SECOND')`],
      ['PostgreSQL', `to_timestamp(${s})`],
      ['MySQL', `FROM_UNIXTIME(${s})`],
      ['SQL Server', `DATEADD(SECOND, ${s}, '1970-01-01')`],
      ['SQLite', `datetime(${s}, 'unixepoch')`]
    ];
  }

  /* batch: finds the first timestamp in each line (10/13/16/19-digit number or ISO date) */
  const FIND = /(\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:[.,]\d{1,9})?)?(?:Z|[+-]\d{2}:?\d{2})?)?)|(?<![\d.])(-?\d{10}(?:\d{3}){0,3})(?![\d])/i;
  function batch(text, unit) {
    const rows = [];
    for (const line of String(text).split(/\r?\n/)) {
      if (!line.trim()) continue;
      const m = FIND.exec(line);
      const found = m ? (m[1] || m[2]) : '';
      const mo = found ? parse(found, m[2] ? unit : 'auto') : null;
      rows.push({ line, found, mo });
    }
    return rows;
  }
  function csvCell(v) { v = String(v == null ? '' : v); return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function batchCsv(rows, tz, pattern) {
    const out = [['line', 'found', 'unix_s', 'unix_ms', 'iso_utc', 'local'].join(',')];
    for (const r of rows) out.push([r.line, r.found, r.mo ? toUnit(r.mo, 's') : '', r.mo ? toUnit(r.mo, 'ms') : '', r.mo ? isoUTC(r.mo) : '', r.mo ? format(r.mo, pattern, tz) : ''].map(csvCell).join(','));
    return out.join('\r\n') + '\r\n';
  }

  /* date + time fields (wall clock in tz) → ms */
  function fromWall(y, mo, d, h, mi, s, tz) {
    let guess = Date.UTC(y, mo - 1, d, h, mi, s);
    for (let i = 0; i < 3; i++) guess = Date.UTC(y, mo - 1, d, h, mi, s) - offset(guess, tz) * 60000;
    return guess;
  }

  /* duration between two moments → breakdown, ISO 8601 duration and total units */
  function diff(a, b) {
    let ms = b.ms - a.ms; const sign = ms < 0 ? -1 : 1; ms = Math.abs(ms);
    const d = Math.floor(ms / 86400000), h = Math.floor(ms % 86400000 / 3600000), m = Math.floor(ms % 3600000 / 60000), s = Math.floor(ms % 60000 / 1000), r = ms % 1000;
    const sec = s + (r ? '.' + String(r).padStart(3, '0').replace(/0+$/, '') : '');
    let iso = 'P' + (d ? d + 'D' : '');
    const tp = (h ? h + 'H' : '') + (m ? m + 'M' : '') + (s || r ? sec + 'S' : '');
    iso += tp ? 'T' + tp : (d ? '' : 'T0S');
    const parts = [];
    if (d) parts.push(d + 'd'); if (h) parts.push(h + 'h'); if (m) parts.push(m + 'm'); if (s || r || !parts.length) parts.push(sec + 's');
    return { ms: sign * ms, sign, d, h, m, s, rest: r, iso: (sign < 0 ? '-' : '') + iso, text: (sign < 0 ? '−' : '') + parts.join(' '),
      totals: { s: sign * ms / 1000, min: sign * ms / 60000, h: sign * ms / 3600000, d: sign * ms / 86400000 } };
  }

  /* "1d 2h -30m", "+90s", "1.5h" or ISO 8601 "P1DT2H30M" / "-PT45M" → milliseconds (fixed units: w d h m s ms) */
  const DUR_MS = { w: 604800000, d: 86400000, h: 3600000, m: 60000, s: 1000, ms: 1 };
  function parseDuration(str) {
    const s = String(str || '').trim();
    if (!s) return null;
    let m = /^([-+])?P(?:(\d+(?:[.,]\d+)?)W)?(?:(\d+(?:[.,]\d+)?)D)?(?:T(?:(\d+(?:[.,]\d+)?)H)?(?:(\d+(?:[.,]\d+)?)M)?(?:(\d+(?:[.,]\d+)?)S)?)?$/i.exec(s);
    if (m && /\d/.test(s)) {
      const n = i => m[i] ? parseFloat(m[i].replace(',', '.')) : 0;
      const ms = n(2) * DUR_MS.w + n(3) * DUR_MS.d + n(4) * DUR_MS.h + n(5) * DUR_MS.m + n(6) * DUR_MS.s;
      return Math.round(m[1] === '-' ? -ms : ms);
    }
    const re = /([-+])?\s*(\d+(?:[.,]\d+)?)\s*(ms|w|d|h|m|s)(?![a-z])/gi;
    let total = 0, any = false, last = 0, k;
    while ((k = re.exec(s))) {
      if (s.slice(last, k.index).trim()) return null;
      const v = parseFloat(k[2].replace(',', '.')) * DUR_MS[k[3].toLowerCase()];
      total += k[1] === '-' ? -v : v; any = true; last = re.lastIndex;
    }
    if (!any || s.slice(last).trim()) return null;
    return Math.round(total);
  }
  function addDuration(mo, ms) {
    const r = mo.ms + ms;
    return Math.abs(r) > MAX_MS ? null : { ms: r, sub: mo.sub || 0 };
  }

  const api = { UNITS, detectUnit, fromNumber, fromText, parse, toUnit, isoUTC, rfc2822, parts, offset, offsetStr, validZone, isoWeek, dayOfYear, relative, format, sql, batch, batchCsv, fromWall, csvCell, diff, parseDuration, addDuration };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.TimeKit = api;
})(typeof window !== 'undefined' ? window : globalThis);
