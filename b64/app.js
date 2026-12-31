(function () {
  'use strict';
  const SKU = 'pro';
  const DICT = {
    ro: { appName: 'Codor Base64', family: 'Codare', dir: 'Direcție', enc: 'Codează', dec: 'Decodează', input: 'Intrare', output: 'Rezultat', swap: '⇅ Inversează', urlSafe: 'Base64URL', pad: 'Cu „=” la final', urlMode: 'Mod', mComp: 'componentă', mFull: 'URL întreg', mForm: 'formular (+)', htmlAll: 'Și caracterele non-ASCII', hexSep: 'Separator', none: 'fără', space: 'spațiu', upper: 'Majuscule', fUni: 'Unicode \\u',
      eChar: 'Caracter nepermis „{ch}” la poziția {pos}.', ePad: '„=” poate fi doar la final.', eLen: 'Lungimea nu este validă pentru Base64.', eUrl: 'Secvență % greșită la poziția {pos}.', eHexChar: 'Caracter care nu e hex: „{ch}”.', eHexLen: 'Număr impar de cifre hex.', binary: 'Rezultatul nu este text UTF-8 ({n} octeți). Pro: salvează-l ca fișier.', stats: '{a} caractere → {b} caractere', qsTitle: 'Parametrii din adresă',
      jwtTitle: 'Decodor JWT', jwtPh: 'Lipește un token JWT (eyJ…)', header: 'Antet', payload: 'Conținut', jParts: 'Un JWT are trei părți separate prin punct.', jJson: 'Antetul sau conținutul nu este JSON valid.', sExpired: '✗ Expirat', sValid: '✓ Încă valabil', sNotYet: '⏳ Nu e încă valabil (nbf)', sNoExp: 'Fără dată de expirare', jwtNote: 'Tokenul este doar decodat aici, nu verificat. Nu este trimis nicăieri.',
      verTitle: 'Verificare și semnare JWT (HS256/384/512)', secret: 'Cheie secretă', secretB64: 'Cheia este Base64', verify: 'Verifică', vOk: '✓ Semnătură validă ({alg})', vBad: '✗ Semnătura NU se potrivește ({alg})', vAlg: 'Algoritmul {alg} nu folosește o cheie secretă (doar HS256/384/512).', vSecret: 'Cheia nu este Base64 valid.', sign: 'Semnează conținutul editat', signed: 'Token nou semnat:',
      filesTitle: 'Fișiere în Base64 și data URI', dropHint: 'Trage fișiere aici sau apasă. Sunt citite pe acest dispozitiv și nu sunt încărcate nicăieri.', copyB64: 'Copiază Base64', copyUri: 'Copiază data URI', toFile: 'Base64 → fișier', toFilePh: 'Lipește Base64 sau un data URI', save: 'Salvează fișierul', detected: 'Tip detectat: {m}, {n} octeți',
      batchTitle: 'Pe loturi: câte o valoare pe linie', batchPh: 'O valoare pe linie (folosește codarea și direcția de mai sus)', batchErr: '⚠ eroare', copyAll: 'Copiază tot',
      dtTitle: 'Ce codare este? (detectare automată)', dtHint: 'Lipește un text codat: aplicația ghicește codarea și arată textul decodat.', dtNone: 'Nu seamănă cu nicio codare cunoscută.', dtOpen: 'Deschide', dtBin: 'date binare, {n} octeți, {m}', kJwt: 'JWT', kDataUri: 'Data URI', kUrl: 'Codare URL', kHtml: 'Entități HTML', kUni: 'Escape Unicode', kHex: 'Hex', kB64: 'Base64', kB64url: 'Base64URL', bxTitle: 'Base32 și Base58', bxAlg: 'Codare', bxB32: 'Base32 (RFC 4648)', bxB32h: 'Base32 hex', bxB58: 'Base58 (Bitcoin)', b32Char: 'Caracter nepermis „{ch}” la poziția {pos}.', b32Len: 'Lungime nevalidă pentru Base32.',
      proPitch: 'Fișiere în Base64 și data URI și înapoi în fișiere, verificare și semnare JWT cu cheie secretă și codare pe loturi, câte o valoare pe linie. Plus Base32 și Base58.' },
    en: { appName: 'Base64 Encoder', family: 'Encoding', dir: 'Direction', enc: 'Encode', dec: 'Decode', input: 'Input', output: 'Result', swap: '⇅ Swap', urlSafe: 'Base64URL', pad: 'With “=” padding', urlMode: 'Mode', mComp: 'component', mFull: 'full URL', mForm: 'form (+)', htmlAll: 'Also non-ASCII characters', hexSep: 'Separator', none: 'none', space: 'space', upper: 'Uppercase', fUni: 'Unicode \\u',
      eChar: 'Invalid character “{ch}” at position {pos}.', ePad: '“=” can only be at the end.', eLen: 'The length is not valid Base64.', eUrl: 'Bad % sequence at position {pos}.', eHexChar: 'Not a hex character: “{ch}”.', eHexLen: 'Odd number of hex digits.', binary: 'The result is not UTF-8 text ({n} bytes). Pro: save it as a file.', stats: '{a} characters → {b} characters', qsTitle: 'Query parameters',
      jwtTitle: 'JWT decoder', jwtPh: 'Paste a JWT (eyJ…)', header: 'Header', payload: 'Payload', jParts: 'A JWT has three parts separated by dots.', jJson: 'The header or payload is not valid JSON.', sExpired: '✗ Expired', sValid: '✓ Still valid', sNotYet: '⏳ Not valid yet (nbf)', sNoExp: 'No expiry date', jwtNote: 'The token is only decoded here, not verified. It is not sent anywhere.',
      verTitle: 'Verify and sign JWT (HS256/384/512)', secret: 'Secret key', secretB64: 'Key is Base64', verify: 'Verify', vOk: '✓ Valid signature ({alg})', vBad: '✗ Signature does NOT match ({alg})', vAlg: '{alg} does not use a shared secret (only HS256/384/512).', vSecret: 'The key is not valid Base64.', sign: 'Sign the edited payload', signed: 'New signed token:',
      filesTitle: 'Files to Base64 and data URI', dropHint: 'Drop files here or click. They are read on this device and never uploaded.', copyB64: 'Copy Base64', copyUri: 'Copy data URI', toFile: 'Base64 → file', toFilePh: 'Paste Base64 or a data URI', save: 'Save file', detected: 'Detected type: {m}, {n} bytes',
      batchTitle: 'Batch: one value per line', batchPh: 'One value per line (uses the encoding and direction above)', batchErr: '⚠ error', copyAll: 'Copy all',
      dtTitle: 'What encoding is this? (auto-detect)', dtHint: 'Paste encoded text: the app guesses the encoding and shows the decoded text.', dtNone: 'Does not look like any known encoding.', dtOpen: 'Open', dtBin: 'binary data, {n} bytes, {m}', kJwt: 'JWT', kDataUri: 'Data URI', kUrl: 'URL encoding', kHtml: 'HTML entities', kUni: 'Unicode escapes', kHex: 'Hex', kB64: 'Base64', kB64url: 'Base64URL', bxTitle: 'Base32 and Base58', bxAlg: 'Encoding', bxB32: 'Base32 (RFC 4648)', bxB32h: 'Base32 hex', bxB58: 'Base58 (Bitcoin)', b32Char: 'Character “{ch}” at position {pos} is not allowed.', b32Len: 'Invalid length for Base32.',
      proPitch: 'Files to Base64 and data URIs and back to files, JWT verification and signing with a secret key, and batch encoding one value per line. Plus Base32 and Base58.' },
    ru: { appName: 'Кодировщик Base64', family: 'Кодировка', dir: 'Направление', enc: 'Кодировать', dec: 'Декодировать', input: 'Ввод', output: 'Результат', swap: '⇅ Поменять', urlSafe: 'Base64URL', pad: 'С «=» в конце', urlMode: 'Режим', mComp: 'компонент', mFull: 'весь URL', mForm: 'форма (+)', htmlAll: 'И не-ASCII символы', hexSep: 'Разделитель', none: 'нет', space: 'пробел', upper: 'Заглавные', fUni: 'Unicode \\u',
      eChar: 'Недопустимый символ «{ch}» в позиции {pos}.', ePad: '«=» может быть только в конце.', eLen: 'Недопустимая длина Base64.', eUrl: 'Ошибка в %-последовательности в позиции {pos}.', eHexChar: 'Не hex-символ: «{ch}».', eHexLen: 'Нечётное число hex-цифр.', binary: 'Результат — не текст UTF-8 ({n} байт). Pro: сохраните его как файл.', stats: '{a} символов → {b} символов', qsTitle: 'Параметры адреса',
      jwtTitle: 'Декодер JWT', jwtPh: 'Вставьте токен JWT (eyJ…)', header: 'Заголовок', payload: 'Содержимое', jParts: 'В JWT три части, разделённые точками.', jJson: 'Заголовок или содержимое — не корректный JSON.', sExpired: '✗ Истёк', sValid: '✓ Ещё действует', sNotYet: '⏳ Ещё не действует (nbf)', sNoExp: 'Без срока действия', jwtNote: 'Токен здесь только декодируется, не проверяется. Он никуда не отправляется.',
      verTitle: 'Проверка и подпись JWT (HS256/384/512)', secret: 'Секретный ключ', secretB64: 'Ключ в Base64', verify: 'Проверить', vOk: '✓ Подпись верна ({alg})', vBad: '✗ Подпись НЕ совпадает ({alg})', vAlg: '{alg} не использует общий секрет (только HS256/384/512).', vSecret: 'Ключ — не корректный Base64.', sign: 'Подписать изменённое содержимое', signed: 'Новый подписанный токен:',
      filesTitle: 'Файлы в Base64 и data URI', dropHint: 'Перетащите файлы сюда или нажмите. Они читаются на этом устройстве и никуда не загружаются.', copyB64: 'Копировать Base64', copyUri: 'Копировать data URI', toFile: 'Base64 → файл', toFilePh: 'Вставьте Base64 или data URI', save: 'Сохранить файл', detected: 'Тип: {m}, {n} байт',
      batchTitle: 'Пакетно: одно значение на строку', batchPh: 'Одно значение на строку (используются кодировка и направление выше)', batchErr: '⚠ ошибка', copyAll: 'Копировать все',
      dtTitle: 'Что это за кодировка? (автоопределение)', dtHint: 'Вставьте закодированный текст: приложение угадает кодировку и покажет расшифровку.', dtNone: 'Не похоже ни на одну известную кодировку.', dtOpen: 'Открыть', dtBin: 'двоичные данные, {n} байт, {m}', kJwt: 'JWT', kDataUri: 'Data URI', kUrl: 'URL-кодирование', kHtml: 'Сущности HTML', kUni: 'Unicode-экранирование', kHex: 'Hex', kB64: 'Base64', kB64url: 'Base64URL', bxTitle: 'Base32 и Base58', bxAlg: 'Кодировка', bxB32: 'Base32 (RFC 4648)', bxB32h: 'Base32 hex', bxB58: 'Base58 (Bitcoin)', b32Char: 'Символ «{ch}» в позиции {pos} недопустим.', b32Len: 'Неверная длина для Base32.',
      proPitch: 'Файлы в Base64 и data URI и обратно в файлы, проверка и подпись JWT секретным ключом и пакетное кодирование построчно. А также Base32 и Base58.' }
  };
  const B = B64Kit;
  const $ = id => document.getElementById(id);
  let isPro = false;

  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  async function copy(text, btn) {
    try { await navigator.clipboard.writeText(text); if (btn) { const o = btn.textContent; btn.textContent = Core.t('copied'); setTimeout(() => { btn.textContent = o; }, 1200); } } catch (e) { /* fără clipboard */ }
  }
  function save(name, bytes, mime) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([bytes], { type: mime })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  const op = () => $('family').value + $('dir').value;
  const opts = () => ({ url: $('urlSafe').checked, pad: $('pad').checked, urlMode: $('urlMode').value, htmlAll: $('htmlAll').checked, hexSep: $('hexSep').value === 'space' ? ' ' : '', upper: $('upper').checked });
  function errText(r) {
    const fam = $('family').value;
    if (r.error === 'char') return Core.t(fam === 'hex' ? 'eHexChar' : 'eChar', { ch: r.ch, pos: (r.pos || 0) + 1 });
    if (r.error === 'len') return Core.t(fam === 'hex' ? 'eHexLen' : 'eLen');
    if (r.error === 'pad') return Core.t('ePad');
    if (r.error === 'url') return Core.t('eUrl', { pos: r.pos + 1 });
    return r.error;
  }

  function showOpts() {
    const f = $('family').value, d = $('dir').value;
    $('oB64').classList.toggle('hidden', f !== 'b64' || d !== 'e');
    $('oUrl').classList.toggle('hidden', f !== 'url');
    $('oHtml').classList.toggle('hidden', f !== 'html' || d !== 'e');
    $('oHex').classList.toggle('hidden', f !== 'hex' || d !== 'e');
  }
  function convert() {
    showOpts();
    const src = $('src').value;
    Core.store('b64State', JSON.stringify({ src, f: $('family').value, d: $('dir').value, o: opts() }));
    const r = B.run(op(), src, opts()), msg = $('msg'), qs = $('qs');
    msg.className = 'muted'; qs.textContent = '';
    if (r.error) { $('dst').value = ''; msg.textContent = errText(r); msg.className = 'st bad'; }
    else {
      $('dst').value = r.text;
      msg.textContent = !src ? '' : r.binary ? Core.t('binary', { n: r.bytes.length }) : Core.t('stats', { a: [...src].length, b: [...r.text].length });
    }
    $('qsBox').classList.add('hidden');
    if ($('family').value === 'url' && /[?&][^=&]+=/.test(src)) {
      const rows = B.query(src);
      if (rows.length) { $('qsBox').classList.remove('hidden'); for (const [k, v] of rows) { const tr = el('tr'); tr.append(el('td', null, k), el('td', null, v)); qs.append(tr); } }
    }
    runBatch();
  }

  function jwt() {
    const t = $('jwt').value.trim();
    Core.store('b64Jwt', t);
    const h = $('jwtHeader'), p = $('jwtPayload'), st = $('jwtState'), times = $('jwtTimes'), er = $('jwtErr');
    h.textContent = ''; p.value = ''; st.textContent = ''; times.textContent = ''; er.textContent = ''; $('jwtVerOut').textContent = ''; $('jwtSigned').textContent = '';
    if (!t) return;
    const j = B.jwtDecode(t);
    if (j.error) { er.textContent = Core.t(j.error === 'parts' ? 'jParts' : 'jJson'); return; }
    h.textContent = JSON.stringify(j.header, null, 2);
    p.value = JSON.stringify(j.payload, null, 2);
    const tm = B.jwtTimes(j.payload, Date.now());
    st.textContent = Core.t({ expired: 'sExpired', valid: 'sValid', notYet: 'sNotYet', noExp: 'sNoExp' }[tm.state]);
    st.className = 'st ' + (tm.state === 'expired' ? 'bad' : tm.state === 'valid' ? 'ok' : '');
    const f = new Intl.DateTimeFormat(Core.lang, { dateStyle: 'medium', timeStyle: 'medium' });
    for (const x of tm.times) times.append(el('li', null, x.claim + ': ' + f.format(new Date(x.ms))));
  }
  async function verify() {
    if (!isPro) return;
    const out = $('jwtVerOut');
    const r = await B.jwtVerify($('jwt').value, $('jwtSecret').value, $('jwtSecretB64').checked);
    out.className = 'st';
    if (r.error) { out.textContent = r.error === 'alg' ? Core.t('vAlg', { alg: r.alg }) : r.error === 'secret' ? Core.t('vSecret') : Core.t(r.error === 'parts' ? 'jParts' : 'jJson'); out.classList.add('bad'); return; }
    out.textContent = Core.t(r.ok ? 'vOk' : 'vBad', { alg: r.alg }); out.classList.add(r.ok ? 'ok' : 'bad');
  }
  async function sign() {
    if (!isPro) return;
    const j = B.jwtDecode($('jwt').value), out = $('jwtSigned');
    let payload;
    try { payload = JSON.parse($('jwtPayload').value); } catch (e) { out.textContent = Core.t('jJson'); return; }
    const header = j.error ? { alg: 'HS256', typ: 'JWT' } : j.header;
    const r = await B.jwtSign(header, payload, $('jwtSecret').value);
    out.textContent = r.error ? Core.t('vAlg', { alg: header.alg }) : Core.t('signed') + ' ' + r.token;
    if (!r.error) out.dataset.token = r.token;
  }

  async function addFiles(list) {
    if (!isPro) return;
    const box = $('fileList');
    for (const file of list) {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const kind = B.sniff(bytes), mime = file.type || kind.mime;
      const b64 = B.b64enc(bytes), uri = 'data:' + mime + ';base64,' + b64;
      const d = el('div', 'file');
      d.append(el('div', 'fn', file.name + ' · ' + bytes.length + ' B · ' + mime));
      d.append(el('code', 'out', b64.length > 400 ? b64.slice(0, 400) + '…' : b64));
      const r = el('div', 'opts'), b1 = el('button', null, Core.t('copyB64')), b2 = el('button', null, Core.t('copyUri'));
      b1.addEventListener('click', () => copy(b64, b1)); b2.addEventListener('click', () => copy(uri, b2));
      r.append(b1, b2); d.append(r); box.prepend(d);
    }
  }
  function toFileInfo() {
    const v = $('b64file').value.trim(), info = $('b64fileInfo');
    info.textContent = ''; info.className = 'muted';
    if (!v) return null;
    const d = B.b64dec(v);
    if (d.error) { info.textContent = errText(d); info.className = 'st bad'; return null; }
    const m = /^data:([^;,]+)/i.exec(v), k = B.sniff(d.bytes), mime = m ? m[1] : k.mime;
    info.textContent = Core.t('detected', { m: mime, n: d.bytes.length });
    return { bytes: d.bytes, mime, ext: m ? (mime.split('/')[1] || 'bin').replace(/\W.*$/, '') : k.ext };
  }

  let batchOut = '';
  function runBatch() {
    const tb = $('batchOut'); tb.textContent = ''; batchOut = '';
    if (!isPro) return;
    const rows = B.batch(op(), $('batch').value, opts());
    batchOut = rows.map(r => r.out == null ? '' : r.out).join('\n');
    for (const r of rows.slice(0, 300)) { const tr = el('tr'); tr.append(el('td', null, r.in), el('td', r.error ? 'bad' : null, r.error ? Core.t('batchErr') : r.out)); tb.append(tr); }
  }

  /* ---- auto-detect (free) ---- */
  const KIND = { jwt: 'kJwt', dataUri: 'kDataUri', url: 'kUrl', html: 'kHtml', uni: 'kUni', hex: 'kHex', b64: 'kB64', b64url: 'kB64url' };
  const OPEN = { dataUri: 'b64', url: 'url', html: 'html', uni: 'uni', hex: 'hex', b64: 'b64', b64url: 'b64' };
  function detect() {
    const v = $('dtIn').value, out = $('dtOut');
    Core.store('b64Detect', v);
    out.textContent = '';
    if (!v.trim()) return;
    const list = B.detect(v);
    if (!list.length) { out.append(el('p', 'muted', Core.t('dtNone'))); return; }
    for (const c of list.slice(0, 4)) {
      const d = el('div', 'file'), head = el('div', 'opts');
      head.append(el('span', 'fn', Core.t(KIND[c.kind])));
      const b = el('button', null, Core.t('dtOpen'));
      b.addEventListener('click', () => {
        if (c.kind === 'jwt') { $('jwt').value = v.trim(); jwt(); $('jwt').scrollIntoView({ block: 'center' }); return; }
        $('family').value = OPEN[c.kind]; $('dir').value = 'd'; $('src').value = v.trim(); convert(); $('src').scrollIntoView({ block: 'center' });
      });
      head.append(b); d.append(head);
      d.append(c.text ? el('pre', 'j', c.text.length > 2000 ? c.text.slice(0, 2000) + '…' : c.text) : el('code', 'out', Core.t('dtBin', { n: c.bytes || 0, m: c.mime || '' })));
      out.append(d);
    }
  }

  /* ---- Base32 / Base58 (Pro) ---- */
  function bx() {
    const out = $('bxOut'), msg = $('bxMsg'); out.value = ''; msg.textContent = ''; msg.className = 'st';
    if (!isPro) return;
    const a = $('bxAlg').value, d = $('bxDir').value, v = $('bxIn').value;
    Core.store('b64Bx', JSON.stringify({ a, d, v }));
    if (!v) return;
    const r = B.run((a === 'b58' ? 'b58' : 'b32') + d, v, { b32hex: a === 'b32h', pad: true });
    if (r.error) { msg.textContent = r.error === 'char' ? Core.t('b32Char', { ch: r.ch, pos: (r.pos || 0) + 1 }) : Core.t('b32Len'); msg.className = 'st bad'; return; }
    out.value = r.text;
    if (r.binary) msg.textContent = Core.t('binary', { n: r.bytes.length });
  }

  function setPro(owned) {
    isPro = owned;
    for (const id of ['jwtSecret', 'jwtSecretB64', 'jwtVerify', 'jwtSign', 'files', 'b64file', 'b64save', 'batch', 'batchCopy', 'bxAlg', 'bxDir', 'bxIn', 'bxCopy']) $(id).disabled = !owned;
    $('drop').setAttribute('aria-disabled', String(!owned));
    runBatch(); bx();
  }

  function init() {
    Core.init(DICT, () => { convert(); jwt(); toFileInfo(); detect(); bx(); });
    let st = {};
    try { st = JSON.parse(Core.store('b64State') || '{}') || {}; } catch (e) { st = {}; }
    $('src').value = st.src || '';
    if (st.f) $('family').value = st.f;
    if (st.d) $('dir').value = st.d;
    const o = st.o || {};
    $('urlSafe').checked = !!o.url; $('pad').checked = o.pad !== false; if (o.urlMode) $('urlMode').value = o.urlMode; $('htmlAll').checked = !!o.htmlAll; $('hexSep').value = o.hexSep === ' ' ? 'space' : 'none'; $('upper').checked = !!o.upper;
    $('jwt').value = Core.store('b64Jwt') || '';
    for (const id of ['src', 'family', 'dir', 'urlSafe', 'pad', 'urlMode', 'htmlAll', 'hexSep', 'upper']) $(id).addEventListener('input', convert);
    $('swap').addEventListener('click', () => { if ($('msg').classList.contains('bad')) return; $('src').value = $('dst').value; $('dir').value = $('dir').value === 'e' ? 'd' : 'e'; convert(); });
    $('copyOut').addEventListener('click', e => copy($('dst').value, e.target));
    $('jwt').addEventListener('input', jwt);
    $('jwtVerify').addEventListener('click', verify);
    $('jwtSign').addEventListener('click', sign);
    $('files').addEventListener('change', e => { addFiles(e.target.files); e.target.value = ''; });
    const drop = $('drop');
    drop.addEventListener('dragover', e => { e.preventDefault(); if (isPro) drop.classList.add('over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('over'));
    drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('over'); addFiles(e.dataTransfer.files); });
    $('b64file').addEventListener('input', toFileInfo);
    $('b64save').addEventListener('click', () => { const f = isPro && toFileInfo(); if (f) save('decoded.' + f.ext, f.bytes, f.mime); });
    $('batch').addEventListener('input', runBatch);
    $('batchCopy').addEventListener('click', e => copy(batchOut, e.target));
    $('dtIn').value = Core.store('b64Detect') || '';
    $('dtIn').addEventListener('input', detect);
    try { const x = JSON.parse(Core.store('b64Bx') || 'null'); if (x) { $('bxAlg').value = x.a; $('bxDir').value = x.d; $('bxIn').value = x.v || ''; } } catch (e) { /* ignore */ }
    for (const id of ['bxAlg', 'bxDir', 'bxIn']) $(id).addEventListener('input', bx);
    $('bxCopy').addEventListener('click', e => copy($('bxOut').value, e.target));
    convert(); jwt(); detect();
    Core.wirePro(SKU, setPro);
  }
  init();
})();
