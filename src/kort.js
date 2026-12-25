// Husets nødmappe: kort til Home Assistant. Alt indhold ligger i kortets egen opsætning, som kræver login.
import {
  FAELLES, FARVER, esc, ikon, svar, mangler, lignerKode, tjek, forsideHtml, numreHtml, stederHtml, sideHtml,
  trykDokument, telefonDokument, telefonDele, maerkatDokument, koder,
} from './skabelon.js';
import { harHjaelp, hjaelpKonfig, hjaelpHtml, HJAELP_CSS, hjaelpKlient } from './hjaelp.js';
import { lavPdf } from './pdf.js';
import standard from '../eksempel/skabelon.json';

const VERSION = '0.3.0';
const LAENGST = 150; // længere svar kan ikke være på papiret
const TYPE = 'custom:husets-noedmappe';
// Home Assistant bygger kortet igen, når siden er gemt. Beskeden skal stadig kunne ses bagefter.
let netopGemt = 0;
const GEMT = 'Gemt. Husk at gemme på telefonen og printe igen.';
const kopi = (o) => JSON.parse(JSON.stringify(o));
const MAANEDER = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'];
const iDag = () => { const d = new Date(); return `${d.getDate()}. ${MAANEDER[d.getMonth()]} ${d.getFullYear()}`; };

const KORT_CSS = `
:host{display:block;--roed:#b3261e}
${FAELLES}
${HJAELP_CSS}
.flade{container-type:inline-size;color:var(--primary-text-color,#14191e);font-family:var(--ha-font-family-body,var(--paper-font-body1_-_font-family,Roboto,-apple-system,"Segoe UI",Arial,sans-serif));font-size:18px;line-height:1.38;padding:14px;max-width:1240px;margin:0 auto;box-sizing:border-box}
button{font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;text-align:inherit;cursor:pointer}
button:focus-visible,a:focus-visible,textarea:focus-visible{outline:3px solid var(--primary-color,#1557a0);outline-offset:2px}
.bjaelke{display:flex;gap:10px;margin-bottom:14px}
.bjaelke>*{display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;border-radius:14px;font-weight:700;padding:0 18px}
.bjaelke .tilbage{flex:1;background:var(--secondary-background-color,#eef2f5);justify-content:flex-start}
.bjaelke .ring112{background:var(--roed);color:#fff;text-decoration:none}
.ark{display:grid;gap:16px}
.hoved{font-size:clamp(23px,5cqi,32px);padding:.5em .65em;border-radius:14px}.sidetal{display:none}
.over{font-size:16px;font-weight:700;color:var(--secondary-text-color,#52606c)}
h1{font-size:clamp(34px,8.5cqi,52px);line-height:1.04;font-weight:800;letter-spacing:-.02em}
.et12{display:flex;align-items:center;gap:14px;background:var(--roed);color:#fff;text-decoration:none;border-radius:16px;padding:15px 18px}
.et12 .ikon{font-size:34px}.et12 b{display:block;font-size:20px;line-height:1.2}.et12 small{display:block;font-size:16px;margin-top:3px}
.valgene{display:grid;gap:11px;grid-template-columns:1fr}
.valg{display:flex;align-items:center;gap:15px;width:100%;min-height:76px;border-radius:16px;background:var(--ha-card-background,var(--card-background-color,#fff));border:1px solid var(--divider-color,#cfd6dc);overflow:hidden;padding-right:12px;transition:transform .12s ease}
.valg:active{transform:scale(.985)}
.kikon{align-self:stretch;width:66px;flex:none;display:grid;place-items:center;background:var(--f);color:#fff}.kikon .ikon{font-size:34px}
.ktekst{flex:1;min-width:0;padding:10px 0}.ktekst b{display:block;font-size:20px;line-height:1.2}.ktekst small{display:block;font-size:15.5px;line-height:1.25;color:var(--secondary-text-color,#52606c);margin-top:2px}
.kside .ikon{font-size:28px;color:var(--secondary-text-color,#52606c)}
.ekstra{display:grid;gap:11px;grid-template-columns:1fr}
.mini{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;border-radius:14px;padding:0 16px;font-weight:700;background:var(--secondary-background-color,#eef2f5)}.mini .ikon{font-size:24px}
.mini.hent{background:none;border:1px solid var(--divider-color,#cfd6dc)}
.mini small{display:block;font-weight:500;color:var(--secondary-text-color)}
.sidehop{font-weight:800;text-decoration:underline;white-space:nowrap}
.venstre,.hoejre{display:grid;gap:16px;align-content:start;min-width:0}
.venstre .trin{font-size:20px;gap:14px}
.del{border-top:1px solid var(--divider-color,#cfd6dc);padding-top:14px}.del:first-child{border:0;padding:0}.del h3{font-size:21px}
.lamper{font-size:18px;gap:14px}.lamper li{grid-template-columns:1.2em 1fr;row-gap:2px}.lamper span{grid-column:2}
.boks{padding:14px 16px;border-radius:14px;background:var(--ha-card-background,var(--card-background-color,#fff));border:1px solid var(--divider-color,#cfd6dc)}
.ikke{border-left:7px solid var(--roed)}.ikke h3 .ikon{color:var(--roed)}
.ring{border:2px solid var(--primary-text-color,#14191e)}
.fare{background:#fde7e4;color:#7d1a13}.rolig{background:#e4f3e8;color:#174a29}
.nummer{flex-wrap:wrap;gap:8px 14px;padding:10px 0;border-bottom:1px solid var(--divider-color,#cfd6dc)}.nummer:last-child{border:0}
.hvem small{font-size:15px;color:var(--secondary-text-color,#52606c);opacity:1}
.nr{font-size:21px;border:2px solid currentColor;border-radius:12px;padding:8px 14px;min-height:48px}
.nr.tekst{border:0;padding:0;min-height:0;font-size:18px;text-align:left}
.nr.tom{font-size:16px;border:1.5px dashed #a87900;background:#fff3c4;color:#3d2f00;min-height:0;padding:4px 12px}
.navnet{font-size:18px}.flere{justify-items:start}
.haster .nr{background:var(--roed);border-color:var(--roed);color:#fff}
#numre .numre,.steder{background:var(--ha-card-background,var(--card-background-color,#fff));border:1px solid var(--divider-color,#cfd6dc);border-radius:14px;padding:4px 16px;display:grid;gap:0 32px}
.adresse{display:flex;gap:12px;align-items:center;background:#fde7e4;color:#5c140e;border-radius:14px;padding:13px 16px}.adresse .ikon{font-size:30px;color:var(--roed)}.adresse small{display:block;font-size:15px}.adresse b{font-size:20px}
.steder>div{padding:12px 0;border-bottom:1px solid var(--divider-color,#cfd6dc);grid-template-columns:1fr;gap:4px}
.steder dd,.trin li>div,.viden li,.boks li{padding-right:.45em;min-width:0;overflow-wrap:anywhere}
.indled{color:var(--secondary-text-color,#52606c)}
.felt{display:grid;gap:7px;align-content:start}.felt label{font-weight:700}.felt small{color:var(--secondary-text-color,#52606c);font-size:15px}
textarea{width:100%;font:inherit;color:var(--primary-text-color,#14191e);background:var(--ha-card-background,var(--card-background-color,#fff));border:2px solid var(--divider-color,#aab4bd);border-radius:12px;padding:11px 13px;resize:vertical;min-height:52px;line-height:1.35}
.felt.fejl textarea{border-color:var(--roed)}.felt .advar{color:#7d1a13;background:#fde7e4;border-radius:10px;padding:8px 12px;font-weight:600}
.gruppe{display:grid;gap:18px;grid-template-columns:1fr}
.gem{position:sticky;bottom:0;display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:var(--primary-background-color,#fff);padding:12px 0 14px}
.knap{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:56px;padding:0 24px;border-radius:14px;background:#1557a0;color:#fff;font-weight:800;font-size:19px}
.knap.lys{background:var(--secondary-background-color,#eef2f5);color:inherit}.knap[disabled]{opacity:.5;cursor:default}
.besked{font-weight:600}
h3.afsnit{font-size:22px;margin-top:6px}
.vej{display:grid;gap:10px;padding-left:1.3em;list-style:decimal}
.advarsel{background:#fff3c4;color:#3d2f00;border-radius:14px;padding:12px 16px;font-weight:600}
.papir{display:none}
@container (min-width:640px){.valgene{grid-template-columns:1fr 1fr}.ekstra{grid-template-columns:1fr 1fr}.gruppe{grid-template-columns:1fr 1fr}.steder>div{grid-template-columns:38% 1fr}.lamper li{grid-template-columns:1.2em 8.5em 1fr}.lamper span{grid-column:auto}}
@container (min-width:980px){.valgene{grid-template-columns:1fr 1fr 1fr}.valg{min-height:92px}.side{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:20px 26px}.side>.hoved,.side>.fare,.side>.rolig{grid-column:1/-1}.venstre .trin{font-size:22px}#numre .numre{grid-template-columns:1fr 1fr}#numre .nummer{border-bottom:1px solid var(--divider-color,#cfd6dc)}}
@media (prefers-reduced-motion:reduce){.valg{transition:none}}
`;

/** Finder nødmappens kort i en hel dashboard-opsætning, også når det ligger inde i andre kort. */
export function findKort(knude, fundet = []) {
  if (Array.isArray(knude)) knude.forEach((k) => findKort(k, fundet));
  else if (knude && typeof knude === 'object') {
    if (knude.type === TYPE) fundet.push(knude);
    else Object.values(knude).forEach((v) => findKort(v, fundet));
  }
  return fundet;
}

class HusetsNoedmappe extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._side = 'forside';
    this._kladde = {};
    this._besked = '';
    this.shadowRoot.addEventListener('click', (e) => this._klik(e));
    this.shadowRoot.addEventListener('input', (e) => this._skriv(e));
    this._tilbage = () => { this._side = this._fraAdresse(); this._tegn(true); };
  }

  static getStubConfig() { return { indhold: kopi(standard) }; }
  static getConfigElement() { return document.createElement('husets-noedmappe-editor'); }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 'full' }; }

  setConfig(config) {
    if (!config) throw new Error('Kortet mangler opsætning.');
    const c = kopi(config.indhold || standard);
    const fejl = tjek(c);
    if (fejl.length) throw new Error('Nødmappen har fejl: ' + fejl.join(' '));
    this._raa = kopi(config);
    this._c = c;
    if (this.isConnected) this._tegn();
  }

  set hass(h) {
    const foer = this._admin;
    this._hass = h;
    this._admin = Boolean(h?.user?.is_admin);
    if (foer !== this._admin && this._c) this._tegn();
  }

  connectedCallback() {
    window.addEventListener('popstate', this._tilbage);
    this._side = this._fraAdresse();
    if (Date.now() - netopGemt < 8000) this._besked = GEMT;
    if (this._c) this._tegn();
  }

  disconnectedCallback() { window.removeEventListener('popstate', this._tilbage); }

  _fraAdresse() {
    let id = '';
    try { id = decodeURIComponent((window.location.hash || '').replace(/^#/, '')); } catch { /* ødelagt adresse: vis forsiden */ }
    return this._findes(id) ? id : 'forside';
  }

  _findes(id) { return ['forside', 'numre', 'steder', 'udfyld', 'hent', 'hjaelp'].includes(id) || (this._c?.sider || []).some((s) => s.id === id); }

  _gaaTil(id) {
    if (!this._findes(id) || id === this._side) return;
    this._side = id;
    this._besked = '';
    const adresse = window.location.pathname + window.location.search + (id === 'forside' ? '' : `#${id}`);
    // Husker siden, så telefonens tilbage-knap virker.
    window.history.pushState({ noedmappe: id }, '', adresse);
    this._tegn(true);
  }

  _tegn(top) {
    const c = this._c;
    if (!c) return;
    const x = { form: 'kort' };
    const s = this._side;
    const indhold = s === 'forside' ? forsideHtml(c, x) + this._ekstra()
      : s === 'numre' ? numreHtml(c, x) : s === 'steder' ? stederHtml(c, x)
        : s === 'udfyld' ? this._udfyld() : s === 'hent' ? this._hent()
          : s === 'hjaelp' ? this._hjaelp() : sideHtml(c, x, s);
    const bjaelke = s === 'forside' ? '' : `<div class="bjaelke"><button type="button" class="tilbage" data-side="forside">${ikon('tilbage')}<span>Hvad er der galt?</span></button><a class="ring112" href="tel:112">${ikon('telefon')}112</a></div>`;
    this.shadowRoot.innerHTML = `<style>${KORT_CSS}</style><div class="flade">${bjaelke}${indhold}</div>`;
    if (s === 'hjaelp' && harHjaelp(c)) hjaelpKlient(this.shadowRoot, hjaelpKonfig(c, 'kort'));
    if (top) this.scrollIntoView?.({ block: 'start' });
  }

  _ekstra() {
    const n = mangler(this._c).length;
    const ai = harHjaelp(this._c)
      ? `<button type="button" class="ai-genvej" data-side="hjaelp" style="--f:${FARVER.blaa}"><span class="kikon">${ikon('spoerg')}</span><span class="ktekst"><b>Spørg husets AI om hjælp</b><small>Finder fejlen og foreslår én sikker løsning — virker også uden internet</small></span><span class="kside">${ikon('pil')}</span></button>`
      : '';
    const udfyld = this._admin ? `<button type="button" class="mini hent" data-side="udfyld">${ikon(n ? 'blyant' : 'flueben')}<span>${n ? `Skriv det, der mangler<small>${n} ting endnu</small>` : 'Ret svarene<small>Alt er udfyldt</small>'}</span></button>` : '';
    return `${ai}<div class="ekstra" style="margin-top:12px">${udfyld}<button type="button" class="mini hent" data-side="hent">${ikon('mobil')}<span>Til telefon og papir<small>Virker, når nettet er nede</small></span></button></div>`;
  }

  _hjaelp() {
    if (!harHjaelp(this._c)) {
      return `<section class="ark" id="hjaelp"><header class="hoved" style="--f:${FARVER.blaa}">${ikon('spoerg')}<h2>Spørg husets AI om hjælp</h2></header><p class="advarsel">AI-hjælpen er ikke sat op i kortets konfiguration endnu. Brug siderne i nødmappen i stedet.</p></section>`;
    }
    return hjaelpHtml(this._c, { form: 'kort' });
  }

  _udfyld() {
    const c = this._c;
    if (!this._admin) return '<section class="ark"><p class="advarsel">Kun en administrator i Home Assistant kan rette svarene.</p></section>';
    const alle = Object.entries(c.felter || {});
    const felt = ([id, f]) => {
      const v = this._kladde[id] ?? svar(c, id);
      const kode = lignerKode(f, v);
      return `<div class="felt${kode ? ' fejl' : ''}" data-ramme="${esc(id)}"><label for="f-${esc(id)}">${esc(f.navn)}</label>
        <textarea id="f-${esc(id)}" data-felt="${esc(id)}" rows="2" maxlength="${LAENGST}" autocomplete="off">${esc(v)}</textarea>
        ${f.hjaelp ? `<small>${esc(f.hjaelp)}</small>` : ''}<p class="advar" ${kode ? '' : 'hidden'}>Det ligner en kode. Skriv kun, hvor den ligger, for eksempel »Koden ligger i skabet«.</p></div>`;
    };
    const blok = (titel, l) => (l.length ? `<h3 class="afsnit">${titel}</h3><div class="gruppe">${l.map(felt).join('')}</div>` : '');
    const tom = (e) => !svar(c, e[0]);
    return `<section class="ark"><header class="hoved" style="--f:${FARVER.graa}">${ikon('blyant')}<h2>Skriv det, der mangler</h2></header>
      <p class="indled">Skriv kort, så en gæst kan forstå det. Skriv aldrig selve koderne, kun hvor de ligger. Skriver du et telefonnummer sammen med et navn, kan man trykke på nummeret og ringe op.</p>
      ${blok('Vigtigst', alle.filter((e) => tom(e) && e[1].vigtig))}${blok('Når du har tid', alle.filter((e) => tom(e) && !e[1].vigtig))}${blok('Allerede skrevet', alle.filter((e) => !tom(e)))}
      <div class="gem"><button type="button" class="knap" data-gem>${ikon('flueben')}Gem</button><span class="besked" role="status">${esc(this._besked)}</span></div></section>`;
  }

  _hent() {
    const k = koder(this._c);
    // Lav PDF'en med det samme, så telefonen kan gemme den i samme øjeblik, der bliver trykket.
    this._pdf = null;
    if (!k.length) setTimeout(() => { if (this._side === 'hent' && this.isConnected) this._lavPdf(); }, 60);
    return `<section class="ark"><header class="hoved" style="--f:${FARVER.blaa}">${ikon('mobil')}<h2>Til telefon og papir</h2></header>
      ${k.length ? `<p class="fare">${ikon('pas')}<span>Der ser ud til at stå en kode i mappen. Fjern den først: ${esc(k.join(', '))}</span></p>` : ''}
      <p class="advarsel">Denne side virker kun, når Home Assistant kører. Gem derfor mappen på telefonen, og hav den også på papir.</p>
      <h3 class="afsnit">På iPhone</h3>
      <ol class="vej"><li>Tryk på <b>Gem på telefonen</b> herunder. Sker der ikke noget, så åbn siden i <b>Safari</b> i stedet for appen.</li>
        <li>Vælg <b>Gem i Arkiver</b>. Bliver du ikke spurgt, ligger filen i appen Arkiver under Overførsler.</li>
        <li>Vælg <b>På min iPhone</b>. Vælg ikke iCloud Drive, for den kan kræve internet.</li>
        <li>Prøv den: Slå flytilstand til, og åbn <b>noedmappe.pdf</b> i appen <b>Arkiver</b>.</li></ol>
      <h3 class="afsnit">På papir</h3>
      <p>Tryk på <b>Print mappen</b> på en computer. Vælg A4, farver og ingen margener. Mærkaterne kan klippes ud og sættes op ved tavle, vand og teknik.</p>
      <div class="gem"><button type="button" class="knap" data-hent="telefon">${ikon('mobil')}Gem på telefonen</button><button type="button" class="knap lys" data-hent="print">${ikon('print')}Print mappen</button><button type="button" class="knap lys" data-hent="maerkater">${ikon('print')}Print mærkater</button><button type="button" class="knap lys" data-hent="html">Gem som webside</button><span class="besked" role="status">${esc(this._besked)}</span></div>
      <p class="indled">Har du rettet noget, så gem og print igen. Den gamle kopi retter ikke sig selv.</p></section>`;
  }

  _lavPdf() {
    if (!this._pdf) this._pdf = new File([lavPdf(telefonDele(this._c))], 'noedmappe.pdf', { type: 'application/pdf' });
    return this._pdf;
  }

  _sig(t) {
    this._besked = t;
    const el = this.shadowRoot.querySelector('.besked');
    if (el) el.textContent = t;
  }

  _skriv(e) {
    const id = e.target?.dataset?.felt;
    if (!id) return;
    this._kladde[id] = e.target.value;
    const kode = lignerKode(this._c.felter[id], e.target.value);
    const ramme = e.target.closest('[data-ramme]');
    ramme.classList.toggle('fejl', kode);
    ramme.querySelector('.advar').hidden = !kode;
    if (this._besked) this._sig('');
  }

  _klik(e) {
    const knap = e.composedPath().find((n) => n instanceof HTMLElement && (n.dataset?.side || n.dataset?.hent || n.hasAttribute?.('data-gem')));
    if (!knap) return;
    if (knap.dataset.side) this._gaaTil(knap.dataset.side);
    else if (knap.dataset.hent) this._lav(knap.dataset.hent);
    else this._gem(knap);
  }

  async _gem(knap) {
    const nye = Object.entries(this._kladde).map(([id, v]) => [id, String(v).trim()]).filter(([id, v]) => this._c.felter[id] && v !== svar(this._c, id));
    if (!nye.length) { this._sig('Der er ikke noget nyt at gemme.'); return; }
    if (nye.some(([id, v]) => lignerKode(this._c.felter[id], v))) { this._sig('Fjern koden først. Skriv kun, hvor den ligger.'); return; }
    knap.disabled = true;
    this._sig('Gemmer …');
    try {
      const del = window.location.pathname.split('/')[1] || 'lovelace';
      const url_path = del === 'lovelace' ? null : del;
      // Henter den nyeste opsætning først, så andres rettelser ikke bliver overskrevet.
      const hele = kopi(await this._hass.callWS({ type: 'lovelace/config', url_path, force: true }));
      const kort = findKort(hele);
      const mit = kort.length === 1 ? kort[0] : kort.find((k) => JSON.stringify(k) === JSON.stringify(this._raa));
      if (!mit) throw new Error('fandt ikke kortet');
      if (!mit.indhold) mit.indhold = kopi(standard);
      nye.forEach(([id, v]) => { if (mit.indhold.felter?.[id]) mit.indhold.felter[id].svar = v; });
      mit.indhold.opdateret = iDag();
      await this._hass.callWS({ type: 'lovelace/config/save', url_path, config: hele });
      this._raa = kopi(mit);
      this._c = kopi(mit.indhold);
      nye.forEach(([id]) => delete this._kladde[id]);
      netopGemt = Date.now();
      this._besked = GEMT;
      this._tegn();
    } catch (err) {
      console.warn('husets-noedmappe: kunne ikke gemme', err);
      knap.disabled = false;
      this._sig('Det kunne ikke gemmes. Genindlæs siden, og prøv igen. Det, du har skrevet, står her stadig.');
    }
  }

  async _lav(hvad) {
    if (koder(this._c).length) { this._sig('Fjern koden først. Skriv kun, hvor den ligger.'); return; }
    if (hvad === 'print' || hvad === 'maerkater') { this._print(hvad === 'print' ? trykDokument(this._c) : maerkatDokument(this._c)); return; }
    let fil;
    try {
      fil = hvad === 'html' ? new File([telefonDokument(this._c)], 'noedmappe.html', { type: 'text/html' }) : this._lavPdf();
    } catch (err) {
      console.warn('husets-noedmappe: kunne ikke lave PDF', err);
      this._sig('PDF-filen kunne ikke laves her. Brug »Gem som webside«, eller prøv en anden browser.');
      return;
    }
    try {
      if (navigator.canShare?.({ files: [fil] }) && window.matchMedia('(pointer:coarse)').matches) {
        await navigator.share({ files: [fil], title: this._c.titel || 'Nødmappe' });
        this._sig('Prøv nu at åbne filen med flytilstand slået til.');
        return;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(fil);
    a.download = fil.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    this._sig(`Filen »${fil.name}« er hentet. Skete der ikke noget, så åbn siden i Safari i stedet for appen.`);
  }

  _print(html) {
    document.getElementById('noedmappe-print')?.remove();
    const f = document.createElement('iframe');
    f.id = 'noedmappe-print';
    // Skal have rigtig A4-bredde, ellers måles skriften forkert.
    f.style.cssText = 'position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0';
    f.addEventListener('load', () => {
      try {
        const lange = f.contentDocument.querySelectorAll('.ark[data-forlang]').length;
        f.contentWindow.focus();
        f.contentWindow.print();
        this._sig(lange ? 'Pas på: Nogle svar er så lange, at teksten bliver skåret af på papiret. Gør dem kortere, og print igen.' : 'Skete der ikke noget, så åbn siden på en computer.');
      } catch (err) { this._sig('Det kan ikke printes herfra. Åbn siden på en computer.'); }
    }, { once: true });
    f.srcdoc = html;
    document.body.appendChild(f);
  }
}

/** Redigering af tekster fra blyanten i Home Assistant. Ingen kode at skrive. */
class HusetsNoedmappeEditor extends HTMLElement {
  setConfig(config) {
    const ny = kopi(config);
    if (!ny.indhold) ny.indhold = kopi(standard);
    if (this._k && JSON.stringify(this._k) === JSON.stringify(ny)) return;
    this._k = ny;
    this._tegn();
  }

  set hass(h) { this._hass = h; }

  _tegn() {
    const c = this._k.indhold;
    const r = this.shadowRoot || this.attachShadow({ mode: 'open' });
    const o = (sti, navn, vaerdi, raekker) => `<label>${navn}<textarea data-sti="${sti}" rows="${raekker}">${esc(vaerdi)}</textarea></label>`;
    r.innerHTML = `<style>:host{display:block}label{display:grid;gap:4px;font-weight:600;margin:10px 0}textarea{font:inherit;font-weight:400;padding:9px;border:1px solid var(--divider-color,#aab4bd);border-radius:8px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#111);resize:vertical}details{border:1px solid var(--divider-color,#cfd6dc);border-radius:10px;padding:8px 14px;margin:8px 0}summary{cursor:pointer;font-weight:700;padding:6px 0}p{color:var(--secondary-text-color,#555)}</style>
      <p>Svar på det gule »Udfyld« skrives på selve siden under »Skriv det, der mangler«. Her kan du rette teksterne. Skriv ét punkt på hver linje. Lad det, der står i {{ }}, være.</p>
      ${o('titel', 'Navn på mappen', c.titel, 1)}${o('adresse', 'Jeres adresse', c.adresse, 1)}
      ${c.sider.map((s, i) => `<details><summary>${esc(s.titel)}</summary>${o(`sider.${i}.titel`, 'Overskrift', s.titel, 1)}${'fare' in s ? o(`sider.${i}.fare`, 'Rød advarsel', s.fare, 2) : ''}
        ${(s.dele || []).map((d, j) => o(`sider.${i}.dele.${j}.trin`, `Trin: ${esc(d.titel)}`, d.trin.join('\n'), d.trin.length + 1)).join('')}
        ${s.trin ? o(`sider.${i}.trin`, 'Trin', s.trin.join('\n'), s.trin.length + 1) : ''}
        ${o(`sider.${i}.ikke`, 'Lad være med det her', (s.ikke || []).join('\n'), 3)}${o(`sider.${i}.viden`, 'Godt at vide', (s.viden || []).join('\n'), 4)}</details>`).join('')}`;
    if (!this._lytter) { this._lytter = true; r.addEventListener('change', (e) => this._ret(e)); }
  }

  _ret(e) {
    const sti = e.target?.dataset?.sti;
    if (!sti) return;
    const dele = sti.split('.');
    const sidste = dele.pop();
    const ny = kopi(this._k);
    const maal = dele.reduce((o, k) => o[k], ny.indhold);
    const t = e.target.value;
    maal[sidste] = ['trin', 'ikke', 'viden'].includes(sidste) ? t.split('\n').map((l) => l.trim()).filter(Boolean) : t.trim();
    const fejl = tjek(ny.indhold);
    if (lignerKode(null, t)) fejl.push('Det ligner en kode. Skriv kun, hvor den ligger.');
    e.target.setCustomValidity(fejl.join(' '));
    if (fejl.length) { e.target.reportValidity(); return; }
    ny.indhold.opdateret = iDag();
    this._k = ny;
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: kopi(ny) }, bubbles: true, composed: true }));
  }
}

if (!customElements.get('husets-noedmappe')) customElements.define('husets-noedmappe', HusetsNoedmappe);
if (!customElements.get('husets-noedmappe-editor')) customElements.define('husets-noedmappe-editor', HusetsNoedmappeEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((k) => k.type === 'husets-noedmappe')) {
  window.customCards.push({ type: 'husets-noedmappe', name: 'Husets nødmappe', description: 'Hvad gør vi, når noget i huset svigter? Til skærm, telefon og papir.', preview: false });
}
console.info(`%c Husets nødmappe %c ${VERSION} `, 'background:#b3261e;color:#fff;border-radius:3px 0 0 3px', 'background:#14191e;color:#fff;border-radius:0 3px 3px 0');
