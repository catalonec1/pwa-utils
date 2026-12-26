/* Date calculator logic. Pure functions, no DOM. Dates are calendar days ('YYYY-MM-DD'), computed in UTC so time zones and DST never shift a day. */
(function (global) {
  'use strict';
  const DAY = 86400000;
  const RE = /^(\d{4})-(\d{2})-(\d{2})$/;

  function parse(s) {
    const m = RE.exec(String(s || '').trim());
    if (!m) return null;
    const y = +m[1], mo = +m[2], d = +m[3];
    const t = Date.UTC(y, mo - 1, d);
    const dt = new Date(t);
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    return t;
  }
  function fmt(t) { return new Date(t).toISOString().slice(0, 10); }
  function today() { const n = new Date(); return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()); }
  function weekday(t) { return new Date(t).getUTCDay(); } /* 0 = Sunday */
  function isWeekend(t) { const w = weekday(t); return w === 0 || w === 6; }

  /* Whole days from a to b (negative if b is earlier). */
  function diffDays(a, b) { return Math.round((b - a) / DAY); }
  function addDays(t, n) { return t + n * DAY; }
  function daysInMonth(y, m) { return new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); }
  /* Adds months, clamping to the last day (31 Jan + 1 month = 28/29 Feb). */
  function addMonths(t, n) {
    const d = new Date(t), y = d.getUTCFullYear(), m = d.getUTCMonth() + n;
    const ty = y + Math.floor(m / 12), tm = ((m % 12) + 12) % 12;
    return Date.UTC(ty, tm, Math.min(d.getUTCDate(), daysInMonth(ty, tm)));
  }
  /* Calendar difference as years, months, days (a <= b is swapped if needed). */
  function ymd(a, b) {
    let sign = 1;
    if (b < a) { [a, b] = [b, a]; sign = -1; }
    const A = new Date(a), B = new Date(b);
    let total = (B.getUTCFullYear() - A.getUTCFullYear()) * 12 + (B.getUTCMonth() - A.getUTCMonth());
    if (addMonths(a, total) > b) total--;
    return { years: Math.floor(total / 12), months: total % 12, days: diffDays(addMonths(a, total), b), sign };
  }
  function isoWeek(t) {
    const d = new Date(t), wd = (d.getUTCDay() + 6) % 7; /* Monday = 0 */
    const th = t + (3 - wd) * DAY; /* Thursday of this week */
    const y = new Date(th).getUTCFullYear();
    return { week: 1 + Math.floor(diffDays(Date.UTC(y, 0, 1), th) / 7), year: y };
  }
  function dayOfYear(t) { return diffDays(Date.UTC(new Date(t).getUTCFullYear(), 0, 1), t) + 1; }
  function isLeap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }

  function holidaySet(list) {
    const s = new Set();
    for (const x of list || []) { const t = typeof x === 'number' ? x : parse(x); if (t != null) s.add(t); }
    return s;
  }
  /* Parses free text: one date per line or separated by commas/spaces; returns {dates, bad}. */
  function parseList(text) {
    const dates = [], bad = [];
    for (const tok of String(text || '').split(/[\s,;]+/)) {
      if (!tok) continue;
      const t = parse(tok);
      if (t == null) bad.push(tok); else dates.push(fmt(t));
    }
    return { dates: [...new Set(dates)].sort(), bad };
  }
  /* weekend: weekday numbers that are days off every week (0 = Sunday); default Saturday + Sunday. */
  function weekendSet(weekend) {
    const w = Array.isArray(weekend) ? weekend.filter(d => Number.isInteger(d) && d >= 0 && d <= 6) : [0, 6];
    return new Set(w);
  }
  function isWorkday(t, hol, we) { return !(we ? we.has(weekday(t)) : isWeekend(t)) && !hol.has(t); }
  /* Working days from a to b, counting both ends when includeEnd (default: start excluded, end included, like "days between"). */
  function workdaysBetween(a, b, holidays, includeStart, weekend) {
    const hol = holidaySet(holidays), we = weekendSet(weekend);
    let sign = 1;
    if (b < a) { [a, b] = [b, a]; sign = -1; }
    let n = 0;
    for (let t = includeStart ? a : addDays(a, 1); t <= b; t = addDays(t, 1)) if (isWorkday(t, hol, we)) n++;
    return n * sign;
  }
  /* Moves n working days from t (n may be negative). Returns null when every weekday is a day off. */
  function addWorkdays(t, n, holidays, weekend) {
    const hol = holidaySet(holidays), we = weekendSet(weekend), step = n < 0 ? -1 : 1;
    if (we.size >= 7) return n === 0 ? t : null;
    let left = Math.abs(n);
    while (left > 0) { t = addDays(t, step); if (isWorkday(t, hol, we)) left--; }
    return t;
  }
  /* Age on a given day: calendar years/months/days, total days and the next birthday.
     A 29 February birthday falls on 28 February in common years. */
  function age(birth, on) {
    if (birth > on) return null;
    const r = ymd(birth, on);
    let next = addMonths(birth, 12 * r.years);
    if (next < on) next = addMonths(birth, 12 * (r.years + 1));
    return { years: r.years, months: r.months, days: r.days, totalDays: diffDays(birth, on), next, toNext: diffDays(on, next) };
  }

  /* Free 1.3: Easter Sunday. Western (Gregorian computus) and Orthodox (Julian computus shown in the Gregorian calendar). */
  function easterWestern(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return Date.UTC(y, month - 1, day);
  }
  function easterOrthodox(y) {
    const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7,
      month = Math.floor((d + e + 114) / 31), day = ((d + e + 114) % 31) + 1;
    /* Julian -> Gregorian offset: days the Julian calendar lags behind (13 for 1900–2099). */
    const cent = Math.floor(y / 100), lag = cent - Math.floor(cent / 4) - 2;
    return addDays(Date.UTC(y, month - 1, day), lag);
  }
  /* Pro 1.3: public holidays preset for Romania (ro) and Moldova (md). Fixed-date and Easter-based days off only;
     local holidays (for example a town's patron day in Moldova) are not included. */
  function publicHolidays(country, y) {
    const D = (m, d) => Date.UTC(y, m - 1, d), E = easterOrthodox(y), out = [];
    if (country === 'ro') {
      out.push(D(1, 1), D(1, 2));
      if (y >= 2024) out.push(D(1, 6), D(1, 7));
      out.push(D(1, 24), addDays(E, -2), E, addDays(E, 1), D(5, 1), D(6, 1), addDays(E, 49), addDays(E, 50), D(8, 15), D(11, 30), D(12, 1), D(12, 25), D(12, 26));
    } else if (country === 'md') {
      out.push(D(1, 1), D(1, 7), D(1, 8), D(3, 8), E, addDays(E, 1), addDays(E, 8), D(5, 1), D(5, 9), D(6, 1), D(8, 27), D(8, 31), D(12, 25));
    } else return [];
    return [...new Set(out)].sort((a, b) => a - b).map(fmt);
  }

  /* Countdowns: [{name, date}] -> sorted with days left from 'from'. */
  function countdowns(list, from) {
    return (list || []).map(e => ({ name: e.name, date: e.date, left: diffDays(from, parse(e.date)) }))
      .filter(e => !Number.isNaN(e.left)).sort((x, y) => x.left - y.left);
  }
  function csvCell(v) {
    let s = String(v);
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return /[",\r\n']/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCsv(rows) {
    return ['name,date,days_left'].concat(rows.map(r => [r.name, r.date, r.left].map(csvCell).join(','))).join('\r\n') + '\r\n';
  }

  const DateCalc = { easterWestern, easterOrthodox, publicHolidays, age, parse, fmt, today, weekday, isWeekend, diffDays, addDays, addMonths, ymd, isoWeek, dayOfYear, isLeap, parseList, workdaysBetween, addWorkdays, countdowns, toCsv, DAY };
  global.DateCalc = DateCalc;
  if (typeof module !== 'undefined') module.exports = DateCalc;
})(typeof window !== 'undefined' ? window : globalThis);
