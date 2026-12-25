import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { tjek, sidetal, mangler, tekst, trykDokument, telefonDokument, maerkatDokument, lignerKode, koder, sideHtml, numreHtml, telLink } from '../src/skabelon.js';

const laes = (n) => JSON.parse(fs.readFileSync(new URL(`../eksempel/${n}.json`, import.meta.url)));
for (const navn of ['skabelon', 'eksempel']) {
  test(`${navn}: ingen fejl, og alt bliver oversat`, () => {
    const c = laes(navn);
    assert.deepEqual(tjek(c), []);
    for (const d of [trykDokument(c), telefonDokument(c), maerkatDokument(c)]) {
      assert.ok(!d.includes('{{') && !d.includes('undefined') && !d.includes('**') && !d.includes('NaN'));
    }
  });
}
test('alle links i telefonfilen rammer en side', () => {
  const d = telefonDokument(laes('eksempel'));
  const id = new Set([...d.matchAll(/ id="([\w-]+)"/g)].map((m) => m[1]));
  const hop = [...d.matchAll(/href="#([\w-]+)"/g)].map((m) => m[1]);
  assert.ok(hop.length > 20);
  hop.forEach((h) => assert.ok(id.has(h), h));
});
test('telefonfilen henter intet udefra og har ingen programkode', () => {
  const d = telefonDokument(laes('eksempel'));
  assert.ok(!/https?:\/\//.test(d) && !d.includes('<script') && !/<link|<img|@import|url\(/.test(d));
});
test('112 står på forsiden, og hver side har 3-5 trin eller korte dele', () => {
  const c = laes('skabelon');
  assert.match(telefonDokument(c), /href="tel:112"/);
  c.sider.forEach((s) => assert.ok(s.dele ? s.dele.every((d) => d.trin.length <= 4) : s.trin.length >= 3 && s.trin.length <= 5, s.id));
});
test('svar bliver vist som tekst og aldrig som kode på siden', () => {
  const c = laes('skabelon');
  c.felter.stophane.svar = '<img src=x onerror=alert(1)>"\'';
  const h = sideHtml(c, { form: 'kort' }, 'vand');
  assert.ok(!h.includes('<img') && h.includes('&lt;img'));
  assert.equal(telLink('+45 12 34 56 78'), '+4512345678');
});
test('et tomt felt bliver til et tydeligt Udfyld', () => {
  const c = laes('skabelon');
  assert.match(tekst(c, { form: 'tryk' }, '{{felt:stophane}}'), /Udfyld:/);
  const foer = mangler(c).length;
  c.felter.stophane.svar = 'Under vasken';
  assert.equal(mangler(c).length, foer - 1);
});
test('koder bliver opdaget', () => {
  assert.ok(lignerKode({ kode: true }, 'koden er 1234'));
  assert.ok(lignerKode({ kode: true }, '1 2-3 4'));
  for (const t of ['Nøgleboks, kode 1234', 'Kodeordet er Solsikke', 'kode: solsikke', 'Koden til nøgleboksen er 1234', '1234 er koden', 'pinkode=9911', 'et to tre fire']) assert.ok(lignerKode({}, t), t);
  for (const t of ['1.2.3.4', 'I skabet. 5566', '12345678']) assert.ok(lignerKode({ kode: true }, t), t);
});
test('almindelige svar bliver ikke taget for koder', () => {
  for (const t of ['I skab 12, hylde 3', 'Hos Ole i nr. 7, 00 00 00 12', 'Koden ligger i den blå mappe', 'Koden er hos naboen', 'Hos Ole, Eksempelvej 1, 1234 Eksempelby', 'Koden: spørg Ole']) assert.ok(!lignerKode({ kode: true }, t), t);
  assert.ok(!lignerKode({}, '12345678'));
  for (const n of ['skabelon', 'eksempel']) assert.deepEqual(koder(laes(n)), [], n);
  const c = laes('skabelon');
  c.felter.lommelygte.svar = 'I skabet med kode 4711';
  c.sider[0].viden.push('Koden er 4711');
  assert.equal(koder(c).length, 2);
});
test('navn og nummer sammen giver en knap at ringe på', () => {
  const c = laes('skabelon');
  const x = { form: 'kort' };
  const link = (h) => [...h.matchAll(/href="tel:([^"]+)"/g)].map((m) => m[1]);
  c.felter.vvs.svar = 'Hansen VVS 00 00 00 11';
  assert.deepEqual(link(sideHtml(c, x, 'vand')), ['00000011']);
  assert.match(sideHtml(c, x, 'vand'), /class="navnet">Hansen VVS<\/span>/);
  c.felter.nabo.svar = 'Ole i nr. 7, 00 00 00 12 eller Kis +45 00000013';
  assert.deepEqual(link(sideHtml(c, x, 'doer')), ['00000012', '+4500000013']);
  c.felter.nabo.svar = 'Ole nr 12 00 00 00 14';
  assert.deepEqual(link(sideHtml(c, x, 'doer')), ['00000014']);
  c.felter.nabo.svar = 'Ole i nr. 7, siden 12-04-2026';
  assert.deepEqual(link(sideHtml(c, x, 'doer')), []);
  assert.ok(link(numreHtml(c, x)).includes('112'));
});
test('fejl i indholdet bliver sagt på dansk', () => {
  const c = laes('skabelon');
  c.sider[0].ring = ['findes-ikke'];
  c.sider[1].trin.push('{{felt:vaek}}', '{{side:vaek}}');
  assert.equal(tjek(c).length, 3);
  assert.equal(sidetal(c).brand, 4);
});
test('intet privat i det, der kan komme på GitHub', () => {
  const filer = ['src/skabelon.js', 'src/tekster.js', 'src/pdf.js', 'src/kort.js', 'eksempel/skabelon.json', 'eksempel/eksempel.json', 'dist/husets-noedmappe.js', 'README.md', 'vaerktoej/lav-filer.mjs'];
  for (const f of filer) {
    const t = fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/(["'`])M[\d.,\sA-Za-z-]+\1/g, ''); // uden ikonernes streger
    assert.ok(!/\b(?:10|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d+\.\d+/.test(t), f + ': ip');
    assert.ok(!/eyJ[\w-]{20,}|gh[pousr]_\w{20,}/.test(t), f + ': token');
    const numre = [...t.matchAll(/\b\d\d \d\d \d\d \d\d\b/g)].map((m) => m[0]).filter((n) => !n.startsWith('00 00 00') && !['82 12 12 12', '12 34 56 78'].includes(n));
    assert.deepEqual(numre, [], f + ': telefonnummer');
  }
});
