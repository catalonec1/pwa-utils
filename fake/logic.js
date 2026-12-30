/* Test data generator logic. Pure functions, no DOM.
   Seeded random (mulberry32) so the same seed gives the same rows. Names and places are common ones;
   e-mails use the reserved example.com/.org/.net domains and phones the fictional 555-01xx range. */
(function (global) {
  'use strict';
  function rng(seed) {
    let a = (typeof seed === 'number' ? seed : hashSeed(String(seed))) >>> 0;
    return function () { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function hashSeed(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  const DATA = {
    en: {
      fm: ['James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Daniel', 'Matthew', 'Andrew', 'Mark', 'Paul', 'Steven', 'Kevin', 'Brian', 'George', 'Edward', 'Peter'],
      ff: ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen', 'Emily', 'Emma', 'Olivia', 'Sophia', 'Anna', 'Laura', 'Rachel', 'Grace', 'Alice', 'Helen'],
      last: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Wilson', 'Anderson', 'Taylor', 'Thomas', 'Moore', 'Martin', 'Jackson', 'White', 'Harris', 'Clark', 'Lewis', 'Walker', 'Hall', 'Young', 'King', 'Wright', 'Scott', 'Green'],
      city: ['New York', 'Chicago', 'Boston', 'Seattle', 'Denver', 'Austin', 'Portland', 'Atlanta', 'Phoenix', 'San Diego', 'London', 'Manchester', 'Dublin', 'Toronto', 'Sydney'],
      street: ['Main St', 'Oak Ave', 'Maple Dr', 'Cedar Ln', 'Park Rd', 'Elm St', 'Pine St', 'Lake View Rd', 'Hill St', 'River Rd', 'Church St', 'Market St'],
      country: ['United States', 'United Kingdom', 'Canada', 'Australia', 'Ireland', 'Germany', 'France', 'Spain', 'Italy', 'Netherlands'],
      company: ['Northwind', 'Blue Harbor', 'Silver Oak', 'Greenfield', 'Bright Path', 'Summit Works', 'Red Maple', 'Clear Lake', 'Stone Bridge', 'Golden Gate'], csuf: ['Inc.', 'LLC', 'Ltd', 'Group', 'Labs', 'Systems'],
      job: ['Software Engineer', 'Data Analyst', 'Project Manager', 'Accountant', 'Sales Manager', 'Designer', 'Support Specialist', 'HR Manager', 'QA Engineer', 'Product Owner'],
      zip: '#####'
    },
    ro: {
      fm: ['Andrei', 'Alexandru', 'Mihai', 'Ion', 'Gabriel', 'Ștefan', 'Cristian', 'Adrian', 'Florin', 'Vlad', 'Răzvan', 'Bogdan', 'Ionuț', 'Marius', 'Radu', 'Sorin', 'Victor', 'Dan', 'Tudor', 'Petru'],
      ff: ['Maria', 'Elena', 'Ioana', 'Andreea', 'Ana', 'Cristina', 'Alexandra', 'Mihaela', 'Gabriela', 'Diana', 'Raluca', 'Irina', 'Bianca', 'Daria', 'Simona', 'Larisa', 'Oana', 'Corina', 'Natalia', 'Teodora'],
      last: ['Popescu', 'Ionescu', 'Popa', 'Pop', 'Constantin', 'Dumitru', 'Stan', 'Stoica', 'Gheorghe', 'Matei', 'Ciobanu', 'Rusu', 'Munteanu', 'Moraru', 'Lungu', 'Cojocaru', 'Țurcanu', 'Rotaru', 'Ursu', 'Sârbu', 'Mocanu', 'Bălan', 'Florea', 'Diaconu', 'Tudose'],
      city: ['București', 'Cluj-Napoca', 'Iași', 'Timișoara', 'Brașov', 'Constanța', 'Craiova', 'Sibiu', 'Oradea', 'Târgu Mureș', 'Chișinău', 'Bălți', 'Cahul', 'Orhei', 'Ungheni'],
      street: ['Str. Mihai Eminescu', 'Bd. Ștefan cel Mare', 'Str. Florilor', 'Str. Libertății', 'Str. Unirii', 'Calea Victoriei', 'Str. Independenței', 'Str. Trandafirilor', 'Str. Păcii', 'Str. Gării', 'Str. Morii', 'Str. Teilor'],
      country: ['România', 'Republica Moldova', 'Italia', 'Germania', 'Franța', 'Spania', 'Austria', 'Ungaria', 'Bulgaria', 'Ucraina'],
      company: ['Codru', 'Carpați', 'Dunărea', 'Nistru', 'Steaua Nordului', 'Lumina', 'Viitorul', 'Arcada', 'Orizont', 'Prutul'], csuf: ['SRL', 'SA', 'Grup', 'Consult', 'Soft', 'Trans'],
      job: ['Programator', 'Analist de date', 'Manager de proiect', 'Contabil', 'Manager vânzări', 'Designer', 'Specialist suport', 'Specialist resurse umane', 'Tester', 'Inginer'],
      zip: '######'
    },
    ru: {
      fm: ['Александр', 'Дмитрий', 'Максим', 'Сергей', 'Андрей', 'Алексей', 'Иван', 'Михаил', 'Николай', 'Павел', 'Владимир', 'Егор', 'Артём', 'Роман', 'Олег', 'Виктор', 'Юрий', 'Игорь', 'Денис', 'Антон'],
      ff: ['Анна', 'Мария', 'Елена', 'Ольга', 'Наталья', 'Татьяна', 'Ирина', 'Екатерина', 'Светлана', 'Юлия', 'Анастасия', 'Дарья', 'Ксения', 'Полина', 'Виктория', 'Алина', 'Марина', 'Вера', 'Софья', 'Людмила'],
      last: [['Иванов', 'Иванова'], ['Смирнов', 'Смирнова'], ['Кузнецов', 'Кузнецова'], ['Попов', 'Попова'], ['Васильев', 'Васильева'], ['Петров', 'Петрова'], ['Соколов', 'Соколова'], ['Михайлов', 'Михайлова'], ['Новиков', 'Новикова'], ['Фёдоров', 'Фёдорова'], ['Морозов', 'Морозова'], ['Волков', 'Волкова'], ['Лебедев', 'Лебедева'], ['Семёнов', 'Семёнова'], ['Егоров', 'Егорова'], ['Павлов', 'Павлова'], ['Козлов', 'Козлова'], ['Степанов', 'Степанова'], ['Никитин', 'Никитина'], ['Орлов', 'Орлова']],
      city: ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань', 'Нижний Новгород', 'Самара', 'Ростов-на-Дону', 'Уфа', 'Красноярск', 'Пермь', 'Воронеж', 'Волгоград', 'Минск', 'Алматы'],
      street: ['ул. Ленина', 'ул. Пушкина', 'ул. Гагарина', 'пр. Мира', 'ул. Садовая', 'ул. Советская', 'ул. Лесная', 'ул. Школьная', 'ул. Молодёжная', 'ул. Набережная', 'ул. Центральная', 'ул. Полевая'],
      country: ['Россия', 'Беларусь', 'Казахстан', 'Узбекистан', 'Армения', 'Германия', 'Франция', 'Италия', 'Испания', 'Польша'],
      company: ['Вектор', 'Альфа', 'Северный ветер', 'Радуга', 'Горизонт', 'Меридиан', 'Прогресс', 'Импульс', 'Гранит', 'Сфера'], csuf: ['ООО', 'АО', 'ПАО'],
      job: ['Программист', 'Аналитик данных', 'Руководитель проектов', 'Бухгалтер', 'Менеджер по продажам', 'Дизайнер', 'Специалист поддержки', 'HR-менеджер', 'Тестировщик', 'Инженер'],
      zip: '######'
    }
  };
  const TRANSLIT = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' };
  const ascii = s => String(s).toLowerCase().split('').map(c => TRANSLIT[c] != null ? TRANSLIT[c] : c).join('').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '');

  const LOREM = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ');

  const TYPES = ['id', 'firstName', 'lastName', 'fullName', 'email', 'phone', 'company', 'job', 'street', 'city', 'zip', 'country', 'date', 'datetime', 'int', 'decimal', 'bool', 'uuid', 'pick', 'pattern', 'words', 'sentence', 'paragraph', 'ipv4', 'url', 'color'];
  const SQLTYPE = { id: 'INTEGER', int: 'INTEGER', decimal: 'DECIMAL(12,2)', bool: 'BOOLEAN', date: 'DATE', datetime: 'TIMESTAMP', paragraph: 'VARCHAR(2000)', sentence: 'VARCHAR(400)', uuid: 'CHAR(36)', ipv4: 'VARCHAR(15)', color: 'CHAR(7)' };

  const p2 = n => String(n).padStart(2, '0');
  function pattern(r, pat) {
    return String(pat).replace(/\\(.)|[#A?a]/g, (m, lit) => {
      if (lit) return lit;
      if (m === '#') return String(Math.floor(r() * 10));
      if (m === 'A') return String.fromCharCode(65 + Math.floor(r() * 26));
      if (m === 'a') return String.fromCharCode(97 + Math.floor(r() * 26));
      const s = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'; return s[Math.floor(r() * s.length)];
    });
  }
  function sentence(r, min, max) {
    const n = min + Math.floor(r() * (max - min + 1)), w = [];
    for (let i = 0; i < n; i++) w.push(LOREM[Math.floor(r() * LOREM.length)]);
    const s = w.join(' ');
    return s.charAt(0).toUpperCase() + s.slice(1) + '.';
  }
  function lorem(r, paragraphs, classic) {
    const out = [];
    for (let p = 0; p < paragraphs; p++) {
      const k = 4 + Math.floor(r() * 4), ss = [];
      for (let i = 0; i < k; i++) ss.push(sentence(r, 6, 14));
      if (p === 0 && classic) ss[0] = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
      out.push(ss.join(' '));
    }
    return out;
  }

  /* parameter text → options, per type */
  function params(type, text) {
    const t = String(text || '').trim();
    let m;
    switch (type) {
      case 'int': return (m = /^(-?\d+)\s*(?:-|\.\.|…)\s*(-?\d+)$/.exec(t)) ? { min: +m[1], max: +m[2] } : { min: 1, max: 1000 };
      case 'decimal': return (m = /^(-?\d+(?:\.\d+)?)\s*(?:-|\.\.|…)\s*(-?\d+(?:\.\d+)?)(?:\s*[,;/]\s*(\d))?$/.exec(t)) ? { min: +m[1], max: +m[2], dp: m[3] ? +m[3] : 2 } : { min: 0, max: 1000, dp: 2 };
      case 'date': case 'datetime': return (m = /^(\d{4}-\d{2}-\d{2})\s*(?:\.\.|…|to|\s)\s*(\d{4}-\d{2}-\d{2})$/.exec(t)) ? { from: Date.parse(m[1] + 'T00:00:00Z'), to: Date.parse(m[2] + 'T23:59:59Z') } : { from: Date.UTC(2020, 0, 1), to: Date.UTC(2026, 11, 31, 23, 59, 59) };
      case 'pick': return { list: t ? t.split(/\s*[,;|]\s*/).filter(Boolean) : ['A', 'B', 'C'] };
      case 'pattern': return { pat: t || 'AA-####' };
      case 'id': return { start: /^\d+$/.test(t) ? +t : 1 };
      case 'bool': return (m = /^(\d{1,3})\s*%?$/.exec(t)) ? { p: Math.min(100, +m[1]) / 100 } : { p: 0.5 };
      case 'words': return { n: /^\d+$/.test(t) ? Math.min(50, Math.max(1, +t)) : 3 };
    }
    return {};
  }

  /* one row of values for the given fields */
  function row(r, fields, idx, loc) {
    const D = DATA[loc] || DATA.en, pick = a => a[Math.floor(r() * a.length)];
    const female = r() < 0.5;
    const first = female ? pick(D.ff) : pick(D.fm);
    let last = pick(D.last);
    if (Array.isArray(last)) last = last[female ? 1 : 0];
    const out = {};
    for (const f of fields) {
      const o = f.opts || params(f.type, f.param);
      let v;
      switch (f.type) {
        case 'id': v = o.start + idx; break;
        case 'firstName': v = first; break;
        case 'lastName': v = last; break;
        case 'fullName': v = first + ' ' + last; break;
        case 'email': v = ascii(first) + '.' + ascii(last) + (r() < 0.3 ? Math.floor(r() * 90 + 10) : '') + '@' + pick(['example.com', 'example.org', 'example.net']); break;
        case 'phone': v = '+1 555-01' + p2(Math.floor(r() * 100)); break;
        case 'company': v = (loc === 'ru' ? pick(D.csuf) + ' «' + pick(D.company) + '»' : pick(D.company) + ' ' + pick(D.csuf)); break;
        case 'job': v = pick(D.job); break;
        case 'street': v = loc === 'en' ? (Math.floor(r() * 990) + 10) + ' ' + pick(D.street) : pick(D.street) + (loc === 'ru' ? ', д. ' : ' ') + (Math.floor(r() * 150) + 1); break;
        case 'city': v = pick(D.city); break;
        case 'zip': v = pattern(r, D.zip); break;
        case 'country': v = pick(D.country); break;
        case 'date': { const d = new Date(o.from + Math.floor(r() * (o.to - o.from + 1))); v = `${d.getUTCFullYear()}-${p2(d.getUTCMonth() + 1)}-${p2(d.getUTCDate())}`; break; }
        case 'datetime': { const d = new Date(o.from + Math.floor(r() * (o.to - o.from + 1))); v = d.toISOString().slice(0, 19).replace('T', ' '); break; }
        case 'int': v = o.min + Math.floor(r() * (o.max - o.min + 1)); break;
        case 'decimal': v = +(o.min + r() * (o.max - o.min)).toFixed(o.dp); break;
        case 'bool': v = r() < o.p; break;
        case 'uuid': { const h = []; for (let i = 0; i < 32; i++) h.push(Math.floor(r() * 16).toString(16)); h[12] = '4'; h[16] = (8 + Math.floor(r() * 4)).toString(16); const s = h.join(''); v = `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20)}`; break; }
        case 'pick': v = pick(o.list); break;
        case 'pattern': v = pattern(r, o.pat); break;
        case 'words': { const w = []; for (let i = 0; i < o.n; i++) w.push(pick(LOREM)); v = w.join(' '); break; }
        case 'sentence': v = sentence(r, 5, 12); break;
        case 'paragraph': v = lorem(r, 1)[0]; break;
        case 'ipv4': v = pick(['192.0.2.', '198.51.100.', '203.0.113.']) + (Math.floor(r() * 254) + 1); break; // RFC 5737 documentation ranges
        case 'url': v = 'https://' + pick(['www.example.com', 'shop.example.org', 'docs.example.net']) + '/' + pick(LOREM) + '/' + pick(LOREM) + (r() < 0.3 ? '?id=' + Math.floor(r() * 1000) : ''); break;
        case 'color': v = '#' + Math.floor(r() * 0x1000000).toString(16).padStart(6, '0'); break;
        default: v = '';
      }
      if (f.nulls && r() * 100 < f.nulls) v = null;
      out[f.name] = v;
    }
    return out;
  }
  function generate(fields, count, seed, loc) {
    const r = rng(seed), rows = [];
    const fs = fields.map(f => Object.assign({}, f, { opts: params(f.type, f.param) }));
    for (let i = 0; i < count; i++) rows.push(row(r, fs, i, loc));
    return rows;
  }

  /* ---- output ---- */
  function csvCell(v, sep) { if (v == null) return ''; v = String(v); return v.includes(sep) || /["\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function toCsv(fields, rows, sep) {
    sep = sep || ',';
    return [fields.map(f => csvCell(f.name, sep)).join(sep)].concat(rows.map(r => fields.map(f => csvCell(r[f.name], sep)).join(sep))).join('\r\n') + '\r\n';
  }
  function toJson(fields, rows) { return JSON.stringify(rows, null, 2) + '\n'; }

  /* XML: <rows><row><name>value</name>…</row></rows>; names that are not valid XML names become <field name="…"> */
  const xmlEsc = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const xmlName = n => /^[A-Za-z_][\w.-]*$/.test(n) && !/^xml/i.test(n);
  function toXml(fields, rows, opt) {
    opt = opt || {};
    const root = xmlName(opt.root || '') ? opt.root : 'rows', item = xmlName(opt.item || '') ? opt.item : 'row';
    const out = ['<?xml version="1.0" encoding="UTF-8"?>', '<' + root + '>'];
    for (const r of rows) {
      out.push('  <' + item + '>');
      for (const f of fields) {
        const v = r[f.name], open = xmlName(f.name) ? f.name : 'field name="' + xmlEsc(f.name) + '"', close = xmlName(f.name) ? f.name : 'field';
        out.push(v == null ? '    <' + open + (xmlName(f.name) ? '' : '') + ' nil="true"/>' : '    <' + open + '>' + xmlEsc(v) + '</' + close + '>');
      }
      out.push('  </' + item + '>');
    }
    out.push('</' + root + '>');
    return out.join('\n') + '\n';
  }
  /* JSON Lines: one compact object per line */
  function toJsonl(fields, rows) { return rows.map(r => JSON.stringify(r)).join('\n') + (rows.length ? '\n' : ''); }

  const ident = (n, d) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(n) && !/^(order|group|user|date|number|level|size|comment|desc|select|table|from|where|key|value)$/i.test(n) ? n : d === 'mysql' ? '`' + n.replace(/`/g, '``') + '`' : d === 'sqlserver' ? '[' + n.replace(/]/g, ']]') + ']' : '"' + n.replace(/"/g, '""') + '"';
  function sqlValue(v, type, d) {
    if (v == null) return 'NULL';
    if (typeof v === 'boolean') return d === 'oracle' || d === 'sqlserver' ? (v ? '1' : '0') : v ? 'TRUE' : 'FALSE';
    if (typeof v === 'number') return String(v);
    const s = "'" + String(v).replace(/'/g, "''") + "'";
    if (type === 'date') return d === 'oracle' ? 'DATE ' + s : s;
    if (type === 'datetime') return d === 'oracle' ? 'TIMESTAMP ' + s : s;
    return d === 'sqlserver' && /[^\x00-\x7f]/.test(v) ? 'N' + s : s;
  }
  function sqlType(f, d, rows) {
    if (f.type === 'bool') return d === 'oracle' ? 'NUMBER(1)' : d === 'sqlserver' ? 'BIT' : 'BOOLEAN';
    if (f.type === 'id' || f.type === 'int') return d === 'oracle' ? 'NUMBER(10)' : 'INTEGER';
    if (f.type === 'decimal') return d === 'oracle' ? 'NUMBER(12,2)' : 'DECIMAL(12,2)';
    if (f.type === 'date') return 'DATE';
    if (f.type === 'datetime') return d === 'sqlserver' ? 'DATETIME2' : 'TIMESTAMP';
    let max = 1;
    for (const r of rows) if (r[f.name] != null) max = Math.max(max, [...String(r[f.name])].length);
    const n = Math.min(4000, Math.ceil(max * 1.2 / 10) * 10 || 10);
    return d === 'oracle' ? `VARCHAR2(${n} CHAR)` : d === 'sqlserver' ? `NVARCHAR(${n})` : `VARCHAR(${n})`;
  }
  function toSql(fields, rows, opt) {
    const d = opt.dialect || 'oracle', t = ident(opt.table || 'test_data', d), out = [];
    const cols = fields.map(f => ident(f.name, d)).join(', ');
    if (opt.create) {
      out.push(`CREATE TABLE ${t} (\n` + fields.map((f, i) => `  ${ident(f.name, d)} ${sqlType(f, d, rows)}${f.type === 'id' && i === 0 ? ' PRIMARY KEY' : ''}`).join(',\n') + '\n);');
    }
    const vals = r => '(' + fields.map(f => sqlValue(r[f.name], f.type, d)).join(', ') + ')';
    if (d === 'oracle') {
      for (let i = 0; i < rows.length; i += 500) {
        out.push('INSERT ALL\n' + rows.slice(i, i + 500).map(r => `  INTO ${t} (${cols}) VALUES ${vals(r)}`).join('\n') + '\nSELECT 1 FROM dual;');
      }
    } else {
      const chunk = d === 'sqlserver' ? 1000 : 500;
      for (let i = 0; i < rows.length; i += chunk) out.push(`INSERT INTO ${t} (${cols}) VALUES\n` + rows.slice(i, i + chunk).map(r => '  ' + vals(r)).join(',\n') + ';');
    }
    if (d === 'oracle') out.push('COMMIT;');
    return out.join('\n\n') + '\n';
  }

  const PRESETS = {
    people: [{ name: 'id', type: 'id' }, { name: 'first_name', type: 'firstName' }, { name: 'last_name', type: 'lastName' }, { name: 'email', type: 'email' }, { name: 'city', type: 'city' }, { name: 'birth_date', type: 'date', param: '1960-01-01..2005-12-31' }],
    orders: [{ name: 'order_id', type: 'id', param: '1001' }, { name: 'customer', type: 'fullName' }, { name: 'order_date', type: 'date', param: '2026-01-01..2026-12-31' }, { name: 'status', type: 'pick', param: 'new, paid, shipped, cancelled' }, { name: 'amount', type: 'decimal', param: '5..500' }, { name: 'sku', type: 'pattern', param: 'AA-####' }],
    companies: [{ name: 'id', type: 'id' }, { name: 'company', type: 'company' }, { name: 'contact', type: 'fullName' }, { name: 'job_title', type: 'job' }, { name: 'phone', type: 'phone' }, { name: 'address', type: 'street' }, { name: 'city', type: 'city' }, { name: 'country', type: 'country' }]
  };

  const api = { rng, DATA, TYPES, PRESETS, params, generate, toCsv, toJson, toSql, lorem, pattern, ascii, sqlValue, toXml, toJsonl };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.FakeKit = api;
})(typeof window !== 'undefined' ? window : globalThis);
