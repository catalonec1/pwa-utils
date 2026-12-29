/* Base64 / URL / HTML / hex encoder logic. Pure functions, no DOM (Web Crypto only for JWT verify). */
(function (global) {
  'use strict';
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const REV = {};
  for (let i = 0; i < 64; i++) REV[A[i]] = i;
  REV['-'] = 62; REV['_'] = 63;

  const enc = new TextEncoder();
  const utf8 = s => enc.encode(s);
  function utf8dec(bytes) {
    try { return { text: new TextDecoder('utf-8', { fatal: true }).decode(bytes), ok: true }; }
    catch (e) { return { text: new TextDecoder('utf-8').decode(bytes), ok: false }; }
  }

  function b64enc(bytes, url, pad) {
    let out = '';
    for (let i = 0; i < bytes.length; i += 3) {
      const n = (bytes[i] << 16) | ((bytes[i + 1] || 0) << 8) | (bytes[i + 2] || 0);
      out += A[(n >> 18) & 63] + A[(n >> 12) & 63] + (i + 1 < bytes.length ? A[(n >> 6) & 63] : '=') + (i + 2 < bytes.length ? A[n & 63] : '=');
    }
    if (url) out = out.replace(/\+/g, '-').replace(/\//g, '_');
    if (pad === false || (url && pad !== true)) out = out.replace(/=+$/, '');
    return out;
  }
  /* tolerant: whitespace, data: prefix, URL-safe alphabet and missing padding are accepted */
  function b64dec(str) {
    let s = String(str).trim().replace(/^data:[^,]*;base64,/i, '').replace(/\s+/g, '');
    if (/[^A-Za-z0-9+/\-_=]/.test(s)) { const m = /[^A-Za-z0-9+/\-_=]/.exec(s); return { error: 'char', ch: m[0], pos: m.index }; }
    s = s.replace(/=+$/, '');
    if (s.includes('=')) return { error: 'pad' };
    if (s.length % 4 === 1) return { error: 'len' };
    const out = new Uint8Array(Math.floor(s.length * 3 / 4));
    let o = 0, buf = 0, bits = 0;
    for (const c of s) {
      buf = (buf << 6) | REV[c]; bits += 6;
      if (bits >= 8) { bits -= 8; out[o++] = (buf >> bits) & 255; }
    }
    return { bytes: out };
  }

  function hexEnc(bytes, sep, upper) {
    const h = Array.from(bytes, b => b.toString(16).padStart(2, '0')).join(sep || '');
    return upper ? h.toUpperCase() : h;
  }
  function hexDec(str) {
    const s = String(str).replace(/0x/gi, '').replace(/[\s:,\-]/g, '');
    if (/[^0-9a-f]/i.test(s)) return { error: 'char', ch: /[^0-9a-f]/i.exec(s)[0] };
    if (s.length % 2) return { error: 'len' };
    const out = new Uint8Array(s.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(s.substr(i * 2, 2), 16);
    return { bytes: out };
  }

  /* URL: component (encodeURIComponent), full URL (encodeURI), form (spaces as +) */
  function urlEnc(s, mode) {
    if (mode === 'full') return encodeURI(s);
    const c = encodeURIComponent(s).replace(/[!'()*]/g, ch => '%' + ch.charCodeAt(0).toString(16).toUpperCase());
    return mode === 'form' ? c.replace(/%20/g, '+') : c;
  }
  function urlDec(s, mode) {
    try { return { text: decodeURIComponent(mode === 'form' ? s.replace(/\+/g, ' ') : s) }; }
    catch (e) { const m = /%(?![0-9a-f]{2})|%[0-9a-f]{2}/i.exec(s); return { error: 'url', pos: m ? m.index : 0 }; }
  }
  /* query string → [[key, value]] */
  function query(s) {
    const q = String(s).replace(/^[^?]*\?/, '').replace(/#.*$/, '');
    if (!q) return [];
    return q.split('&').filter(Boolean).map(p => { const i = p.indexOf('='); const k = i < 0 ? p : p.slice(0, i), v = i < 0 ? '' : p.slice(i + 1); const d = x => { try { return decodeURIComponent(x.replace(/\+/g, ' ')); } catch (e) { return x; } }; return [d(k), d(v)]; });
  }

  const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', copy: '©', reg: '®', trade: '™', hellip: '…', mdash: '—', ndash: '–', laquo: '«', raquo: '»', euro: '€', deg: '°', times: '×', divide: '÷', middot: '·', bull: '•', sect: '§', para: '¶', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”' };
  function htmlEnc(s, all) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
      .replace(all ? /[^\x00-\x7f]/gu : /(?!)/g, c => '&#' + c.codePointAt(0) + ';');
  }
  function htmlDec(s) {
    return String(s).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') { const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1); return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : m; }
      return NAMED[e.toLowerCase()] != null ? NAMED[e.toLowerCase()] : m;
    });
  }
  /* \uXXXX escapes (JSON/JS/Java style) */
  function uniEnc(s) { return Array.from(String(s), c => { const n = c.codePointAt(0); if (n < 128) return c; if (n < 0x10000) return '\\u' + n.toString(16).padStart(4, '0'); const h = Math.floor((n - 0x10000) / 0x400) + 0xd800, l = ((n - 0x10000) % 0x400) + 0xdc00; return '\\u' + h.toString(16) + '\\u' + l.toString(16); }).join(''); }
  function uniDec(s) { return String(s).replace(/\\u\{([0-9a-f]+)\}|\\u([0-9a-f]{4})|\\x([0-9a-f]{2})/gi, (m, a, b, c) => { const n = parseInt(a || b || c, 16); return a ? String.fromCodePoint(n) : String.fromCharCode(n); }); }

  /* JWT: header.payload.signature (no verification here) */
  function jwtDecode(token) {
    const t = String(token).trim().replace(/^Bearer\s+/i, '');
    const p = t.split('.');
    if (p.length !== 3) return { error: 'parts' };
    const part = x => { const d = b64dec(x); if (d.error) return null; const u = utf8dec(d.bytes); try { return JSON.parse(u.text); } catch (e) { return null; } };
    const header = part(p[0]), payload = part(p[1]);
    if (!header || !payload) return { error: 'json' };
    return { header, payload, signature: p[2], signingInput: p[0] + '.' + p[1] };
  }
  const CLAIMS = ['exp', 'nbf', 'iat', 'auth_time'];
  function jwtTimes(payload, now) {
    const out = [];
    for (const k of CLAIMS) if (typeof payload[k] === 'number') out.push({ claim: k, ms: payload[k] * 1000 });
    const exp = typeof payload.exp === 'number' ? payload.exp * 1000 : null, nbf = typeof payload.nbf === 'number' ? payload.nbf * 1000 : null;
    const state = exp != null && now >= exp ? 'expired' : nbf != null && now < nbf ? 'notYet' : exp != null ? 'valid' : 'noExp';
    return { times: out, state };
  }
  async function jwtVerify(token, secret, secretIsB64) {
    const j = jwtDecode(token);
    if (j.error) return { error: j.error };
    const alg = j.header.alg, hash = { HS256: 'SHA-256', HS384: 'SHA-384', HS512: 'SHA-512' }[alg];
    if (!hash) return { error: 'alg', alg };
    let key = secretIsB64 ? b64dec(secret) : { bytes: utf8(secret) };
    if (key.error) return { error: 'secret' };
    const k = await crypto.subtle.importKey('raw', key.bytes, { name: 'HMAC', hash }, false, ['sign']);
    const sig = new Uint8Array(await crypto.subtle.sign('HMAC', k, utf8(j.signingInput)));
    return { ok: b64enc(sig, true) === j.signature.replace(/=+$/, ''), alg };
  }
  /* HMAC signing of a new token (Pro) */
  async function jwtSign(header, payload, secret) {
    const hash = { HS256: 'SHA-256', HS384: 'SHA-384', HS512: 'SHA-512' }[header.alg];
    if (!hash) return { error: 'alg' };
    const input = b64enc(utf8(JSON.stringify(header)), true) + '.' + b64enc(utf8(JSON.stringify(payload)), true);
    const k = await crypto.subtle.importKey('raw', utf8(secret), { name: 'HMAC', hash }, false, ['sign']);
    return { token: input + '.' + b64enc(new Uint8Array(await crypto.subtle.sign('HMAC', k, utf8(input))), true) };
  }

  /* file type from the first bytes */
  const MAGIC = [
    ['image/png', 'png', [0x89, 0x50, 0x4e, 0x47]], ['image/jpeg', 'jpg', [0xff, 0xd8, 0xff]], ['image/gif', 'gif', [0x47, 0x49, 0x46, 0x38]],
    ['image/webp', 'webp', [0x52, 0x49, 0x46, 0x46, -1, -1, -1, -1, 0x57, 0x45, 0x42, 0x50]], ['application/pdf', 'pdf', [0x25, 0x50, 0x44, 0x46]],
    ['application/zip', 'zip', [0x50, 0x4b, 0x03, 0x04]], ['application/gzip', 'gz', [0x1f, 0x8b]], ['image/bmp', 'bmp', [0x42, 0x4d]],
    ['image/x-icon', 'ico', [0x00, 0x00, 0x01, 0x00]], ['audio/mpeg', 'mp3', [0x49, 0x44, 0x33]], ['font/woff2', 'woff2', [0x77, 0x4f, 0x46, 0x32]], ['font/woff', 'woff', [0x77, 0x4f, 0x46, 0x46]]
  ];
  function sniff(bytes) {
    for (const [mime, ext, sig] of MAGIC) if (bytes.length >= sig.length && sig.every((b, i) => b < 0 || bytes[i] === b)) return { mime, ext };
    const head = utf8dec(bytes.slice(0, 512));
    if (head.ok) { const t = head.text.trimStart(); if (/^<svg|^<\?xml[\s\S]*<svg/i.test(t)) return { mime: 'image/svg+xml', ext: 'svg' }; if (/^[{[]/.test(t)) return { mime: 'application/json', ext: 'json' }; return { mime: 'text/plain', ext: 'txt' }; }
    return { mime: 'application/octet-stream', ext: 'bin' };
  }
  function dataUri(bytes, mime) { return 'data:' + (mime || sniff(bytes).mime) + ';base64,' + b64enc(bytes); }

  /* ---- Base32 (RFC 4648, also the "hex" alphabet) and Base58 (Bitcoin alphabet) ---- */
  const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567', B32H = '0123456789ABCDEFGHIJKLMNOPQRSTUV';
  function b32enc(bytes, hex, pad) {
    const al = hex ? B32H : B32;
    let out = '', buf = 0, bits = 0;
    for (const b of bytes) { buf = (buf << 8) | b; bits += 8; while (bits >= 5) { bits -= 5; out += al[(buf >> bits) & 31]; } buf &= (1 << bits) - 1; }
    if (bits) out += al[(buf << (5 - bits)) & 31];
    if (pad !== false) while (out.length % 8) out += '=';
    return out;
  }
  function b32dec(str, hex) {
    const al = hex ? B32H : B32;
    const s = String(str).trim().replace(/\s+/g, '').toUpperCase().replace(/=+$/, '');
    const bad = new RegExp('[^' + (hex ? '0-9A-V' : 'A-Z2-7') + ']').exec(s);
    if (bad) return { error: 'char', ch: bad[0], pos: bad.index };
    if ([1, 3, 6].includes(s.length % 8)) return { error: 'len' };
    const out = [];
    let buf = 0, bits = 0;
    for (const c of s) { buf = (buf << 5) | al.indexOf(c); bits += 5; if (bits >= 8) { bits -= 8; out.push((buf >> bits) & 255); } buf &= (1 << bits) - 1; }
    return { bytes: new Uint8Array(out) };
  }
  const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  function b58enc(bytes) {
    let zeros = 0; while (zeros < bytes.length && bytes[zeros] === 0) zeros++;
    let n = 0n; for (const b of bytes) n = n * 256n + BigInt(b);
    let out = ''; while (n > 0n) { out = B58[Number(n % 58n)] + out; n /= 58n; }
    return '1'.repeat(zeros) + out;
  }
  function b58dec(str) {
    const s = String(str).trim();
    let zeros = 0; while (zeros < s.length && s[zeros] === '1') zeros++;
    let n = 0n;
    for (let i = 0; i < s.length; i++) { const v = B58.indexOf(s[i]); if (v < 0) return { error: 'char', ch: s[i], pos: i }; n = n * 58n + BigInt(v); }
    const body = []; while (n > 0n) { body.unshift(Number(n % 256n)); n /= 256n; }
    return { bytes: new Uint8Array(zeros + body.length).map((_, i) => i < zeros ? 0 : body[i - zeros]) };
  }

  /* ---- auto-detect: what kind of encoded text is this? → candidates, most likely first ---- */
  const printable = t => !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f\ufffd]/.test(t);
  function detect(str) {
    const t = String(str || '').trim(), out = [];
    if (!t) return out;
    const add = (kind, score, text, extra) => out.push(Object.assign({ kind, score, text }, extra || {}));
    if (/^(?:Bearer\s+)?[\w-]+\.[\w-]+\.[\w-]*$/.test(t)) { const j = jwtDecode(t); if (!j.error) add('jwt', 100, JSON.stringify(j.payload, null, 2), { header: j.header }); }
    let m = /^data:([^,;]*)(?:;[^,;]*)*;base64,/i.exec(t);
    if (m) { const d = b64dec(t); if (!d.error) { const u = utf8dec(d.bytes); add('dataUri', 95, u.ok && printable(u.text) ? u.text : '', { mime: m[1] || sniff(d.bytes).mime, bytes: d.bytes.length }); } }
    if (/%[0-9a-f]{2}/i.test(t)) { const r = urlDec(t, /\+/.test(t) && !/ /.test(t) ? 'form' : 'component'); if (!r.error && r.text !== t) add('url', 80, r.text); }
    if (/&(?:#x[0-9a-f]+|#\d+|[a-z]+);/i.test(t)) { const r = htmlDec(t); if (r !== t) add('html', 78, r); }
    if (/\\u\{?[0-9a-f]{4}|\\x[0-9a-f]{2}/i.test(t)) { const r = uniDec(t); if (r !== t) add('uni', 76, r); }
    const hexs = t.replace(/^0x/i, '');
    if (/^(?:[0-9a-f]{2}(?:[\s:,-]|0x)?)+$/i.test(hexs) && hexs.replace(/[^0-9a-f]/gi, '').length >= 4) {
      const d = hexDec(t);
      if (!d.error) { const u = utf8dec(d.bytes); add('hex', u.ok && printable(u.text) ? 70 : 40, u.ok && printable(u.text) ? u.text : '', { bytes: d.bytes.length, mime: sniff(d.bytes).mime }); }
    }
    const b = t.replace(/\s+/g, '');
    if (!m && b.length >= 4 && /^[A-Za-z0-9+/\-_]+={0,2}$/.test(b) && b.length % 4 !== 1) {
      const d = b64dec(b);
      if (!d.error && d.bytes.length) {
        const u = utf8dec(d.bytes), url = /[-_]/.test(b), txt = u.ok && printable(u.text);
        const sn = sniff(d.bytes), known = !['application/octet-stream', 'text/plain'].includes(sn.mime);
        const score = txt ? (/^[a-z]+$/i.test(b) && b.length < 12 ? 30 : 75) : known ? 72 : 20;
        add(url ? 'b64url' : 'b64', score, txt ? u.text : '', { bytes: d.bytes.length, mime: sn.mime });
      }
    }
    return out.sort((x, y) => y.score - x.score);
  }

  /* one operation by name, for the text box and the batch mode */
  function run(op, text, opts) {
    opts = opts || {};
    switch (op) {
      case 'b64e': return { text: b64enc(utf8(text), opts.url, opts.pad) };
      case 'b64d': { const d = b64dec(text); if (d.error) return d; const u = utf8dec(d.bytes); return { text: u.text, binary: !u.ok, bytes: d.bytes }; }
      case 'urle': return { text: urlEnc(text, opts.urlMode) };
      case 'urld': return urlDec(text, opts.urlMode);
      case 'htmle': return { text: htmlEnc(text, opts.htmlAll) };
      case 'htmld': return { text: htmlDec(text) };
      case 'hexe': return { text: hexEnc(utf8(text), opts.hexSep, opts.upper) };
      case 'hexd': { const d = hexDec(text); if (d.error) return d; const u = utf8dec(d.bytes); return { text: u.text, binary: !u.ok, bytes: d.bytes }; }
      case 'unie': return { text: uniEnc(text) };
      case 'unid': return { text: uniDec(text) };
      case 'b32e': return { text: b32enc(utf8(text), opts.b32hex, opts.pad) };
      case 'b32d': { const d = b32dec(text, opts.b32hex); if (d.error) return d; const u = utf8dec(d.bytes); return { text: u.text, binary: !u.ok, bytes: d.bytes }; }
      case 'b58e': return { text: b58enc(utf8(text)) };
      case 'b58d': { const d = b58dec(text); if (d.error) return d; const u = utf8dec(d.bytes); return { text: u.text, binary: !u.ok, bytes: d.bytes }; }
    }
    return { error: 'op' };
  }
  function batch(op, text, opts) {
    return String(text).split(/\r?\n/).filter(l => l.length).map(l => { const r = run(op, l, opts); return { in: l, out: r.error ? null : r.text, error: r.error || null }; });
  }

  const api = { utf8, utf8dec, b64enc, b64dec, hexEnc, hexDec, urlEnc, urlDec, query, htmlEnc, htmlDec, uniEnc, uniDec, jwtDecode, jwtTimes, jwtVerify, jwtSign, sniff, dataUri, run, batch, b32enc, b32dec, b58enc, b58dec, detect };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else global.B64Kit = api;
})(typeof window !== 'undefined' ? window : globalThis);
