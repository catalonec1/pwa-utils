/* Markdown notes logic. Pure functions, no DOM.
   A small, safe Markdown renderer (all text is escaped first; links only http, https and mailto),
   note helpers, tags, search, and a store-only ZIP writer for exporting all notes. */
(function (global) {
  'use strict';
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const safeUrl = u => /^(https?:|mailto:)/i.test(u.trim()) ? u.trim() : null;

  /* inline: code, links, bold, italic, strike, autolinks. Input is raw text, output is HTML. */
  function inline(src) {
    const codes = [];
    let s = String(src).replace(/`([^`]+)`/g, (_, c) => { codes.push('<code>' + esc(c) + '</code>'); return '\u0000' + (codes.length - 1) + '\u0000'; });
    const links = [];
    s = s.replace(/!?\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g, (m, text, url, title) => {
      const u = safeUrl(url);
      links.push(u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer"' + (title ? ' title="' + esc(title) + '"' : '') + '>' + esc(text || url) + '</a>' : esc(m));
      return '\u0001' + (links.length - 1) + '\u0001';
    });
    s = esc(s);
    s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+[^\s<).,;:!?'"])/g, (_, pre, u) => pre + '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + u + '</a>');
    s = s.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*|__(?=\S)([\s\S]*?\S)__/g, (_, a, b) => '<strong>' + (a || b) + '</strong>');
    s = s.replace(/(^|[^*\w])\*(?=\S)([^*]*?\S)\*(?!\*)|(^|[^_\w])_(?=\S)([^_]*?\S)_(?![_\w])/g, (_, p1, a, p2, b) => (p1 != null ? p1 : p2) + '<em>' + (a || b) + '</em>');
    s = s.replace(/~~(?=\S)([\s\S]*?\S)~~/g, '<del>$1</del>');
    s = s.replace(/(^|\s)#([\p{L}\p{N}_-]+)/gu, '$1<span class="tag">#$2</span>');
    s = s.replace(/ {2,}\n|\\\n/g, '<br>');
    s = s.replace(/\u0001(\d+)\u0001/g, (_, i) => links[+i]).replace(/\u0000(\d+)\u0000/g, (_, i) => codes[+i]);
    return s;
  }

  function tableRow(line) { return line.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()); }

  /* block-level Markdown → HTML. Task list items get data-line so the preview can toggle them. */
  function render(md) {
    const lines = String(md).replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    let i = 0;
    const isBlockStart = l => /^(#{1,6}\s|```|~~~|>|\s*([-*+]|\d+[.)])\s|\s*(-{3,}|\*{3,}|_{3,})\s*$)/.test(l);
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      let m;
      if ((m = /^(```|~~~)\s*([\w+-]*)/.exec(line))) {
        const fence = m[1], body = [];
        i++;
        while (i < lines.length && !lines[i].startsWith(fence)) body.push(lines[i++]);
        i++;
        out.push('<pre><code' + (m[2] ? ' class="lang-' + esc(m[2]) + '"' : '') + '>' + esc(body.join('\n')) + '</code></pre>');
        continue;
      }
      if ((m = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line))) { out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); i++; continue; }
      if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
      if (/^>/.test(line)) {
        const body = [];
        while (i < lines.length && /^>/.test(lines[i])) body.push(lines[i++].replace(/^>\s?/, ''));
        out.push('<blockquote>' + render(body.join('\n')) + '</blockquote>');
        continue;
      }
      if (/\|/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?\s*$|^\s*\|\s*:?-+:?\s*\|\s*$/.test(lines[i + 1])) {
        const head = tableRow(line), al = tableRow(lines[i + 1]).map(c => /^:-+:$/.test(c) ? 'center' : /-+:$/.test(c) ? 'right' : '');
        const st = k => al[k] ? ` style="text-align:${al[k]}"` : '';
        let h = '<table><thead><tr>' + head.map((c, k) => `<th${st(k)}>${inline(c)}</th>`).join('') + '</tr></thead><tbody>';
        i += 2;
        while (i < lines.length && /\|/.test(lines[i]) && lines[i].trim()) { const r = tableRow(lines[i++]); h += '<tr>' + head.map((_, k) => `<td${st(k)}>${inline(r[k] || '')}</td>`).join('') + '</tr>'; }
        out.push(h + '</tbody></table>');
        continue;
      }
      if (/^\s*([-*+]|\d+[.)])\s/.test(line)) { const r = list(lines, i); out.push(r.html); i = r.next; continue; }
      const para = [];
      while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) para.push(lines[i++]);
      if (!para.length) para.push(lines[i++]);
      out.push('<p>' + inline(para.join('\n')) + '</p>');
    }
    return out.join('\n');
  }
  function list(lines, start) {
    const indent = l => /^\s*/.exec(l)[0].replace(/\t/g, '    ').length;
    const base = indent(lines[start]);
    const ordered = /^\s*\d+[.)]\s/.test(lines[start]);
    const firstNum = ordered ? parseInt(/\d+/.exec(lines[start])[0], 10) : 1;
    let html = ordered ? (firstNum !== 1 ? `<ol start="${firstNum}">` : '<ol>') : '<ul>';
    let i = start;
    while (i < lines.length) {
      const l = lines[i];
      if (!l.trim()) { if (i + 1 < lines.length && /^\s*([-*+]|\d+[.)])\s/.test(lines[i + 1]) && indent(lines[i + 1]) >= base && (indent(lines[i + 1]) > base || /^\s*\d+[.)]\s/.test(lines[i + 1]) === ordered)) { i++; continue; } break; }
      const ind = indent(l);
      const m = /^\s*([-*+]|\d+[.)])\s+(.*)$/.exec(l);
      if (ind < base || (!m && ind <= base)) break;
      if (m && ind === base && /^\d/.test(m[1]) !== ordered) break;
      if (m && ind === base) {
        let text = m[2], task = /^\[([ xX])\]\s+(.*)$/.exec(text), lineNo = i;
        i++;
        const cont = [];
        while (i < lines.length && lines[i].trim() && !/^\s*([-*+]|\d+[.)])\s/.test(lines[i]) && indent(lines[i]) > base) cont.push(lines[i++].trim());
        if (cont.length) text += '\n' + cont.join('\n');
        let inner = task ? `<input type="checkbox" data-line="${lineNo}"${task[1] !== ' ' ? ' checked' : ''}> ` + inline(task[2] + (cont.length ? '\n' + cont.join('\n') : '')) : inline(text);
        if (i < lines.length && /^\s*([-*+]|\d+[.)])\s/.test(lines[i]) && indent(lines[i]) > base) { const sub = list(lines, i); inner += sub.html; i = sub.next; }
        html += (task ? '<li class="task">' : '<li>') + inner + '</li>';
      } else if (m && ind > base) { const sub = list(lines, i); html += sub.html; i = sub.next; }
      else break;
    }
    return { html: html + (ordered ? '</ol>' : '</ul>'), next: i };
  }

  /* toggles "- [ ]" ↔ "- [x]" on one line */
  function toggleTask(md, lineNo) {
    const lines = String(md).split('\n');
    if (lines[lineNo] == null) return md;
    lines[lineNo] = lines[lineNo].replace(/^(\s*(?:[-*+]|\d+[.)])\s+)\[([ xX])\]/, (_, p, c) => p + (c === ' ' ? '[x]' : '[ ]'));
    return lines.join('\n');
  }

  function title(md) {
    const first = String(md).split('\n').find(l => l.trim()) || '';
    return first.replace(/^#{1,6}\s+/, '').replace(/[*_`~]/g, '').trim().slice(0, 80);
  }
  function tags(md) {
    const set = new Set();
    String(md).replace(/```[\s\S]*?```/g, '').replace(/(^|\s)#([\p{L}\p{N}_-]*\p{L}[\p{L}\p{N}_-]*)/gu, (_, p, t) => { set.add(t.toLowerCase()); return ''; });
    return [...set].sort();
  }
  function counts(md) {
    const t = String(md);
    return { words: (t.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length, chars: [...t].length, tasks: (t.match(/^\s*(?:[-*+]|\d+[.)])\s+\[[ xX]\]/gm) || []).length, done: (t.match(/^\s*(?:[-*+]|\d+[.)])\s+\[[xX]\]/gm) || []).length };
  }
  /* search: every word must appear (case and diacritics ignored) */
  const fold = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function search(notes, q, tag) {
    const words = fold(q).split(/\s+/).filter(Boolean);
    return notes.filter(n => (!tag || tags(n.text).includes(tag)) && words.every(w => fold(n.text).includes(w)));
  }
  /* pinned first, then most recently changed */
  /* headings outside code fences: [{ level, text, line }] (line counted from 0) */
  function outline(md) {
    const out = [], lines = String(md).replace(/\r\n?/g, '\n').split('\n');
    let fence = null;
    lines.forEach((l, i) => {
      const f = /^(```|~~~)/.exec(l);
      if (f) { fence = fence ? (l.startsWith(fence) ? null : fence) : f[1]; return; }
      if (fence) return;
      const m = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(l);
      if (m && m[2]) out.push({ level: m[1].length, text: m[2].replace(/[*_`~]/g, ''), line: i });
    });
    return out;
  }
  /* a standalone HTML page for one note (same safe renderer as the preview) */
  function toHtml(md, opt) {
    opt = opt || {};
    const t = esc(title(md) || 'Note'), dark = opt.theme === 'dark';
    return '<!DOCTYPE html>\n<html lang="' + esc(opt.lang || 'en') + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + t + '</title>\n<style>body{max-width:760px;margin:32px auto;padding:0 16px;font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;' + (dark ? 'background:#16181d;color:#e6e6e6' : 'background:#fff;color:#1d1f24') + '}a{color:' + (dark ? '#8ab4f8' : '#1a56c4') + '}pre,code{font-family:ui-monospace,Consolas,monospace;background:' + (dark ? '#23262d' : '#f2f3f5') + ';border-radius:4px}pre{padding:10px;overflow:auto}code{padding:1px 4px}pre code{padding:0}blockquote{margin:0;padding-left:12px;border-left:3px solid #888;color:#888}table{border-collapse:collapse}td,th{border:1px solid #8886;padding:4px 8px}img{max-width:100%}</style></head>\n<body>\n' + render(md) + '\n</body></html>\n';
  }

  function sorted(notes) { return notes.slice().sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0) || b.updated - a.updated); }

  function fileName(t, used) {
    let base = (title(t) || 'note').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60) || 'note';
    let name = base + '.md', k = 2;
    while (used.has(name.toLowerCase())) name = base + ' (' + k++ + ').md';
    used.add(name.toLowerCase());
    return name;
  }

  /* ---- store-only ZIP (no compression), UTF-8 names ---- */
  const CRC = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
  function crc32(b) { let c = -1; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; }
  function zip(files, date) {
    const enc = new TextEncoder(), parts = [], central = [];
    const d = date || new Date();
    const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    let off = 0;
    for (const f of files) {
      const name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, dosTime, true); h.setUint16(12, dosDate, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true);
      h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(new Uint8Array(h.buffer), name, data);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, dosTime, true); c.setUint16(14, dosDate, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
      c.setUint16(28, name.length, true); c.setUint32(42, off, true);
      central.push(new Uint8Array(c.buffer), name);
      off += 30 + name.length + data.length;
    }
    const csize = central.reduce((s, p) => s + p.length, 0);
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csize, true); e.setUint32(16, off, true);
    const all = parts.concat(central, [new Uint8Array(e.buffer)]), out = new Uint8Array(all.reduce((s, p) => s + p.length, 0));
    let o = 0;
    for (const p of all) { out.set(p, o); o += p.length; }
    return out;
  }

  /* backup JSON → validated notes */
  function parseBackup(text) {
    let d;
    try { d = JSON.parse(text); } catch (e) { return null; }
    const list = Array.isArray(d) ? d : d && Array.isArray(d.notes) ? d.notes : null;
    if (!list) return null;
    return list.filter(n => n && typeof n.text === 'string').map(n => ({ id: String(n.id || Math.random().toString(36).slice(2)), text: n.text, pin: !!n.pin, created: +n.created || Date.now(), updated: +n.updated || Date.now() }));
  }

  const api = { esc, inline, render, toggleTask, title, tags, counts, search, sorted, fileName, crc32, zip, parseBackup, fold, outline, toHtml };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.NotesKit = api;
})(typeof window !== 'undefined' ? window : globalThis);
