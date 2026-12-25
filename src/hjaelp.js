// Interaktiv AI-hjælp til nødmappen. Bruges både af kortet i Home Assistant og af telefonfilen.
import { IKONER } from './ikoner.js';
import { findNumre, udenNumre } from './tekster.js';

const BLAA = '#1557a0';
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ikon = (navn) => `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="${IKONER[navn] || IKONER.spoerg}"/></svg>`;
const svar = (c, id) => String(c.felter?.[id]?.svar ?? '').trim();
const telLink = (nr) => String(nr ?? '').replace(/(?!^\+)[^\d]/g, '');

export const PROBLEMER = [
  { id: 'internet', ikon: 'internet', titel: 'Internettet virker ikke' },
  { id: 'lys', ikon: 'lys', titel: 'Lyset eller kontakterne reagerer ikke' },
  { id: 'varme', ikon: 'varme', titel: 'Her er koldt (varmen)' },
  { id: 'ha', ikon: 'skaerm', titel: 'Home Assistant eller skærmen virker ikke' },
  { id: 'andet', ikon: 'spoerg', titel: 'Noget andet' },
];

const PROBLEM_KORT = {
  internet: { side: 'internet', ids: ['voksen1', 'voksen2', 'internetselskab'] },
  lys: { side: 'lys', ids: ['voksen1', 'voksen2', 'elektriker', 'elnet'] },
  varme: { side: 'varme', ids: ['voksen1', 'voksen2', 'varmevaerk', 'vvs'] },
  ha: { side: 'ha', ids: ['voksen1', 'voksen2'] },
  andet: { side: null, ids: ['voksen1', 'voksen2', 'nabo'] },
};

/** Er der sat adresser op til husets AI-hjælp? */
export function harHjaelp(c) {
  return Boolean(c?.hjaelp && Array.isArray(c.hjaelp.adresser) && c.hjaelp.adresser.some((a) => String(a || '').trim()));
}

/** Samler konfiguration og relevante telefonnumre/sider til klienten. */
export function hjaelpKonfig(c, form) {
  const adresser = (c?.hjaelp?.adresser || []).map((a) => String(a || '').trim().replace(/\/+$/, '')).filter(Boolean);
  const token = String(c?.hjaelp?.token || '');
  const sider = Array.isArray(c?.sider) ? c.sider : [];
  const alleNumre = Array.isArray(c?.numre) ? c.numre : [];
  const hentNummer = (id) => {
    const post = alleNumre.find((n) => n.id === id);
    if (!post) return null;
    const raa = String((post.felt ? svar(c, post.felt) : post.nummer) || '').trim();
    const fundet = findNumre(raa);
    if (!fundet.length) return null;
    return {
      navn: post.navn,
      hvem: fundet.length > 1 ? raa : udenNumre(raa),
      numre: fundet.map((f) => ({ vis: f.vis, tel: telLink(f.nr) })),
    };
  };
  const problemer = {};
  for (const [pid, ops] of Object.entries(PROBLEM_KORT)) {
    const s = ops.side ? sider.find((q) => q.id === ops.side) : null;
    const numre = ops.ids.map(hentNummer).filter(Boolean);
    if (!numre.length) {
      for (const n of alleNumre) {
        if (['112', 'politi', 'gift'].includes(n.id)) continue;
        const h = hentNummer(n.id);
        if (h) numre.push(h);
        if (numre.length >= 2) break;
      }
    }
    problemer[pid] = {
      side: s ? { id: s.id, titel: s.kort || s.titel } : null,
      numre,
    };
  }
  return { adresser, token, form, problemer };
}

/** Selve AI-hjælp-visningen (#hjaelp) til både HA-kort og telefon-HTML. */
export function hjaelpHtml(c, x) {
  const knapper = PROBLEMER.map((p) => `<button type="button" class="ai-knap" data-ai-problem="${esc(p.id)}"><span class="kikon">${ikon(p.ikon)}</span><span class="ktekst"><b>${esc(p.titel)}</b></span><span class="kside">${ikon('pil')}</span></button>`).join('');
  const fod = x.form === 'kort'
    ? ''
    : `<footer class="fod"><a class="tilforside" href="#forside">${ikon('tilbage')}Til forsiden</a><span>${esc(c.titel || 'Nødmappe')}</span><span>Opdateret ${esc(c.opdateret || '')}</span></footer>`;
  return `<section class="ark" id="hjaelp">
    <header class="hoved" style="--f:${BLAA}">${ikon('spoerg')}<h2>Spørg husets AI om hjælp</h2></header>
    <p class="ai-intro">Tryk på det, der driller. Husets AI tjekker systemerne og forklarer fejlen. Intet bliver ændret, før du trykker »Prøv det«.</p>
    <p class="ai-note">${ikon('info')}<span>Virker kun når strøm, server og husets wifi kører.</span></p>
    <div class="ai-valg">${knapper}</div>
    <div class="ai-andet" hidden>
      <label for="ai-skrevet">Beskriv kort hvad der driller (valgfrit, maks 200 tegn)</label>
      <textarea id="ai-skrevet" maxlength="200" rows="2" placeholder="Fx: Stikkontakten i bryggerset virker ikke"></textarea>
      <div class="ai-andet-bund"><span class="ai-taeller">0 / 200</span><button type="button" class="knap" data-ai-undersoeg>${ikon('spoerg')}Undersøg</button></div>
    </div>
    <div class="ai-resultat" aria-live="polite"></div>
    ${fod}
  </section>`;
}

export const HJAELP_CSS = `
.ai-genvej{display:flex;align-items:center;gap:14px;width:100%;min-height:70px;border-radius:16px;background:var(--ha-card-background,var(--card-background-color,#fff));border:2px solid var(--f,#1557a0);overflow:hidden;padding:0 12px 0 0;text-decoration:none;color:inherit;margin-top:12px;transition:transform .12s ease}
.ai-genvej:active{transform:scale(.985)}
.ai-genvej .kikon{align-self:stretch;width:62px;flex:none;display:grid;place-items:center;background:var(--f,#1557a0);color:#fff}
.ai-genvej .kikon .ikon{font-size:32px}
.ai-genvej .ktekst{flex:1;min-width:0;padding:10px 0}
.ai-genvej .ktekst b{display:block;font-size:19px;font-weight:800;line-height:1.18}
.ai-genvej .ktekst small{display:block;font-size:14.5px;line-height:1.25;color:var(--secondary-text-color,#52606c);margin-top:2px}
.ai-genvej .kside{display:flex;align-items:center;color:var(--f,#1557a0)}
.ai-genvej .kside .ikon{font-size:28px}
.ai-intro{font-size:19px;line-height:1.4;font-weight:600}
.ai-note{display:flex;align-items:center;gap:8px;font-size:15px;color:var(--secondary-text-color,#52606c);background:var(--secondary-background-color,#eef2f5);border-radius:12px;padding:10px 14px}
.ai-note .ikon{font-size:20px;flex:none}
.ai-valg{display:grid;gap:10px;grid-template-columns:1fr}
.ai-knap{display:flex;align-items:center;gap:14px;width:100%;min-height:68px;border-radius:16px;background:var(--ha-card-background,var(--card-background-color,#fff));border:2px solid var(--divider-color,#cfd6dc);overflow:hidden;padding:0 12px 0 0;text-align:left;font:inherit;color:inherit;cursor:pointer;transition:transform .12s ease,border-color .15s ease}
.ai-knap:active{transform:scale(.985)}
.ai-knap.aktiv{border-color:#1557a0;box-shadow:0 0 0 2px rgba(21,87,160,.18)}
.ai-knap .kikon{align-self:stretch;width:58px;flex:none;display:grid;place-items:center;background:#1557a0;color:#fff}
.ai-knap .kikon .ikon{font-size:30px}
.ai-knap .ktekst{flex:1;min-width:0;padding:10px 0}
.ai-knap .ktekst b{display:block;font-size:18px;font-weight:800;line-height:1.2}
.ai-knap .kside .ikon{font-size:26px;color:var(--secondary-text-color,#52606c)}
.ai-knap[disabled]{opacity:.6;cursor:default}
.ai-andet{display:grid;gap:8px;background:var(--secondary-background-color,#eef2f5);border-radius:14px;padding:14px}
.ai-andet[hidden]{display:none}
.ai-andet label,.ai-besked-boks label{font-weight:700;font-size:16px}
.ai-andet textarea,.ai-besked-boks textarea{width:100%;font:inherit;font-size:17px;color:var(--primary-text-color,#14191e);background:var(--ha-card-background,var(--card-background-color,#fff));border:2px solid var(--divider-color,#aab4bd);border-radius:12px;padding:10px 12px;resize:vertical;min-height:58px;line-height:1.35}
.ai-andet-bund{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.ai-taeller{font-size:14px;color:var(--secondary-text-color,#52606c);font-variant-numeric:tabular-nums}
.ai-resultat{display:grid;gap:14px}
.ai-boks{border-radius:16px;padding:16px;background:var(--ha-card-background,var(--card-background-color,#fff));border:1px solid var(--divider-color,#cfd6dc);display:grid;gap:12px}
.ai-boks.ai-vent{display:flex;align-items:center;gap:12px;background:var(--secondary-background-color,#eef2f5);font-weight:700;font-size:18px}
.ai-boks.ai-fejl-boks{background:#fde7e4;color:#6d1a14;border:2px solid #b3261e}
.ai-boks.ai-fejl-boks h3{font-size:20px;font-weight:800}
.ai-prik-puls{width:14px;height:14px;border-radius:50%;background:#1557a0;flex:none;animation:ai-puls 1.1s ease-in-out infinite}
@keyframes ai-puls{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.8)}}
.ai-maerkater{display:flex;flex-wrap:wrap;gap:8px}
.ai-maerke{display:inline-flex;align-items:center;font-size:13.5px;font-weight:700;border-radius:999px;padding:4px 11px;background:#eef2f5;color:#1f2b35}
.ai-maerke.hoej{background:#e4f3e8;color:#174a29}
.ai-maerke.middel{background:#fff3c4;color:#3d2f00}
.ai-maerke.usikker{background:#fde7e4;color:#7d1a13}
.ai-forklaring{font-size:20px;line-height:1.45;font-weight:500}
.ai-tjek{display:grid;gap:8px;border-top:1px solid var(--divider-color,#cfd6dc);padding-top:12px}
.ai-tjek li{display:flex;align-items:baseline;gap:10px;font-size:16px;line-height:1.35}
.ai-prik{width:12px;height:12px;border-radius:50%;flex:none;transform:translateY(1px)}
.ai-prik.ok{background:#256b3c}
.ai-prik.fejl{background:#b3261e}
.ai-tjek-status{color:var(--secondary-text-color,#52606c)}
.ai-forslag{border-radius:14px;padding:15px;background:#eef4fb;border:2px solid #1557a0;display:grid;gap:10px}
.ai-forslag h3{font-size:15px;text-transform:uppercase;letter-spacing:.03em;color:#1557a0;font-weight:800}
.ai-forslag b{font-size:19px;line-height:1.25}
.ai-forslag p{font-size:17px;line-height:1.4}
.ai-efter-boks{border-radius:14px;padding:14px 16px;display:grid;gap:8px;font-size:18px;line-height:1.4}
.ai-efter-boks.ok{background:#e4f3e8;color:#174a29;border:2px solid #256b3c}
.ai-efter-boks.fejl{background:#fff3c4;color:#3d2f00;border:2px solid #a87900}
.ai-auto-besked{font-weight:700}
.ai-hjaelp-videre{display:grid;gap:12px;border-top:1px solid var(--divider-color,#cfd6dc);padding-top:12px}
.ai-hjaelp-videre h4{font-size:18px;font-weight:800}
.ai-besked-boks{display:grid;gap:8px}
.ai-besked-status{font-weight:700;font-size:16px}
.ai-links{display:flex;flex-wrap:wrap;gap:9px}
.ai-ring{display:inline-flex;flex-direction:column;justify-content:center;gap:2px;min-height:54px;padding:8px 14px;border-radius:12px;border:2px solid #14191e;background:var(--ha-card-background,var(--card-background-color,#fff));color:inherit;text-decoration:none}
.ai-ring b{font-size:15px;line-height:1.15}
.ai-ring span{font-size:17px;font-weight:800;font-variant-numeric:tabular-nums}
.knap{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:0 20px;border-radius:14px;background:#1557a0;color:#fff;font:inherit;font-weight:800;font-size:18px;border:0;text-decoration:none;cursor:pointer}
.knap.lys{background:var(--secondary-background-color,#eef2f5);color:#14191e}
.knap[disabled]{opacity:.55;cursor:default}
@media (min-width:640px){.ai-valg{grid-template-columns:1fr 1fr}}
`;

/**
 * Selvindeholdt klientlogik til AI-hjælp (må IKKE bruge modul-scope variabler/imports,
 * da den serialiseres med .toString() ind i den selvstændige telefon-HTML).
 */
export function hjaelpKlient(rod, cfg) {
  const sektion = rod.querySelector('#hjaelp');
  if (!sektion || !cfg || !Array.isArray(cfg.adresser) || !cfg.adresser.length) return;

  const resultatEl = sektion.querySelector('.ai-resultat');
  const andetEl = sektion.querySelector('.ai-andet');
  const skrevetEl = sektion.querySelector('#ai-skrevet');
  const taellerEl = sektion.querySelector('.ai-taeller');
  const knapper = [...sektion.querySelectorAll('[data-ai-problem]')];

  let aktivtProblem = '';
  let skrevetTekst = '';
  let aktivAdresse = '';
  let optaget = false;

  const escH = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const kildeTekst = (k) => {
    const s = String(k || '').trim();
    if (!s) return '';
    if (/lokal|local|ollama/i.test(s)) return 'Lokal AI';
    if (/gemini/i.test(s)) return 'Gemini';
    if (/regel|regler|rule/i.test(s)) return 'Faste regler';
    return s;
  };

  const sikkerhedInfo = (v) => {
    const s = String(v || '').trim();
    if (!s) return null;
    if (/h[oø]j|high/i.test(s)) return { tekst: 'Høj sikkerhed', kl: 'hoej' };
    if (/middel|medium/i.test(s)) return { tekst: 'Middel sikkerhed', kl: 'middel' };
    if (/usikker|lav|low|uncertain/i.test(s)) return { tekst: 'Usikker', kl: 'usikker' };
    return { tekst: s, kl: 'middel' };
  };

  const setOptaget = (v) => {
    optaget = v;
    knapper.forEach((b) => { b.disabled = v; });
    const u = sektion.querySelector('[data-ai-undersoeg]');
    if (u) u.disabled = v;
  };

  const postJson = async (sti, body, timeoutMs) => {
    const liste = aktivAdresse && sti !== '/api/undersoeg'
      ? [aktivAdresse, ...cfg.adresser.filter((a) => a !== aktivAdresse)]
      : [...cfg.adresser];
    let sidsteFejl = new Error('Ingen adresse svarede');
    for (const base of liste) {
      const ctrl = globalThis.AbortController ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs || 25000) : null;
      try {
        const headers = { 'Content-Type': 'application/json' };
        if (cfg.token) headers['X-Noedhjaelp-Token'] = cfg.token;
        const opt = { method: 'POST', headers, body: JSON.stringify(body) };
        if (ctrl) opt.signal = ctrl.signal;
        const res = await fetch(base + sti, opt);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        aktivAdresse = base;
        return data;
      } catch (err) {
        sidsteFejl = err;
      } finally {
        if (timer) clearTimeout(timer);
      }
    }
    throw sidsteFejl;
  };

  const fejlForklaring = (err) => {
    const erHttps = Boolean(globalThis.location && globalThis.location.protocol === 'https:');
    const kunHttp = cfg.adresser.every((a) => /^http:\/\//i.test(a));
    if (erHttps && kunHttp) {
      return 'Du åbner sandsynligvis siden over en sikker forbindelse udefra (HTTPS), hvor browseren blokerer direkte kald til husets lokale server, eller du er ikke på husets wifi.';
    }
    if (err && err.name === 'AbortError') {
      return 'AI-hjælpen svarede ikke i tide. Serveren eller husets wifi kan være nede.';
    }
    return 'Det kan skyldes, at strømmen, serveren eller husets wifi er nede, eller at telefonen ikke er på husets wifi.';
  };

  const linksHtml = (problem) => {
    const ops = (cfg.problemer && (cfg.problemer[problem] || cfg.problemer.andet)) || {};
    const ring = (ops.numre || []).map((n) => (n.numre || []).map((nr) => `<a class="ai-ring" href="tel:${escH(nr.tel)}"><b>${escH(n.navn)}</b><span>${escH(n.hvem ? `${n.hvem} · ` : '')}${escH(nr.vis)}</span></a>`).join('')).join('');
    const genvej = (id, tekst) => (cfg.form === 'kort'
      ? `<button type="button" class="knap lys" data-side="${escH(id)}">${escH(tekst)}</button>`
      : `<a class="knap lys" href="#${escH(id)}">${escH(tekst)}</a>`);
    const sider = [ops.side ? genvej(ops.side.id, `Se siden: ${ops.side.titel}`) : '', genvej('numre', 'Vigtige numre')].filter(Boolean).join('');
    return `<div class="ai-links">${ring}${sider}</div>`;
  };

  const beskedBoksHtml = (problem, primaer) => `<div class="ai-hjaelp-videre">
    <h4>${primaer ? 'Få hjælp' : 'Har du stadig brug for hjælp?'}</h4>
    <div class="ai-besked-boks">
      <label for="ai-besked-tekst">Ekstra besked (valgfri, maks 200 tegn)</label>
      <textarea id="ai-besked-tekst" maxlength="200" rows="2" placeholder="Skriv kort, hvis nogen skal vide noget ekstra">${escH(skrevetTekst)}</textarea>
      <button type="button" class="knap ${primaer ? '' : 'lys'}" data-ai-giv-besked>Send besked om hjælp</button>
      <p class="ai-besked-status" role="status"></p>
    </div>
    ${linksHtml(problem)}
  </div>`;

  const tegnSvar = (data, problem) => {
    const kilde = kildeTekst(data?.kilde);
    const sikk = sikkerhedInfo(data?.sikkerhed);
    const maerkater = [
      kilde ? `<span class="ai-maerke">${escH(kilde)}</span>` : '',
      sikk ? `<span class="ai-maerke ${escH(sikk.kl)}">${escH(sikk.tekst)}</span>` : '',
    ].filter(Boolean).join('');
    const tjek = Array.isArray(data?.tjek_oversigt) && data.tjek_oversigt.length
      ? `<ul class="ai-tjek">${data.tjek_oversigt.map((t) => {
        const ok = t?.ok !== false && String(t?.status || '').toLowerCase() !== 'fejl';
        return `<li><span class="ai-prik ${ok ? 'ok' : 'fejl'}" aria-hidden="true"></span><div><b>${escH(t?.navn || t?.titel || 'Tjek')}</b>${t?.status ? ` <span class="ai-tjek-status">— ${escH(t.status)}</span>` : ''}</div></li>`;
      }).join('')}</ul>`
      : '';
    const harForslag = Boolean(data?.forslag && data?.godkend_token);
    const forslagHtml = harForslag
      ? `<div class="ai-forslag">
          <h3>Foreslået løsning</h3>
          <b>${escH(data.forslag.titel || 'Sikker handling')}</b>
          ${data.forslag.tekst || data.forslag.beskrivelse ? `<p>${escH(data.forslag.tekst || data.forslag.beskrivelse)}</p>` : ''}
          <div><button type="button" class="knap" data-ai-udfoer="${escH(data.godkend_token)}">Prøv det</button></div>
        </div>`
      : '';
    resultatEl.innerHTML = `<div class="ai-boks">
      ${maerkater ? `<div class="ai-maerkater">${maerkater}</div>` : ''}
      <p class="ai-forklaring">${escH(data?.forklaring || data?.tekst || 'Tjekket er færdigt.')}</p>
      ${tjek}
      ${forslagHtml}
      <div class="ai-efter"></div>
      ${beskedBoksHtml(problem, !harForslag)}
    </div>`;
  };

  const koerUndersoeg = async (problem, skrevet) => {
    if (optaget) return;
    setOptaget(true);
    resultatEl.innerHTML = '<div class="ai-boks ai-vent"><span class="ai-prik-puls" aria-hidden="true"></span><span>Tjekker huset og spørger lokal AI...</span></div>';
    resultatEl.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
    try {
      const data = await postJson('/api/undersoeg', { problem, skrevet }, 25000);
      tegnSvar(data, problem);
    } catch (err) {
      resultatEl.innerHTML = `<div class="ai-boks ai-fejl-boks">
        <h3>AI-hjælpen kunne ikke nås lige nu</h3>
        <p>${escH(fejlForklaring(err))}</p>
        <p>Brug siderne her i nødmappen eller papirmappen i stedet.</p>
        ${linksHtml(problem)}
      </div>`;
    } finally {
      setOptaget(false);
    }
  };

  if (skrevetEl && taellerEl) {
    skrevetEl.addEventListener('input', () => { taellerEl.textContent = `${skrevetEl.value.length} / 200`; });
  }

  sektion.addEventListener('click', async (e) => {
    const pBtn = e.target.closest?.('[data-ai-problem]');
    if (pBtn) {
      const id = pBtn.dataset.aiProblem;
      knapper.forEach((b) => b.classList.toggle('aktiv', b === pBtn));
      aktivtProblem = id;
      if (id === 'andet') {
        if (andetEl) andetEl.hidden = false;
        skrevetEl?.focus();
      } else {
        if (andetEl) andetEl.hidden = true;
        skrevetTekst = '';
        await koerUndersoeg(id, '');
      }
      return;
    }

    const uBtn = e.target.closest?.('[data-ai-undersoeg]');
    if (uBtn) {
      skrevetTekst = String(skrevetEl?.value || '').trim().slice(0, 200);
      aktivtProblem = 'andet';
      await koerUndersoeg('andet', skrevetTekst);
      return;
    }

    const udfBtn = e.target.closest?.('[data-ai-udfoer]');
    if (udfBtn && !udfBtn.disabled) {
      const godkend_token = udfBtn.dataset.aiUdfoer;
      const efterEl = resultatEl.querySelector('.ai-efter');
      udfBtn.disabled = true;
      if (efterEl) efterEl.innerHTML = '<div class="ai-boks ai-vent"><span class="ai-prik-puls" aria-hidden="true"></span><span>Prøver løsningen og tjekker igen...</span></div>';
      try {
        const res = await postJson('/api/udfoer', { godkend_token }, 30000);
        const hjalp = res?.hjalp !== false && res?.ok !== false;
        const autoBesked = Boolean(res?.besked_sendt || res?.notificeret || res?.sendt_besked);
        const tekst = res?.efter_tekst || (hjalp ? 'Løsningen blev udført, og det ser ud til at virke igen.' : 'Løsningen hjalp desværre ikke.');
        if (efterEl) {
          efterEl.innerHTML = `<div class="ai-efter-boks ${hjalp ? 'ok' : 'fejl'}">
            <p>${escH(tekst)}</p>
            ${!hjalp && autoBesked ? '<p class="ai-auto-besked">Der blev automatisk sendt besked om hjælp.</p>' : ''}
          </div>`;
        }
        if (!hjalp) {
          const gBtn = resultatEl.querySelector('[data-ai-giv-besked]');
          if (gBtn) gBtn.classList.remove('lys');
        }
      } catch (err) {
        udfBtn.disabled = false;
        if (efterEl) {
          efterEl.innerHTML = `<div class="ai-efter-boks fejl"><p>${escH(fejlForklaring(err))} Brug siderne i nødmappen eller ring om hjælp.</p></div>`;
        }
      }
      return;
    }

    const beskedBtn = e.target.closest?.('[data-ai-giv-besked]');
    if (beskedBtn && !beskedBtn.disabled) {
      const statusEl = resultatEl.querySelector('.ai-besked-status');
      const beskedFelt = resultatEl.querySelector('#ai-besked-tekst');
      const besked = String(beskedFelt?.value ?? skrevetTekst ?? '').trim().slice(0, 200);
      beskedBtn.disabled = true;
      if (statusEl) statusEl.textContent = 'Sender besked...';
      try {
        const res = await postJson('/api/giv_besked', { problem: aktivtProblem || 'andet', besked }, 15000);
        if (statusEl) statusEl.textContent = res?.tekst || 'Besked om hjælp er sendt.';
      } catch (err) {
        beskedBtn.disabled = false;
        if (statusEl) statusEl.textContent = 'Beskeden kunne ikke sendes lige nu. Ring i stedet på et af numrene nedenfor.';
      }
    }
  });
}
