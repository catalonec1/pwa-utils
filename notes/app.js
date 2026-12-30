(function () {
  'use strict';
  const SKU = 'pro';
  const FREE_MAX = 20;
  const DICT = {
    ro: { appName: 'Notițe Markdown', newNote: '+ Notiță nouă', searchPh: 'Caută în notițe', all: 'toate', count: 'Notițe: {n}', countFree: 'Notițe: {n} din {max} (Pro: nelimitat)', limit: 'Ai ajuns la {max} notițe. Pro deblochează notițe nelimitate.', untitled: 'Fără titlu', none: 'Nicio notiță găsită.',
      edit: 'Editare', preview: 'Previzualizare', split: 'Ambele', pin: '📌 Fixează', unpin: '📌 Desprinde', del: 'Șterge', delSure: 'Sigur? Apasă din nou', exportMd: 'Salvează .md', counts: '{w} cuvinte · {c} caractere', tasks: ' · sarcini {d}/{t}', saved: 'Salvat', editorPh: '# Titlu\n\nScrie aici. **aldin**, *cursiv*, - liste, - [ ] sarcini, #etichete', welcome: '# Bun venit\n\nNotițele se salvează automat pe acest dispozitiv.\n\n- **aldin**, *cursiv*, `cod`, [link](https://example.com)\n- [ ] o sarcină de bifat în previzualizare\n- #etichete pentru filtrare (Pro)\n\n| Coloană | Valoare |\n|---|--:|\n| A | 1 |',
      toolsTitle: 'Import, export și copie de siguranță', importMd: 'Importă fișiere .md/.txt', exportZip: 'Exportă toate (.zip)', backup: 'Copie de siguranță (.json)', restore: 'Restaurează din copie', imported: 'Importate: {n}', restored: 'Restaurate: {n} notițe noi', badBackup: 'Fișierul nu este o copie de siguranță validă.', tagsTitle: 'Etichete',
      tocTitle: 'Cuprins', tocNone: 'Adaugă titluri cu # ca să apară cuprinsul.', exportHtml: 'Salvează .html',
      proPitch: 'Notițe nelimitate, filtrare după #etichete, import de fișiere .md, export al tuturor notițelor ca .zip și copie de siguranță cu restaurare, export ca pagină HTML.' },
    en: { appName: 'Markdown Notes', newNote: '+ New note', searchPh: 'Search notes', all: 'all', count: 'Notes: {n}', countFree: 'Notes: {n} of {max} (Pro: unlimited)', limit: 'You have {max} notes. Pro unlocks unlimited notes.', untitled: 'Untitled', none: 'No notes found.',
      edit: 'Edit', preview: 'Preview', split: 'Both', pin: '📌 Pin', unpin: '📌 Unpin', del: 'Delete', delSure: 'Sure? Click again', exportMd: 'Save .md', counts: '{w} words · {c} characters', tasks: ' · tasks {d}/{t}', saved: 'Saved', editorPh: '# Title\n\nWrite here. **bold**, *italic*, - lists, - [ ] tasks, #tags', welcome: '# Welcome\n\nNotes are saved automatically on this device.\n\n- **bold**, *italic*, `code`, [link](https://example.com)\n- [ ] a task you can tick in the preview\n- #tags for filtering (Pro)\n\n| Column | Value |\n|---|--:|\n| A | 1 |',
      toolsTitle: 'Import, export and backup', importMd: 'Import .md/.txt files', exportZip: 'Export all (.zip)', backup: 'Backup (.json)', restore: 'Restore from backup', imported: 'Imported: {n}', restored: 'Restored: {n} new notes', badBackup: 'The file is not a valid backup.', tagsTitle: 'Tags',
      tocTitle: 'Contents', tocNone: 'Add headings with # to see the contents.', exportHtml: 'Save .html',
      proPitch: 'Unlimited notes, filter by #tags, import .md files, export all notes as a .zip, and backup with restore, export as an HTML page.' },
    ru: { appName: 'Заметки Markdown', newNote: '+ Новая заметка', searchPh: 'Поиск по заметкам', all: 'все', count: 'Заметок: {n}', countFree: 'Заметок: {n} из {max} (Pro: без ограничений)', limit: 'У вас {max} заметок. Pro снимает ограничение.', untitled: 'Без названия', none: 'Заметки не найдены.',
      edit: 'Правка', preview: 'Просмотр', split: 'Оба', pin: '📌 Закрепить', unpin: '📌 Открепить', del: 'Удалить', delSure: 'Точно? Нажмите ещё раз', exportMd: 'Сохранить .md', counts: 'слов: {w} · символов: {c}', tasks: ' · задачи {d}/{t}', saved: 'Сохранено', editorPh: '# Заголовок\n\nПишите здесь. **жирный**, *курсив*, - списки, - [ ] задачи, #метки', welcome: '# Добро пожаловать\n\nЗаметки сохраняются автоматически на этом устройстве.\n\n- **жирный**, *курсив*, `код`, [ссылка](https://example.com)\n- [ ] задача, которую можно отметить в просмотре\n- #метки для фильтра (Pro)\n\n| Столбец | Значение |\n|---|--:|\n| A | 1 |',
      toolsTitle: 'Импорт, экспорт и резервная копия', importMd: 'Импорт файлов .md/.txt', exportZip: 'Экспорт всех (.zip)', backup: 'Резервная копия (.json)', restore: 'Восстановить из копии', imported: 'Импортировано: {n}', restored: 'Восстановлено новых заметок: {n}', badBackup: 'Файл не является корректной резервной копией.', tagsTitle: 'Метки',
      tocTitle: 'Содержание', tocNone: 'Добавьте заголовки с #, чтобы увидеть содержание.', exportHtml: 'Сохранить .html',
      proPitch: 'Неограниченное число заметок, фильтр по #меткам, импорт файлов .md, экспорт всех заметок в .zip и резервная копия с восстановлением, экспорт в HTML-страницу.' }
  };
  const N = NotesKit;
  const $ = id => document.getElementById(id);
  let isPro = false, data = { v: 1, notes: [], cur: null, mode: 'split' }, tag = '', delArm = 0, saveT = 0;

  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const cur = () => data.notes.find(n => n.id === data.cur);
  function persist() { Core.store('notesData', JSON.stringify(data)); }
  function download(name, bytes, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([bytes], { type })); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function stamp(t) { return new Intl.DateTimeFormat(Core.lang, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(t)); }

  function renderList() {
    const ul = $('list'); ul.textContent = '';
    const list = N.sorted(N.search(data.notes, $('q').value, isPro ? tag : ''));
    if (!list.length) ul.append(el('li', 'muted', Core.t('none')));
    for (const n of list) {
      const li = el('li', n.id === data.cur ? 'on' : null);
      const b = el('button');
      b.append(el('span', 'tt', (n.pin ? '📌 ' : '') + (N.title(n.text) || Core.t('untitled'))), el('span', 'dt', stamp(n.updated)));
      b.addEventListener('click', () => { data.cur = n.id; persist(); renderAll(); });
      li.append(b); ul.append(li);
    }
    $('count').textContent = isPro ? Core.t('count', { n: data.notes.length }) : Core.t('countFree', { n: data.notes.length, max: FREE_MAX });
    const full = !isPro && data.notes.length >= FREE_MAX;
    $('newNote').disabled = full;
    $('limit').textContent = full ? Core.t('limit', { max: FREE_MAX }) : '';
    // tags (Pro)
    const tb = $('tags'); tb.textContent = '';
    const all = [...new Set(data.notes.flatMap(n => N.tags(n.text)))].sort();
    if (tag && !all.includes(tag)) tag = '';
    const mk = (t, label) => { const c = el('button', 'chip' + (tag === t ? ' on' : ''), label); c.disabled = !isPro; c.addEventListener('click', () => { tag = t; renderList(); }); tb.append(c); };
    mk('', Core.t('all'));
    for (const t of all) mk(t, '#' + t);
  }
  function renderNote() {
    const n = cur();
    $('editor').value = n ? n.text : '';
    $('editor').disabled = !n;
    renderPreview();
    $('pin').textContent = Core.t(n && n.pin ? 'unpin' : 'pin');
    delArm = 0; $('del').textContent = Core.t('del');
  }
  function renderPreview() {
    const n = cur(), t = n ? n.text : '';
    $('preview').innerHTML = N.render(t); // render() escapes all text and allows only http(s)/mailto links
    renderToc(t);
    const c = N.counts(t);
    $('counts').textContent = Core.t('counts', { w: c.words, c: c.chars }) + (c.tasks ? Core.t('tasks', { d: c.done, t: c.tasks }) : '');
  }
  function setMode(m) {
    data.mode = m; persist();
    const w = $('work');
    w.dataset.mode = m;
    for (const b of document.querySelectorAll('#modes button')) b.setAttribute('aria-selected', String(b.dataset.m === m));
  }
  function renderAll() { renderList(); renderNote(); }

  function newNote(text) {
    if (!isPro && data.notes.length >= FREE_MAX) return null;
    const n = { id: uid(), text: text || '', pin: false, created: Date.now(), updated: Date.now() };
    data.notes.push(n); data.cur = n.id; persist();
    return n;
  }

  async function importFiles(files) {
    if (!isPro) return;
    let k = 0;
    for (const f of files) { const n = newNote(await f.text()); if (n) { n.updated = f.lastModified || Date.now(); k++; } }
    persist(); renderAll();
    $('toolMsg').textContent = Core.t('imported', { n: k });
  }
  async function restore(file) {
    if (!isPro || !file) return;
    const list = N.parseBackup(await file.text());
    if (!list) { $('toolMsg').textContent = Core.t('badBackup'); return; }
    const have = new Set(data.notes.map(n => n.id + '|' + n.text));
    let k = 0;
    for (const n of list) if (!have.has(n.id + '|' + n.text)) { if (data.notes.some(x => x.id === n.id)) n.id = uid(); data.notes.push(n); k++; }
    persist(); renderAll();
    $('toolMsg').textContent = Core.t('restored', { n: k });
  }

  function renderToc(t) {
    const ul = $('toc'); ul.textContent = '';
    const o = N.outline(t);
    if (!o.length) { ul.append(el('li', 'muted', Core.t('tocNone'))); return; }
    const min = Math.min(...o.map(h => h.level));
    for (const h of o) {
      const li = el('li'), b = el('button', null, h.text);
      li.style.paddingLeft = ((h.level - min) * 14) + 'px';
      b.addEventListener('click', () => {
        const ed = $('editor'), lines = ed.value.split('\n');
        let pos = 0; for (let k = 0; k < h.line && k < lines.length; k++) pos += lines[k].length + 1;
        if (!ed.closest('.hidden') && getComputedStyle(ed).display !== 'none') { ed.focus(); ed.setSelectionRange(pos, pos + (lines[h.line] || '').length); ed.scrollTop = Math.max(0, h.line * (ed.scrollHeight / Math.max(1, lines.length)) - 40); }
        const hs = $('preview').querySelectorAll('h1,h2,h3,h4,h5,h6'), tgt = hs[o.indexOf(h)];
        if (tgt && tgt.scrollIntoView) tgt.scrollIntoView({ block: 'start', behavior: 'smooth' });
      });
      li.append(b); ul.append(li);
    }
  }
  function setPro(owned) {
    isPro = owned;
    for (const id of ['importMd', 'exportZip', 'backup', 'restore', 'exportHtml']) $(id).disabled = !owned;
    renderList();
  }

  function init() {
    Core.init(DICT, () => { $('editor').placeholder = Core.t('editorPh'); setMode(data.mode || 'split'); renderAll(); });
    try { const d = JSON.parse(Core.store('notesData') || 'null'); if (d && Array.isArray(d.notes)) data = Object.assign(data, d); } catch (e) { /* new */ }
    if (!data.notes.length) { const n = newNote(Core.t('welcome')); n.updated = Date.now(); }
    if (!cur()) data.cur = N.sorted(data.notes)[0].id;
    $('editor').placeholder = Core.t('editorPh');
    $('newNote').addEventListener('click', () => { if (newNote('')) { renderAll(); $('editor').focus(); } });
    $('q').addEventListener('input', renderList);
    $('editor').addEventListener('input', () => {
      const n = cur(); if (!n) return;
      n.text = $('editor').value; n.updated = Date.now();
      renderPreview();
      clearTimeout(saveT); saveT = setTimeout(() => { persist(); renderList(); $('saved').textContent = Core.t('saved'); setTimeout(() => { $('saved').textContent = ''; }, 1200); }, 300);
    });
    $('preview').addEventListener('click', e => {
      const box = e.target.closest('input[type=checkbox][data-line]');
      const n = cur();
      if (!box || !n) return;
      n.text = N.toggleTask(n.text, +box.dataset.line); n.updated = Date.now(); persist();
      $('editor').value = n.text; renderPreview(); renderList();
    });
    for (const b of document.querySelectorAll('#modes button')) b.addEventListener('click', () => setMode(b.dataset.m));
    $('pin').addEventListener('click', () => { const n = cur(); if (!n) return; n.pin = !n.pin; persist(); renderAll(); });
    $('del').addEventListener('click', () => {
      const n = cur(); if (!n) return;
      if (!delArm) { delArm = 1; $('del').textContent = Core.t('delSure'); setTimeout(() => { delArm = 0; $('del').textContent = Core.t('del'); }, 3000); return; }
      data.notes = data.notes.filter(x => x.id !== n.id);
      if (!data.notes.length) newNote('');
      data.cur = N.sorted(data.notes)[0].id; persist(); renderAll();
    });
    $('exportMd').addEventListener('click', () => { const n = cur(); if (n) download(N.fileName(n.text, new Set()), n.text, 'text/markdown'); });
    $('exportHtml').addEventListener('click', () => { const n = cur(); if (!isPro || !n) return; download(N.fileName(n.text, new Set()).replace(/\.md$/, '.html'), N.toHtml(n.text, { lang: Core.lang, theme: document.documentElement.dataset.theme }), 'text/html'); });
    $('importMd').addEventListener('change', e => { importFiles([...e.target.files]); e.target.value = ''; });
    $('exportZip').addEventListener('click', () => { if (!isPro) return; const used = new Set(); download('notes.zip', N.zip(N.sorted(data.notes).map(n => ({ name: N.fileName(n.text, used), data: n.text }))), 'application/zip'); });
    $('backup').addEventListener('click', () => { if (isPro) download('notes-backup.json', JSON.stringify({ app: 'stelar-notes', v: 1, notes: data.notes }, null, 1), 'application/json'); });
    $('restore').addEventListener('change', e => { restore(e.target.files[0]); e.target.value = ''; });
    setMode(data.mode || 'split');
    renderAll();
    Core.wirePro(SKU, setPro);
  }
  init();
})();
