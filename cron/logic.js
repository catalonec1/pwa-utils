/* Cron expression logic. Pure functions, no DOM.
   Standard 5 fields (minute hour day-of-month month day-of-week), or 6 with seconds first.
   Also: names (JAN, MON), 7 = Sunday, macros (@daily…), '?' (= *), 'L' (last day of month),
   'LW' (last weekday of month), 'nW' (nearest weekday), 'xL' (last weekday x of month), 'x#n' (n-th weekday x). */
(function (global) {
  'use strict';
  const MACROS = { '@yearly': '0 0 1 1 *', '@annually': '0 0 1 1 *', '@monthly': '0 0 1 * *', '@weekly': '0 0 * * 0', '@daily': '0 0 * * *', '@midnight': '0 0 * * *', '@hourly': '0 * * * *' };
  const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const DOW = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const SPEC = {
    second: { min: 0, max: 59 }, minute: { min: 0, max: 59 }, hour: { min: 0, max: 23 },
    dom: { min: 1, max: 31 }, month: { min: 1, max: 12, names: MON, base: 1 }, dow: { min: 0, max: 7, names: DOW, base: 0 }
  };

  function err(code, field, part) { const e = new Error(code); e.code = code; e.field = field; e.part = part; return e; }

  function num(s, f) {
    const sp = SPEC[f];
    if (sp.names) { const i = sp.names.indexOf(s.toUpperCase()); if (i >= 0) return i + sp.base; }
    if (!/^\d+$/.test(s)) throw err('badValue', f, s);
    const n = +s;
    if (n < sp.min || n > sp.max) throw err('range', f, s);
    return n;
  }

  /* one field → { any, set:Set, step, items:[{a,b,step}], special } */
  function field(src, f) {
    const sp = SPEC[f], out = { src, any: false, set: new Set(), items: [], special: [] };
    if (src === '*' || src === '?') { out.any = true; for (let i = sp.min; i <= (f === 'dow' ? 6 : sp.max); i++) out.set.add(i); out.items.push({ a: sp.min, b: f === 'dow' ? 6 : sp.max, step: 1, star: true }); return out; }
    for (const part of src.split(',')) {
      if (!part) throw err('empty', f, src);
      let m;
      if (f === 'dom' && part.toUpperCase() === 'L') { out.special.push({ t: 'L' }); continue; }
      if (f === 'dom' && part.toUpperCase() === 'LW') { out.special.push({ t: 'LW' }); continue; }
      if (f === 'dom' && (m = /^(\d{1,2})W$/i.exec(part))) { out.special.push({ t: 'W', d: num(m[1], f) }); continue; }
      if (f === 'dom' && (m = /^L-(\d{1,2})$/i.exec(part))) { out.special.push({ t: 'L-', d: +m[1] }); continue; }
      if (f === 'dow' && (m = /^(\w+)L$/i.exec(part)) && !/^\d+$/.test(part)) { out.special.push({ t: 'lastDow', w: num(m[1], f) % 7 }); continue; }
      if (f === 'dow' && (m = /^(\w+)#([1-5])$/.exec(part))) { out.special.push({ t: 'nth', w: num(m[1], f) % 7, n: +m[2] }); continue; }
      m = /^(\*|\w+)(?:-(\w+))?(?:\/(\d+))?$/.exec(part);
      if (!m) throw err('badValue', f, part);
      let a, b, step = m[3] ? +m[3] : 1;
      if (m[3] && step < 1) throw err('badStep', f, part);
      if (m[1] === '*') { a = sp.min; b = f === 'dow' ? 6 : sp.max; }
      else { a = num(m[1], f); b = m[2] ? num(m[2], f) : (m[3] ? (f === 'dow' ? 6 : sp.max) : a); }
      if (b < a) throw err('reversed', f, part);
      out.items.push({ a, b, step, star: m[1] === '*' });
      for (let i = a; i <= b; i += step) out.set.add(f === 'dow' ? i % 7 : i);
    }
    return out;
  }

  /* expression → { fields, seconds:boolean, src } ; throws Error with .code */
  function parse(expr) {
    let s = String(expr || '').trim().replace(/\s+/g, ' ');
    if (!s) throw err('emptyExpr');
    const macro = MACROS[s.toLowerCase()];
    if (s.toLowerCase() === '@reboot') throw err('reboot');
    if (macro) s = macro;
    const p = s.split(' ');
    if (p.length < 5 || p.length > 6) throw err('count');
    const names = p.length === 6 ? ['second', 'minute', 'hour', 'dom', 'month', 'dow'] : ['minute', 'hour', 'dom', 'month', 'dow'];
    const fields = {};
    names.forEach((n, i) => { fields[n] = field(p[i], n); });
    if (!fields.second) fields.second = field('0', 'second');
    return { fields, seconds: p.length === 6, src: s, macro: macro ? expr.trim().toLowerCase() : null };
  }

  const dim = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate(); // m 1-based
  const wday = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  function nearestWeekday(y, m, d) {
    const last = dim(y, m); d = Math.min(d, last);
    const w = wday(y, m, d);
    if (w === 6) return d === 1 ? 3 : d - 1;
    if (w === 0) return d === last ? d - 2 : d + 1;
    return d;
  }
  function domSpecial(sp, y, m, d) {
    const last = dim(y, m);
    switch (sp.t) {
      case 'L': return d === last;
      case 'L-': return d === last - sp.d;
      case 'LW': { let x = last; while (wday(y, m, x) % 6 === 0) x--; return d === x; }
      case 'W': return d === nearestWeekday(y, m, sp.d);
    }
    return false;
  }
  function dowSpecial(sp, y, m, d) {
    if (wday(y, m, d) !== sp.w) return false;
    if (sp.t === 'lastDow') return d + 7 > dim(y, m);
    return Math.ceil(d / 7) === sp.n;
  }
  function dayMatches(c, y, m, d) {
    const F = c.fields;
    if (!F.month.set.has(m)) return false;
    const domOk = F.dom.set.has(d) && d <= dim(y, m) || F.dom.special.some(s => domSpecial(s, y, m, d));
    const dowOk = F.dow.set.has(wday(y, m, d)) || F.dow.special.some(s => dowSpecial(s, y, m, d));
    const domR = !F.dom.any, dowR = !F.dow.any;
    if (domR && dowR) return domOk || dowOk; // classic cron: either one
    return domOk && dowOk;
  }

  /* ---- time zones ---- */
  function wall(ms, tz) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz || undefined, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    const o = {};
    for (const p of f.formatToParts(new Date(ms))) o[p.type] = +p.value;
    return { y: o.year, mo: o.month, d: o.day, h: o.hour % 24, mi: o.minute, s: o.second };
  }
  function toInstant(y, mo, d, h, mi, s, tz) {
    const target = Date.UTC(y, mo - 1, d, h, mi, s);
    let g = target;
    for (let i = 0; i < 3; i++) { const w = wall(g, tz); g += target - Date.UTC(w.y, w.mo - 1, w.d, w.h, w.mi, w.s); }
    const w = wall(g, tz);
    return Date.UTC(w.y, w.mo - 1, w.d, w.h, w.mi, w.s) === target ? g : null; // null: hour skipped by DST
  }
  function validZone(tz) { try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return true; } catch (e) { return false; } }

  /* next n run times (ms) strictly after `from`, in time zone tz ('' = device zone) */
  function nextRuns(c, from, n, tz) {
    if (typeof c === 'string') c = parse(c);
    const F = c.fields, out = [];
    const secs = [...F.second.set].sort((a, b) => a - b), mins = [...F.minute.set].sort((a, b) => a - b), hrs = [...F.hour.set].sort((a, b) => a - b);
    const start = wall(from, tz);
    let day = Date.UTC(start.y, start.mo - 1, start.d);
    for (let i = 0; i < 366 * 8 && out.length < n; i++, day += 864e5) {
      const dt = new Date(day), y = dt.getUTCFullYear(), mo = dt.getUTCMonth() + 1, d = dt.getUTCDate();
      if (!dayMatches(c, y, mo, d)) continue;
      for (const h of hrs) for (const mi of mins) for (const s of secs) {
        if (out.length >= n) return out;
        const t = toInstant(y, mo, d, h, mi, s, tz);
        if (t != null && t > from && (!out.length || t > out[out.length - 1])) out.push(t);
      }
    }
    return out;
  }

  /* ---- description ---- */
  const L = {
    en: {
      at: 'At {t}', every: 'Every {u}', everyN: 'Every {n} {us}', sec: 'second', secs: 'seconds', min: 'minute', mins: 'minutes', hour: 'hour', hours: 'hours',
      atMin: 'at minute {v}', atMins: 'at minutes {v}', atSec: 'at second {v}', atSecs: 'at seconds {v}', range: '{a} through {b}', past: 'past the hour', ofHours: 'between {a} and {b}', atHours: 'during hours {v}', atHour: 'during hour {v}',
      fromTo: 'from {a} through {b}', everyNFrom: 'every {n} {us} from {a} through {b}', on: 'on {v}', dom: 'day {v} of the month', doms: 'days {v} of the month', lastDay: 'the last day of the month', lastWd: 'the last weekday of the month', nearWd: 'the weekday nearest day {d}', lastMinus: '{d} days before the last day of the month', lastDow: 'the last {w} of the month', nth: 'the {n} {w} of the month', or: ' or ', and: ' and ', in: 'in {v}', only: 'only in {v}', every2: 'every {n} months',
      ord: ['', 'first', 'second', 'third', 'fourth', 'fifth'], days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    },
    ro: {
      at: 'La {t}', every: 'În fiecare {u}', everyN: 'La fiecare {n} {us}', sec: 'secundă', secs: 'secunde', min: 'minut', mins: 'minute', hour: 'oră', hours: 'ore',
      atMin: 'la minutul {v}', atMins: 'la minutele {v}', atSec: 'la secunda {v}', atSecs: 'la secundele {v}', range: '{a}–{b}', past: 'din fiecare oră', ofHours: 'între {a} și {b}', atHours: 'în orele {v}', atHour: 'în ora {v}',
      fromTo: 'de la {a} până la {b}', everyNFrom: 'la fiecare {n} {us} de la {a} până la {b}', on: '{v}', dom: 'în ziua {v} a lunii', doms: 'în zilele {v} ale lunii', lastDay: 'în ultima zi a lunii', lastWd: 'în ultima zi lucrătoare a lunii', nearWd: 'în ziua lucrătoare cea mai apropiată de {d}', lastMinus: 'cu {d} zile înainte de ultima zi a lunii', lastDow: 'în ultima {w} din lună', nth: '{n} {w} din lună', or: ' sau ', and: ' și ', in: 'în {v}', only: 'doar în {v}', every2: 'o dată la {n} luni',
      ord: ['', 'în prima', 'în a doua', 'în a treia', 'în a patra', 'în a cincea'], days: ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'], months: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie']
    },
    ru: {
      at: 'В {t}', every: 'Каждую {u}', everyN: 'Каждые {n} {us}', sec: 'секунду', secs: 'сек.', min: 'минуту', mins: 'мин.', hour: 'час', hours: 'ч.',
      atMin: 'на {v}-й минуте', atMins: 'на минутах {v}', atSec: 'на {v}-й секунде', atSecs: 'в секунды {v}', range: '{a}–{b}', past: 'каждого часа', ofHours: 'с {a} до {b}', atHours: 'в часы {v}', atHour: 'в час {v}',
      fromTo: 'с {a} по {b}', everyNFrom: 'каждые {n} {us} с {a} по {b}', on: 'в {v}', dom: '{v}-го числа', doms: '{v} числа', lastDay: 'в последний день месяца', lastWd: 'в последний рабочий день месяца', nearWd: 'в рабочий день, ближайший к {d}-му числу', lastMinus: 'за {d} дн. до последнего дня месяца', lastDow: 'в последний {w} месяца', nth: '{n} {w} месяца', or: ' или ', and: ' и ', in: 'в {v}', only: 'только в {v}', every2: 'раз в {n} мес.',
      ord: ['', 'в первый', 'во второй', 'в третий', 'в четвёртый', 'в пятый'],
      nthF: (n, w) => (w === 0 ? ['', 'в первое', 'во второе', 'в третье', 'в четвёртое', 'в пятое'] : [3, 5, 6].includes(w) ? ['', 'в первую', 'во вторую', 'в третью', 'в четвёртую', 'в пятую'] : ['', 'в первый', 'во второй', 'в третий', 'в четвёртый', 'в пятый'])[n] + ' ' + ['воскресенье', 'понедельник', 'вторник', 'среду', 'четверг', 'пятницу', 'субботу'][w] + ' месяца',
      lastF: w => (w === 0 ? 'в последнее' : [3, 5, 6].includes(w) ? 'в последнюю' : 'в последний') + ' ' + ['воскресенье', 'понедельник', 'вторник', 'среду', 'четверг', 'пятницу', 'субботу'][w] + ' месяца', days: ['воскресенье', 'понедельник', 'вторник', 'среду', 'четверг', 'пятницу', 'субботу'], months: ['январе', 'феврале', 'марте', 'апреле', 'мае', 'июне', 'июле', 'августе', 'сентябре', 'октябре', 'ноябре', 'декабре']
    }
  };
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);
  const p2 = n => String(n).padStart(2, '0');

  function list(xs, d) { return xs.length <= 1 ? xs.join('') : xs.slice(0, -1).join(', ') + d.and + xs[xs.length - 1]; }
  function itemsText(fl, d, name) {
    return list(fl.items.map(it => it.a === it.b ? name(it.a) : it.step > 1 ? fill(d.everyNFrom, { n: it.step, us: '', a: name(it.a), b: name(it.b) }).replace('  ', ' ') : fill(d.range, { a: name(it.a), b: name(it.b) })), d);
  }
  // simple "every N units" when the field is a single star item with a step
  function stepOf(fl) { return fl.items.length === 1 && fl.items[0].star ? fl.items[0].step : 0; }

  function describe(c, lang) {
    if (typeof c === 'string') c = parse(c);
    const d = L[lang] || L.en, F = c.fields, parts = [];
    const secs = [...F.second.set], mins = [...F.minute.set].sort((a, b) => a - b), hrs = [...F.hour.set].sort((a, b) => a - b);
    const fixedTime = !F.minute.any && !F.hour.any && mins.length * hrs.length <= 6 && secs.length === 1 && stepOf(F.minute) === 0 && stepOf(F.hour) === 0;
    if (fixedTime) {
      const times = [];
      for (const h of hrs) for (const m of mins) times.push(p2(h) + ':' + p2(m) + (secs[0] ? ':' + p2(secs[0]) : ''));
      parts.push(fill(d.at, { t: list(times, d) }));
    } else {
      // seconds
      let lead;
      if (c.seconds && F.second.any) lead = fill(d.every, { u: d.sec });
      else if (c.seconds && stepOf(F.second) > 1) lead = fill(d.everyN, { n: stepOf(F.second), us: d.secs });
      else if (c.seconds && !(secs.length === 1 && secs[0] === 0)) lead = fill(secs.length === 1 ? d.atSec : d.atSecs, { v: itemsText(F.second, d, String) });
      // minutes
      let mt;
      if (F.minute.any) mt = fill(d.every, { u: d.min });
      else if (stepOf(F.minute) > 1) mt = fill(d.everyN, { n: stepOf(F.minute), us: d.mins });
      else mt = fill(mins.length === 1 ? d.atMin : d.atMins, { v: itemsText(F.minute, d, String) }) + (F.hour.any ? ' ' + d.past : '');
      if (lead) { parts.push(lead); if (!F.minute.any) parts.push(mt); } else parts.push(mt);
      // hours
      if (!F.hour.any) {
        if (stepOf(F.hour) > 1) parts.push(fill(d.everyN, { n: stepOf(F.hour), us: d.hours }).toLowerCase());
        else if (F.hour.items.length === 1 && F.hour.items[0].a !== F.hour.items[0].b && F.hour.items[0].step === 1) parts.push(fill(d.ofHours, { a: p2(F.hour.items[0].a) + ':00', b: p2(F.hour.items[0].b) + ':59' }));
        else parts.push(fill(hrs.length === 1 ? d.atHour : d.atHours, { v: itemsText(F.hour, d, h => p2(h)) }));
      }
    }
    // days
    const dayBits = [];
    if (!F.dom.any) {
      const bits = [];
      if (F.dom.items.length) bits.push(fill(F.dom.set.size === 1 ? d.dom : d.doms, { v: itemsText(F.dom, d, String) }));
      for (const s of F.dom.special) bits.push(s.t === 'L' ? d.lastDay : s.t === 'LW' ? d.lastWd : s.t === 'W' ? fill(d.nearWd, { d: s.d }) : fill(d.lastMinus, { d: s.d }));
      dayBits.push(list(bits, d));
    }
    if (!F.dow.any) {
      const bits = [];
      if (F.dow.items.length) bits.push(fill(d.on, { v: itemsText(F.dow, d, w => d.days[w % 7]) }));
      for (const s of F.dow.special) bits.push(s.t === 'lastDow' ? (d.lastF ? d.lastF(s.w) : fill(d.lastDow, { w: d.days[s.w] })) : (d.nthF ? d.nthF(s.n, s.w) : fill(d.nth, { n: d.ord[s.n], w: d.days[s.w] })));
      dayBits.push(list(bits, d));
    }
    if (dayBits.length) parts.push(dayBits.join(d.or));
    if (!F.month.any) {
      const st = stepOf(F.month);
      parts.push(st > 1 ? fill(d.every2, { n: st }) : fill(d.only, { v: itemsText(F.month, d, m => d.months[m - 1]) }));
    }
    return parts.map((x, i) => i ? x.charAt(0).toLowerCase() + x.slice(1) : x.charAt(0).toUpperCase() + x.slice(1)).join(', ');
  }

  /* ---- conversions (Pro) ---- */
  function setList(fl, max) { return [...fl.set].sort((a, b) => a - b).filter(x => x <= max).join(','); }
  function oracle(c) {
    if (typeof c === 'string') c = parse(c);
    const F = c.fields, warn = [];
    const bits = [];
    let freq;
    if (c.seconds && F.second.any) freq = 'SECONDLY';
    else if (F.minute.any) freq = 'MINUTELY';
    else if (F.hour.any) freq = 'HOURLY';
    else freq = 'DAILY';
    if (!F.month.any) bits.push('BYMONTH=' + setList(F.month, 12));
    if (!F.dom.any && !F.dow.any) warn.push('either');
    if (!F.dom.any) {
      const v = [...F.dom.set].sort((a, b) => a - b);
      for (const s of F.dom.special) { if (s.t === 'L') v.push(-1); else if (s.t === 'L-') v.push(-1 - s.d); else warn.push('W'); }
      if (v.length) bits.push('BYMONTHDAY=' + v.join(','));
    }
    if (!F.dow.any) {
      const v = [...F.dow.set].sort((a, b) => a - b).map(w => DOW[w]);
      if (F.dow.special.length) warn.push('nth');
      if (v.length) bits.push('BYDAY=' + v.join(','));
    }
    if (!F.hour.any) bits.push('BYHOUR=' + setList(F.hour, 23));
    if (!F.minute.any) bits.push('BYMINUTE=' + setList(F.minute, 59));
    if (!F.second.any) bits.push('BYSECOND=' + setList(F.second, 59));
    return { text: ['FREQ=' + freq].concat(bits).join(';'), warn };
  }
  function quartz(c) {
    if (typeof c === 'string') c = parse(c);
    const F = c.fields, p = c.src.split(' ');
    const f5 = c.seconds ? p.slice(1) : p;
    const sec = c.seconds ? p[0] : '0';
    let dom = f5[2], dow = f5[4];
    const warn = [];
    if (!F.dom.any && !F.dow.any) warn.push('either');
    if (F.dow.any) dow = '?'; else if (F.dom.any) dom = '?';
    // Quartz day-of-week is 1-7 with 1 = Sunday
    dow = dow === '?' ? '?' : dow.replace(/\d+/g, (x, i, s) => (s[i - 1] === '#' ? x : String((+x % 7) + 1)));
    return { text: [sec, f5[0], f5[1], dom, f5[3], dow].join(' '), warn };
  }
  function csv(times, tz) {
    const out = ['n,utc,local'];
    times.forEach((t, i) => {
      const w = wall(t, tz);
      out.push([i + 1, new Date(t).toISOString().replace('.000Z', 'Z'), `${w.y}-${p2(w.mo)}-${p2(w.d)} ${p2(w.h)}:${p2(w.mi)}:${p2(w.s)}`].join(','));
    });
    return out.join('\r\n') + '\r\n';
  }

  const EXAMPLES = ['*/5 * * * *', '0 9 * * 1-5', '30 2 1 * *', '0 0 L * *', '0 8 * * MON#1', '0 */6 * * *', '15 14 1 */3 *', '0 22 * * 5L'];
  const MONTHS_SHORT = MON.map(m => m.charAt(0) + m.slice(1).toLowerCase()), DAYS_SHORT = DOW.map(m => m.charAt(0) + m.slice(1).toLowerCase());
  /* ---- builder: simple schedule → expression ----
     o = { kind:'minutes'|'hourly'|'daily'|'weekly'|'monthly', every, minute, time:'HH:MM', days:[0..6], dom } */
  function build(o) {
    const t = /^(\d{1,2}):(\d{2})$/.exec(o.time || '') || [0, '0', '0'];
    const h = Math.min(23, +t[1]), mi = Math.min(59, +t[2]);
    switch (o.kind) {
      case 'minutes': { const n = Math.max(1, Math.min(59, +o.every || 1)); return n === 1 ? '* * * * *' : '*/' + n + ' * * * *'; }
      case 'hourly': return Math.max(0, Math.min(59, +o.minute || 0)) + ' * * * *';
      case 'daily': return mi + ' ' + h + ' * * *';
      case 'weekly': {
        const d = [...new Set((o.days || []).map(Number).filter(x => x >= 0 && x <= 6))].sort((a, b) => a - b);
        return mi + ' ' + h + ' * * ' + (d.length ? compactList(d) : '*');
      }
      case 'monthly': { const dom = String(o.dom).toUpperCase() === 'L' ? 'L' : Math.max(1, Math.min(31, +o.dom || 1)); return mi + ' ' + h + ' ' + dom + ' * *'; }
    }
    return null;
  }
  /* [1,2,3,5] → "1-3,5" */
  function compactList(xs) {
    const out = [];
    for (let i = 0; i < xs.length; i++) {
      let j = i;
      while (j + 1 < xs.length && xs[j + 1] === xs[j] + 1) j++;
      out.push(j - i >= 2 ? xs[i] + '-' + xs[j] : j > i ? xs[i] + ',' + xs[j] : String(xs[i]));
      i = j;
    }
    return out.join(',');
  }

  /* runs in [from, to] → { n, first, last, minGap, maxGap, capped } (ms; cap limits work for dense schedules) */
  function runStats(c, from, to, tz, cap) {
    if (typeof c === 'string') c = parse(c);
    cap = cap || 10000;
    if (!(to >= from)) return null;
    const all = nextRuns(c, from - 1, cap + 1, tz).filter(t => t <= to);
    const capped = all.length > cap, runs = capped ? all.slice(0, cap) : all;
    let minGap = null, maxGap = null;
    for (let i = 1; i < runs.length; i++) { const g = runs[i] - runs[i - 1]; if (minGap == null || g < minGap) minGap = g; if (maxGap == null || g > maxGap) maxGap = g; }
    return { n: runs.length, first: runs[0] == null ? null : runs[0], last: runs.length ? runs[runs.length - 1] : null, minGap, maxGap, capped };
  }

  const api = { MONTHS_SHORT, DAYS_SHORT, MACROS, parse, nextRuns, describe, oracle, quartz, csv, wall, toInstant, validZone, dayMatches, EXAMPLES, build, compactList, runStats };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.CronKit = api;
})(typeof window !== 'undefined' ? window : globalThis);
