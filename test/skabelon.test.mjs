import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { tjek, sidetal, mangler, tekst, trykDokument, telefonDokument, telefonDele, maerkatDokument, lignerKode, koder, sideHtml, numreHtml, telLink } from '../src/skabelon.js';
import { harHjaelp, hjaelpKonfig, hjaelpHtml } from '../src/hjaelp.js';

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
test('papirudgave og telefon-PDF viser AI-info og lækker aldrig token', () => {
  const c = laes('eksempel');
  const hemmeligtToken = 'hemmeligt-test-token-xyz';
  c.hjaelp = { adresser: ['http://homeassistant.local:8765'], token: hemmeligtToken };

  const tryk = trykDokument(c);
  assert.match(tryk, /Hjælp fra husets AI:/);
  assert.match(tryk, /strøm, server og husets wifi kører/);
  assert.ok(!tryk.includes(hemmeligtToken));
  assert.ok(!tryk.includes('homeassistant.local'));

  const maerkater = maerkatDokument(c);
  assert.ok(!maerkater.includes(hemmeligtToken));

  const dele = telefonDele(c);
  assert.match(dele.krop, /Hjælp fra husets AI:/);
  assert.ok(!dele.krop.includes(hemmeligtToken));
  assert.ok(!dele.krop.includes('id="hjaelp"'));
});
test('telefon-HTML har interaktiv AI-hjælp når hjaelp er sat og skjuler den ved PDF', () => {
  const c = laes('eksempel');
  const hemmeligtToken = 'hemmeligt-test-token-xyz';
  c.hjaelp = { adresser: ['http://homeassistant.local:8765/'], token: hemmeligtToken };
  assert.equal(harHjaelp(c), true);

  const html = telefonDokument(c);
  assert.match(html, /href="#hjaelp"/);
  assert.match(html, /id="hjaelp"/);
  assert.match(html, /Spørg husets AI om hjælp/);
  assert.match(html, /data-ai-problem="internet"/);
  assert.match(html, /data-ai-problem="lys"/);
  assert.match(html, /data-ai-problem="varme"/);
  assert.match(html, /data-ai-problem="ha"/);
  assert.match(html, /data-ai-problem="andet"/);
  assert.match(html, /\/api\/undersoeg/);
  assert.match(html, /\/api\/udfoer/);
  assert.match(html, /\/api\/giv_besked/);
  assert.ok(!html.includes('{{') && !html.includes('undefined') && !html.includes('NaN'));

  // Alle interne links i telefonfilen med AI-hjælp rammer fortsat en side
  const id = new Set([...html.matchAll(/ id="([\w-]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/href="#([\w-]+)"/g)) assert.ok(id.has(m[1]), m[1]);

  // Inline-scriptet er gyldig JavaScript uden ydre afhængigheder
  const scriptMatch = html.match(/<script>([\s\S]+)<\/script>/);
  assert.ok(scriptMatch);
  assert.doesNotThrow(() => new vm.Script(scriptMatch[1]));

  // Konfiguration fjerner trailing slash og samler relevante numre
  const cfg = hjaelpKonfig(c, 'telefon');
  assert.deepEqual(cfg.adresser, ['http://homeassistant.local:8765']);
  assert.equal(cfg.token, hemmeligtToken);
  assert.ok(cfg.problemer.internet.numre.length > 0);
  assert.match(hjaelpHtml(c, { form: 'kort' }), /id="hjaelp"/);

  // Ved PDF-generering skjules den interaktive AI-hjælp helt
  const pdfHtml = telefonDokument(c, { udenInteraktivHjaelp: true });
  assert.ok(!pdfHtml.includes('id="hjaelp"'));
  assert.ok(!pdfHtml.includes('<script'));
  assert.ok(!pdfHtml.includes(hemmeligtToken));
  assert.ok(!pdfHtml.includes('homeassistant.local'));
  assert.match(pdfHtml, /Hjælp fra husets AI:/);
});
test('intet privat i det, der kan komme på GitHub', () => {
  const filer = ['src/skabelon.js', 'src/hjaelp.js', 'src/tekster.js', 'src/pdf.js', 'src/kort.js', 'eksempel/skabelon.json', 'eksempel/eksempel.json', 'dist/husets-noedmappe.js', 'README.md', 'vaerktoej/lav-filer.mjs'];
  for (const f of filer) {
    const t = fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/(["'`])M[\d.,\sA-Za-z-]+\1/g, ''); // uden ikonernes streger
    assert.ok(!/\b(?:10|192\.168|172\.(?:1[6-9]|2\d|3[01]))\.\d+\.\d+/.test(t), f + ': ip');
    assert.ok(!/eyJ[\w-]{20,}|gh[pousr]_\w{20,}/.test(t), f + ': token');
    const numre = [...t.matchAll(/\b\d\d \d\d \d\d \d\d\b/g)].map((m) => m[0]).filter((n) => !n.startsWith('00 00 00') && !['82 12 12 12', '12 34 56 78'].includes(n));
    assert.deepEqual(numre, [], f + ': telefonnummer');
  }
});
