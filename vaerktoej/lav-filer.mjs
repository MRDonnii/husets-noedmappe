#!/usr/bin/env node
// Laver alle filer ud fra én indholdsfil:
//   node vaerktoej/lav-filer.mjs <indhold.json> <mappe til filerne> [--billeder]
// indhold.json kan være selve indholdet eller kortets opsætning hentet fra Home Assistant.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';
import { trykDokument, telefonDokument, maerkatDokument, tjek, mangler, koder, PAS_IND } from '../src/skabelon.js';

const [ind, ud, ...flag] = process.argv.slice(2);
if (!ind || !ud) { console.error('Brug: node vaerktoej/lav-filer.mjs <indhold.json> <mappe> [--billeder]'); process.exit(2); }
const raa = JSON.parse(fs.readFileSync(ind, 'utf8'));
const c = raa.indhold || raa;
const fejl = tjek(c);
if (fejl.length) { console.error('Indholdet har fejl:\n- ' + fejl.join('\n- ')); process.exit(1); }

const k = koder(c);
if (k.length) { console.error('Der ser ud til at stå en kode. Fjern den, før der laves filer:\n- ' + k.join('\n- ')); process.exit(1); }

const kraev = createRequire(import.meta.url);
const skriftMappe = path.join(path.dirname(kraev.resolve('@fontsource/inter/package.json')), 'files');
const skrift = [400, 600, 700, 800].map((v) => `@font-face{font-family:"Inter";font-weight:${v};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(skriftMappe, `inter-latin-${v}-normal.woff2`)).toString('base64')}) format("woff2")}`).join('');

fs.mkdirSync(ud, { recursive: true });
const fil = (n) => path.join(ud, n);
fs.writeFileSync(fil('noedmappe-telefon.html'), telefonDokument(c));

const b = await chromium.launch();
const p = await b.newPage();
const rapport = [];
async function pdf(html, navn, foer) {
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await foer?.();
  await p.emulateMedia({ media: 'print' });
  await p.pdf({ path: fil(navn), preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
}
await pdf(trykDokument(c, { skrift }), 'noedmappe-A4.pdf', async () => {
  await p.setViewportSize({ width: 794, height: 1123 });
  await p.evaluate(async () => { await document.fonts.ready; });
  await p.evaluate(PAS_IND);
  const sider = await p.evaluate(() => [...document.querySelectorAll('.ark')].map((a) => (
    { side: a.id, skrift: Number(a.dataset.s), forlang: a.scrollHeight > a.clientHeight + 1 })));
  rapport.push(...sider);
});
// Telefon-PDF: hver side får præcis den højde, den skal bruge, så man kun ruller ned i ét emne ad gangen.
const bredde = 390;
const telefon = telefonDokument(c, { skrift, ekstraCss: '.ark{min-height:0;border:0}body{max-width:none}', udenInteraktivHjaelp: true });
await p.setViewportSize({ width: bredde, height: 800 });
await p.setContent(telefon, { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready);
const maal = await p.evaluate(() => [...document.querySelectorAll('.ark')].map((a) => [a.id, Math.ceil(a.getBoundingClientRect().height)]));
const regler = maal.map(([id, h]) => `@page p-${id}{size:${bredde}px ${Math.max(h, 760) + 2}px;margin:0}#${id}{page:p-${id}}`).join('');
await pdf(telefon.replace('</style>', `${regler}</style>`), 'noedmappe-telefon.pdf');
await pdf(maerkatDokument(c, { skrift }), 'maerkater-A4.pdf');
await b.close();

const mupdf = await import('mupdf');
for (const navn of ['noedmappe-A4.pdf', 'noedmappe-telefon.pdf', 'maerkater-A4.pdf']) {
  const d = mupdf.Document.openDocument(fs.readFileSync(fil(navn)), 'application/pdf');
  const n = d.countPages();
  let links = 0;
  for (let i = 0; i < n; i++) {
    const side = d.loadPage(i);
    links += side.getLinks().length;
    if (flag.includes('--billeder')) {
      fs.mkdirSync(fil('billeder'), { recursive: true });
      const z = navn.includes('telefon') ? 1.6 : 1.35;
      fs.writeFileSync(fil(`billeder/${navn.replace('.pdf', '')}-${String(i + 1).padStart(2, '0')}.png`), side.toPixmap([z, 0, 0, z, 0, 0], mupdf.ColorSpace.DeviceRGB, false, true).asPNG());
    }
  }
  console.log(`${navn}: ${n} sider, ${links} links, ${Math.round(fs.statSync(fil(navn)).size / 1024)} KB`);
}
const smaa = rapport.filter((r) => r.skrift < 1);
if (smaa.length) console.log('Mindre skrift på:', smaa.map((r) => `${r.side} (${Math.round(r.skrift * 100)} %)`).join(', '));
const lange = rapport.filter((r) => r.forlang);
if (lange.length) { console.error('FOR LANG, teksten bliver klippet:', lange.map((r) => r.side).join(', ')); process.exitCode = 1; }
console.log(`Mangler at blive udfyldt: ${mangler(c).length}`);
