(function () {
  'use strict';
  const SKU = 'pro';
  const DICT = {
    ro: { appName: 'Generator de hash', eolLabel: 'Sfârșit de rând', trimLabel: 'Taie spațiile', eolHint: 'Caseta folosește sfârșit de rând LF. Un fișier salvat pe Windows are de obicei CRLF: alege CRLF ca să obții același hash.', eolNorm: 'Hash-ul se calculează pe textul ajustat.', kdTitle: 'Derivare de cheie PBKDF2', kdHint: 'Derivă o cheie din textul de mai sus folosit ca parolă, cu salt și multe iterații. Nu se salvează nimic.', kdSalt: 'Salt', kdSaltIs: 'Saltul este', kdSaltGen: 'Salt aleatoriu', kdIter: 'Iterații', kdLen: 'Lungimea cheii (octeți)', kdRun: 'Derivă cheia', kdKey: 'Cheie', kdStr: 'Formă stocată', kdBusy: 'Se calculează…', kdDone: 'Gata în {s} s.', kdBadIter: 'Iterațiile trebuie să fie între 1 și 5 000 000.', kdBadLen: 'Lungimea trebuie să fie între 1 și 1024 de octeți.', kdBadSalt: 'Saltul nu este hex valid.', kdNoSalt: 'Adaugă un salt (sau apasă „Salt aleatoriu”).', textLabel: 'Text pentru hash', textPh: 'Scrie sau lipește text', output: 'Format', upper: 'Majuscule', bytes: '{n} octeți (UTF-8)', cmpTitle: 'Compară cu un hash așteptat', cmpPh: 'Lipește hash-ul pe care îl aștepți', cmpMatch: '✓ Se potrivește: {alg}', cmpNo: '✗ Nu se potrivește (pare {alg})', cmpUnknown: 'Nu arată ca un hash cunoscut (hex sau Base64).',
      fileTitle: 'Hash și verificare pentru fișiere', dropHint: 'Trage fișierele aici sau apasă pentru a alege. Fișierele sunt citite pe acest dispozitiv și nu sunt încărcate nicăieri.', algorithm: 'Algoritm', stop: 'Oprește', csv: 'Salvează CSV', sumsLabel: 'Checksum așteptat (opțional)', sumsPh: 'Lipește un hash, o linie .sha256 sau conținutul SHA256SUMS', hashing: 'Se calculează {name}… {p}%', fileOk: '✓ Se potrivește cu {alg} așteptat', fileBad: '✗ NU se potrivește cu {alg} așteptat', fileNoEntry: 'Nu există checksum așteptat pentru acest fișier', stopped: 'Oprit', readErr: 'Fișierul nu a putut fi citit', sumsLoaded: 'Checksum-uri încărcate din {name}',
      hmacTitle: 'HMAC', hmacHint: 'Semnează textul de mai sus cu o cheie secretă. Cheia nu este salvată.', key: 'Cheie secretă', keyIs: 'Cheia este', keyText: 'text', badHex: 'Cheia nu este hex valid.', batchTitle: 'Lot: câte un hash pe linie', batchPh: 'O valoare pe linie', batchCount: '{n} linii', proPitch: 'Hash și verificare pentru fișiere de orice mărime, compararea a două fișiere, liste de checksum-uri, HMAC cu cheie secretă, derivare de cheie PBKDF2 și hash pe loturi cu export CSV.', note: 'MD5, SHA-1 și CRC32 sunt bune pentru a găsi descărcări deteriorate, nu pentru securitate. Folosește SHA-256 sau mai puternic.', tokTitle: 'UUID și token-uri aleatorii', tokKind: 'Tip', tokHex: 'Token hex', tokB64: 'Token Base64URL', tokBytes: 'Lungime', tokCount: 'Câte', tokGen: 'Generează', tokCopyAll: 'Copiază tot', tokHint: 'Create cu generatorul securizat de numere aleatorii al dispozitivului. Token-urile nu sunt salvate.', twoTitle: 'Compară două fișiere', twoA: 'Primul fișier: trage-l aici sau apasă', twoB: 'Al doilea fișier: trage-l aici sau apasă', twoSame: '✓ Fișierele sunt identice ({alg} egal)', twoDiff: '✗ Fișierele sunt diferite ({alg} diferit)', twoDiffSize: '✗ Fișierele sunt diferite ({alg} diferit, mărimea diferă cu {n})' },
    en: { appName: 'Hash Generator', eolLabel: 'Line endings', trimLabel: 'Trim spaces', eolHint: 'This box uses LF line endings. A file saved on Windows usually has CRLF: choose CRLF to get the same hash.', eolNorm: 'The hash is made from the adjusted text.', kdTitle: 'PBKDF2 key derivation', kdHint: 'Derives a key from the text above as the password, with a salt and many iterations. Nothing is saved.', kdSalt: 'Salt', kdSaltIs: 'Salt is', kdSaltGen: 'Random salt', kdIter: 'Iterations', kdLen: 'Key length (bytes)', kdRun: 'Derive key', kdKey: 'Key', kdStr: 'Stored form', kdBusy: 'Working…', kdDone: 'Done in {s} s.', kdBadIter: 'Iterations must be between 1 and 5,000,000.', kdBadLen: 'The length must be between 1 and 1024 bytes.', kdBadSalt: 'The salt is not valid hex.', kdNoSalt: 'Add a salt (or press “Random salt”).', textLabel: 'Text to hash', textPh: 'Type or paste text', output: 'Output', upper: 'Uppercase', bytes: '{n} bytes (UTF-8)', cmpTitle: 'Compare with an expected hash', cmpPh: 'Paste the hash you expect', cmpMatch: '✓ Match: {alg}', cmpNo: '✗ No match (looks like {alg})', cmpUnknown: 'Not a recognised hash (hex or Base64).',
      fileTitle: 'Hash and verify files', dropHint: 'Drop files here or click to choose. Files are read on this device and never uploaded.', algorithm: 'Algorithm', stop: 'Stop', csv: 'Save CSV', sumsLabel: 'Expected checksum (optional)', sumsPh: 'Paste a hash, a .sha256 line or SHA256SUMS contents', hashing: 'Hashing {name}… {p}%', fileOk: '✓ Matches the expected {alg}', fileBad: '✗ Does NOT match the expected {alg}', fileNoEntry: 'No expected checksum for this file', stopped: 'Stopped', readErr: 'The file could not be read', sumsLoaded: 'Checksums loaded from {name}',
      hmacTitle: 'HMAC', hmacHint: 'Signs the text above with a secret key. The key is not saved.', key: 'Secret key', keyIs: 'Key is', keyText: 'text', badHex: 'The key is not valid hex.', batchTitle: 'Batch: one hash per line', batchPh: 'One value per line', batchCount: '{n} lines', proPitch: 'Hash and verify files of any size, compare two files side by side, checksum lists, HMAC with a secret key, PBKDF2 key derivation and batch hashing with CSV export.', note: 'MD5, SHA-1 and CRC32 are fine for spotting damaged downloads, not for security. Use SHA-256 or stronger.', tokTitle: 'Random UUID and tokens', tokKind: 'Type', tokHex: 'Hex token', tokB64: 'Base64URL token', tokBytes: 'Length', tokCount: 'How many', tokGen: 'Generate', tokCopyAll: 'Copy all', tokHint: "Made with your device's secure random number generator. Tokens are not saved.", twoTitle: 'Compare two files', twoA: 'First file: drop it here or click', twoB: 'Second file: drop it here or click', twoSame: '✓ The files are identical (same {alg})', twoDiff: '✗ The files are different ({alg} differs)', twoDiffSize: '✗ The files are different ({alg} differs, sizes differ by {n})' },
    ru: { appName: 'Генератор хешей', eolLabel: 'Концы строк', trimLabel: 'Обрезать пробелы', eolHint: 'В этом поле концы строк LF. Файл, сохранённый в Windows, обычно использует CRLF: выберите CRLF, чтобы получить тот же хеш.', eolNorm: 'Хеш считается по исправленному тексту.', kdTitle: 'Получение ключа PBKDF2', kdHint: 'Получает ключ из текста выше как пароля, с солью и множеством итераций. Ничего не сохраняется.', kdSalt: 'Соль', kdSaltIs: 'Соль —', kdSaltGen: 'Случайная соль', kdIter: 'Итерации', kdLen: 'Длина ключа (байт)', kdRun: 'Получить ключ', kdKey: 'Ключ', kdStr: 'Форма для хранения', kdBusy: 'Вычисление…', kdDone: 'Готово за {s} с.', kdBadIter: 'Число итераций — от 1 до 5 000 000.', kdBadLen: 'Длина — от 1 до 1024 байт.', kdBadSalt: 'Соль — не корректный hex.', kdNoSalt: 'Добавьте соль (или нажмите «Случайная соль»).', textLabel: 'Текст для хеширования', textPh: 'Введите или вставьте текст', output: 'Формат', upper: 'Заглавные', bytes: '{n} байт (UTF-8)', cmpTitle: 'Сравнить с ожидаемым хешем', cmpPh: 'Вставьте ожидаемый хеш', cmpMatch: '✓ Совпадает: {alg}', cmpNo: '✗ Не совпадает (похоже на {alg})', cmpUnknown: 'Не похоже на известный хеш (hex или Base64).',
      fileTitle: 'Хеш и проверка файлов', dropHint: 'Перетащите файлы сюда или нажмите, чтобы выбрать. Файлы читаются на этом устройстве и никуда не загружаются.', algorithm: 'Алгоритм', stop: 'Стоп', csv: 'Сохранить CSV', sumsLabel: 'Ожидаемая контрольная сумма (необязательно)', sumsPh: 'Вставьте хеш, строку .sha256 или содержимое SHA256SUMS', hashing: 'Вычисляется {name}… {p}%', fileOk: '✓ Совпадает с ожидаемым {alg}', fileBad: '✗ НЕ совпадает с ожидаемым {alg}', fileNoEntry: 'Нет ожидаемой суммы для этого файла', stopped: 'Остановлено', readErr: 'Не удалось прочитать файл', sumsLoaded: 'Контрольные суммы загружены из {name}',
      hmacTitle: 'HMAC', hmacHint: 'Подписывает текст выше секретным ключом. Ключ не сохраняется.', key: 'Секретный ключ', keyIs: 'Ключ', keyText: 'текст', badHex: 'Ключ — не корректный hex.', batchTitle: 'Пакет: хеш для каждой строки', batchPh: 'Одно значение на строку', batchCount: 'Строк: {n}', proPitch: 'Хеш и проверка файлов любого размера, сравнение двух файлов, списки контрольных сумм, HMAC с секретным ключом, получение ключа PBKDF2 и пакетное хеширование с экспортом CSV.', note: 'MD5, SHA-1 и CRC32 подходят для поиска повреждённых загрузок, но не для защиты. Используйте SHA-256 или надёжнее.', tokTitle: 'Случайные UUID и токены', tokKind: 'Тип', tokHex: 'Hex-токен', tokB64: 'Токен Base64URL', tokBytes: 'Длина', tokCount: 'Сколько', tokGen: 'Сгенерировать', tokCopyAll: 'Копировать все', tokHint: 'Создаются защищённым генератором случайных чисел устройства. Токены не сохраняются.', twoTitle: 'Сравнить два файла', twoA: 'Первый файл: перетащите сюда или нажмите', twoB: 'Второй файл: перетащите сюда или нажмите', twoSame: '✓ Файлы одинаковые ({alg} совпадает)', twoDiff: '✗ Файлы разные ({alg} не совпадает)', twoDiffSize: '✗ Файлы разные ({alg} не совпадает, размер отличается на {n})' }
  };
  const H = HashKit;
  const $ = id => document.getElementById(id);
  const CHUNK = 4 << 20, BATCH_MAX = 10000, BATCH_SHOW = 300;
  let isPro = false, textRes = {}, textLen = 0, textSeq = 0, hmacSeq = 0, entries = [];
  let files = [], busy = false, stopReq = false;

  const fmt = b => H.format(b, $('fmt').value, $('upper').checked);
  function size(n) { return new Intl.NumberFormat(Core.lang, { maximumFractionDigits: 1 }).format(n < 1024 ? n : n < 1048576 ? n / 1024 : n < 1073741824 ? n / 1048576 : n / 1073741824) + ' ' + (n < 1024 ? 'B' : n < 1048576 ? 'KB' : n < 1073741824 ? 'MB' : 'GB'); }
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function copyBtn(get) {
    const b = el('button', null, Core.t('copy'));
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(get()); b.textContent = Core.t('copied'); setTimeout(() => { b.textContent = Core.t('copy'); }, 1200); } catch (e) { /* fără clipboard */ }
    });
    return b;
  }
  function hashRow(alg, bytes) {
    const li = el('li'), v = fmt(bytes);
    li.append(el('span', 'alg', H.NAMES[alg]), el('code', null, v), copyBtn(() => v));
    return li;
  }
  function download(name, text) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---- text (gratuit) ---- */
  const textValue = () => H.normalizeText($('text').value, { eol: $('eol').value, trim: $('trim').checked });
  function eolInfo() { // valoarea unui textarea are mereu LF
    const raw = $('text').value, changed = raw && textValue() !== raw;
    $('eolInfo').textContent = [/\n/.test(raw) && $('eol').value === 'lf' ? Core.t('eolHint') : '', changed ? Core.t('eolNorm') : ''].filter(Boolean).join(' ');
  }
  async function hashText() {
    const seq = ++textSeq, bytes = H.utf8(textValue());
    eolInfo();
    const res = {};
    for (const a of H.ALGS) res[a] = await H.digest(a, bytes);
    if (seq !== textSeq) return;
    textRes = res; textLen = bytes.length;
    renderText(); compare(); hmac();
  }
  function renderText() {
    const ul = $('hashes'); ul.textContent = '';
    $('bytes').textContent = Core.t('bytes', { n: new Intl.NumberFormat(Core.lang).format(textLen) });
    for (const a of H.ALGS) if (textRes[a]) ul.append(hashRow(a, textRes[a]));
  }
  function compare() {
    const out = $('cmpOut'), r = H.compare($('expected').value, textRes);
    out.className = 'st' + (r ? (r.match ? ' ok' : ' bad') : '');
    out.textContent = !$('expected').value.trim() ? '' : !r ? Core.t('cmpUnknown') : Core.t(r.match ? 'cmpMatch' : 'cmpNo', { alg: H.NAMES[r.alg] });
  }

  /* ---- fișiere (Pro) ---- */
  function wanted(f) {
    const s = new Set([$('fileAlg').value]), e = H.entryFor(entries, f.file.name);
    if (e) s.add(e.alg);
    return [...s].filter(a => !f.res[a]);
  }
  async function run() {
    if (busy || !isPro) return;
    busy = true; stopReq = false;
    files.forEach(f => { f.stopped = false; });
    $('fileStop').classList.remove('hidden');
    for (const f of files) {
      const need = wanted(f);
      if (!need.length || f.err) continue;
      const hs = need.map(H.createHasher), total = f.file.size;
      $('progBox').classList.remove('hidden');
      try {
        for (let off = 0; off < total && !stopReq;) {
          const buf = new Uint8Array(await f.file.slice(off, off + CHUNK).arrayBuffer());
          for (const h of hs) h.update(buf);
          off += buf.length;
          $('prog').value = off / total;
          $('progTxt').textContent = Core.t('hashing', { name: f.file.name, p: Math.floor(off / total * 100) });
        }
        if (stopReq) { f.stopped = true; break; }
        need.forEach((a, i) => { f.res[a] = hs[i].digest(); });
      } catch (e) { f.err = true; }
      renderFiles();
    }
    busy = false;
    $('fileStop').classList.add('hidden'); $('progBox').classList.add('hidden');
    renderFiles();
    if (!stopReq && files.some(f => !f.err && wanted(f).length)) run(); // setările s-au schimbat între timp
  }
  function renderFiles() {
    const box = $('fileList'); box.textContent = '';
    for (const f of files) {
      const d = el('div', 'file'), ul = el('ul', 'hl');
      d.append(el('div', 'fn', f.file.name + ' · ' + size(f.file.size)));
      for (const a of H.ALGS) if (f.res[a]) ul.append(hashRow(a, f.res[a]));
      d.append(ul);
      const e = H.entryFor(entries, f.file.name), st = el('p', 'st');
      if (f.err) { st.textContent = Core.t('readErr'); st.classList.add('bad'); }
      else if (e && f.res[e.alg]) {
        const ok = H.toHex(f.res[e.alg]) === e.hash;
        st.textContent = Core.t(ok ? 'fileOk' : 'fileBad', { alg: H.NAMES[e.alg] }); st.classList.add(ok ? 'ok' : 'bad');
      } else if (f.stopped) st.textContent = Core.t('stopped');
      else if (entries.length && !e) { st.textContent = Core.t('fileNoEntry'); st.classList.add('muted'); }
      if (st.textContent) d.append(st);
      box.append(d);
    }
  }
  const SUMS_FILE = /\.(md5|sha1|sha256|sha384|sha512)$|sums?(\.txt)?$/i;
  async function addFiles(list) {
    if (!isPro) return;
    for (const file of list) {
      if (SUMS_FILE.test(file.name) && file.size < 1048576) {
        const t = await file.text();
        if (H.parseSums(t).length) {
          $('sums').value = ($('sums').value.trim() ? $('sums').value.trim() + '\n' : '') + t.trim();
          $('progTxt').textContent = Core.t('sumsLoaded', { name: file.name });
          sumsChanged(); continue;
        }
      }
      files.push({ file, res: {} });
    }
    renderFiles(); run();
  }
  function sumsChanged() { entries = H.parseSums($('sums').value); renderFiles(); run(); }

  /* ---- HMAC (Pro) ---- */
  async function hmac() {
    const out = $('hmacOut'), alg = $('hmacAlg').value, seq = ++hmacSeq;
    $('hmacName').textContent = 'HMAC-' + H.NAMES[alg];
    if (!isPro) { out.textContent = ''; return; }
    const key = $('hmacKeyFmt').value === 'hex' ? H.fromHex($('hmacKey').value) : H.utf8($('hmacKey').value);
    if (!key) { out.textContent = Core.t('badHex'); return; }
    const r = await H.hmac(alg, key, H.utf8(textValue()));
    if (seq === hmacSeq) out.textContent = fmt(r);
  }

  /* ---- PBKDF2 (Pro) ---- */
  let kdSeq = 0, kdRes = '', kdStr = '';
  function kdClear() { kdSeq++; kdRes = kdStr = ''; $('kdOut').textContent = ''; $('kdStrOut').textContent = ''; $('kdMsg').textContent = ''; $('kdRun').disabled = !isPro; }
  async function kdRun() {
    if (!isPro) return;
    const iter = Math.floor(+$('kdIter').value), len = Math.floor(+$('kdLen').value), alg = $('kdAlg').value;
    const salt = $('kdSaltFmt').value === 'hex' ? H.fromHex($('kdSalt').value) : H.utf8($('kdSalt').value);
    kdClear();
    if (!salt) { $('kdMsg').textContent = Core.t('kdBadSalt'); return; }
    if (!salt.length) { $('kdMsg').textContent = Core.t('kdNoSalt'); return; }
    if (!(iter >= 1 && iter <= H.PBKDF2_MAX)) { $('kdMsg').textContent = Core.t('kdBadIter'); return; }
    if (!(len >= 1 && len <= 1024)) { $('kdMsg').textContent = Core.t('kdBadLen'); return; }
    const seq = kdSeq, t0 = performance.now();
    $('kdMsg').textContent = Core.t('kdBusy'); $('kdRun').disabled = true;
    try {
      const dk = await H.pbkdf2(alg, H.utf8(textValue()), salt, iter, len);
      if (seq !== kdSeq) return;
      kdRes = fmt(dk); kdStr = H.pbkdf2String(alg, iter, salt, dk);
      $('kdOut').textContent = kdRes; $('kdStrOut').textContent = kdStr;
      $('kdMsg').textContent = Core.t('kdDone', { s: new Intl.NumberFormat(Core.lang, { maximumFractionDigits: 2 }).format((performance.now() - t0) / 1000) });
    } finally { if (seq === kdSeq) $('kdRun').disabled = !isPro; }
  }

  /* ---- lot (Pro) ---- */
  let batchRows = [];
  function batch() {
    const t = $('batchOut'); t.textContent = '';
    batchRows = isPro ? H.batch($('batch').value.split('\n').slice(0, BATCH_MAX).join('\n'), $('batchAlg').value, $('fmt').value, $('upper').checked) : [];
    $('batchCount').textContent = batchRows.length ? Core.t('batchCount', { n: batchRows.length }) : '';
    for (const r of batchRows.slice(0, BATCH_SHOW)) {
      const tr = el('tr'); tr.append(el('td', null, r.line), el('td', null, r.hash)); t.append(tr);
    }
  }

  /* ---- UUID și token-uri (gratuit) ---- */
  let toks = [];
  function tokUi() { $('tokBytes').disabled = $('tokKind').value === 'uuid'; }
  function renderToks() {
    const ul = $('tokOut'); ul.textContent = '';
    toks.forEach((t, i) => { const li = el('li'); li.append(el('span', 'alg', String(i + 1)), el('code', null, t), copyBtn(() => t)); ul.append(li); });
  }
  function genToks() {
    const n = Math.min(100, Math.max(1, Math.floor(+$('tokCount').value) || 1));
    $('tokCount').value = n;
    Core.store('hashTok', JSON.stringify({ k: $('tokKind').value, b: $('tokBytes').value, n }));
    toks = H.tokens($('tokKind').value, +$('tokBytes').value, n); renderToks();
  }

  /* ---- două fișiere (Pro) ---- */
  const two = { A: null, B: null };
  async function hashTwo(side) {
    const f = two[side], alg = $('twoAlg').value;
    if (!f || f.res[alg] || f.busy) return;
    f.busy = true;
    const h = H.createHasher(alg), total = f.file.size;
    try {
      for (let off = 0; off < total;) {
        const buf = new Uint8Array(await f.file.slice(off, off + CHUNK).arrayBuffer());
        if (two[side] !== f) return;
        h.update(buf); off += buf.length;
        f.p = Math.floor(off / total * 100); renderTwo();
      }
      f.res[alg] = h.digest();
    } catch (e) { f.err = true; }
    f.busy = false; renderTwo();
    if (!f.res[$('twoAlg').value] && !f.err) hashTwo(side);
  }
  function renderTwo() {
    const alg = $('twoAlg').value;
    for (const side of ['A', 'B']) {
      const box = $('two' + side), f = two[side]; box.textContent = '';
      if (!f) continue;
      box.append(el('div', 'fn', f.file.name + ' · ' + size(f.file.size)));
      if (f.err) box.append(el('p', 'st bad', Core.t('readErr')));
      else if (f.res[alg]) { const ul = el('ul', 'hl'); ul.append(hashRow(alg, f.res[alg])); box.append(ul); }
      else box.append(el('p', 'muted', Core.t('hashing', { name: f.file.name, p: f.p || 0 })));
    }
    const r = H.compareFiles(two.A, two.B, alg), st = $('twoSt');
    st.className = 'st' + (r ? (r.same ? ' ok' : ' bad') : '');
    st.textContent = !r ? '' : r.same ? Core.t('twoSame', { alg: H.NAMES[alg] }) : r.sizeDiff ? Core.t('twoDiffSize', { alg: H.NAMES[alg], n: size(Math.abs(r.sizeDiff)) }) : Core.t('twoDiff', { alg: H.NAMES[alg] });
  }
  function setTwo(side, file) {
    if (!isPro || !file) return;
    two[side] = { file, size: file.size, res: {} }; renderTwo(); hashTwo(side);
  }

  function all() { renderText(); compare(); renderFiles(); hmac(); batch(); renderTwo(); }
  const PRO_IDS = ['fileA', 'fileB', 'twoAlg', 'files', 'fileAlg', 'fileCsv', 'fileClear', 'fileStop', 'sums', 'hmacKey', 'hmacKeyFmt', 'hmacAlg', 'hmacCopy', 'batch', 'batchAlg', 'batchCsv', 'kdSalt', 'kdSaltFmt', 'kdSaltGen', 'kdAlg', 'kdIter', 'kdLen', 'kdRun', 'kdCopy', 'kdStrCopy'];
  function lockPro() {
    PRO_IDS.forEach(id => { $(id).disabled = !isPro; });
    for (const id of ['drop', 'dropA', 'dropB']) $(id).setAttribute('aria-disabled', String(!isPro));
    all(); run();
  }

  /* ---- pornire ---- */
  for (const id of ['fileAlg', 'batchAlg', 'twoAlg']) for (const a of H.ALGS) { const o = el('option', null, H.NAMES[a]); o.value = a; $(id).append(o); }
  const keep = { eol: 'hashEol', kdAlg: 'hashKdAlg', kdIter: 'hashKdIter', text: 'hashText', expected: 'hashCmp', fmt: 'hashFmt', batch: 'hashBatch', fileAlg: 'hashFileAlg', batchAlg: 'hashBatchAlg', twoAlg: 'hashTwoAlg', hmacAlg: 'hashHmacAlg' };
  for (const id in keep) {
    const v = Core.store(keep[id]);
    if (v != null) $(id).value = v;
    if ($(id).tagName === 'SELECT' && $(id).selectedIndex < 0) $(id).selectedIndex = 0;
  }
  $('upper').checked = Core.store('hashUpper') === '1';
  $('trim').checked = Core.store('hashTrim') === '1';
  const save = id => Core.store(keep[id], $(id).value);
  function upd() { $('upper').disabled = $('fmt').value === 'base64'; }

  if (!Core.store('hashTwoAlg')) $('twoAlg').value = 'sha256';
  try { const o = JSON.parse(Core.store('hashTok') || '{}'); if (o.k) $('tokKind').value = o.k; if (o.b) $('tokBytes').value = o.b; if (o.n) $('tokCount').value = o.n; } catch (e) { /* ignorat */ }
  if ($('tokKind').selectedIndex < 0) $('tokKind').selectedIndex = 0;
  if ($('tokBytes').selectedIndex < 0) $('tokBytes').value = '32';
  Core.init(DICT, all);
  tokUi(); genToks();
  $('tokKind').addEventListener('change', () => { tokUi(); genToks(); });
  $('tokBytes').addEventListener('change', genToks);
  $('tokGen').addEventListener('click', genToks);
  $('tokCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(toks.join('\n')); $('tokCopy').textContent = Core.t('copied'); setTimeout(() => { $('tokCopy').textContent = Core.t('tokCopyAll'); }, 1200); } catch (e) { /* fără clipboard */ }
  });
  for (const side of ['A', 'B']) {
    const inp = $('file' + side), d = $('drop' + side);
    inp.addEventListener('change', e => { setTwo(side, e.target.files[0]); e.target.value = ''; });
    d.addEventListener('dragover', e => { e.preventDefault(); if (isPro) d.classList.add('over'); });
    d.addEventListener('dragleave', () => d.classList.remove('over'));
    d.addEventListener('drop', e => { e.preventDefault(); d.classList.remove('over'); setTwo(side, e.dataTransfer.files[0]); });
  }
  $('twoAlg').addEventListener('change', () => { save('twoAlg'); renderTwo(); hashTwo('A'); hashTwo('B'); });
  upd(); lockPro(); hashText();
  $('text').addEventListener('input', () => { save('text'); kdClear(); hashText(); });
  $('eol').addEventListener('change', () => { save('eol'); kdClear(); hashText(); });
  $('trim').addEventListener('change', () => { Core.store('hashTrim', $('trim').checked ? '1' : '0'); kdClear(); hashText(); });
  for (const id of ['kdSalt', 'kdSaltFmt', 'kdLen']) $(id).addEventListener('input', kdClear);
  for (const id of ['kdAlg', 'kdIter']) $(id).addEventListener('change', () => { save(id); kdClear(); });
  $('kdSaltGen').addEventListener('click', () => { if (!isPro) return; $('kdSaltFmt').value = 'hex'; $('kdSalt').value = H.toHex(H.randomBytes(16)); kdClear(); });
  $('kdRun').addEventListener('click', kdRun);
  for (const [b, get] of [['kdCopy', () => kdRes], ['kdStrCopy', () => kdStr]]) $(b).addEventListener('click', async () => {
    if (!get()) return;
    try { await navigator.clipboard.writeText(get()); $(b).textContent = Core.t('copied'); setTimeout(() => { $(b).textContent = Core.t('copy'); }, 1200); } catch (e) { /* fără clipboard */ }
  });
  $('expected').addEventListener('input', () => { save('expected'); compare(); });
  for (const id of ['fmt', 'upper']) $(id).addEventListener('change', () => { save('fmt'); Core.store('hashUpper', $('upper').checked ? '1' : '0'); upd(); kdClear(); all(); });
  $('fileAlg').addEventListener('change', () => { save('fileAlg'); renderFiles(); run(); });
  $('sums').addEventListener('input', sumsChanged);
  $('files').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
  const drop = $('drop');
  drop.addEventListener('dragover', e => { e.preventDefault(); if (isPro) drop.classList.add('over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('over'));
  drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('over'); addFiles([...e.dataTransfer.files]); });
  $('fileStop').addEventListener('click', () => { stopReq = true; });
  $('fileClear').addEventListener('click', () => { stopReq = true; files = []; $('progTxt').textContent = ''; renderFiles(); });
  $('fileCsv').addEventListener('click', () => {
    if (!isPro || !files.length) return;
    const rows = [];
    for (const f of files) {
      const e = H.entryFor(entries, f.file.name);
      for (const a of H.ALGS) if (f.res[a]) rows.push([f.file.name, f.file.size, H.NAMES[a], fmt(f.res[a]), e && e.alg === a ? e.hash : '', e && e.alg === a ? (H.toHex(f.res[a]) === e.hash ? 'match' : 'mismatch') : '']);
    }
    download('file-hashes.csv', H.toCsv(['file', 'size', 'algorithm', 'hash', 'expected', 'result'], rows));
  });
  for (const id of ['hmacKey', 'hmacKeyFmt', 'hmacAlg']) $(id).addEventListener('input', () => { if (id === 'hmacAlg') save(id); hmac(); });
  $('hmacCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('hmacOut').textContent); $('hmacCopy').textContent = Core.t('copied'); setTimeout(() => { $('hmacCopy').textContent = Core.t('copy'); }, 1200); } catch (e) { /* fără clipboard */ }
  });
  $('batch').addEventListener('input', () => { save('batch'); batch(); });
  $('batchAlg').addEventListener('change', () => { save('batchAlg'); batch(); });
  $('batchCsv').addEventListener('click', () => {
    if (!isPro || !batchRows.length) return;
    const n = H.NAMES[$('batchAlg').value];
    download('batch-hashes.csv', H.toCsv(['text', 'algorithm', 'hash'], batchRows.map(r => [r.line, n, r.hash])));
  });
  Core.wirePro(SKU, owned => { isPro = owned; lockPro(); });
})();
