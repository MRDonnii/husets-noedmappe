// Gør indholdet til sider. Bruges både af kortet i Home Assistant, udskriften og telefonsiden,
// så teksten altid er den samme alle tre steder. Ingen afhængigheder og intet udefra.
import { IKONER } from './ikoner.js';
import { findNumre, udenNumre, lignerKode } from './tekster.js';
import { harHjaelp, hjaelpKonfig, hjaelpHtml, HJAELP_CSS, hjaelpKlient } from './hjaelp.js';

export { findNumre, lignerKode };

export const FARVER = {
  roed: '#b3261e', orange: '#b4500b', gul: '#8a6100', groen: '#256b3c',
  blaa: '#1557a0', lilla: '#6b3fa0', graa: '#46535f', tyrkis: '#0b6b70',
};

export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const ikon = (navn) => `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="${IKONER[navn] || IKONER.spoerg}"/></svg>`;
const farve = (f) => FARVER[f] || FARVER.graa;
const liste = (v) => (Array.isArray(v) ? v : []);
export const telLink = (nr) => String(nr ?? '').replace(/(?!^\+)[^\d]/g, '');

export const svar = (c, id) => String(c.felter?.[id]?.svar ?? '').trim();
export const mangler = (c) => Object.entries(c.felter || {}).filter(([id]) => !svar(c, id)).map(([id, f]) => ({ id, ...f }));

/** Steder, hvor der ser ud til at stå en kode. Koder hører ikke til i mappen, heller ikke på papir. */
export function koder(c) {
  const ud = Object.entries(c.felter || {}).filter(([id, f]) => lignerKode(f, svar(c, id))).map(([, f]) => f.navn);
  const gaa = (v) => (typeof v === 'string' ? lignerKode(null, v) : v && typeof v === 'object' ? Object.values(v).some(gaa) : false);
  liste(c.sider).filter(gaa).forEach((s) => ud.push(`Siden "${s.titel}"`));
  if (gaa(liste(c.numre))) ud.push('Vigtige numre');
  return ud;
}

/** Siderne i den rækkefølge, de får sidetal. */
export function sidetal(c) {
  const tal = { forside: 1, numre: 2, steder: 3 };
  liste(c.sider).forEach((s, i) => { tal[s.id] = i + 4; });
  tal.mangler = liste(c.sider).length + 4;
  return tal;
}

/** Tjekker indholdet og siger på dansk, hvad der er galt. */
export function tjek(c) {
  const fejl = [];
  const tal = sidetal(c);
  if (!liste(c.sider).length) fejl.push('Der er ingen sider.');
  const numre = new Set(liste(c.numre).map((n) => n.id));
  const set = new Set();
  liste(c.sider).forEach((s) => {
    if (!s.id || !s.titel) fejl.push('En side mangler id eller titel.');
    if (set.has(s.id) || ['forside', 'numre', 'steder', 'mangler'].includes(s.id)) fejl.push(`Siden "${s.id}" findes to gange.`);
    set.add(s.id);
    liste(s.ring).forEach((r) => { if (!numre.has(r)) fejl.push(`Siden "${s.titel}" bruger nummeret "${r}", som ikke findes.`); });
  });
  liste(c.numre).forEach((n) => { if (n.felt && !c.felter?.[n.felt]) fejl.push(`Nummeret "${n.navn}" bruger feltet "${n.felt}", som ikke findes.`); });
  for (const m of JSON.stringify(c).matchAll(/\{\{(felt|side):([\w-]+)\}\}/g)) {
    if (m[1] === 'felt' && !c.felter?.[m[2]]) fejl.push(`Feltet "${m[2]}" findes ikke.`);
    if (m[1] === 'side' && !tal[m[2]]) fejl.push(`Siden "${m[2]}" findes ikke.`);
  }
  return [...new Set(fejl)];
}

/** x = { form: 'kort' | 'tryk' | 'telefon' } */
const hop = (x, id, indre, klasse = '') => (x.form === 'kort'
  ? `<button type="button" class="${klasse}" data-side="${esc(id)}">${indre}</button>`
  : `<a class="${klasse}" href="#${esc(id)}">${indre}</a>`);

export function tekst(c, x, raa) {
  const tal = sidetal(c);
  return esc(raa)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\{\{side:([\w-]+)\}\}/g, (_, id) => hop(x, id, x.form === 'kort' ? `»${esc(liste(c.sider).find((q) => q.id === id)?.kort || id)}«` : `side ${tal[id] ?? '?'}`, 'sidehop'))
    .replace(/\{\{felt:([\w-]+)\}\}/g, (_, id) => {
      const s = svar(c, id);
      if (s) return `<span class="svar">${telGoer(s)}</span>`;
      return `<span class="udfyld"><b>Udfyld:</b> ${esc(c.felter?.[id]?.navn || id)}</span>`;
    });
}
// Numre inde i en tekst kan trykkes på. Resten bliver stående som tekst.
function telGoer(s) {
  let ud = '';
  let naaet = 0;
  for (const n of findNumre(s)) {
    ud += `${esc(s.slice(naaet, n.fra))}<a class="tel" href="tel:${telLink(n.nr)}">${esc(n.vis)}</a>`;
    naaet = n.til;
  }
  return ud + esc(s.slice(naaet));
}

function nummerRaekke(c, x, n, stor) {
  const nr = String((n.felt ? svar(c, n.felt) : n.nummer) || '').trim();
  const h = n.haster ? ' haster' : '';
  const numre = findNumre(nr);
  const knap = (t) => `<a class="nr" href="tel:${telLink(t.nr)}">${ikon('telefon')}<span>${esc(t.vis)}</span></a>`;
  let hoejre = '<span class="nr tom"><b>Udfyld</b></span>';
  let hvem = '';
  if (numre.length) {
    hoejre = numre.length > 1 ? `<span class="flere">${numre.map(knap).join('')}</span>` : knap(numre[0]);
    // Ét nummer: kun navnet ved siden af knappen. Flere: hele teksten, så man kan se, hvis nummer det er.
    hvem = numre.length > 1 ? nr : udenNumre(nr);
  } else if (nr) hoejre = `<span class="nr tekst"><span>${esc(nr)}</span></span>`;
  return `<li class="nummer${h}${stor ? ' stor' : ''}"><span class="hvem"><b>${esc(n.navn)}</b>${hvem ? `<span class="navnet">${esc(hvem)}</span>` : ''}${n.note ? `<small>${tekst(c, x, n.note)}</small>` : ''}</span>${hoejre}</li>`;
}

const hoved = (c, x, id, titel, ik, f) => `<header class="hoved" style="--f:${farve(f)}">${ikon(ik)}<h2>${esc(titel)}</h2><span class="sidetal"><small>Side</small>${sidetal(c)[id]}</span></header>`;
const fod = (c, x) => (x.form === 'kort' ? '' : `<footer class="fod">${hop(x, 'forside', `${ikon('tilbage')}Til forsiden`, 'tilforside')}<span>${esc(c.titel || 'Nødmappe')}</span><span>Opdateret ${esc(c.opdateret || '')}</span></footer>`);

export function forsideHtml(c, x) {
  const tal = sidetal(c);
  const knapper = liste(c.sider).map((s) => hop(x, s.id,
    `<span class="kikon">${ikon(s.ikon)}</span><span class="ktekst"><b>${esc(s.kort || s.titel)}</b>${s.under ? `<small>${esc(s.under)}</small>` : ''}</span><span class="kside">${x.form === 'kort' ? ikon('pil') : tal[s.id]}</span>`,
    'valg').replace('class="valg"', `class="valg" style="--f:${farve(s.farve)}"`)).join('');
  const aiGenvej = x.form === 'telefon' && !x.udenInteraktivHjaelp && harHjaelp(c)
    ? `<a class="ai-genvej" href="#hjaelp" style="--f:${farve('blaa')}"><span class="kikon">${ikon('spoerg')}</span><span class="ktekst"><b>Spørg husets AI om hjælp</b><small>Finder fejlen og foreslår én sikker løsning — virker også uden internet</small></span><span class="kside">${ikon('pil')}</span></a>`
    : '';
  const aiInfo = x.form === 'tryk' || x.udenInteraktivHjaelp
    ? `<div class="ai-info">${ikon('info')}<span><b>Hjælp fra husets AI:</b> Knapperne i Home Assistant og i telefonfilen virker, så længe strøm, server og husets wifi kører — også når internettet er nede. Er strømmen eller wifi nede, så brug denne mappe.</span></div>`
    : '';
  return `<section class="ark forside" id="forside">
    <div class="top"><p class="over">${esc(c.titel || 'Nødmappe')}</p><h1>Hvad er der galt?</h1></div>
    <a class="et12" href="tel:112">${ikon('telefon')}<span><b>Fare, brand eller tilskadekomne: ring 112 først</b>${c.adresse ? `<small>Sig adressen: ${tekst(c, x, c.adresse)}</small>` : ''}</span></a>
    <nav class="valgene">${knapper}</nav>
    ${aiGenvej}
    <div class="ekstra">${hop(x, 'numre', `${ikon('telefon')}<span>Vigtige numre</span><i>${x.form === 'kort' ? '' : tal.numre}</i>`, 'mini')}${hop(x, 'steder', `${ikon('sted')}<span>Her sidder tingene</span><i>${x.form === 'kort' ? '' : tal.steder}</i>`, 'mini')}</div>
    ${aiInfo}
    ${x.form === 'kort' ? '' : `<footer class="fod"><span>${esc(c.undertitel || '')}</span><span>Opdateret ${esc(c.opdateret || '')}</span></footer>`}
  </section>`;
}

export function numreHtml(c, x) {
  return `<section class="ark" id="numre">${hoved(c, x, 'numre', 'Vigtige numre', 'telefon', 'roed')}
    ${c.adresse ? `<p class="adresse">${ikon('sted')}<span><small>Vores adresse</small><b>${tekst(c, x, c.adresse)}</b></span></p>` : ''}
    <ul class="numre">${liste(c.numre).map((n) => nummerRaekke(c, x, n)).join('')}</ul>${fod(c, x)}</section>`;
}

export function stederHtml(c, x) {
  const steder = Object.entries(c.felter || {}).filter(([, f]) => f.sted);
  return `<section class="ark" id="steder">${hoved(c, x, 'steder', 'Her sidder tingene', 'sted', 'blaa')}
    <p class="indled">Gå en tur sammen, og find tingene, mens alt virker.</p>
    <dl class="steder">${steder.map(([id, f]) => {
    const s = svar(c, id);
    return `<div class="${s ? '' : 'tomt'}"><dt>${esc(f.sted)}</dt><dd>${s ? telGoer(s) : `<span class="udfyld"><b>Udfyld:</b> ${esc(f.navn)}</span>`}</dd></div>`;
  }).join('')}</dl>${fod(c, x)}</section>`;
}

export function sideHtml(c, x, id) {
  const s = liste(c.sider).find((e) => e.id === id);
  if (!s) return '';
  let nr = 0;
  const trin = (t) => `<li><span class="tal">${++nr}</span><div>${tekst(c, x, t)}</div></li>`;
  const dele = liste(s.dele).map((d) => { nr = 0; return `<div class="del"><h3>${esc(d.titel)}</h3><ol class="trin">${liste(d.trin).map(trin).join('')}</ol></div>`; }).join('');
  nr = 0;
  const alene = liste(s.trin).length ? `<ol class="trin">${s.trin.map(trin).join('')}</ol>` : '';
  const lamper = liste(s.lamper).length ? `<ul class="lamper">${s.lamper.map((l) => `<li><i style="--l:${/^#[0-9a-f]{3,8}$/i.test(l.farve) ? l.farve : 'transparent'}"></i><b>${esc(l.navn)}</b><span>${tekst(c, x, l.tekst)}</span></li>`).join('')}</ul>` : '';
  const boks = (klasse, ik, titel, punkter) => (liste(punkter).length
    ? `<div class="boks ${klasse}"><h3>${ikon(ik)}${titel}</h3><ul>${punkter.map((p) => `<li>${tekst(c, x, p)}</li>`).join('')}</ul></div>` : '');
  const numre = liste(s.ring).map((r) => liste(c.numre).find((n) => n.id === r)).filter(Boolean);
  return `<section class="ark side" id="${esc(id)}" style="--f:${farve(s.farve)}">${hoved(c, x, id, s.titel, s.ikon, s.farve)}
    ${s.fare ? `<p class="fare">${ikon('pas')}<span>${tekst(c, x, s.fare)}</span></p>` : ''}
    ${s.rolig ? `<p class="rolig">${ikon('flueben')}<span>${tekst(c, x, s.rolig)}</span></p>` : ''}
    <div class="venstre">${alene}${lamper}${dele}</div>
    <div class="hoejre">${boks('ikke', 'stop', 'Lad være med det her', s.ikke)}
    ${numre.length ? `<div class="boks ring"><h3>${ikon('telefon')}Ring til</h3><ul class="numre">${numre.map((n) => nummerRaekke(c, x, n, true)).join('')}</ul></div>` : ''}
    ${boks('viden', 'info', 'Godt at vide', s.viden)}</div>
    ${fod(c, x)}</section>`;
}

export function manglerHtml(c, x) {
  const m = mangler(c);
  if (!m.length) return '';
  return `<section class="ark" id="mangler">${hoved(c, x, 'mangler', 'Det mangler vi at skrive', 'blyant', 'graa')}
    <p class="indled">Skriv svarene i Home Assistant på siden Nødmappe, eller skriv dem her med en kuglepen. Skriv aldrig selve koderne, kun hvor de ligger.</p>
    <ol class="skriv">${m.map((f) => `<li><span>${esc(f.navn)}</span><i></i></li>`).join('')}</ol>${fod(c, x)}</section>`;
}

const alleSider = (c, x) => [
  forsideHtml(c, x),
  numreHtml(c, x),
  stederHtml(c, x),
  ...liste(c.sider).map((s) => sideHtml(c, x, s.id)),
  x.form === 'telefon' && !x.udenInteraktivHjaelp && harHjaelp(c) ? hjaelpHtml(c, x) : '',
  manglerHtml(c, x),
].filter(Boolean).join('\n');

// ---------------------------------------------------------------- udseende
const FAELLES = `
*{box-sizing:border-box}
.ikon{width:1em;height:1em;fill:currentColor;flex:none;display:block}
h1,h2,h3,p,ul,ol,dl,dd,figure{margin:0;padding:0}
ul,ol{list-style:none}
b{font-weight:700}
.hoved{display:flex;align-items:center;gap:.5em;background:var(--f);color:#fff;border-radius:.6em;padding:.45em .7em}
.hoved h2{font-size:1em;line-height:1.1;font-weight:800;flex:1;letter-spacing:-.01em}
.hoved .ikon{font-size:1.35em}
.sidetal{font-weight:800;line-height:1;text-align:center}.sidetal small{display:block;font-size:.4em;font-weight:600;margin-bottom:.15em}
.trin{display:grid;gap:.6em}
.trin li{display:flex;gap:.65em;align-items:flex-start}
.tal{flex:none;width:1.75em;height:1.75em;border-radius:50%;background:var(--f,#46535f);color:#fff;font-weight:800;display:grid;place-items:center;line-height:1}
.trin li>div{padding-top:.18em;padding-right:.35em;min-width:0;overflow-wrap:anywhere;word-break:normal}
.udfyld{display:inline;line-height:1.62;background:#fff3c4;color:#3d2f00;border:1.5px dashed #a87900;border-radius:.35em;padding:.05em .4em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.svar{font-weight:700}
.fare,.rolig{display:flex;gap:.6em;align-items:center;border-radius:.6em;padding:.6em .8em;font-weight:600}
.fare{background:#fde7e4;color:#7d1a13;border:2px solid #b3261e}
.rolig{background:#e4f3e8;color:#174a29;border:2px solid #256b3c}
.fare .ikon,.rolig .ikon{font-size:1.7em}
.boks{border-radius:.6em;padding:.65em .85em}
.boks h3{display:flex;align-items:center;gap:.4em;font-size:1em;font-weight:800;margin-bottom:.35em}
.boks:not(.ring) ul{display:grid;gap:.3em}
.boks:not(.ring) li{padding-left:.95em;position:relative}
.boks:not(.ring) li::before{content:"";position:absolute;left:.1em;top:.55em;width:.4em;height:.4em;border-radius:50%;background:currentColor;opacity:.65}
.ikke li::before{border-radius:0!important;height:.18em!important;top:.65em!important;width:.55em!important}
.numre{display:grid;gap:.4em}
.nummer{display:flex;align-items:center;justify-content:space-between;gap:.8em}
.hvem{min-width:0}.hvem small{display:block;font-size:.8em;line-height:1.25;opacity:.85}
.nr{display:inline-flex;align-items:center;gap:.4em;font-weight:800;white-space:nowrap;text-decoration:none;font-variant-numeric:tabular-nums}
.nr.tekst{white-space:normal;text-align:right;font-weight:700}
.navnet{display:block;line-height:1.25;overflow-wrap:anywhere}
.flere{display:grid;gap:.35em;justify-items:end}
.tel{white-space:nowrap}
.del h3{font-size:1em;font-weight:800;margin-bottom:.4em}
.lamper{display:grid;gap:.3em}
.lamper li{display:grid;grid-template-columns:1.2em 6.2em 1fr;gap:.5em;align-items:baseline}
.lamper i{width:1em;height:1em;border-radius:50%;background:var(--l);border:2px solid #7a858f;align-self:center}
.steder>div{display:grid;grid-template-columns:38% 1fr;gap:.8em;align-items:center}
.steder dt{font-weight:800}
a{color:inherit}
`;

const PAPIR = `
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{margin:0;color:#14191e;background:#fff;font-family:"Inter",-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
.venstre,.hoejre{display:contents}
.sidehop{font-weight:800;white-space:nowrap;text-decoration:underline;color:inherit}
.ikke{background:#fdf0ee;color:#6d1a14;border-left:.4em solid #b3261e}
.ring{border:2px solid #14191e}
.viden{background:#eef2f5;color:#1f2b35}
.et12{display:flex;align-items:center;gap:.7em;background:#b3261e;color:#fff;text-decoration:none;border-radius:.7em;padding:.7em .9em}
.et12 .ikon{font-size:2em}.et12 b{display:block;font-weight:800;line-height:1.15}.et12 small{display:block;font-size:.86em;margin-top:.2em}
.et12 .udfyld{font-size:.95em}
.valg{display:flex;align-items:center;gap:.7em;text-decoration:none;color:#14191e;border:2px solid var(--f);border-radius:.7em;overflow:hidden;padding:0 .7em 0 0}
.kikon{align-self:stretch;display:grid;place-items:center;background:var(--f);color:#fff;padding:0 .5em}.kikon .ikon{font-size:1.9em}
.ktekst{flex:1;min-width:0;padding:.5em 0}.ktekst b{display:block;font-weight:800;line-height:1.12}.ktekst small{display:block;font-size:.72em;line-height:1.2;color:#3f4b56;margin-top:.15em}
.kside{font-weight:800;color:var(--f)}
.mini{display:flex;align-items:center;gap:.5em;text-decoration:none;font-weight:700;background:#eef2f5;border-radius:.6em;padding:.6em .8em}.mini span{flex:1}.mini i{font-style:normal;font-weight:800}
.nummer{border-bottom:1.5px solid #cfd6dc;padding:.35em 0}.nummer:last-child{border-bottom:0}
.nummer.haster .nr{background:#b3261e;color:#fff;border-radius:.5em;padding:.15em .6em}
.nr.tom{border:1.5px dashed #a87900;background:#fff3c4;color:#3d2f00;border-radius:.35em;padding:.1em .6em;min-width:8em}
.adresse{display:flex;gap:.6em;align-items:center;background:#fde7e4;border-radius:.6em;padding:.6em .8em}.adresse .ikon{font-size:1.8em;color:#b3261e}.adresse small{display:block;font-size:.75em}
.steder>div{border-bottom:1.5px solid #cfd6dc}
.fod{display:flex;justify-content:space-between;gap:1em;color:#52606c}
.tilforside{display:inline-flex;align-items:center;gap:.35em;font-weight:700;color:#14191e}
.skriv li{border-bottom:1.5px solid #8894a0}
.ai-info{display:flex;gap:.55em;align-items:flex-start;background:#eef2f5;color:#1f2b35;border-radius:.6em;padding:.55em .75em;line-height:1.3}.ai-info .ikon{font-size:1.3em;color:#1557a0;flex:none;margin-top:.05em}
`;

const A4 = `
@page{size:A4;margin:0}
.ark{width:210mm;height:296.5mm;padding:12mm 13mm 9mm 17mm;display:flex;flex-direction:column;gap:4mm;overflow:hidden;break-after:page;font-size:calc(14.6pt*var(--s,1));line-height:1.3}
.ark:last-child{break-after:auto}
.hoved{font-size:23pt}
.hoved .sidetal{font-size:25pt}
.fare,.rolig{font-size:1em}
.trin{gap:3mm}.trin li>div{font-size:1.08em}
.boks{font-size:.9em}
.ring .nr{font-size:1.35em}
.del+.del,.del{border-top:2px solid #cfd6dc;padding-top:3mm}
.fod{margin-top:auto;font-size:9pt}
.tilforside{display:none}
.forside .top{padding:2mm 0 1mm}.over{font-size:15pt;font-weight:700;color:#52606c}
h1{font-size:44pt;line-height:1;font-weight:800;letter-spacing:-.025em}
.et12{font-size:15pt}
.valgene{display:grid;grid-template-columns:1fr 1fr;gap:3.2mm;flex:1}
.valg{font-size:15.5pt;min-height:22mm}
.kikon{width:17mm}
.kside{font-size:20pt}
.ekstra{display:grid;grid-template-columns:1fr 1fr;gap:3.2mm}.mini{font-size:13.5pt}
.ai-info{font-size:9.3pt;padding:2.2mm 3.2mm;line-height:1.25}
#numre .numre{font-size:.92em;gap:0}#numre .nr{font-size:1.18em}#numre .hvem small{font-size:.76em}
.steder>div{padding:2.6mm 0}
.steder{font-size:.95em}
.indled{font-size:.95em}
.skriv{font-size:.74em;columns:1}.skriv li{display:flex;gap:4mm;align-items:end;min-height:7.2mm;padding-bottom:.4mm;line-height:1.12}.skriv li span{max-width:66%}.skriv i{flex:1}
`;

const MOBIL = `
.ark{padding:14px 16px 26px;display:flex;flex-direction:column;gap:14px;font-size:18px;line-height:1.35;scroll-margin-top:0}
.hoved{font-size:24px}
.fod{font-size:13px;align-items:center;flex-wrap:wrap;margin-top:6px}
.fod span{flex:none}
.tilforside{width:100%;justify-content:center;font-size:18px;text-decoration:none;background:#14191e;color:#fff;border-radius:12px;padding:13px}
.over{font-size:16px;font-weight:700;color:#52606c}
h1{font-size:38px;line-height:1.02;font-weight:800;letter-spacing:-.025em}
.valgene{display:grid;gap:9px}.valg{font-size:19px;min-height:62px}.kikon{width:56px}.kside{font-size:19px}
.ktekst small{font-size:.76em}
.ekstra{display:grid;gap:9px}
.nummer{flex-wrap:wrap;gap:4px 12px;padding:10px 0}
.nr{font-size:22px;border:2px solid #14191e;border-radius:12px;padding:8px 14px}
.nr.tekst{font-size:18px;border:0;padding:0;text-align:left}
.flere{justify-items:start}
.nr.tom{font-size:16px;min-width:0;padding:4px 12px}
.nummer.haster .nr{border-color:#b3261e;border-radius:12px;padding:8px 14px}
.lamper li{grid-template-columns:1.2em 1fr}.lamper li span{grid-column:2}
.steder>div{grid-template-columns:1fr;gap:3px;padding:11px 0}
.skriv li{padding:9px 0}
.del+.del,.del{border-top:2px solid #cfd6dc;padding-top:14px}
.ai-info{font-size:15px;padding:12px 14px}
`;

const htmlRamme = (titel, css, krop, script = '') => `<!doctype html>
<html lang="da"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><meta name="format-detection" content="telephone=no"><title>${esc(titel)}</title><style>${css}</style></head><body>${krop}${script}</body></html>`;

// Skriften på hver side bliver så stor, som der er plads til. Er svarene lange, bliver den lidt mindre.
export const PAS_IND = `for(const a of document.querySelectorAll('.ark')){let s=a.classList.contains('side')?1.16:1;a.style.setProperty('--s',s);while(a.scrollHeight>a.clientHeight+1&&s>.55){s-=.02;a.style.setProperty('--s',s.toFixed(2))}a.dataset.s=s.toFixed(2);if(a.scrollHeight>a.clientHeight+1)a.dataset.forlang=1}`;

/** Hele mappen i A4, klar til at printe. */
export const trykDokument = (c, { skrift = '' } = {}) => htmlRamme(c.titel || 'Nødmappe', skrift + FAELLES + PAPIR + A4, alleSider(c, { form: 'tryk' }), `<script>${PAS_IND}</script>`);

const TELEFON_CSS = `${FAELLES}${PAPIR}${MOBIL}`;
/** Hele mappen som én fil til telefonen. Virker uden net, uden server og som udgangspunkt uden programkode i filen (medmindre husets AI-hjælp er sat op). */
export const telefonDokument = (c, { skrift = '', ekstraCss = '', udenInteraktivHjaelp = false } = {}) => {
  const medHjaelp = !udenInteraktivHjaelp && harHjaelp(c);
  const css = `${skrift}${TELEFON_CSS}${medHjaelp ? HJAELP_CSS : ''}body{max-width:640px;margin:0 auto}.ark{border-bottom:14px solid #dfe4e8;min-height:100vh}${ekstraCss}`;
  const script = medHjaelp
    ? `<script>(${hjaelpKlient.toString()})(document,${JSON.stringify(hjaelpKonfig(c, 'telefon')).replace(/<\//g, '<\\/')});</script>`
    : '';
  return htmlRamme(c.titel || 'Nødmappe', css, alleSider(c, { form: 'telefon', udenInteraktivHjaelp }), script);
};
/** De samme sider, klar til at blive lavet til en PDF i browseren. */
export const telefonDele = (c) => ({ css: TELEFON_CSS, krop: alleSider(c, { form: 'telefon', udenInteraktivHjaelp: true }), titel: c.titel || 'Nødmappe' });

/** Små mærkater, der peger ind i mappen. A4-ark med 2 x 6 stk. (92 x 43 mm). */
export function maerkatDokument(c, { skrift = '' } = {}) {
  const tal = sidetal(c);
  const m = liste(c.maerkater).flatMap((e) => Array.from({ length: Math.max(1, Math.min(12, e.antal || 1)) }, () => e));
  const sider = [];
  for (let i = 0; i < m.length; i += 12) sider.push(m.slice(i, i + 12));
  const et = (e) => {
    const s = liste(c.sider).find((q) => q.id === e.side);
    return `<div class="mk" style="--f:${farve(s?.farve)}"><div class="mi">${ikon(s?.ikon || 'sted')}</div><div class="mt"><small>${esc(e.sted)}</small><b>Se side ${tal[e.side]}</b><span>i nødmappen</span>${e.tekst ? `<em>${tekst(c, { form: 'tryk' }, e.tekst)}</em>` : ''}</div></div>`;
  };
  return htmlRamme('Mærkater', `${skrift}${FAELLES}${PAPIR}@page{size:A4;margin:0}
.mark{width:210mm;height:296.5mm;padding:14mm 13mm;display:grid;grid-template-columns:92mm 92mm;grid-auto-rows:43mm;break-after:page}.mark:last-child{break-after:auto}
.mk{border:.2mm dashed #a9b3bc;padding:1.8mm;display:flex}
.mi{width:20mm;background:var(--f);color:#fff;display:grid;place-items:center;border-radius:3mm 0 0 3mm}.mi .ikon{font-size:12.5mm}
.mt{flex:1;padding:2mm 3.5mm;display:flex;flex-direction:column;justify-content:center;line-height:1.12;border:.6mm solid var(--f);border-left:0;border-radius:0 3mm 3mm 0}.mt small{font-size:11pt;font-weight:700;color:#3f4b56}.mt b{font-size:22pt;font-weight:800;color:var(--f)}.mt span{font-size:12pt;font-weight:700}.mt em{font-style:normal;font-size:9.5pt;margin-top:1.2mm;line-height:1.2}`,
  sider.map((s) => `<div class="mark">${s.map(et).join('')}</div>`).join(''));
}
export { FAELLES };
