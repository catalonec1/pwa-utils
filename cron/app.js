(function () {
  'use strict';
  const SKU = 'pro';
  const DICT = {
    ro: { appName: 'Explicator cron', exprLabel: 'Expresie cron', examples: 'Exemple', fSecond: 'Secundă', fMinute: 'Minut', fHour: 'Oră', fDom: 'Zi din lună', fMonth: 'Lună', fDow: 'Zi din săptămână', any: 'oricare', runsTitle: 'Următoarele rulări', runsLocal: 'în fusul orar al dispozitivului ({z})', noRuns: 'Nicio rulare în următorii 8 ani.',
      eEmptyExpr: 'Scrie o expresie cron, ex. */5 * * * *', eCount: 'O expresie are 5 câmpuri (minut oră zi lună zi-săptămână) sau 6 cu secundele la început.', eRange: 'Valoarea „{p}” este în afara limitelor pentru {f}.', eBadValue: 'Nu înțeleg „{p}” în câmpul {f}.', eReversed: 'Intervalul „{p}” este inversat în câmpul {f}.', eBadStep: 'Pasul din „{p}” trebuie să fie cel puțin 1.', eEmpty: 'Listă cu element gol în câmpul {f}.', eReboot: '@reboot rulează doar la pornirea sistemului: nu are ore.',
      helpTitle: 'Sintaxă pe scurt', h1: '* oricare · , listă (1,15) · - interval (1-5) · / pas (*/10)', h2: 'Luni JAN–DEC, zile SUN–SAT (0 sau 7 = duminică)', h3: 'L ultima zi a lunii · LW ultima zi lucrătoare · 15W zi lucrătoare apropiată · 5L ultima vineri · MON#1 prima luni', h4: 'Dacă sunt date și ziua din lună, și ziua din săptămână, cron rulează când se potrivește oricare dintre ele.', h5: 'Macro: @yearly, @monthly, @weekly, @daily, @hourly',
      proRunsTitle: 'Mai multe rulări, alt fus orar, CSV', zone: 'Fus orar', count: 'Câte', csv: 'Salvează CSV', badZone: 'Fus orar necunoscut.',
      convTitle: 'Conversie pentru Oracle și Quartz', oracleLabel: 'Oracle DBMS_SCHEDULER repeat_interval', quartzLabel: 'Quartz (Java, Spring)', wEither: 'Atenție: cron rulează când se potrivește ziua din lună SAU ziua din săptămână; aici trebuie să se potrivească amândouă.', wNth: 'Atenție: „#” și „L” la ziua din săptămână nu au echivalent direct cu FREQ zilnic; folosește FREQ=MONTHLY;BYDAY=1MON.', wW: 'Atenție: „W” nu are echivalent în Oracle.',
      proPitch: 'Până la 100 de rulări viitoare în orice fus orar cu export CSV și conversie în repeat_interval pentru Oracle DBMS_SCHEDULER și în expresii Quartz.' },
    en: { appName: 'Cron Explainer', exprLabel: 'Cron expression', examples: 'Examples', fSecond: 'Second', fMinute: 'Minute', fHour: 'Hour', fDom: 'Day of month', fMonth: 'Month', fDow: 'Day of week', any: 'any', runsTitle: 'Next runs', runsLocal: "in this device's time zone ({z})", noRuns: 'No run in the next 8 years.',
      eEmptyExpr: 'Type a cron expression, e.g. */5 * * * *', eCount: 'An expression has 5 fields (minute hour day month weekday), or 6 with seconds first.', eRange: '“{p}” is out of range for {f}.', eBadValue: "Can't read “{p}” in the {f} field.", eReversed: 'The range “{p}” is reversed in the {f} field.', eBadStep: 'The step in “{p}” must be at least 1.', eEmpty: 'Empty list item in the {f} field.', eReboot: '@reboot runs only when the system starts: it has no times.',
      helpTitle: 'Syntax in short', h1: '* any · , list (1,15) · - range (1-5) · / step (*/10)', h2: 'Months JAN–DEC, days SUN–SAT (0 or 7 = Sunday)', h3: 'L last day of month · LW last weekday · 15W nearest weekday · 5L last Friday · MON#1 first Monday', h4: 'If both day of month and day of week are set, cron runs when either one matches.', h5: 'Macros: @yearly, @monthly, @weekly, @daily, @hourly',
      proRunsTitle: 'More runs, another time zone, CSV', zone: 'Time zone', count: 'How many', csv: 'Save CSV', badZone: 'Unknown time zone.',
      convTitle: 'Convert for Oracle and Quartz', oracleLabel: 'Oracle DBMS_SCHEDULER repeat_interval', quartzLabel: 'Quartz (Java, Spring)', wEither: 'Note: cron runs when day of month OR day of week matches; here both must match.', wNth: 'Note: “#” and “L” on day of week have no direct match with a daily FREQ; use FREQ=MONTHLY;BYDAY=1MON.', wW: 'Note: “W” has no Oracle equivalent.',
      proPitch: 'Up to 100 future runs in any time zone with CSV export, and conversion to Oracle DBMS_SCHEDULER repeat_interval and Quartz expressions.' },
    ru: { appName: 'Расшифровка cron', exprLabel: 'Выражение cron', examples: 'Примеры', fSecond: 'Секунда', fMinute: 'Минута', fHour: 'Час', fDom: 'День месяца', fMonth: 'Месяц', fDow: 'День недели', any: 'любой', runsTitle: 'Следующие запуски', runsLocal: 'в часовом поясе устройства ({z})', noRuns: 'Нет запусков в ближайшие 8 лет.',
      eEmptyExpr: 'Введите выражение cron, напр. */5 * * * *', eCount: 'В выражении 5 полей (минута час день месяц день-недели) или 6 с секундами в начале.', eRange: '«{p}» вне допустимого диапазона для поля «{f}».', eBadValue: 'Не удалось понять «{p}» в поле «{f}».', eReversed: 'Диапазон «{p}» перевёрнут в поле «{f}».', eBadStep: 'Шаг в «{p}» должен быть не меньше 1.', eEmpty: 'Пустой элемент списка в поле «{f}».', eReboot: '@reboot выполняется только при запуске системы: у него нет времени.',
      helpTitle: 'Кратко о синтаксисе', h1: '* любой · , список (1,15) · - диапазон (1-5) · / шаг (*/10)', h2: 'Месяцы JAN–DEC, дни SUN–SAT (0 или 7 = воскресенье)', h3: 'L последний день месяца · LW последний рабочий день · 15W ближайший рабочий день · 5L последняя пятница · MON#1 первый понедельник', h4: 'Если заданы и день месяца, и день недели, cron срабатывает, когда совпадает любой из них.', h5: 'Макросы: @yearly, @monthly, @weekly, @daily, @hourly',
      proRunsTitle: 'Больше запусков, другой пояс, CSV', zone: 'Часовой пояс', count: 'Сколько', csv: 'Сохранить CSV', badZone: 'Неизвестный часовой пояс.',
      convTitle: 'Преобразование для Oracle и Quartz', oracleLabel: 'Oracle DBMS_SCHEDULER repeat_interval', quartzLabel: 'Quartz (Java, Spring)', wEither: 'Внимание: cron срабатывает, если совпал день месяца ИЛИ день недели; здесь должны совпасть оба.', wNth: 'Внимание: «#» и «L» в дне недели не имеют прямого аналога при ежедневной FREQ; используйте FREQ=MONTHLY;BYDAY=1MON.', wW: 'Внимание: у «W» нет аналога в Oracle.',
      proPitch: 'До 100 будущих запусков в любом часовом поясе с экспортом CSV и преобразование в repeat_interval для Oracle DBMS_SCHEDULER и в выражения Quartz.' }
  };
  const C = CronKit;
  const $ = id => document.getElementById(id);
  const LOCAL_TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const FNAME = { second: 'fSecond', minute: 'fMinute', hour: 'fHour', dom: 'fDom', month: 'fMonth', dow: 'fDow' };
  const ZONES = ['UTC', 'Europe/London', 'Europe/Berlin', 'Europe/Bucharest', 'Europe/Chisinau', 'Europe/Moscow', 'Asia/Dubai', 'Asia/Kolkata', 'Asia/Singapore', 'Asia/Tokyo', 'Australia/Sydney', 'America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'America/Sao_Paulo'];
  let isPro = false, cur = null, proRuns = [];

  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function copyBtn(get) {
    const b = el('button', null, Core.t('copy'));
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(get()); b.textContent = Core.t('copied'); setTimeout(() => { b.textContent = Core.t('copy'); }, 1200); } catch (e) { /* fără clipboard */ }
    });
    return b;
  }
  function fmtRun(t, tz) {
    return new Intl.DateTimeFormat(Core.lang, { timeZone: tz || undefined, weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: cur && cur.seconds ? '2-digit' : undefined }).format(new Date(t));
  }
  function download(name, text) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function update() {
    const v = $('expr').value;
    Core.store('cronExpr', v);
    const desc = $('desc'), errEl = $('err'), ft = $('fields'), runs = $('runs');
    ft.textContent = ''; runs.textContent = ''; errEl.textContent = '';
    try { cur = C.parse(v); }
    catch (e) {
      cur = null; desc.textContent = '';
      const key = 'e' + (e.code || 'BadValue').charAt(0).toUpperCase() + (e.code || 'badValue').slice(1);
      errEl.textContent = Core.t(key, { p: e.part || '', f: e.field ? Core.t(FNAME[e.field]).toLowerCase() : '' });
      renderPro(); return;
    }
    desc.textContent = C.describe(cur, Core.lang);
    const p = cur.src.split(' '), names = cur.seconds ? ['second', 'minute', 'hour', 'dom', 'month', 'dow'] : ['minute', 'hour', 'dom', 'month', 'dow'];
    names.forEach((n, i) => {
      const tr = el('tr'), f = cur.fields[n];
      const vals = f.any ? Core.t('any') : [...f.set].sort((a, b) => a - b).map(x => n === 'month' ? C.MONTHS_SHORT[x - 1] : n === 'dow' ? C.DAYS_SHORT[x] : x).join(', ') + (f.special.length ? (f.set.size ? ', ' : '') + f.special.map(s => s.t === 'nth' ? C.DAYS_SHORT[s.w] + '#' + s.n : s.t === 'lastDow' ? C.DAYS_SHORT[s.w] + 'L' : s.t === 'W' ? s.d + 'W' : s.t === 'L-' ? 'L-' + s.d : s.t).join(', ') : '');
      tr.append(el('td', 'k', Core.t(FNAME[n])), el('td', null, p[i]), el('td', null, vals));
      ft.append(tr);
    });
    const list = C.nextRuns(cur, Date.now(), 5, '');
    if (!list.length) runs.append(el('li', 'muted', Core.t('noRuns')));
    for (const t of list) runs.append(el('li', null, fmtRun(t)));
    $('runsZone').textContent = Core.t('runsLocal', { z: LOCAL_TZ });
    renderPro();
  }

  function renderPro() {
    const box = $('proRuns'), oo = $('oracleOut'), qo = $('quartzOut'), ow = $('oracleWarn'), qw = $('quartzWarn');
    box.textContent = ''; oo.textContent = ''; qo.textContent = ''; ow.textContent = ''; qw.textContent = ''; proRuns = [];
    if (!isPro || !cur) return;
    const tz = $('tz').value;
    if (!C.validZone(tz)) { box.append(el('li', 'bad', Core.t('badZone'))); return; }
    proRuns = C.nextRuns(cur, Date.now(), +$('count').value, tz);
    proRuns.forEach((t, i) => box.append(el('li', null, (i + 1) + '. ' + fmtRun(t, tz))));
    const o = C.oracle(cur), q = C.quartz(cur);
    oo.textContent = o.text; qo.textContent = q.text;
    ow.textContent = o.warn.map(w => Core.t(w === 'either' ? 'wEither' : w === 'nth' ? 'wNth' : 'wW')).join(' ');
    qw.textContent = q.warn.map(() => Core.t('wEither')).join(' ');
  }

  function setPro(owned) {
    isPro = owned;
    for (const id of ['tz', 'count', 'runsCsv', 'oracleCopy', 'quartzCopy']) $(id).disabled = !owned;
    renderPro();
  }

  function init() {
    Core.init(DICT, update);
    const tz = $('tz');
    for (const z of [LOCAL_TZ].concat(ZONES.filter(z => z !== LOCAL_TZ))) { const o = el('option', null, z); o.value = z; tz.append(o); }
    tz.value = Core.store('cronTz') || LOCAL_TZ;
    if (!tz.value) tz.value = LOCAL_TZ;
    $('count').value = Core.store('cronCount') || '25';
    const ex = $('examples');
    for (const e of C.EXAMPLES) {
      const b = el('button', 'chip', e);
      b.addEventListener('click', () => { $('expr').value = e; update(); });
      ex.append(b);
    }
    $('expr').value = Core.store('cronExpr') || '0 9 * * 1-5';
    $('expr').addEventListener('input', update);
    tz.addEventListener('change', () => { Core.store('cronTz', tz.value); renderPro(); });
    $('count').addEventListener('change', () => { Core.store('cronCount', $('count').value); renderPro(); });
    $('runsCsv').addEventListener('click', () => { if (isPro && proRuns.length) download('cron-runs.csv', C.csv(proRuns, $('tz').value)); });
    $('oracleCopy').addEventListener('click', () => navigator.clipboard && navigator.clipboard.writeText($('oracleOut').textContent).catch(() => {}));
    $('quartzCopy').addEventListener('click', () => navigator.clipboard && navigator.clipboard.writeText($('quartzOut').textContent).catch(() => {}));
    update();
    Core.wirePro(SKU, setPro);
  }
  init();
})();
