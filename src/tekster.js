// Finder telefonnumre og koder i det, folk skriver. Bruges alle steder, hvor et svar bliver vist eller gemt.

const KORTE = /^(?:112|114|1812|1813)$/;

/** Telefonnumre i en tekst: [{ fra, til, vis, nr }]. "nr. 7" og husnumre bliver ikke taget med. */
export function findNumre(tekst) {
  const t = String(tekst ?? '');
  if (KORTE.test(t.trim())) return [{ fra: 0, til: t.length, vis: t.trim(), nr: t.trim() }];
  const fundet = [];
  // En række af tal, hvor der højst er ét mellemrum, ét punktum eller én bindestreg imellem.
  for (const m of t.matchAll(/(?<![\d+])(?:(?:\+|00)(\d{2})[ .-]?)?\d+(?:[ .-]\d+)*/g)) {
    const raekke = m[0];
    const fra = m.index;
    if (/^(?:\d{4}[.-]\d{1,2}[.-]\d{1,2}|\d{1,2}[.-](?:0?\d|1[0-2])[.-](?:19|20)\d\d)$/.test(raekke)) continue; // en dato
    let land = '';
    const l = raekke.match(/^(?:\+|00)(\d{2})[ .-]?(?=\d)/);
    if (l && (raekke[0] === '+' || (l[1] === '45' && raekke.replace(/\D/g, '').length >= 12))) {
      land = `+${l[1]}`;
      if (land !== '+45') {
        const cifre = raekke.replace(/\D/g, '');
        if (cifre.length >= 8 && cifre.length <= 15) fundet.push({ fra, til: fra + raekke.length, vis: raekke, nr: `+${cifre}` });
        continue;
      }
    }
    const start = land ? l[0].length : 0;
    // Del rækken op i numre på otte cifre. Står der et husnummer foran, bliver det sprunget over.
    const dele = [...raekke.slice(start).matchAll(/\d+/g)].map((d) => ({ i: start + d.index, t: d[0] }));
    const tag = (n) => {
      let sum = 0;
      for (let k = n; k < dele.length; k++) {
        sum += dele[k].t.length;
        if (sum === 8) return k;
        if (sum > 8) return -1;
      }
      return -1;
    };
    const resten = (n) => dele.slice(n).reduce((s, d) => s + d.t.length, 0);
    let n = 0;
    while (n < dele.length && resten(n) >= 8) {
      const slut = resten(n) % 8 === 0 ? tag(n) : -1;
      if (slut < 0) { n += 1; continue; }
      const a = n === 0 && land ? 0 : dele[n].i;
      const b = dele[slut].i + dele[slut].t.length;
      const vis = raekke.slice(a, b);
      fundet.push({ fra: fra + a, til: fra + b, vis, nr: (n === 0 ? land : '') + vis.slice(n === 0 && land ? start : 0).replace(/\D/g, '') });
      n = slut + 1;
    }
  }
  return fundet;
}

/** Teksten uden numrene, fx "Hansen VVS, 00 00 00 11" bliver til "Hansen VVS". */
export function udenNumre(tekst) {
  let t = String(tekst ?? '');
  for (const n of findNumre(t).reverse()) t = `${t.slice(0, n.fra)} ${t.slice(n.til)}`;
  return t.replace(/\b(?:tlf|telefon|mobil|ring(?: til)?)\.?:?\s*(?=$|[,;.)])/gi, '').replace(/\(\s*\)/g, '')
    .replace(/\s+([,;.)])/g, '$1').replace(/\s{2,}/g, ' ').replace(/^[\s,;:.–-]+|[\s,;:–-]+$/g, '').trim();
}

const KODEORD = '(?:pin|pinkode|kode|kodeord|adgangskode|adgangsord|password|passord|løsen|løsenord)(?:en|et|n|t)?';
// Ord, der siger hvor koden ligger. De er i orden efter "koden er" og "kode:".
const STED = new Set(('i på hos ved under bag over bagved inde ude oppe nede inden indeni til og eller som der den det de ikke kun aldrig altid samme gemt lagt skrevet noteret klistret sat aftalt '
  + 'kendt oplyst givet ændret skiftet findes ligger står er har kan skal må får fås hænger sidder mangler ukendt ingen hvor spørg se ring find brug mellem ovenpå øverst nederst øverste nederste foran '
  + 'fra med for hvis når så men også hver hele alle min mit vores hans hendes deres sendes skrives virker bruges har hører kender ved husker slet').split(' '));
const TALORD = '(?:nul|en|et|to|tre|fire|fem|seks|syv|otte|ni)';

/** Ligner teksten en kode? feltet kode=true er strengere end resten. */
export function lignerKode(felt, tekst) {
  const raa = String(tekst ?? '').replace(/\{\{[^}]*\}\}/g, ' … ').replace(/\*\*/g, '');
  if (!raa.trim()) return false;
  const g = 'giu';
  // "kode 1234", "koden er: 12-34" og "1234 er koden"
  if (new RegExp(`(?<![\\p{L}])(?:\\p{L}+)?${KODEORD}(?![\\p{L}])[^\\p{L}\\d]{0,4}(?:er|til\\s+\\p{L}+(?:\\s+er)?)?[^\\p{L}\\d]{0,4}\\d(?:[\\s.,/-]{0,2}\\d){2,}`, g).test(raa)) return true;
  if (new RegExp(`\\d(?:[\\s.,/-]{0,2}\\d){2,}[^\\p{L}\\d]{0,3}(?:er|som)?\\s*${KODEORD}(?![\\p{L}])`, g).test(raa)) return true;
  // "kodeordet er Solsikke" og "kode: solsikke". "Koden ligger i skabet" er i orden.
  for (const m of raa.matchAll(new RegExp(`(?<![\\p{L}])(?:\\p{L}+)?${KODEORD}(?![\\p{L}])(\\s*[:=]\\s*|\\s+er\\s*:?\\s*|\\s*[»"'“”]\\s*|\\s+)[»"'“”]?([\\p{L}\\d]+)`, g))) {
    const ord = m[2];
    if (STED.has(ord.toLowerCase())) continue;
    const kunMellemrum = /^\s+$/.test(m[1]);
    if (!kunMellemrum || /\d/.test(ord) || /^\p{Lu}/u.test(ord)) return true;
  }
  if (new RegExp(`(?<![\\p{L}])${TALORD}(?:[\\s,.-]+${TALORD}){3,}(?![\\p{L}])`, g).test(raa)) return true;
  if (!felt?.kode) return false;
  if (/^[\d\s.,/-]{4,}$/.test(raa.trim())) return true; // kun tal
  let t = raa;
  for (const n of findNumre(t).reverse()) t = `${t.slice(0, n.fra)}…${t.slice(n.til)}`;
  t = t.replace(/(\p{L}+\s+\d{1,3}\p{L}?,?\s+)\d{4}(?=\s+\p{Lu})/gu, '$1…'); // en adresse med postnummer
  return /\d(?:[\s.,/-]{0,2}\d){3,}/.test(t);
}
