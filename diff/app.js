(function () {
  'use strict';
  const SKU = 'pro';
  const DICT = {
    ro: { appName: 'Comparare texte', original: 'Original', changed: 'Modificat', phA: 'Lipește textul vechi', phB: 'Lipește textul nou', swap: '⇄ Inversează', view: 'Afișare', vSide: 'alăturat', vUni: 'unificat', same: 'Textele sunt identice.', stats: '+{add} adăugate · −{del} șterse · {same} la fel', empty: 'Lipește două texte pentru a le compara.',
      optsTitle: 'Opțiuni de comparare', ws: 'Ignoră spațiile', ic: 'Ignoră majusculele', blank: 'Ignoră liniile goale', gran: 'Detaliu', gWord: 'cuvinte', gChar: 'caractere', only: 'Doar schimbările (cu 3 linii de context)', skipped: '… {n} linii la fel …',
      filesTitle: 'Compară fișiere', fileA: 'Fișierul original: trage-l aici sau apasă', fileB: 'Fișierul modificat: trage-l aici sau apasă', patchTitle: 'Patch unificat', savePatch: 'Salvează .diff', copyPatch: 'Copiază patch-ul',
      prevCh: '▲ Schimbarea anterioară', nextCh: '▼ Schimbarea următoare', navPos: 'Schimbarea {i} din {n}', navNone: 'Nicio schimbare', apTitle: 'Aplică un patch', apHint: 'Lipește un .diff unificat: se aplică pe textul Original, chiar dacă liniile s-au mutat puțin.', apPh: '--- a\n+++ b\n@@ -1,3 +1,3 @@', apRun: 'Aplică pe Original', apUse: 'Folosește ca Modificat', apOk: 'Aplicate {n} din {m} blocuri.', apOff: 'Bloc {h} mutat cu {by} linii.', apFail: 'Nu s-au putut aplica blocurile: {list}.', apBad: 'Nu am găsit niciun bloc @@ în patch.',
      proPitch: 'Ignoră spațiile, majusculele și liniile goale, diferențe la nivel de caracter, doar schimbările cu context, comparare de fișiere și export ca patch unificat (.diff), aplicarea unui patch.' },
    en: { appName: 'Text Diff', original: 'Original', changed: 'Changed', phA: 'Paste the old text', phB: 'Paste the new text', swap: '⇄ Swap', view: 'View', vSide: 'side by side', vUni: 'unified', same: 'The texts are identical.', stats: '+{add} added · −{del} removed · {same} unchanged', empty: 'Paste two texts to compare them.',
      optsTitle: 'Compare options', ws: 'Ignore whitespace', ic: 'Ignore case', blank: 'Ignore blank lines', gran: 'Detail', gWord: 'words', gChar: 'characters', only: 'Only changes (with 3 lines of context)', skipped: '… {n} unchanged lines …',
      filesTitle: 'Compare files', fileA: 'Original file: drop it here or click', fileB: 'Changed file: drop it here or click', patchTitle: 'Unified patch', savePatch: 'Save .diff', copyPatch: 'Copy patch',
      prevCh: '▲ Previous change', nextCh: '▼ Next change', navPos: 'Change {i} of {n}', navNone: 'No changes', apTitle: 'Apply a patch', apHint: 'Paste a unified .diff: it is applied to the Original text, even if the lines moved a little.', apPh: '--- a\n+++ b\n@@ -1,3 +1,3 @@', apRun: 'Apply to Original', apUse: 'Use as Changed', apOk: 'Applied {n} of {m} hunks.', apOff: 'Hunk {h} moved by {by} lines.', apFail: 'Could not apply hunks: {list}.', apBad: 'No @@ hunk found in the patch.',
      proPitch: 'Ignore whitespace, case and blank lines, character-level differences, only changes with context, compare files and export a unified patch (.diff), applying a patch.' },
    ru: { appName: 'Сравнение текстов', original: 'Исходный', changed: 'Изменённый', phA: 'Вставьте старый текст', phB: 'Вставьте новый текст', swap: '⇄ Поменять', view: 'Вид', vSide: 'рядом', vUni: 'единый', same: 'Тексты одинаковые.', stats: '+{add} добавлено · −{del} удалено · {same} без изменений', empty: 'Вставьте два текста, чтобы сравнить их.',
      optsTitle: 'Параметры сравнения', ws: 'Игнорировать пробелы', ic: 'Игнорировать регистр', blank: 'Игнорировать пустые строки', gran: 'Детали', gWord: 'слова', gChar: 'символы', only: 'Только изменения (с 3 строками контекста)', skipped: '… строк без изменений: {n} …',
      filesTitle: 'Сравнить файлы', fileA: 'Исходный файл: перетащите сюда или нажмите', fileB: 'Изменённый файл: перетащите сюда или нажмите', patchTitle: 'Единый патч', savePatch: 'Сохранить .diff', copyPatch: 'Копировать патч',
      prevCh: '▲ Предыдущее изменение', nextCh: '▼ Следующее изменение', navPos: 'Изменение {i} из {n}', navNone: 'Нет изменений', apTitle: 'Применить патч', apHint: 'Вставьте unified .diff: он применяется к исходному тексту, даже если строки немного сдвинулись.', apPh: '--- a\n+++ b\n@@ -1,3 +1,3 @@', apRun: 'Применить к исходному', apUse: 'Сделать изменённым', apOk: 'Применено блоков: {n} из {m}.', apOff: 'Блок {h} сдвинут на {by} строк.', apFail: 'Не удалось применить блоки: {list}.', apBad: 'В патче нет блоков @@.',
      proPitch: 'Игнорирование пробелов, регистра и пустых строк, различия по символам, только изменения с контекстом, сравнение файлов и экспорт единого патча (.diff), применение патча.' }
  };
  const D = DiffKit;
  const $ = id => document.getElementById(id);
  const LIMIT = 5000; // rows drawn
  let isPro = false, rows = [], names = { a: 'a', b: 'b' }, timer = 0;

  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function frag(parts, cls) { const s = el('span'); for (const [t, c] of parts) s.append(c ? el('mark', cls, t) : document.createTextNode(t)); return s; }
  const opts = () => isPro ? { ws: $('ws').checked, ic: $('ic').checked, blank: $('blank').checked } : {};
  const gran = () => isPro && $('gran').value === 'char' ? 'char' : 'word';

  /* rows to draw: everything, or only changes with 3 lines of context (Pro) */
  function visible(list, key) {
    if (!(isPro && $('only').checked)) return list;
    const ch = list.map(key), out = [];
    let gap = 0;
    for (let i = 0; i < list.length; i++) {
      let near = false;
      for (let k = Math.max(0, i - 3); k <= Math.min(list.length - 1, i + 3) && !near; k++) near = ch[k];
      if (near) { if (gap) out.push({ gap }); gap = 0; out.push(list[i]); } else gap++;
    }
    if (gap) out.push({ gap });
    return out;
  }
  function gapRow(n, cols) { const tr = el('tr', 'gap'), td = el('td', null, Core.t('skipped', { n })); td.colSpan = cols; tr.append(td); return tr; }

  function render() {
    const out = $('out'), st = $('stats');
    out.textContent = '';
    const a = $('a').value, b = $('b').value;
    Core.store('diffState', JSON.stringify({ a: a.length < 200000 ? a : '', b: b.length < 200000 ? b : '', view: $('view').value }));
    if (!a && !b) { st.textContent = Core.t('empty'); st.className = 'muted'; renderPatch(); return; }
    rows = D.diffLines(a, b, opts());
    const s = D.stats(rows);
    st.textContent = s.add || s.del ? Core.t('stats', s) : Core.t('same');
    st.className = s.add || s.del ? 'st' : 'st ok';
    const tbl = el('table', 'diff');
    if ($('view').value === 'side') {
      const ps = visible(D.pairs(rows), p => p.l !== p.r);
      for (const p of ps.slice(0, LIMIT)) {
        if (p.gap) { tbl.append(gapRow(p.gap, 4)); continue; }
        const tr = el('tr');
        if (p.l === p.r) { tr.append(el('td', 'n', p.l.a), el('td', 'c', p.l.old), el('td', 'n', p.r.b), el('td', 'c', p.r.text)); }
        else {
          const inl = p.l && p.r ? D.inline(p.l.text, p.r.text, gran()) : null;
          const L = el('td', p.l ? 'c del' : 'c none'), R = el('td', p.r ? 'c ins' : 'c none');
          if (p.l) L.append(inl ? frag(inl.a, 'd') : document.createTextNode(p.l.text));
          if (p.r) R.append(inl ? frag(inl.b, 'i') : document.createTextNode(p.r.text));
          tr.append(el('td', 'n', p.l ? p.l.a : ''), L, el('td', 'n', p.r ? p.r.b : ''), R);
        }
        tbl.append(tr);
      }
      tbl.classList.add('side');
    } else {
      const vr = visible(rows, r => r.t !== '=');
      for (let i = 0; i < Math.min(vr.length, LIMIT); i++) {
        const r = vr[i];
        if (r.gap) { tbl.append(gapRow(r.gap, 3)); continue; }
        const tr = el('tr', r.t === '-' ? 'del' : r.t === '+' ? 'ins' : null), c = el('td', 'c');
        // pair a removed line with the added line right after it for word marks
        const nx = vr[i + 1], pv = vr[i - 1];
        if (r.t === '-' && nx && nx.t === '+') c.append(frag(D.inline(r.text, nx.text, gran()).a, 'd'));
        else if (r.t === '+' && pv && pv.t === '-') c.append(frag(D.inline(pv.text, r.text, gran()).b, 'i'));
        else c.textContent = r.t === '=' ? r.old : r.text;
        tr.append(el('td', 'n', r.a || ''), el('td', 'n', r.b || ''), (() => { c.prepend(el('span', 'sg', r.t === '=' ? ' ' : r.t === '-' ? '−' : '+')); return c; })());
        tbl.append(tr);
      }
    }
    out.append(tbl);
    marks = [...tbl.querySelectorAll('tr')].filter(tr => tr.querySelector('.del,.ins') || tr.classList.contains('del') || tr.classList.contains('ins'));
    // one stop per block of adjacent changed rows
    marks = marks.filter(tr => !(tr.previousElementSibling && marks.includes(tr.previousElementSibling)));
    navAt = -1; navShow();
    renderPatch();
  }
  let marks = [], navAt = -1;
  function navShow() {
    $('navPos').textContent = !marks.length ? Core.t('navNone') : navAt < 0 ? Core.t('navPos', { i: '–', n: marks.length }) : Core.t('navPos', { i: navAt + 1, n: marks.length });
    $('prevCh').disabled = $('nextCh').disabled = !marks.length;
  }
  function navGo(d) {
    if (!marks.length) return;
    if (navAt >= 0) marks[navAt].classList.remove('cur');
    navAt = navAt < 0 ? (d > 0 ? 0 : marks.length - 1) : (navAt + d + marks.length) % marks.length;
    const tr = marks[navAt]; tr.classList.add('cur');
    if (tr.scrollIntoView) tr.scrollIntoView({ block: 'center', behavior: 'smooth' });
    navShow();
  }
  function runApply() {
    if (!isPro) return;
    const r = D.applyPatch($('a').value, $('apIn').value), msg = $('apMsg');
    Core.store('diffApply', $('apIn').value.length < 200000 ? $('apIn').value : '');
    if (!r) { msg.textContent = Core.t('apBad'); msg.className = 'st'; $('apOut').textContent = ''; return; }
    const m = r.applied + r.failed.length, bits = [Core.t('apOk', { n: r.applied, m })];
    for (const o of r.offsets) bits.push(Core.t('apOff', { h: o.hunk, by: (o.by > 0 ? '+' : '') + o.by }));
    if (r.failed.length) bits.push(Core.t('apFail', { list: r.failed.join(', ') }));
    msg.textContent = bits.join(' '); msg.className = r.failed.length ? 'st' : 'st ok';
    $('apOut').textContent = r.text;
  }
  function renderPatch() {
    $('patch').textContent = isPro ? D.unified(rows, names.a, names.b) : '';
  }
  const later = () => { clearTimeout(timer); timer = setTimeout(render, 150); };

  async function loadFile(side, file) {
    if (!isPro || !file) return;
    $(side).value = await file.text();
    names[side] = file.name;
    $('name' + side.toUpperCase()).textContent = file.name;
    render();
  }
  function wireDrop(side) {
    const drop = $('drop' + side.toUpperCase()), input = $('file' + side.toUpperCase());
    input.addEventListener('change', () => { loadFile(side, input.files[0]); input.value = ''; });
    drop.addEventListener('dragover', e => { e.preventDefault(); if (isPro) drop.classList.add('over'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('over'));
    drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('over'); loadFile(side, e.dataTransfer.files[0]); });
  }

  function setPro(owned) {
    isPro = owned;
    for (const id of ['ws', 'ic', 'blank', 'gran', 'only', 'fileA', 'fileB', 'savePatch', 'copyPatch', 'apIn', 'apRun', 'apUse']) $(id).disabled = !owned;
    for (const id of ['dropA', 'dropB']) $(id).setAttribute('aria-disabled', String(!owned));
    render();
  }

  function init() {
    Core.init(DICT, render);
    let st = {};
    try { st = JSON.parse(Core.store('diffState') || '{}') || {}; } catch (e) { st = {}; }
    $('a').value = st.a || ''; $('b').value = st.b || '';
    if (st.view) $('view').value = st.view;
    let o = {};
    try { o = JSON.parse(Core.store('diffOpts') || '{}') || {}; } catch (e) { o = {}; }
    for (const k of ['ws', 'ic', 'blank', 'only']) $(k).checked = !!o[k];
    if (o.gran) $('gran').value = o.gran;
    const saveOpts = () => Core.store('diffOpts', JSON.stringify({ ws: $('ws').checked, ic: $('ic').checked, blank: $('blank').checked, only: $('only').checked, gran: $('gran').value }));
    $('a').addEventListener('input', () => { names.a = 'a'; later(); });
    $('b').addEventListener('input', () => { names.b = 'b'; later(); });
    $('view').addEventListener('change', render);
    for (const id of ['ws', 'ic', 'blank', 'gran', 'only']) $(id).addEventListener('change', () => { saveOpts(); render(); });
    $('swap').addEventListener('click', () => { const t = $('a').value; $('a').value = $('b').value; $('b').value = t; names = { a: names.b, b: names.a }; render(); });
    $('clearAll').addEventListener('click', () => { $('a').value = ''; $('b').value = ''; names = { a: 'a', b: 'b' }; $('nameA').textContent = ''; $('nameB').textContent = ''; render(); });
    wireDrop('a'); wireDrop('b');
    $('prevCh').addEventListener('click', () => navGo(-1));
    $('nextCh').addEventListener('click', () => navGo(1));
    $('apIn').value = Core.store('diffApply') || '';
    $('apRun').addEventListener('click', runApply);
    $('apUse').addEventListener('click', () => { if (!isPro || !$('apOut').textContent) return; $('b').value = $('apOut').textContent; names.b = 'patched'; render(); });
    $('savePatch').addEventListener('click', () => {
      const p = $('patch').textContent; if (!isPro || !p) return;
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([p], { type: 'text/x-diff' })); a.download = 'changes.diff';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $('copyPatch').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('patch').textContent); } catch (e) { /* fără clipboard */ } });
    render();
    Core.wirePro(SKU, setPro);
  }
  init();
})();
