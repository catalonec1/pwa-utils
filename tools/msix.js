/* Asks the PWABuilder Microsoft Store service for Store packages of every app.
   Runs in GitHub Actions (the service is not reachable from every network).
   Output: msix/<dir>.zip with .msixbundle + .classic.appxbundle. */
const fs = require('fs');
const path = require('path');
const cfg = require('./apps');
const ENDPOINT = 'https://pwabuilder-windows-docker.azurewebsites.net/msix/generatezip';
const OUT = path.join(__dirname, '..', 'msix');

/* The classic (Windows 10 < 1809) package must have its own, increasing version: 1.0.x keeps 1.0.0 as before,
   1.b.c becomes 1.0.(b*100+c), e.g. 1.1.0 -> 1.0.100, so it never repeats an earlier classic package. */
function classicVersion(v) {
  const [a, b, c] = v.split('.').map(Number);
  return b === 0 ? `${a}.0.0` : `${a}.0.${b * 100 + c}`;
}

async function build(a) {
  const url = cfg.baseUrl + a.dir + '/';
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', a.dir, 'manifest.webmanifest'), 'utf8'));
  const body = {
    name: a.name,
    packageId: a.packageId,
    url,
    version: cfg.version,
    allowSigning: true,
    publisher: cfg.publisher,
    generateModernPackage: true,
    classicPackage: { generate: true, version: classicVersion(cfg.version), url },
    edgeHtmlPackage: { generate: false },
    manifestUrl: url + 'manifest.webmanifest',
    startUrl: url,
    resourceLanguage: 'EN-US',
    manifest,
    images: { baseImage: url + 'icons/icon-512.png', backgroundColor: 'transparent', padding: 0.3 }
  };
  /* The service and its image generator sometimes answer 500/503 for a few minutes: retry with a pause. */
  let res, buf;
  for (let attempt = 1; attempt <= 4; attempt++) {
    res = await fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    buf = Buffer.from(await res.arrayBuffer());
    // a 200 with an HTML error page (service container down) is not a package either
    const zip = buf.length > 4 && buf[0] === 0x50 && buf[1] === 0x4b;
    if (res.ok && zip) break;
    console.log(`${a.dir}: attempt ${attempt} HTTP ${res.status}${res.ok ? ' (not a zip)' : ''} ${buf.toString('utf8').slice(0, 200)}`);
    if (attempt < 4) await new Promise(r => setTimeout(r, 60000));
  }
  if (!res.ok || buf[0] !== 0x50 || buf[1] !== 0x4b) throw new Error(`${a.dir}: HTTP ${res.status} ${res.ok ? '(not a zip) ' : ''}${buf.toString('utf8').slice(0, 800)}`);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, a.dir + '.zip'), buf);
  console.log(`${a.dir}: ${buf.length} bytes`);
}

(async () => {
  const only = process.argv[2] || "";
  /* aplicațiile fără identitate rezervată (packageId 'TBD') nu au încă pachete Store */
  for (const a of cfg.apps) if ((!only || only === a.dir) && a.packageId !== 'TBD') await build(a);
})().catch(e => { console.error(e.message); process.exit(1); });
