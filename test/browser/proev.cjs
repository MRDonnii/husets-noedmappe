// Prøver kortet i en rigtig browser. Kræver URL til mappens rod og ENGINE=chromium|webkit. UD=mappe gemmer filer og billeder.
const pw = require('playwright');
const fs = require('fs');
const UD = process.env.UD;
let ok = 0; const fejl = [];
const er = (v, navn) => { if (v) ok++; else fejl.push(navn); };
(async () => {
  const b = await pw[process.env.ENGINE || 'chromium'].launch();
  const side = async (bredde, sti = '', data = '') => {
    const c = await b.newContext({ viewport: { width: bredde, height: 900 }, acceptDownloads: true, locale: 'da-DK' });
    const p = await c.newPage();
    p.on('pageerror', (e) => fejl.push(`${bredde}${sti}: ${e.message}`));
    await p.goto(`${process.env.URL}/test/browser/index.html${data}${sti}`);
    await p.evaluate(() => window.klar);
    return p;
  };
  const billede = (p, n) => UD && p.screenshot({ path: `${UD}/${process.env.ENGINE}-${n}.png`, fullPage: true });
  const bred = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

  for (const w of [320, 375, 587, 1400]) {
    const p = await side(w);
    er(await p.locator('.valg').count() === 12, `${w}: 12 valg`);
    er(await bred(p) <= 0, `${w}: forside for bred`);
    for (const id of ['brand', 'vand', 'stroem', 'varme', 'doer', 'ha', 'bil']) {
      await p.locator(`.valg[data-side="${id}"]`).click();
      er(await p.locator(`section#${id}`).count() === 1 && await bred(p) <= 0, `${w}: ${id}`);
      await p.goBack();
      er(await p.locator('section#forside').count() === 1, `${w}: tilbage fra ${id}`);
    }
    for (const id of ['numre', 'steder', 'udfyld', 'hent']) { await p.locator(`[data-side="${id}"]`).first().click(); er(await bred(p) <= 0, `${w}: ${id} for bred`); await p.goBack(); }
    await p.context().close();
  }
  let p = await side(375, '#%E0');
  er(await p.locator('section#forside').count() === 1, 'ødelagt adresse viser forsiden');
  await p.context().close();
  p = await side(375, '#stroem');
  er(await p.locator('section#stroem').count() === 1, 'direkte link');
  await p.context().close();
  p = await side(375, '', '?gaest');
  er(await p.locator('[data-side="udfyld"]').count() === 0, 'gæst kan ikke rette');
  await p.context().close();

  p = await side(587, '#udfyld');
  await p.locator('#f-noegle').fill('Nøgleboks, kode 1234');
  er(await p.locator('[data-ramme="noegle"] .advar').isVisible(), 'advarer om kode');
  await p.locator('[data-gem]').click();
  er((await p.locator('.besked').innerText()).includes('Fjern koden') && !(await p.evaluate(() => kald.length)), 'kode kan ikke gemmes');
  await billede(p, 'kode');
  await p.locator('#f-noegle').fill('Hos naboen i nr. 3');
  await p.locator('#f-vvs').fill('Hansen VVS 00 00 00 11');
  await p.locator('#f-nabo').fill('Ole i nr. 7, 00 00 00 12, eller Kis 00 00 00 13');
  await p.evaluate(() => { fejl = true; });
  await p.locator('[data-gem]').click();
  await p.waitForTimeout(100);
  er((await p.locator('.besked').innerText()).includes('kunne ikke gemmes') && await p.locator('#f-vvs').inputValue() === 'Hansen VVS 00 00 00 11', 'fejl under gem beholder teksten');
  await p.evaluate(() => { fejl = false; lager.andet = 'fra en anden'; });
  await p.locator('[data-gem]').click();
  await p.waitForTimeout(100);
  er(await p.evaluate(() => lager.andet === 'fra en anden' && lager.views[0].cards[0].indhold.felter.vvs.svar === 'Hansen VVS 00 00 00 11'), 'gemt, og andres rettelser er bevaret');
  await p.locator('.tilbage').click();
  await p.locator('.valg[data-side="vand"]').click();
  er(await p.locator('a[href="tel:00000011"]').count() === 1, 'navn og nummer giver ring-knap');
  await p.locator('.tilbage').click();
  await p.locator('.valg[data-side="doer"]').click();
  er(await p.locator('.ring a[href="tel:00000012"]').count() === 1 && await p.locator('.ring a[href="tel:00000013"]').count() === 1, 'to numre giver to knapper');
  await billede(p, 'doer');
  await p.locator('.tilbage').click();
  await p.locator('[data-side="hent"]').click();
  await p.waitForTimeout(600);
  await billede(p, 'hent');
  for (const [knap, navn] of [['telefon', 'noedmappe.pdf'], ['html', 'noedmappe.html']]) {
    const [d] = await Promise.all([p.waitForEvent('download'), p.locator(`[data-hent="${knap}"]`).click()]);
    er(d.suggestedFilename() === navn, `henter ${navn}`);
    const fil = `${UD || require('os').tmpdir()}/${process.env.ENGINE}-${navn}`;
    await d.saveAs(fil);
    er(fs.statSync(fil).size > 30000, `${navn} har indhold`);
  }
  await p.evaluate(() => { lager.views[0].cards[0].indhold.felter.lommelygte.svar = 'Kode 4711'; kort.setConfig(lager.views[0].cards[0]); });
  await p.locator('[data-hent="telefon"]').click();
  er((await p.locator('.besked').innerText()).includes('Fjern koden'), 'ingen fil med en kode i');
  await b.close();
  console.log(`${process.env.ENGINE}: ${ok} i orden, ${fejl.length} fejl`);
  fejl.forEach((f) => console.log(' -', f));
  process.exitCode = fejl.length ? 1 : 0;
})();
