// Laver en rigtig PDF direkte i browseren ud fra de samme sider som telefonfilen.
// Siderne bliver tegnet usynligt, målt og skrevet om til PDF. Intet bliver sendt nogen steder hen.
// Bruger PDF'ens egne skrifter (Helvetica), så filen er lille, og teksten er skarp og kan søges i.

const BREDDE = 390;
const MINDST = 700;
const n2 = (v) => String(Math.round(v * 100) / 100);

// WinAnsi: tegn uden for Latin-1, som alligevel findes i Helvetica
const EKSTRA = { '€': 128, '‚': 130, '„': 132, '…': 133, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '™': 153, 'Š': 138, 'š': 154, 'Ž': 142, 'ž': 158, 'Œ': 140, 'œ': 156 };
const tilHex = (t) => [...t.normalize('NFC')].map((ch) => {
  const k = ch.codePointAt(0);
  const v = EKSTRA[ch] || (k < 127 || (k >= 160 && k <= 255) ? k : 63);
  return v.toString(16).padStart(2, '0');
}).join('');
const titelHex = (t) => `FEFF${[...Array(t.length).keys()].map((i) => t.charCodeAt(i).toString(16).padStart(4, '0')).join('')}`;

function farve(css) {
  const m = String(css).match(/[\d.]+/g);
  if (!m || !/^rgb/.test(css) || (m.length > 3 && Number(m[3]) < 0.02)) return null;
  return m.slice(0, 3).map((v) => n2(v / 255)).join(' ');
}

/** SVG-streger (d="…") til PDF. fx, fy og s flytter og skalerer. */
export function stiTilPdf(d, fx, fy, s) {
  const p = d.match(/[a-zA-Z]|-?(?:\d+\.\d*|\.\d+|\d+)(?:e-?\d+)?/g) || [];
  let ud = '';
  let i = 0;
  let k = '';
  let [x, y, x0, y0, cx, cy] = [0, 0, 0, 0, 0, 0];
  let foer = '';
  const P = (a, b) => `${n2(fx + a * s)} ${n2(fy - b * s)}`;
  const tal = () => Number(p[i++]);
  // Flagene i en bue må stå uden mellemrum, fx "0 01.5"
  const flag = () => {
    const t = p[i];
    if (t.length > 1) { p[i] = t.slice(1); return Number(t[0]); }
    i += 1;
    return Number(t);
  };
  const kurve = (a, b, c, e, g, h) => { ud += `${P(a, b)} ${P(c, e)} ${P(g, h)} c\n`; cx = c; cy = e; x = g; y = h; };
  while (i < p.length) {
    const start = i;
    if (/[a-zA-Z]/.test(p[i])) k = p[i++];
    const r = k === k.toLowerCase();
    const [ox, oy] = r ? [x, y] : [0, 0];
    switch (k.toUpperCase()) {
      case 'M': x = ox + tal(); y = oy + tal(); x0 = x; y0 = y; ud += `${P(x, y)} m\n`; k = r ? 'l' : 'L'; foer = 'M'; continue;
      case 'L': x = ox + tal(); y = oy + tal(); ud += `${P(x, y)} l\n`; break;
      case 'H': x = ox + tal(); ud += `${P(x, y)} l\n`; break;
      case 'V': y = oy + tal(); ud += `${P(x, y)} l\n`; break;
      case 'C': kurve(ox + tal(), oy + tal(), ox + tal(), oy + tal(), ox + tal(), oy + tal()); break;
      case 'S': { const [a, b] = /[CS]/.test(foer) ? [2 * x - cx, 2 * y - cy] : [x, y]; kurve(a, b, ox + tal(), oy + tal(), ox + tal(), oy + tal()); break; }
      case 'Q': { const [a, b] = [ox + tal(), oy + tal()]; const [g, h] = [ox + tal(), oy + tal()]; kurve(x + (a - x) * 2 / 3, y + (b - y) * 2 / 3, g + (a - g) * 2 / 3, h + (b - h) * 2 / 3, g, h); break; }
      case 'A': {
        let rx = Math.abs(tal()); let ry = Math.abs(tal());
        const v = tal() * Math.PI / 180;
        const stor = flag(); const med = flag();
        const g = ox + tal(); const h = oy + tal();
        if (!rx || !ry || (g === x && h === y)) { x = g; y = h; ud += `${P(x, y)} l\n`; break; }
        const [co, si] = [Math.cos(v), Math.sin(v)];
        const dx = (x - g) / 2; const dy = (y - h) / 2;
        const a = co * dx + si * dy; const b = -si * dx + co * dy;
        const l = (a * a) / (rx * rx) + (b * b) / (ry * ry);
        if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l); }
        const q = Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a))) * (stor === med ? -1 : 1);
        const ca = q * rx * b / ry; const cb = -q * ry * a / rx;
        const mx = co * ca - si * cb + (x + g) / 2; const my = si * ca + co * cb + (y + h) / 2;
        const t1 = Math.atan2((b - cb) / ry, (a - ca) / rx);
        let dt = Math.atan2((-b - cb) / ry, (-a - ca) / rx) - t1;
        if (med && dt < 0) dt += 2 * Math.PI;
        if (!med && dt > 0) dt -= 2 * Math.PI;
        const antal = Math.max(1, Math.ceil(Math.abs(dt) / (Math.PI / 2) - 1e-9));
        const e = dt / antal; const f = 4 / 3 * Math.tan(e / 4);
        const pt = (u, w) => [mx + co * rx * u - si * ry * w, my + si * rx * u + co * ry * w];
        for (let j = 0; j < antal; j++) {
          const [u1, u2] = [t1 + j * e, t1 + (j + 1) * e];
          const [c1, s1, c2, s2] = [Math.cos(u1), Math.sin(u1), Math.cos(u2), Math.sin(u2)];
          const slut = j === antal - 1 ? [g, h] : pt(c2, s2);
          kurve(...pt(c1 - f * s1, s1 + f * c1), ...pt(c2 + f * s2, s2 - f * c2), ...slut);
        }
        break;
      }
      case 'Z': ud += 'h\n'; x = x0; y = y0; break;
      default: return ud;
    }
    foer = k.toUpperCase();
    if (i === start) return ud; // kan ikke forstås, så stop i stedet for at køre i ring
  }
  return ud;
}

function kasse(x, y, b, h, r) {
  const q = Math.min(r, b / 2, h / 2);
  if (q < 0.3) return `${n2(x)} ${n2(y - h)} ${n2(b)} ${n2(h)} re\n`;
  const c = q * 0.4477;
  const p = (...v) => v.map(n2).join(' ');
  return `${p(x + q, y)} m ${p(x + b - q, y)} l ${p(x + b - c, y, x + b, y - c, x + b, y - q)} c ${p(x + b, y - h + q)} l ${p(x + b, y - h + c, x + b - c, y - h, x + b - q, y - h)} c ${p(x + q, y - h)} l ${p(x + c, y - h, x, y - h + c, x, y - h + q)} c ${p(x, y - q)} l ${p(x, y - c, x + c, y, x + q, y)} c h\n`;
}

/** css og krop er telefonsiderne. Svaret er PDF'ens bytes. */
export function lavPdf({ css, krop, titel }) {
  const vaert = document.createElement('div');
  vaert.setAttribute('aria-hidden', 'true');
  vaert.style.cssText = `position:absolute;left:-10000px;top:0;width:${BREDDE}px;pointer-events:none`;
  const rod = vaert.attachShadow({ mode: 'open' });
  rod.innerHTML = `<style>:host{all:initial}.alt{width:${BREDDE}px;color:#14191e;background:#fff;font-family:Helvetica,Arial,"Liberation Sans",sans-serif;text-align:left}${css}.ark{min-height:0;border:0}</style><div class="alt">${krop}</div>`;
  document.body.appendChild(vaert);
  try {
    return tegn([...rod.querySelectorAll('.ark')], titel);
  } finally { vaert.remove(); }
}

function tegn(ark, titel) {
  const laerred = document.createElement('canvas').getContext('2d');
  const maalt = new Map();
  const skrift = (fed, str) => {
    const n = `${fed ? 'bold ' : ''}100px Helvetica,Arial,"Liberation Sans",sans-serif`;
    if (!maalt.has(n)) { laerred.font = n; const m = laerred.measureText('Hg'); maalt.set(n, m.fontBoundingBoxAscent ? m.fontBoundingBoxAscent / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent) : 0.81); }
    laerred.font = n;
    return { top: maalt.get(n), bredde: (t) => laerred.measureText(t).width / 100 * str };
  };
  const sidenr = new Map(ark.map((a, i) => [a.id, i]));
  const sider = ark.map((a) => {
    const o = a.getBoundingClientRect();
    const H = Math.max(Math.ceil(o.height), MINDST);
    const X = (v) => v - o.left;
    const Y = (v) => H - (v - o.top);
    let ud = '';
    const links = [];

    const felt = (r, st) => {
      if (r.width < 0.5 || r.height < 0.5) return;
      const x = X(r.left); const y = Y(r.top);
      const rund = st.borderTopLeftRadius.includes('%') ? parseFloat(st.borderTopLeftRadius) / 100 * Math.min(r.width, r.height) : parseFloat(st.borderTopLeftRadius) || 0;
      const bund = farve(st.backgroundColor);
      const kant = ['Top', 'Right', 'Bottom', 'Left'].map((s) => ({ b: st[`border${s}Style`] === 'none' ? 0 : parseFloat(st[`border${s}Width`]) || 0, f: farve(st[`border${s}Color`]), stil: st[`border${s}Style`] }));
      if (bund) ud += `${bund} rg ${kasse(x, y, r.width, r.height, rund)}f\n`;
      const ens = kant.every((k) => k.b && k.b === kant[0].b && k.f === kant[0].f);
      if (ens && kant[0].f) {
        const w = kant[0].b;
        ud += `q ${kant[0].f} RG ${n2(w)} w ${kant[0].stil === 'dashed' ? '[4 3] 0 d ' : ''}${kasse(x + w / 2, y - w / 2, r.width - w, r.height - w, Math.max(0, rund - w / 2))}S Q\n`;
        return;
      }
      const [t, h, b, v] = kant;
      if (!(t.b || h.b || b.b || v.b)) return;
      ud += `q ${kasse(x, y, r.width, r.height, rund)}W n\n`;
      if (t.b && t.f) ud += `${t.f} rg ${kasse(x, y, r.width, t.b, 0)}f\n`;
      if (b.b && b.f) ud += `${b.f} rg ${kasse(x, y - r.height + b.b, r.width, b.b, 0)}f\n`;
      if (v.b && v.f) ud += `${v.f} rg ${kasse(x, y, v.b, r.height, 0)}f\n`;
      if (h.b && h.f) ud += `${h.f} rg ${kasse(x + r.width - h.b, y, h.b, r.height, 0)}f\n`;
      ud += 'Q\n';
    };

    const ord = (knude, st) => {
      const str = parseFloat(st.fontSize);
      const fed = Number(st.fontWeight) >= 600;
      const f = skrift(fed, str);
      const streg = st.textDecorationLine.includes('underline') || knude.parentElement.closest('.sidehop');
      const skriv = (t, r) => {
        if (!t.trim() || r.width < 0.1) return;
        const y = Y(r.top + r.height * f.top);
        const z = r.width / (f.bredde(t) || r.width) * 100;
        ud += `BT ${farve(st.color) || '0 0 0'} rg /F${fed ? 2 : 1} ${n2(str)} Tf ${n2(Math.abs(z - 100) > 0.4 ? z : 100)} Tz ${n2(X(r.left))} ${n2(y)} Td <${tilHex(t)}20> Tj ET\n`;
        if (streg) ud += `${farve(st.color) || '0 0 0'} rg ${kasse(X(r.left), y - str * 0.1, r.width, Math.max(0.8, str * 0.06), 0)}f\n`;
      };
      const omr = document.createRange();
      for (const m of knude.data.matchAll(/\S+/g)) {
        omr.setStart(knude, m.index); omr.setEnd(knude, m.index + m[0].length);
        const r = [...omr.getClientRects()].filter((q) => q.width > 0.1);
        if (r.length === 1) { skriv(m[0], r[0]); continue; }
        // Ordet er delt over flere linjer: tag ét tegn ad gangen
        for (let j = 0; j < m[0].length; j++) {
          omr.setStart(knude, m.index + j); omr.setEnd(knude, m.index + j + 1);
          const e = omr.getClientRects()[0];
          if (e) skriv(m[0][j], e);
        }
      }
    };

    const gaa = (el) => {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden') return;
      if (el.tagName.toLowerCase() === 'svg') {
        const r = el.getBoundingClientRect();
        const f = farve(st.fill) || farve(st.color) || '0 0 0';
        ud += `${f} rg\n${stiTilPdf(el.querySelector('path').getAttribute('d'), X(r.left), Y(r.top), r.width / 24)}f\n`;
        return;
      }
      if (st.display !== 'contents') for (const r of el === a ? [] : el.getClientRects()) felt(r, st);
      if (el.tagName === 'A') {
        const til = el.getAttribute('href');
        for (const r of el.getClientRects()) links.push([til, [X(r.left), Y(r.bottom), X(r.right), Y(r.top)].map(n2).join(' ')]);
      }
      const prik = getComputedStyle(el, '::before');
      if (prik.content !== 'none' && prik.content !== 'normal' && prik.position === 'absolute' && farve(prik.backgroundColor)) {
        const r = el.getBoundingClientRect();
        const [b, h] = [parseFloat(prik.width), parseFloat(prik.height)];
        ud += `${farve(prik.backgroundColor)} rg ${kasse(X(r.left) + parseFloat(prik.left), Y(r.top) - parseFloat(prik.top), b, h, prik.borderTopLeftRadius === '0px' ? 0 : b / 2)}f\n`;
      }
      const klip = st.overflow === 'hidden' && el !== a;
      if (klip) { const r = el.getBoundingClientRect(); ud += `q ${kasse(X(r.left), Y(r.top), r.width, r.height, parseFloat(st.borderTopLeftRadius) || 0)}W n\n`; }
      for (const b of el.childNodes) {
        if (b.nodeType === 3) ord(b, st);
        else if (b.nodeType === 1) gaa(b);
      }
      if (klip) ud += 'Q\n';
    };
    gaa(a);
    return { H, ud, links };
  });

  // 1 katalog, 2 sider, 3-4 skrifter, 5 oplysninger, derefter side og indhold parvis
  const obj = [];
  const side = (i) => 6 + i * 2;
  obj[1] = '<</Type/Catalog/Pages 2 0 R/Lang(da)/ViewerPreferences<</DisplayDocTitle true>>>>';
  obj[2] = `<</Type/Pages/Count ${sider.length}/Kids[${sider.map((_, i) => `${side(i)} 0 R`).join(' ')}]>>`;
  obj[3] = '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>';
  obj[4] = '<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>';
  obj[5] = `<</Title<${titelHex(titel || 'Nødmappe')}>>>`;
  sider.forEach((s, i) => {
    const noter = s.links.map(([til, r]) => {
      const faelles = `<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${r}]`;
      if (/^tel:\+?\d+$/.test(til)) return `${faelles}/A<</S/URI/URI(${til})>>>>`;
      const n = sidenr.get(til.replace(/^#/, ''));
      return n === undefined ? '' : `${faelles}/Dest[${side(n)} 0 R/XYZ 0 ${sider[n].H} 0]>>`;
    }).join('');
    obj[side(i)] = `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${BREDDE} ${s.H}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${side(i) + 1} 0 R/Annots[${noter}]>>`;
    obj[side(i) + 1] = `<</Length ${s.ud.length}>>stream\n${s.ud}\nendstream`;
  });
  let fil = '%PDF-1.4\n';
  const plads = [];
  for (let i = 1; i < obj.length; i++) { plads[i] = fil.length; fil += `${i} 0 obj\n${obj[i]}\nendobj\n`; }
  const xref = fil.length;
  fil += `xref\n0 ${obj.length}\n0000000000 65535 f \n${plads.slice(1).map((v) => `${String(v).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<</Size ${obj.length}/Root 1 0 R/Info 5 0 R>>\nstartxref\n${xref}\n%%EOF\n`;
  return Uint8Array.from(fil, (t) => t.charCodeAt(0));
}
