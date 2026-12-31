(function () {
  'use strict';
  const SKU = 'pro';
  const DICT = {
    ro: { appName: 'Convertor timestamp', nowTitle: 'Acum', useNow: 'Folosește acum', inLabel: 'Timestamp Unix sau dată', inPh: 'ex. 1700000000, 1700000000123 sau 2026-12-28T10:30:00Z', unit: 'Unitate', auto: 'automat', sec: 'secunde', msec: 'milisecunde', usec: 'microsecunde', nsec: 'nanosecunde', detected: 'Detectat: {u}', bad: 'Nu recunosc valoarea. Scrie un număr (secunde, ms, µs, ns) sau o dată ISO 8601 / RFC 2822.',
      rUnixS: 'Unix (s)', rUnixMs: 'Unix (ms)', rUnixUs: 'Unix (µs)', rUnixNs: 'Unix (ns)', rIso: 'ISO 8601 UTC', rLocal: 'Ora locală', rRfc: 'RFC 2822', rRel: 'Relativ', rWeek: 'Săptămâna ISO', rDoy: 'Ziua din an', weekVal: 'săptămâna {w} din {y}', doyVal: '{d} din {n}',
      toTitle: 'Dată → timestamp', date: 'Data', time: 'Ora', zone: 'Fus orar', localZone: 'local ({z})',
      zonesTitle: 'Aceeași clipă în alte fusuri orare', zonesHint: 'Câte un fus orar IANA pe linie, ex. Europe/Chisinau, America/New_York.', badZone: 'fus necunoscut',
      fmtTitle: 'Format personalizat și SQL', pattern: 'Model', patHint: 'YYYY MM DD HH mm ss SSS, hh A, ddd, Z, X (s), x (ms); [text] rămâne așa.', sqlTitle: 'Expresii SQL (UTC)',
      batchTitle: 'Conversie pe loturi', batchHint: 'Lipește linii de log sau o coloană de timestamp-uri: primul timestamp din fiecare linie este convertit.', batchPh: 'O valoare sau o linie de log pe rând', csv: 'Salvează CSV', batchCount: '{n} linii, {k} găsite', notFound: 'negăsit',
      durTitle: 'Durata dintre două momente', durHint: 'Timestamp sau dată în ambele câmpuri; unitatea se detectează automat.', dFrom: 'De la', dTo: 'Până la', rDur: 'Durată', rIsoDur: 'Durată ISO 8601', rTotS: 'Total secunde', rTotMin: 'Total minute', rTotH: 'Total ore', rTotD: 'Total zile', addTitle: 'Adună sau scade o durată', addHint: 'Se aplică momentului de sus. Unități: w d h m s ms (ex. 1d 2h -30m) sau ISO 8601 (P1DT2H30M).', durLabel: 'Durată', badDur: 'Durată nerecunoscută.', needIn: 'Introdu mai întâi un timestamp sus.', rResult: 'Rezultat (ISO UTC)',
      proPitch: 'Aceeași clipă în orice fus orar, format personalizat, expresii SQL pentru Oracle, PostgreSQL, MySQL, SQL Server și SQLite, conversie pe loturi din linii de log cu export CSV. Plus adunare și scădere de durate.' },
    en: { appName: 'Timestamp Converter', nowTitle: 'Now', useNow: 'Use now', inLabel: 'Unix timestamp or date', inPh: 'e.g. 1700000000, 1700000000123 or 2026-12-28T10:30:00Z', unit: 'Unit', auto: 'auto', sec: 'seconds', msec: 'milliseconds', usec: 'microseconds', nsec: 'nanoseconds', detected: 'Detected: {u}', bad: 'Not recognised. Type a number (seconds, ms, µs, ns) or an ISO 8601 / RFC 2822 date.',
      rUnixS: 'Unix (s)', rUnixMs: 'Unix (ms)', rUnixUs: 'Unix (µs)', rUnixNs: 'Unix (ns)', rIso: 'ISO 8601 UTC', rLocal: 'Local time', rRfc: 'RFC 2822', rRel: 'Relative', rWeek: 'ISO week', rDoy: 'Day of year', weekVal: 'week {w} of {y}', doyVal: '{d} of {n}',
      toTitle: 'Date → timestamp', date: 'Date', time: 'Time', zone: 'Time zone', localZone: 'local ({z})',
      zonesTitle: 'The same moment in other time zones', zonesHint: 'One IANA time zone per line, e.g. Europe/London, America/New_York.', badZone: 'unknown zone',
      fmtTitle: 'Custom format and SQL', pattern: 'Pattern', patHint: 'YYYY MM DD HH mm ss SSS, hh A, ddd, Z, X (s), x (ms); [text] is kept as is.', sqlTitle: 'SQL expressions (UTC)',
      batchTitle: 'Batch conversion', batchHint: 'Paste log lines or a column of timestamps: the first timestamp in each line is converted.', batchPh: 'One value or log line per row', csv: 'Save CSV', batchCount: '{n} lines, {k} found', notFound: 'not found',
      durTitle: 'Duration between two moments', durHint: 'A timestamp or date in both fields; the unit is detected automatically.', dFrom: 'From', dTo: 'To', rDur: 'Duration', rIsoDur: 'ISO 8601 duration', rTotS: 'Total seconds', rTotMin: 'Total minutes', rTotH: 'Total hours', rTotD: 'Total days', addTitle: 'Add or subtract a duration', addHint: 'Applied to the moment above. Units: w d h m s ms (e.g. 1d 2h -30m) or ISO 8601 (P1DT2H30M).', durLabel: 'Duration', badDur: 'Duration not recognized.', needIn: 'Enter a timestamp above first.', rResult: 'Result (ISO UTC)',
      proPitch: 'The same moment in any time zone, custom formats, SQL expressions for Oracle, PostgreSQL, MySQL, SQL Server and SQLite, and batch conversion of log lines with CSV export. Plus adding and subtracting durations.' },
    ru: { appName: 'Конвертер timestamp', nowTitle: 'Сейчас', useNow: 'Взять текущее', inLabel: 'Unix timestamp или дата', inPh: 'напр. 1700000000, 1700000000123 или 2026-12-28T10:30:00Z', unit: 'Единица', auto: 'авто', sec: 'секунды', msec: 'миллисекунды', usec: 'микросекунды', nsec: 'наносекунды', detected: 'Определено: {u}', bad: 'Не распознано. Введите число (секунды, мс, мкс, нс) или дату ISO 8601 / RFC 2822.',
      rUnixS: 'Unix (с)', rUnixMs: 'Unix (мс)', rUnixUs: 'Unix (мкс)', rUnixNs: 'Unix (нс)', rIso: 'ISO 8601 UTC', rLocal: 'Местное время', rRfc: 'RFC 2822', rRel: 'Относительно', rWeek: 'Неделя ISO', rDoy: 'День года', weekVal: 'неделя {w} из {y}', doyVal: '{d} из {n}',
      toTitle: 'Дата → timestamp', date: 'Дата', time: 'Время', zone: 'Часовой пояс', localZone: 'местный ({z})',
      zonesTitle: 'Тот же момент в других часовых поясах', zonesHint: 'Один часовой пояс IANA на строку, напр. Europe/Moscow, America/New_York.', badZone: 'неизвестный пояс',
      fmtTitle: 'Свой формат и SQL', pattern: 'Шаблон', patHint: 'YYYY MM DD HH mm ss SSS, hh A, ddd, Z, X (с), x (мс); [текст] остаётся как есть.', sqlTitle: 'Выражения SQL (UTC)',
      batchTitle: 'Пакетное преобразование', batchHint: 'Вставьте строки лога или столбец timestamp: преобразуется первый timestamp в каждой строке.', batchPh: 'Одно значение или строка лога на строку', csv: 'Сохранить CSV', batchCount: 'Строк: {n}, найдено: {k}', notFound: 'не найдено',
      durTitle: 'Длительность между двумя моментами', durHint: 'Timestamp или дата в обоих полях; единица определяется автоматически.', dFrom: 'От', dTo: 'До', rDur: 'Длительность', rIsoDur: 'Длительность ISO 8601', rTotS: 'Всего секунд', rTotMin: 'Всего минут', rTotH: 'Всего часов', rTotD: 'Всего дней', addTitle: 'Прибавить или вычесть длительность', addHint: 'Применяется к моменту выше. Единицы: w d h m s ms (напр. 1d 2h -30m) или ISO 8601 (P1DT2H30M).', durLabel: 'Длительность', badDur: 'Длительность не распознана.', needIn: 'Сначала введите timestamp выше.', rResult: 'Результат (ISO UTC)',
      proPitch: 'Тот же момент в любом часовом поясе, свой формат, выражения SQL для Oracle, PostgreSQL, MySQL, SQL Server и SQLite, пакетное преобразование строк лога с экспортом CSV. А также прибавление и вычитание длительностей.' }
  };
  const T = TimeKit;
  const $ = id => document.getElementById(id);
  const DEF_ZONES = 'UTC\nEurope/London\nEurope/Bucharest\nEurope/Chisinau\nEurope/Moscow\nAsia/Dubai\nAsia/Kolkata\nAsia/Tokyo\nAustralia/Sydney\nAmerica/New_York\nAmerica/Los_Angeles';
  const DEF_PAT = 'YYYY-MM-DD HH:mm:ss Z';
  const LOCAL_TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const UNAME = { s: 'sec', ms: 'msec', us: 'usec', ns: 'nsec' };
  let isPro = false, cur = null;

  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function copyBtn(get) {
    const b = el('button', null, Core.t('copy'));
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(get()); b.textContent = Core.t('copied'); setTimeout(() => { b.textContent = Core.t('copy'); }, 1200); } catch (e) { /* fără clipboard */ }
    });
    return b;
  }
  function row(label, value, copy) {
    const li = el('li');
    li.append(el('span', 'k', label), el('code', null, value));
    li.append(copy === false ? el('span') : copyBtn(() => value));
    return li;
  }
  function localStr(ms, tz) {
    return new Intl.DateTimeFormat(Core.lang, { timeZone: tz || undefined, dateStyle: 'full', timeStyle: 'long' }).format(new Date(ms));
  }
  function relStr(ms) {
    const [v, u] = T.relative(ms, Date.now());
    return new Intl.RelativeTimeFormat(Core.lang, { numeric: 'auto' }).format(v, u);
  }
  function download(name, text) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function tick() {
    const n = Date.now();
    $('nowS').textContent = Math.floor(n / 1000);
    $('nowMs').textContent = n;
    $('nowIso').textContent = new Date(n).toISOString().replace(/\.\d+Z$/, 'Z');
  }

  function convert() {
    const v = $('in').value;
    Core.store('timeIn', v); Core.store('timeUnit', $('unit').value);
    cur = T.parse(v, $('unit').value);
    const ul = $('out'), msg = $('msg');
    ul.textContent = '';
    msg.className = 'muted';
    if (!v.trim()) { msg.textContent = ''; renderPro(); return; }
    if (!cur) { msg.textContent = Core.t('bad'); msg.className = 'st bad'; renderPro(); return; }
    msg.textContent = cur.kind === 'number' ? Core.t('detected', { u: Core.t(UNAME[cur.unit]) }) : '';
    const p = T.parts(cur.ms, LOCAL_TZ), w = T.isoWeek(p.y, p.mo, p.d), leap = (p.y % 4 === 0 && p.y % 100 !== 0) || p.y % 400 === 0;
    ul.append(row(Core.t('rUnixS'), T.toUnit(cur, 's')), row(Core.t('rUnixMs'), T.toUnit(cur, 'ms')), row(Core.t('rUnixUs'), T.toUnit(cur, 'us')), row(Core.t('rUnixNs'), T.toUnit(cur, 'ns')),
      row(Core.t('rIso'), T.isoUTC(cur, cur.sub ? 9 : 3)), row(Core.t('rLocal'), localStr(cur.ms)), row(Core.t('rRfc'), T.rfc2822(cur.ms)), row(Core.t('rRel'), relStr(cur.ms), false),
      row(Core.t('rWeek'), Core.t('weekVal', { w: w.week, y: w.year }), false), row(Core.t('rDoy'), Core.t('doyVal', { d: T.dayOfYear(p.y, p.mo, p.d), n: leap ? 366 : 365 }), false));
    renderPro();
  }

  function fromDate() {
    const d = $('dDate').value, t = $('dTime').value || '00:00:00', tz = $('dZone').value;
    const out = $('dOut'); out.textContent = '';
    if (!d) return;
    const [y, mo, da] = d.split('-').map(Number), [h, mi, s = 0] = t.split(':').map(Number);
    const ms = tz === 'local' ? new Date(y, mo - 1, da, h, mi, s).getTime() : T.fromWall(y, mo, da, h, mi, s, tz);
    const m = { ms, sub: 0 };
    out.append(row(Core.t('rUnixS'), T.toUnit(m, 's')), row(Core.t('rUnixMs'), T.toUnit(m, 'ms')), row(Core.t('rIso'), T.isoUTC(m)));
  }

  function num(x) { return String(Math.round(x * 1000) / 1000); }
  function renderDiff() {
    Core.store('timeFrom', $('dfA').value); Core.store('timeTo', $('dfB').value);
    const out = $('dfOut'), msg = $('dfMsg'); out.textContent = ''; msg.textContent = '';
    const va = $('dfA').value, vb = $('dfB').value;
    if (!va.trim() || !vb.trim()) return;
    const a = T.parse(va, 'auto'), b = T.parse(vb, 'auto');
    if (!a || !b) { msg.textContent = Core.t('bad'); msg.className = 'st bad'; return; }
    msg.className = 'muted';
    const r = T.diff(a, b);
    out.append(row(Core.t('rDur'), r.text), row(Core.t('rIsoDur'), r.iso), row(Core.t('rTotS'), num(r.totals.s)), row(Core.t('rTotMin'), num(r.totals.min)), row(Core.t('rTotH'), num(r.totals.h)), row(Core.t('rTotD'), num(r.totals.d)));
  }

  /* ---- Pro ---- */
  function renderAdd() {
    const out = $('adOut'), msg = $('adMsg'); out.textContent = ''; msg.textContent = ''; msg.className = 'muted';
    if (!isPro) return;
    const v = $('adDur').value; Core.store('timeAdd', v);
    if (!v.trim()) return;
    if (!cur) { msg.textContent = Core.t('needIn'); return; }
    const d = T.parseDuration(v), r = d == null ? null : T.addDuration(cur, d);
    if (!r) { msg.textContent = Core.t('badDur'); msg.className = 'st bad'; return; }
    out.append(row(Core.t('rResult'), T.isoUTC(r, r.sub ? 9 : 3)), row(Core.t('rUnixS'), T.toUnit(r, 's')), row(Core.t('rUnixMs'), T.toUnit(r, 'ms')), row(Core.t('rLocal'), localStr(r.ms)));
  }
  function renderPro() {
    const zt = $('zoneOut'), po = $('patOut'), so = $('sqlOut');
    zt.textContent = ''; so.textContent = ''; po.textContent = '';
    renderAdd();
    if (!isPro || !cur) return;
    for (const z of $('zones').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean)) {
      const tr = el('tr');
      if (!T.validZone(z)) { tr.append(el('td', null, z), el('td', 'bad', Core.t('badZone')), el('td')); }
      else tr.append(el('td', null, z), el('td', null, T.format(cur, 'YYYY-MM-DD HH:mm:ss ddd', z)), el('td', null, 'UTC' + T.offsetStr(T.offset(cur.ms, z))));
      zt.append(tr);
    }
    const pat = $('pattern').value || DEF_PAT;
    const val = T.format(cur, pat, $('patZone').value === 'utc' ? 'UTC' : LOCAL_TZ);
    po.append(row(Core.t('pattern'), val));
    for (const [k, v] of T.sql(cur)) so.append(row(k, v));
  }
  let rows = [];
  function runBatch() {
    Core.store('timeBatch', $('batch').value);
    const tb = $('batchOut'); tb.textContent = '';
    rows = isPro ? T.batch($('batch').value, $('unit').value) : [];
    $('batchCount').textContent = rows.length ? Core.t('batchCount', { n: rows.length, k: rows.filter(r => r.mo).length }) : '';
    for (const r of rows.slice(0, 300)) {
      const tr = el('tr');
      tr.append(el('td', null, r.found || '—'), el('td', r.mo ? null : 'muted', r.mo ? T.isoUTC(r.mo) : Core.t('notFound')), el('td', null, r.mo ? T.format(r.mo, $('pattern').value || DEF_PAT, LOCAL_TZ) : ''));
      tb.append(tr);
    }
  }

  function setPro(owned) {
    isPro = owned;
    for (const id of ['zones', 'pattern', 'patZone', 'batch', 'batchCsv', 'adDur']) $(id).disabled = !owned;
    renderPro(); runBatch();
  }

  function fillZones() {
    const sel = $('dZone'), keep = sel.value || 'local';
    sel.textContent = '';
    const o = el('option', null, Core.t('localZone', { z: LOCAL_TZ })); o.value = 'local'; sel.append(o);
    for (const z of ['UTC', 'Europe/London', 'Europe/Bucharest', 'Europe/Chisinau', 'Europe/Moscow', 'America/New_York', 'America/Los_Angeles', 'Asia/Tokyo']) { const x = el('option', null, z); x.value = z; sel.append(x); }
    sel.value = keep;
  }

  function init() {
    Core.init(DICT, () => { fillZones(); convert(); renderDiff(); fromDate(); runBatch(); });
    fillZones();
    $('in').value = Core.store('timeIn') || '';
    $('unit').value = Core.store('timeUnit') || 'auto';
    $('zones').value = Core.store('timeZones') || DEF_ZONES;
    $('pattern').value = Core.store('timePat') || DEF_PAT;
    $('batch').value = Core.store('timeBatch') || '';
    $('dfA').value = Core.store('timeFrom') || '';
    $('dfB').value = Core.store('timeTo') || '';
    $('adDur').value = Core.store('timeAdd') || '';
    for (const id of ['dfA', 'dfB']) $(id).addEventListener('input', renderDiff);
    $('adDur').addEventListener('input', renderAdd);
    $('in').addEventListener('input', convert);
    $('unit').addEventListener('change', () => { convert(); runBatch(); });
    $('useNow').addEventListener('click', () => { $('in').value = String(Math.floor(Date.now() / 1000)); $('unit').value = 'auto'; convert(); });
    for (const id of ['dDate', 'dTime', 'dZone']) $(id).addEventListener('input', fromDate);
    $('zones').addEventListener('input', () => { Core.store('timeZones', $('zones').value); renderPro(); });
    $('pattern').addEventListener('input', () => { Core.store('timePat', $('pattern').value); renderPro(); runBatch(); });
    $('patZone').addEventListener('change', renderPro);
    $('batch').addEventListener('input', runBatch);
    $('batchCsv').addEventListener('click', () => { if (isPro && rows.length) download('timestamps.csv', T.batchCsv(rows, LOCAL_TZ, $('pattern').value || DEF_PAT)); });
    tick(); setInterval(tick, 1000);
    convert(); renderDiff();
    Core.wirePro(SKU, setPro);
  }
  init();
})();
