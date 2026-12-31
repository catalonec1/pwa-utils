window.__fill = async (app, lg, dir, pfx) => {
  const D = (await (await fetch('https://raw.githubusercontent.com/catalonec1/pwa-utils/msix-files/listing-' + app + '.json?' + Date.now())).json())[lg];
  const set = (sel, v) => { const e = document.querySelector(sel); if (!e) return sel + ' MISSING'; Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), 'value').set.call(e, v); for (const t of ['input', 'change', 'blur']) e.dispatchEvent(new Event(t, { bubbles: true })); return 'ok'; };
  const r = [set('#description-required', D.desc), set('#feature-0', D.feat), set('#shortDescription', D.short)];
  const up = async (input, path) => { const b = await (await fetch('https://raw.githubusercontent.com/catalonec1/pwa-utils/main/' + path)).blob(); const f = new File([b], path.split('/').pop(), { type: 'image/png' }); const dt = new DataTransfer(); dt.items.add(f); input.files = dt.files; input.dispatchEvent(new Event('change', { bubbles: true })); return f.size; };
  const w = ms => new Promise(z => setTimeout(z, ms));
  let ins = [...document.querySelectorAll('input[type=file]')];
  r.push(await up(ins[0], 'store/' + dir + '/' + pfx + '-1-light.png')); await w(10000);
  ins = [...document.querySelectorAll('input[type=file]')];
  r.push(await up(ins[1], 'store/' + dir + '/' + pfx + '-2-dark.png')); await w(10000);
  ins = [...document.querySelectorAll('input[type=file]')];
  const tile = ins.find(i => { let p = i; for (let k = 0; k < 4; k++) p = p && p.parentElement; return p && /App tile icon/.test(p.textContent); });
  r.push(tile ? await up(tile, 'store/' + dir + '/logo-300.png') : 'notile'); await w(8000);
  return r.join(', ');
};
'defined';
