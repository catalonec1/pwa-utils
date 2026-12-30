(function () {
  'use strict';
  const SKU = 'pro';
  const FREE_ROWS = 100, PRO_ROWS = 10000;
  const TYPE_NAMES = {
    en: { id: 'Sequence (ID)', firstName: 'First name', lastName: 'Last name', fullName: 'Full name', email: 'E-mail', phone: 'Phone (fictional 555)', company: 'Company', job: 'Job title', street: 'Street address', city: 'City', zip: 'Postal code', country: 'Country', date: 'Date', datetime: 'Date and time', int: 'Whole number', decimal: 'Decimal number', bool: 'True/false', uuid: 'UUID', pick: 'One of a list', pattern: 'Pattern', words: 'Words', sentence: 'Sentence', paragraph: 'Paragraph', ipv4: 'IPv4 address (documentation range)', url: 'URL (example.com)', color: 'Color (#hex)' },
    ro: { id: 'Secvență (ID)', firstName: 'Prenume', lastName: 'Nume', fullName: 'Nume complet', email: 'E-mail', phone: 'Telefon (fictiv 555)', company: 'Companie', job: 'Funcție', street: 'Adresă', city: 'Oraș', zip: 'Cod poștal', country: 'Țară', date: 'Dată', datetime: 'Dată și oră', int: 'Număr întreg', decimal: 'Număr zecimal', bool: 'Adevărat/fals', uuid: 'UUID', pick: 'Unul din listă', pattern: 'Model', words: 'Cuvinte', sentence: 'Propoziție', paragraph: 'Paragraf', ipv4: 'Adresă IPv4 (interval de documentare)', url: 'URL (example.com)', color: 'Culoare (#hex)' },
    ru: { id: 'Последовательность (ID)', firstName: 'Имя', lastName: 'Фамилия', fullName: 'Полное имя', email: 'E-mail', phone: 'Телефон (вымышл. 555)', company: 'Компания', job: 'Должность', street: 'Адрес', city: 'Город', zip: 'Индекс', country: 'Страна', date: 'Дата', datetime: 'Дата и время', int: 'Целое число', decimal: 'Дробное число', bool: 'Да/нет', uuid: 'UUID', pick: 'Из списка', pattern: 'Шаблон', words: 'Слова', sentence: 'Предложение', paragraph: 'Абзац', ipv4: 'Адрес IPv4 (диапазон для документации)', url: 'URL (example.com)', color: 'Цвет (#hex)' }
  };
  const HINT = { int: '1..1000', decimal: '0..1000, 2', date: '2020-01-01..2026-12-31', datetime: '2026-01-01..2026-12-31', pick: 'new, paid, shipped', pattern: 'AA-#### (# digit, A/a letter, ? any)', id: '1', bool: '50 %', words: '3' };
  const DICT = {
    ro: { appName: 'Generator date de test', fieldsTitle: 'Câmpuri', presets: 'Șabloane', pPeople: 'Persoane', pOrders: 'Comenzi', pCompanies: 'Firme', colName: 'Nume coloană', colType: 'Tip', colParam: 'Parametri', colNull: 'NULL %', addField: '+ Câmp', remove: 'Elimină', outTitle: 'Rezultat', rows: 'Rânduri', locale: 'Limba datelor', seed: 'Seed', reseed: '🎲 Alt seed', format: 'Format', sep: 'Separator', dialect: 'Dialect SQL', table: 'Tabel', create: 'Cu CREATE TABLE', copy: 'Copiază', download: 'Descarcă', rowsFree: 'Gratuit până la {n} rânduri; Pro până la {m}.', previewOf: 'Primele {n} din {t} rânduri', sameSeed: 'Același seed dă aceleași date.', dataNote: 'E-mailurile folosesc domeniile rezervate example.com/.org/.net, iar telefoanele seria fictivă 555-01xx.',
      loremTitle: 'Lorem ipsum', paragraphs: 'Paragrafe', classic: 'Începe cu „Lorem ipsum dolor sit amet”', newText: 'Alt text', schemasTitle: 'Scheme salvate', schemaName: 'Numele schemei', save: 'Salvează', load: 'Deschide', del: 'Șterge', noSchemas: 'Nicio schemă salvată.',
      proPitch: 'Până la 10 000 de rânduri, XML și JSON Lines, INSERT-uri SQL pentru Oracle, PostgreSQL, MySQL și SQL Server cu CREATE TABLE, valori NULL la alegere, fișiere descărcate și scheme salvate.' },
    en: { appName: 'Test Data Generator', fieldsTitle: 'Fields', presets: 'Presets', pPeople: 'People', pOrders: 'Orders', pCompanies: 'Companies', colName: 'Column name', colType: 'Type', colParam: 'Options', colNull: 'NULL %', addField: '+ Field', remove: 'Remove', outTitle: 'Result', rows: 'Rows', locale: 'Data language', seed: 'Seed', reseed: '🎲 New seed', format: 'Format', sep: 'Separator', dialect: 'SQL dialect', table: 'Table', create: 'With CREATE TABLE', copy: 'Copy', download: 'Download', rowsFree: 'Free up to {n} rows; Pro up to {m}.', previewOf: 'First {n} of {t} rows', sameSeed: 'The same seed gives the same data.', dataNote: 'E-mails use the reserved example.com/.org/.net domains and phones the fictional 555-01xx range.',
      loremTitle: 'Lorem ipsum', paragraphs: 'Paragraphs', classic: 'Start with “Lorem ipsum dolor sit amet”', newText: 'New text', schemasTitle: 'Saved schemas', schemaName: 'Schema name', save: 'Save', load: 'Open', del: 'Delete', noSchemas: 'No saved schemas.',
      proPitch: 'Up to 10,000 rows, XML and JSON Lines, SQL INSERTs for Oracle, PostgreSQL, MySQL and SQL Server with CREATE TABLE, NULL values on demand, downloadable files and saved schemas.' },
    ru: { appName: 'Генератор тестовых данных', fieldsTitle: 'Поля', presets: 'Шаблоны', pPeople: 'Люди', pOrders: 'Заказы', pCompanies: 'Компании', colName: 'Имя столбца', colType: 'Тип', colParam: 'Параметры', colNull: 'NULL %', addField: '+ Поле', remove: 'Убрать', outTitle: 'Результат', rows: 'Строк', locale: 'Язык данных', seed: 'Seed', reseed: '🎲 Новый seed', format: 'Формат', sep: 'Разделитель', dialect: 'Диалект SQL', table: 'Таблица', create: 'С CREATE TABLE', copy: 'Копировать', download: 'Скачать', rowsFree: 'Бесплатно до {n} строк; Pro до {m}.', previewOf: 'Первые {n} из {t} строк', sameSeed: 'Один и тот же seed даёт одни и те же данные.', dataNote: 'E-mail используют зарезервированные домены example.com/.org/.net, телефоны — вымышленный диапазон 555-01xx.',
      loremTitle: 'Lorem ipsum', paragraphs: 'Абзацев', classic: 'Начать с «Lorem ipsum dolor sit amet»', newText: 'Другой текст', schemasTitle: 'Сохранённые схемы', schemaName: 'Имя схемы', save: 'Сохранить', load: 'Открыть', del: 'Удалить', noSchemas: 'Нет сохранённых схем.',
      proPitch: 'До 10 000 строк, XML и JSON Lines, SQL INSERT для Oracle, PostgreSQL, MySQL и SQL Server с CREATE TABLE, значения NULL по выбору, скачивание файлов и сохранённые схемы.' }
  };
  const F = FakeKit;
  const $ = id => document.getElementById(id);
  let isPro = false, proKnown = false, fields = [], text = '', loremSeed = 1, timer = 0;

  function el(tag, cls, t) { const e = document.createElement(tag); if (cls) e.className = cls; if (t != null) e.textContent = t; return e; }
  const clone = a => JSON.parse(JSON.stringify(a));
  function save() { Core.store('fakeState', JSON.stringify({ fields, count: $('count').value, loc: $('loc').value, seed: $('seed').value, fmt: $('fmt').value, sep: $('sep').value, dialect: $('dialect').value, table: $('table').value, create: $('create').checked })); }

  function renderFields() {
    const tb = $('fields'); tb.textContent = '';
    const names = TYPE_NAMES[Core.lang] || TYPE_NAMES.en;
    fields.forEach((f, i) => {
      const tr = el('tr');
      const n = el('input'); n.value = f.name; n.spellcheck = false; n.setAttribute('aria-label', Core.t('colName'));
      n.addEventListener('input', () => { f.name = n.value.trim() || 'col' + (i + 1); later(); });
      const t = el('select'); t.setAttribute('aria-label', Core.t('colType'));
      for (const ty of F.TYPES) { const o = el('option', null, names[ty]); o.value = ty; t.append(o); }
      t.value = f.type;
      const p = el('input'); p.value = f.param || ''; p.placeholder = HINT[f.type] || ''; p.spellcheck = false; p.setAttribute('aria-label', Core.t('colParam'));
      p.disabled = !HINT[f.type];
      t.addEventListener('change', () => { f.type = t.value; p.placeholder = HINT[f.type] || ''; p.disabled = !HINT[f.type]; later(); });
      p.addEventListener('input', () => { f.param = p.value; later(); });
      const nu = el('input'); nu.type = 'number'; nu.min = 0; nu.max = 100; nu.value = f.nulls || 0; nu.disabled = !isPro; nu.className = 'nul'; nu.setAttribute('aria-label', 'NULL %');
      nu.addEventListener('input', () => { f.nulls = Math.max(0, Math.min(100, +nu.value || 0)); later(); });
      const rm = el('button', 'rm', '✕'); rm.setAttribute('aria-label', Core.t('remove'));
      rm.addEventListener('click', () => { fields.splice(i, 1); renderFields(); gen(); });
      for (const x of [n, t, p, nu, rm]) { const td = el('td'); td.append(x); tr.append(td); }
      tb.append(tr);
    });
  }
  const later = () => { clearTimeout(timer); timer = setTimeout(gen, 200); };

  function gen() {
    if (!proKnown) return; // wait for the Pro check so saved Pro settings are not cut back
    const max = isPro ? PRO_ROWS : FREE_ROWS;
    let count = Math.max(1, Math.min(max, parseInt($('count').value, 10) || 1));
    if (String(count) !== $('count').value) $('count').value = count;
    const fmt = ['sql', 'xml', 'jsonl'].includes($('fmt').value) && !isPro ? 'csv' : $('fmt').value;
    if (fmt !== $('fmt').value) $('fmt').value = fmt;
    $('sqlOpts').classList.toggle('hidden', fmt !== 'sql' && fmt !== 'xml');
    for (const e of document.querySelectorAll('#sqlOpts .sqlOnly')) e.classList.toggle('hidden', fmt !== 'sql');
    $('csvOpts').classList.toggle('hidden', fmt !== 'csv');
    save();
    const use = isPro ? fields : fields.map(f => Object.assign({}, f, { nulls: 0 }));
    const rows = use.length ? F.generate(use, count, $('seed').value || '1', $('loc').value) : [];
    text = !use.length ? '' : fmt === 'json' ? F.toJson(use, rows) : fmt === 'sql' ? F.toSql(use, rows, { dialect: $('dialect').value, table: $('table').value, create: $('create').checked }) : fmt === 'xml' ? F.toXml(use, rows, { root: $('table').value }) : fmt === 'jsonl' ? F.toJsonl(use, rows) : F.toCsv(use, rows, $('sep').value === 'tab' ? '\t' : $('sep').value);
    $('out').value = text.length > 400000 ? text.slice(0, 400000) + '\n…' : text;
    // preview table
    const pv = $('preview'); pv.textContent = '';
    if (use.length) {
      const hr = el('tr'); for (const f of use) hr.append(el('th', null, f.name)); pv.append(hr);
      for (const r of rows.slice(0, 12)) { const tr = el('tr'); for (const f of use) tr.append(el('td', r[f.name] == null ? 'null' : null, r[f.name] == null ? 'NULL' : String(r[f.name]))); pv.append(tr); }
    }
    $('pvInfo').textContent = rows.length ? Core.t('previewOf', { n: Math.min(12, rows.length), t: rows.length }) : '';
    $('limitInfo').textContent = Core.t('rowsFree', { n: FREE_ROWS, m: new Intl.NumberFormat(Core.lang).format(PRO_ROWS) });
  }

  function lorem() {
    const n = Math.max(1, Math.min(20, +$('lpCount').value || 3));
    $('lpOut').value = F.lorem(F.rng(loremSeed), n, $('lpClassic').checked).join('\n\n');
  }

  function schemas() { try { return JSON.parse(Core.store('fakeSchemas') || '[]') || []; } catch (e) { return []; } }
  function renderSchemas() {
    const ul = $('schemas'); ul.textContent = '';
    const list = schemas();
    if (!list.length) ul.append(el('li', 'muted', Core.t('noSchemas')));
    list.forEach((s, i) => {
      const li = el('li'), name = el('span', null, s.name + ' · ' + s.fields.length), act = el('span');
      const lo = el('button', null, Core.t('load')), de = el('button', null, Core.t('del'));
      lo.disabled = de.disabled = !isPro;
      lo.addEventListener('click', () => { fields = clone(s.fields); renderFields(); gen(); });
      de.addEventListener('click', () => { const l = schemas(); l.splice(i, 1); Core.store('fakeSchemas', JSON.stringify(l)); renderSchemas(); });
      act.append(lo, de); li.append(name, act); ul.append(li);
    });
  }

  function setPro(owned) {
    isPro = owned; proKnown = true;
    for (const id of ['optSql', 'optXml', 'optJsonl']) $(id).disabled = !owned;
    for (const id of ['download', 'schemaName', 'saveSchema']) $(id).disabled = !owned;
    $('count').max = owned ? PRO_ROWS : FREE_ROWS;
    renderFields(); renderSchemas(); gen();
  }

  function init() {
    Core.init(DICT, () => { renderFields(); renderSchemas(); gen(); });
    let st = {};
    try { st = JSON.parse(Core.store('fakeState') || '{}') || {}; } catch (e) { st = {}; }
    fields = Array.isArray(st.fields) && st.fields.length ? st.fields : clone(F.PRESETS.people);
    $('count').value = st.count || 20;
    $('loc').value = st.loc || (Core.lang === 'en' ? 'en' : Core.lang);
    $('seed').value = st.seed || '42';
    if (st.fmt) $('fmt').value = st.fmt;
    if (st.sep) $('sep').value = st.sep;
    if (st.dialect) $('dialect').value = st.dialect;
    $('table').value = st.table || 'test_data';
    $('create').checked = st.create !== false;
    for (const b of document.querySelectorAll('#presets button')) b.addEventListener('click', () => { fields = clone(F.PRESETS[b.dataset.p]); renderFields(); gen(); });
    $('addField').addEventListener('click', () => { fields.push({ name: 'col' + (fields.length + 1), type: 'words' }); renderFields(); gen(); });
    for (const id of ['count', 'loc', 'seed', 'fmt', 'sep', 'dialect', 'table', 'create']) $(id).addEventListener('input', later);
    $('reseed').addEventListener('click', () => { $('seed').value = String(Math.floor(Math.random() * 1e6)); gen(); });
    $('copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(text); $('copy').textContent = Core.t('copied'); setTimeout(() => { $('copy').textContent = Core.t('copy'); }, 1200); } catch (e) { /* fără clipboard */ } });
    $('download').addEventListener('click', () => {
      if (!isPro || !text) return;
      const ext = { csv: 'csv', json: 'json', sql: 'sql', xml: 'xml', jsonl: 'jsonl' }[$('fmt').value];
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = ($('table').value || 'test_data') + '.' + ext;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $('saveSchema').addEventListener('click', () => {
      if (!isPro) return;
      const name = $('schemaName').value.trim() || $('table').value || 'schema';
      const l = schemas().filter(s => s.name !== name); l.unshift({ name, fields: clone(fields) });
      Core.store('fakeSchemas', JSON.stringify(l.slice(0, 50))); $('schemaName').value = ''; renderSchemas();
    });
    $('lpCount').addEventListener('input', lorem); $('lpClassic').addEventListener('change', lorem);
    $('lpNew').addEventListener('click', () => { loremSeed++; lorem(); });
    $('lpCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('lpOut').value); } catch (e) { /* fără clipboard */ } });
    renderFields(); gen(); lorem(); renderSchemas();
    Core.wirePro(SKU, setPro);
  }
  init();
})();
