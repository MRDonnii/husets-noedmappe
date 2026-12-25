(() => {
  // src/ikoner.js
  var IKONER = {
    brand: "M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",
    kulilte: "M8 7C6.9 7 6 7.9 6 9V15C6 16.11 6.9 17 8 17H11V15H8V9H11V7H8M14 7C12.9 7 12 7.9 12 9V15C12 16.11 12.9 17 14 17H16C17.11 17 18 16.11 18 15V9C18 7.9 17.11 7 16 7H14M14 9H16V15H14V9",
    vand: "M2,5V13H4V11H10L12,9L10,7H4V5H2M20,5V7H12L14,9L12,11H20V13H22V5H20M12,13C12,13 10,15.17 10,16.5A2,2 0 0,0 12,18.5A2,2 0 0,0 14,16.5C14,15.17 12,13 12,13Z",
    stroem: "M17,10H13L17,2H7V4.18L15.46,12.64M3.27,3L2,4.27L7,9.27V13H10V22L13.58,15.86L17.73,20L19,18.73L3.27,3Z",
    alarm: "M6,6.9L3.87,4.78L5.28,3.37L7.4,5.5L6,6.9M13,1V4H11V1H13M20.13,4.78L18,6.9L16.6,5.5L18.72,3.37L20.13,4.78M4.5,10.5V12.5H1.5V10.5H4.5M19.5,10.5H22.5V12.5H19.5V10.5M6,20H18A2,2 0 0,1 20,22H4A2,2 0 0,1 6,20M12,5A6,6 0 0,1 18,11V19H6V11A6,6 0 0,1 12,5Z",
    varme: "M20,12H4A2,2 0 0,0 2,14V22H4V20H20V22H22V14A2,2 0 0,0 20,12M7,17A1,1 0 0,1 6,18A1,1 0 0,1 5,17V15A1,1 0 0,1 6,14A1,1 0 0,1 7,15V17M11,17A1,1 0 0,1 10,18A1,1 0 0,1 9,17V15A1,1 0 0,1 10,14A1,1 0 0,1 11,15V17M15,17A1,1 0 0,1 14,18A1,1 0 0,1 13,17V15A1,1 0 0,1 14,14A1,1 0 0,1 15,15V17M19,17A1,1 0 0,1 18,18A1,1 0 0,1 17,17V15A1,1 0 0,1 18,14A1,1 0 0,1 19,15V17Z",
    lys: "M12,2C9.76,2 7.78,3.05 6.5,4.68L16.31,14.5C17.94,13.21 19,11.24 19,9A7,7 0 0,0 12,2M3.28,4L2,5.27L5.04,8.3C5,8.53 5,8.76 5,9C5,11.38 6.19,13.47 8,14.74V17A1,1 0 0,0 9,18H14.73L18.73,22L20,20.72L3.28,4M9,20V21A1,1 0 0,0 10,22H14A1,1 0 0,0 15,21V20H9Z",
    doer: "M16 11H18V13H16V11M12 3H19A2 2 0 0 1 21 5V19H22V21H2V19H10V5A2 2 0 0 1 12 3M12 5V19H19V5M6.2 5H2.8V4.5A1.7 1.7 0 0 1 6.2 4.5M7 5V4.5A2.5 2.5 0 0 0 2 4.5V5A1 1 0 0 0 1 6V10A1 1 0 0 0 2 11H7A1 1 0 0 0 8 10V6A1 1 0 0 0 7 5",
    internet: "M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z",
    skaerm: "M14,18V20H16V22H8V20H10V18H3A2,2 0 0,1 1,16V4L0,3L1.41,1.58L22.16,22.34L20.75,23.75L15,18H14M3,16H13L3,6V16M21,2A2,2 0 0,1 23,4V16A2,2 0 0,1 21,18H20.66L18.66,16H21V4H6.66L4.66,2H21Z",
    bil: "M19.77,7.23L19.78,7.22L16.06,3.5L15,4.56L17.11,6.67C16.17,7.03 15.5,7.93 15.5,9A2.5,2.5 0 0,0 18,11.5C18.36,11.5 18.69,11.42 19,11.29V18.5A1,1 0 0,1 18,19.5A1,1 0 0,1 17,18.5V14A2,2 0 0,0 15,12H14V5A2,2 0 0,0 12,3H6A2,2 0 0,0 4,5V21H14V13.5H15.5V18.5A2.5,2.5 0 0,0 18,21A2.5,2.5 0 0,0 20.5,18.5V9C20.5,8.31 20.22,7.68 19.77,7.23M18,10A1,1 0 0,1 17,9A1,1 0 0,1 18,8A1,1 0 0,1 19,9A1,1 0 0,1 18,10M8,18V13.5H6L10,6V11H12L8,18Z",
    ventilation: "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z",
    gas: "M16.14 8.79L16.12 8.8C16.35 9.07 16.55 9.39 16.7 9.72L16.79 9.91C17.5 11.6 17 13.55 15.69 14.77C14.5 15.86 12.84 16.15 11.3 15.95C9.84 15.77 8.5 14.85 7.73 13.58C7.5 13.19 7.3 12.75 7.2 12.3C7.07 11.93 7.03 11.57 7 11.2C6.91 9.6 7.55 7.9 8.76 6.9C8.21 8.11 8.34 9.62 9.15 10.67L9.26 10.8C9.4 10.92 9.57 10.96 9.73 10.89C9.88 10.83 10 10.68 10 10.5L9.93 10.28C9.05 7.96 9.79 5.25 11.66 3.72C12.17 3.3 12.8 2.92 13.46 2.75C12.78 4.11 13 5.89 14.09 6.96C14.55 7.43 15.1 7.74 15.58 8.18L16.14 8.79M13.86 13.43L13.85 13.42C14.3 13.03 14.55 12.36 14.53 11.76L14.5 11.44C14.3 10.44 13.43 10.11 12.87 9.38C12.7 9.16 12.55 8.88 12.44 8.6C12.22 9.1 12.2 9.57 12.29 10.11C12.39 10.68 12.62 11.17 12.5 11.76C12.34 12.41 11.83 13.06 10.94 13.27C11.44 13.76 12.25 14.15 13.06 13.87C13.32 13.8 13.65 13.61 13.86 13.43M11 18V19C11 19.55 11.45 20 12 20C12.55 20 13 19.55 13 19V18H15V19C15 19.55 15.45 20 16 20C16.55 20 17 19.55 17 19V18C18.11 18 20 18.9 20 20V22H4V20C4 18.9 5.9 18 7 18V19C7 19.55 7.45 20 8 20C8.55 20 9 19.55 9 19V18H11Z",
    tag: "M19 16H22L12 7L2 16H5L12 9.69L19 16M7 8.81V7H4V11.5L7 8.81Z",
    telefon: "M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z",
    sted: "M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z",
    tilbage: "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",
    blyant: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z",
    print: "M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z",
    mobil: "M17,1H7A2,2 0 0,0 5,3V21A2,2 0 0,0 7,23H17A2,2 0 0,0 19,21V3A2,2 0 0,0 17,1M17,19H7V5H17V19M16,13H13V8H11V13H8L12,17L16,13Z",
    stop: "M3 16V5.75C3 5.06 3.56 4.5 4.25 4.5S5.5 5.06 5.5 5.75V12H6.5V2.75C6.5 2.06 7.06 1.5 7.75 1.5C8.44 1.5 9 2.06 9 2.75V12H10V1.25C10 .56 10.56 0 11.25 0S12.5 .56 12.5 1.25V12H13.5V3.25C13.5 2.56 14.06 2 14.75 2S16 2.56 16 3.25V15H16.75L18.16 11.47C18.38 10.92 18.84 10.5 19.4 10.31L20.19 10.05C21 9.79 21.74 10.58 21.43 11.37L18.4 19C17.19 22 14.26 24 11 24C6.58 24 3 20.42 3 16Z",
    info: "M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z",
    pas: "M13 14H11V9H13M13 18H11V16H13M1 21H23L12 2L1 21Z",
    flueben: "M9,20.42L2.79,14.21L5.62,11.38L9,14.77L18.88,4.88L21.71,7.71L9,20.42Z",
    hjem: "M12 3L2 12H5V20H19V12H22L12 3M13 18H11V16H13V18M13 14H11V8H13V14Z",
    spoerg: "M15.07,11.25L14.17,12.17C13.45,12.89 13,13.5 13,15H11V14.5C11,13.39 11.45,12.39 12.17,11.67L13.41,10.41C13.78,10.05 14,9.55 14,9C14,7.89 13.1,7 12,7A2,2 0 0,0 10,9H8A4,4 0 0,1 12,5A4,4 0 0,1 16,9C16,9.88 15.64,10.67 15.07,11.25M13,19H11V17H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,6.47 17.5,2 12,2Z",
    pil: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"
  };

  // src/tekster.js
  var KORTE = /^(?:112|114|1812|1813)$/;
  function findNumre(tekst2) {
    const t = String(tekst2 ?? "");
    if (KORTE.test(t.trim())) return [{ fra: 0, til: t.length, vis: t.trim(), nr: t.trim() }];
    const fundet = [];
    for (const m of t.matchAll(/(?<![\d+])(?:(?:\+|00)(\d{2})[ .-]?)?\d+(?:[ .-]\d+)*/g)) {
      const raekke = m[0];
      const fra = m.index;
      if (/^(?:\d{4}[.-]\d{1,2}[.-]\d{1,2}|\d{1,2}[.-](?:0?\d|1[0-2])[.-](?:19|20)\d\d)$/.test(raekke)) continue;
      let land = "";
      const l = raekke.match(/^(?:\+|00)(\d{2})[ .-]?(?=\d)/);
      if (l && (raekke[0] === "+" || l[1] === "45" && raekke.replace(/\D/g, "").length >= 12)) {
        land = `+${l[1]}`;
        if (land !== "+45") {
          const cifre = raekke.replace(/\D/g, "");
          if (cifre.length >= 8 && cifre.length <= 15) fundet.push({ fra, til: fra + raekke.length, vis: raekke, nr: `+${cifre}` });
          continue;
        }
      }
      const start = land ? l[0].length : 0;
      const dele = [...raekke.slice(start).matchAll(/\d+/g)].map((d) => ({ i: start + d.index, t: d[0] }));
      const tag = (n3) => {
        let sum = 0;
        for (let k = n3; k < dele.length; k++) {
          sum += dele[k].t.length;
          if (sum === 8) return k;
          if (sum > 8) return -1;
        }
        return -1;
      };
      const resten = (n3) => dele.slice(n3).reduce((s, d) => s + d.t.length, 0);
      let n = 0;
      while (n < dele.length && resten(n) >= 8) {
        const slut = resten(n) % 8 === 0 ? tag(n) : -1;
        if (slut < 0) {
          n += 1;
          continue;
        }
        const a = n === 0 && land ? 0 : dele[n].i;
        const b = dele[slut].i + dele[slut].t.length;
        const vis = raekke.slice(a, b);
        fundet.push({ fra: fra + a, til: fra + b, vis, nr: (n === 0 ? land : "") + vis.slice(n === 0 && land ? start : 0).replace(/\D/g, "") });
        n = slut + 1;
      }
    }
    return fundet;
  }
  function udenNumre(tekst2) {
    let t = String(tekst2 ?? "");
    for (const n of findNumre(t).reverse()) t = `${t.slice(0, n.fra)} ${t.slice(n.til)}`;
    return t.replace(/\b(?:tlf|telefon|mobil|ring(?: til)?)\.?:?\s*(?=$|[,;.)])/gi, "").replace(/\(\s*\)/g, "").replace(/\s+([,;.)])/g, "$1").replace(/\s{2,}/g, " ").replace(/^[\s,;:.–-]+|[\s,;:–-]+$/g, "").trim();
  }
  var KODEORD = "(?:pin|pinkode|kode|kodeord|adgangskode|adgangsord|password|passord|løsen|løsenord)(?:en|et|n|t)?";
  var STED = new Set("i på hos ved under bag over bagved inde ude oppe nede inden indeni til og eller som der den det de ikke kun aldrig altid samme gemt lagt skrevet noteret klistret sat aftalt kendt oplyst givet ændret skiftet findes ligger står er har kan skal må får fås hænger sidder mangler ukendt ingen hvor spørg se ring find brug mellem ovenpå øverst nederst øverste nederste foran fra med for hvis når så men også hver hele alle min mit vores hans hendes deres sendes skrives virker bruges har hører kender ved husker slet".split(" "));
  var TALORD = "(?:nul|en|et|to|tre|fire|fem|seks|syv|otte|ni)";
  function lignerKode(felt, tekst2) {
    const raa = String(tekst2 ?? "").replace(/\{\{[^}]*\}\}/g, " … ").replace(/\*\*/g, "");
    if (!raa.trim()) return false;
    const g = "giu";
    if (new RegExp(`(?<![\\p{L}])(?:\\p{L}+)?${KODEORD}(?![\\p{L}])[^\\p{L}\\d]{0,4}(?:er|til\\s+\\p{L}+(?:\\s+er)?)?[^\\p{L}\\d]{0,4}\\d(?:[\\s.,/-]{0,2}\\d){2,}`, g).test(raa)) return true;
    if (new RegExp(`\\d(?:[\\s.,/-]{0,2}\\d){2,}[^\\p{L}\\d]{0,3}(?:er|som)?\\s*${KODEORD}(?![\\p{L}])`, g).test(raa)) return true;
    for (const m of raa.matchAll(new RegExp(`(?<![\\p{L}])(?:\\p{L}+)?${KODEORD}(?![\\p{L}])(\\s*[:=]\\s*|\\s+er\\s*:?\\s*|\\s*[»"'“”]\\s*|\\s+)[»"'“”]?([\\p{L}\\d]+)`, g))) {
      const ord = m[2];
      if (STED.has(ord.toLowerCase())) continue;
      const kunMellemrum = /^\s+$/.test(m[1]);
      if (!kunMellemrum || /\d/.test(ord) || /^\p{Lu}/u.test(ord)) return true;
    }
    if (new RegExp(`(?<![\\p{L}])${TALORD}(?:[\\s,.-]+${TALORD}){3,}(?![\\p{L}])`, g).test(raa)) return true;
    if (!felt?.kode) return false;
    if (/^[\d\s.,/-]{4,}$/.test(raa.trim())) return true;
    let t = raa;
    for (const n of findNumre(t).reverse()) t = `${t.slice(0, n.fra)}…${t.slice(n.til)}`;
    t = t.replace(/(\p{L}+\s+\d{1,3}\p{L}?,?\s+)\d{4}(?=\s+\p{Lu})/gu, "$1…");
    return /\d(?:[\s.,/-]{0,2}\d){3,}/.test(t);
  }

  // src/hjaelp.js
  var BLAA = "#1557a0";
  var esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var ikon = (navn) => `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="${IKONER[navn] || IKONER.spoerg}"/></svg>`;
  var svar = (c, id) => String(c.felter?.[id]?.svar ?? "").trim();
  var telLink = (nr) => String(nr ?? "").replace(/(?!^\+)[^\d]/g, "");
  var PROBLEMER = [
    { id: "internet", ikon: "internet", titel: "Internettet virker ikke" },
    { id: "lys", ikon: "lys", titel: "Lyset eller kontakterne reagerer ikke" },
    { id: "varme", ikon: "varme", titel: "Her er koldt (varmen)" },
    { id: "ha", ikon: "skaerm", titel: "Home Assistant eller skærmen virker ikke" },
    { id: "andet", ikon: "spoerg", titel: "Noget andet" }
  ];
  var PROBLEM_KORT = {
    internet: { side: "internet", ids: ["voksen1", "voksen2", "internetselskab"] },
    lys: { side: "lys", ids: ["voksen1", "voksen2", "elektriker", "elnet"] },
    varme: { side: "varme", ids: ["voksen1", "voksen2", "varmevaerk", "vvs"] },
    ha: { side: "ha", ids: ["voksen1", "voksen2"] },
    andet: { side: null, ids: ["voksen1", "voksen2", "nabo"] }
  };
  function harHjaelp(c) {
    return Boolean(c?.hjaelp && Array.isArray(c.hjaelp.adresser) && c.hjaelp.adresser.some((a) => String(a || "").trim()));
  }
  function hjaelpKonfig(c, form) {
    const adresser = (c?.hjaelp?.adresser || []).map((a) => String(a || "").trim().replace(/\/+$/, "")).filter(Boolean);
    const token = String(c?.hjaelp?.token || "");
    const sider = Array.isArray(c?.sider) ? c.sider : [];
    const alleNumre = Array.isArray(c?.numre) ? c.numre : [];
    const hentNummer = (id) => {
      const post = alleNumre.find((n) => n.id === id);
      if (!post) return null;
      const raa = String((post.felt ? svar(c, post.felt) : post.nummer) || "").trim();
      const fundet = findNumre(raa);
      if (!fundet.length) return null;
      return {
        navn: post.navn,
        hvem: fundet.length > 1 ? raa : udenNumre(raa),
        numre: fundet.map((f) => ({ vis: f.vis, tel: telLink(f.nr) }))
      };
    };
    const problemer = {};
    for (const [pid, ops] of Object.entries(PROBLEM_KORT)) {
      const s = ops.side ? sider.find((q) => q.id === ops.side) : null;
      const numre = ops.ids.map(hentNummer).filter(Boolean);
      if (!numre.length) {
        for (const n of alleNumre) {
          if (["112", "politi", "gift"].includes(n.id)) continue;
          const h = hentNummer(n.id);
          if (h) numre.push(h);
          if (numre.length >= 2) break;
        }
      }
      problemer[pid] = {
        side: s ? { id: s.id, titel: s.kort || s.titel } : null,
        numre
      };
    }
    return { adresser, token, form, problemer };
  }
  function hjaelpHtml(c, x) {
    const knapper = PROBLEMER.map((p) => `<button type="button" class="ai-knap" data-ai-problem="${esc(p.id)}"><span class="kikon">${ikon(p.ikon)}</span><span class="ktekst"><b>${esc(p.titel)}</b></span><span class="kside">${ikon("pil")}</span></button>`).join("");
    const fod2 = x.form === "kort" ? "" : `<footer class="fod"><a class="tilforside" href="#forside">${ikon("tilbage")}Til forsiden</a><span>${esc(c.titel || "Nødmappe")}</span><span>Opdateret ${esc(c.opdateret || "")}</span></footer>`;
    return `<section class="ark" id="hjaelp">
    <header class="hoved" style="--f:${BLAA}">${ikon("spoerg")}<h2>Spørg husets AI om hjælp</h2></header>
    <p class="ai-intro">Tryk på det, der driller. Husets AI tjekker systemerne og forklarer fejlen. Intet bliver ændret, før du trykker »Prøv det«.</p>
    <p class="ai-note">${ikon("info")}<span>Virker kun når strøm, server og husets wifi kører.</span></p>
    <div class="ai-valg">${knapper}</div>
    <div class="ai-andet" hidden>
      <label for="ai-skrevet">Beskriv kort hvad der driller (valgfrit, maks 200 tegn)</label>
      <textarea id="ai-skrevet" maxlength="200" rows="2" placeholder="Fx: Stikkontakten i bryggerset virker ikke"></textarea>
      <div class="ai-andet-bund"><span class="ai-taeller">0 / 200</span><button type="button" class="knap" data-ai-undersoeg>${ikon("spoerg")}Undersøg</button></div>
    </div>
    <div class="ai-resultat" aria-live="polite"></div>
    ${fod2}
  </section>`;
  }
  var HJAELP_CSS = `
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
  function hjaelpKlient(rod, cfg) {
    const sektion = rod.querySelector("#hjaelp");
    if (!sektion || !cfg || !Array.isArray(cfg.adresser) || !cfg.adresser.length) return;
    const resultatEl = sektion.querySelector(".ai-resultat");
    const andetEl = sektion.querySelector(".ai-andet");
    const skrevetEl = sektion.querySelector("#ai-skrevet");
    const taellerEl = sektion.querySelector(".ai-taeller");
    const knapper = [...sektion.querySelectorAll("[data-ai-problem]")];
    let aktivtProblem = "";
    let skrevetTekst = "";
    let aktivAdresse = "";
    let optaget = false;
    const escH = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    const kildeTekst = (k) => {
      const s = String(k || "").trim();
      if (!s) return "";
      if (/lokal|local|ollama/i.test(s)) return "Lokal AI";
      if (/gemini/i.test(s)) return "Gemini";
      if (/regel|regler|rule/i.test(s)) return "Faste regler";
      return s;
    };
    const sikkerhedInfo = (v) => {
      const s = String(v || "").trim();
      if (!s) return null;
      if (/h[oø]j|high/i.test(s)) return { tekst: "Høj sikkerhed", kl: "hoej" };
      if (/middel|medium/i.test(s)) return { tekst: "Middel sikkerhed", kl: "middel" };
      if (/usikker|lav|low|uncertain/i.test(s)) return { tekst: "Usikker", kl: "usikker" };
      return { tekst: s, kl: "middel" };
    };
    const setOptaget = (v) => {
      optaget = v;
      knapper.forEach((b) => {
        b.disabled = v;
      });
      const u = sektion.querySelector("[data-ai-undersoeg]");
      if (u) u.disabled = v;
    };
    const postJson = async (sti, body, timeoutMs) => {
      const liste2 = aktivAdresse && sti !== "/api/undersoeg" ? [aktivAdresse, ...cfg.adresser.filter((a) => a !== aktivAdresse)] : [...cfg.adresser];
      let sidsteFejl = new Error("Ingen adresse svarede");
      for (const base of liste2) {
        const ctrl = globalThis.AbortController ? new AbortController() : null;
        const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs || 25e3) : null;
        try {
          const headers = { "Content-Type": "application/json" };
          if (cfg.token) headers["X-Noedhjaelp-Token"] = cfg.token;
          const opt = { method: "POST", headers, body: JSON.stringify(body) };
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
      const erHttps = Boolean(globalThis.location && globalThis.location.protocol === "https:");
      const kunHttp = cfg.adresser.every((a) => /^http:\/\//i.test(a));
      if (erHttps && kunHttp) {
        return "Du åbner sandsynligvis siden over en sikker forbindelse udefra (HTTPS), hvor browseren blokerer direkte kald til husets lokale server, eller du er ikke på husets wifi.";
      }
      if (err && err.name === "AbortError") {
        return "AI-hjælpen svarede ikke i tide. Serveren eller husets wifi kan være nede.";
      }
      return "Det kan skyldes, at strømmen, serveren eller husets wifi er nede, eller at telefonen ikke er på husets wifi.";
    };
    const linksHtml = (problem) => {
      const ops = cfg.problemer && (cfg.problemer[problem] || cfg.problemer.andet) || {};
      const ring = (ops.numre || []).map((n) => (n.numre || []).map((nr) => `<a class="ai-ring" href="tel:${escH(nr.tel)}"><b>${escH(n.navn)}</b><span>${escH(n.hvem ? `${n.hvem} · ` : "")}${escH(nr.vis)}</span></a>`).join("")).join("");
      const genvej = (id, tekst2) => cfg.form === "kort" ? `<button type="button" class="knap lys" data-side="${escH(id)}">${escH(tekst2)}</button>` : `<a class="knap lys" href="#${escH(id)}">${escH(tekst2)}</a>`;
      const sider = [ops.side ? genvej(ops.side.id, `Se siden: ${ops.side.titel}`) : "", genvej("numre", "Vigtige numre")].filter(Boolean).join("");
      return `<div class="ai-links">${ring}${sider}</div>`;
    };
    const beskedBoksHtml = (problem, primaer) => `<div class="ai-hjaelp-videre">
    <h4>${primaer ? "Få hjælp" : "Har du stadig brug for hjælp?"}</h4>
    <div class="ai-besked-boks">
      <label for="ai-besked-tekst">Ekstra besked (valgfri, maks 200 tegn)</label>
      <textarea id="ai-besked-tekst" maxlength="200" rows="2" placeholder="Skriv kort, hvis nogen skal vide noget ekstra">${escH(skrevetTekst)}</textarea>
      <button type="button" class="knap ${primaer ? "" : "lys"}" data-ai-giv-besked>Send besked om hjælp</button>
      <p class="ai-besked-status" role="status"></p>
    </div>
    ${linksHtml(problem)}
  </div>`;
    const tegnSvar = (data, problem) => {
      const kilde = kildeTekst(data?.kilde);
      const sikk = sikkerhedInfo(data?.sikkerhed);
      const maerkater = [
        kilde ? `<span class="ai-maerke">${escH(kilde)}</span>` : "",
        sikk ? `<span class="ai-maerke ${escH(sikk.kl)}">${escH(sikk.tekst)}</span>` : ""
      ].filter(Boolean).join("");
      const tjek2 = Array.isArray(data?.tjek_oversigt) && data.tjek_oversigt.length ? `<ul class="ai-tjek">${data.tjek_oversigt.map((t) => {
        const ok = t?.ok !== false && String(t?.status || "").toLowerCase() !== "fejl";
        return `<li><span class="ai-prik ${ok ? "ok" : "fejl"}" aria-hidden="true"></span><div><b>${escH(t?.navn || t?.titel || "Tjek")}</b>${t?.status ? ` <span class="ai-tjek-status">— ${escH(t.status)}</span>` : ""}</div></li>`;
      }).join("")}</ul>` : "";
      const harForslag = Boolean(data?.forslag && data?.godkend_token);
      const forslagHtml = harForslag ? `<div class="ai-forslag">
          <h3>Foreslået løsning</h3>
          <b>${escH(data.forslag.titel || "Sikker handling")}</b>
          ${data.forslag.tekst || data.forslag.beskrivelse ? `<p>${escH(data.forslag.tekst || data.forslag.beskrivelse)}</p>` : ""}
          <div><button type="button" class="knap" data-ai-udfoer="${escH(data.godkend_token)}">Prøv det</button></div>
        </div>` : "";
      resultatEl.innerHTML = `<div class="ai-boks">
      ${maerkater ? `<div class="ai-maerkater">${maerkater}</div>` : ""}
      <p class="ai-forklaring">${escH(data?.forklaring || data?.tekst || "Tjekket er færdigt.")}</p>
      ${tjek2}
      ${forslagHtml}
      <div class="ai-efter"></div>
      ${beskedBoksHtml(problem, !harForslag)}
    </div>`;
    };
    const koerUndersoeg = async (problem, skrevet) => {
      if (optaget) return;
      setOptaget(true);
      resultatEl.innerHTML = '<div class="ai-boks ai-vent"><span class="ai-prik-puls" aria-hidden="true"></span><span>Tjekker huset og spørger lokal AI...</span></div>';
      resultatEl.scrollIntoView?.({ behavior: "smooth", block: "nearest" });
      try {
        const data = await postJson("/api/undersoeg", { problem, skrevet }, 25e3);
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
      skrevetEl.addEventListener("input", () => {
        taellerEl.textContent = `${skrevetEl.value.length} / 200`;
      });
    }
    sektion.addEventListener("click", async (e) => {
      const pBtn = e.target.closest?.("[data-ai-problem]");
      if (pBtn) {
        const id = pBtn.dataset.aiProblem;
        knapper.forEach((b) => b.classList.toggle("aktiv", b === pBtn));
        aktivtProblem = id;
        if (id === "andet") {
          if (andetEl) andetEl.hidden = false;
          skrevetEl?.focus();
        } else {
          if (andetEl) andetEl.hidden = true;
          skrevetTekst = "";
          await koerUndersoeg(id, "");
        }
        return;
      }
      const uBtn = e.target.closest?.("[data-ai-undersoeg]");
      if (uBtn) {
        skrevetTekst = String(skrevetEl?.value || "").trim().slice(0, 200);
        aktivtProblem = "andet";
        await koerUndersoeg("andet", skrevetTekst);
        return;
      }
      const udfBtn = e.target.closest?.("[data-ai-udfoer]");
      if (udfBtn && !udfBtn.disabled) {
        const godkend_token = udfBtn.dataset.aiUdfoer;
        const efterEl = resultatEl.querySelector(".ai-efter");
        udfBtn.disabled = true;
        if (efterEl) efterEl.innerHTML = '<div class="ai-boks ai-vent"><span class="ai-prik-puls" aria-hidden="true"></span><span>Prøver løsningen og tjekker igen...</span></div>';
        try {
          const res = await postJson("/api/udfoer", { godkend_token }, 3e4);
          const hjalp = res?.hjalp !== false && res?.ok !== false;
          const autoBesked = Boolean(res?.besked_sendt || res?.notificeret || res?.sendt_besked);
          const tekst2 = res?.efter_tekst || (hjalp ? "Løsningen blev udført, og det ser ud til at virke igen." : "Løsningen hjalp desværre ikke.");
          if (efterEl) {
            efterEl.innerHTML = `<div class="ai-efter-boks ${hjalp ? "ok" : "fejl"}">
            <p>${escH(tekst2)}</p>
            ${!hjalp && autoBesked ? '<p class="ai-auto-besked">Der blev automatisk sendt besked om hjælp.</p>' : ""}
          </div>`;
          }
          if (!hjalp) {
            const gBtn = resultatEl.querySelector("[data-ai-giv-besked]");
            if (gBtn) gBtn.classList.remove("lys");
          }
        } catch (err) {
          udfBtn.disabled = false;
          if (efterEl) {
            efterEl.innerHTML = `<div class="ai-efter-boks fejl"><p>${escH(fejlForklaring(err))} Brug siderne i nødmappen eller ring om hjælp.</p></div>`;
          }
        }
        return;
      }
      const beskedBtn = e.target.closest?.("[data-ai-giv-besked]");
      if (beskedBtn && !beskedBtn.disabled) {
        const statusEl = resultatEl.querySelector(".ai-besked-status");
        const beskedFelt = resultatEl.querySelector("#ai-besked-tekst");
        const besked = String(beskedFelt?.value ?? skrevetTekst ?? "").trim().slice(0, 200);
        beskedBtn.disabled = true;
        if (statusEl) statusEl.textContent = "Sender besked...";
        try {
          const res = await postJson("/api/giv_besked", { problem: aktivtProblem || "andet", besked }, 15e3);
          if (statusEl) statusEl.textContent = res?.tekst || "Besked om hjælp er sendt.";
        } catch (err) {
          beskedBtn.disabled = false;
          if (statusEl) statusEl.textContent = "Beskeden kunne ikke sendes lige nu. Ring i stedet på et af numrene nedenfor.";
        }
      }
    });
  }

  // src/skabelon.js
  var FARVER = {
    roed: "#b3261e",
    orange: "#b4500b",
    gul: "#8a6100",
    groen: "#256b3c",
    blaa: "#1557a0",
    lilla: "#6b3fa0",
    graa: "#46535f",
    tyrkis: "#0b6b70"
  };
  var esc2 = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var ikon2 = (navn) => `<svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="${IKONER[navn] || IKONER.spoerg}"/></svg>`;
  var farve = (f) => FARVER[f] || FARVER.graa;
  var liste = (v) => Array.isArray(v) ? v : [];
  var telLink2 = (nr) => String(nr ?? "").replace(/(?!^\+)[^\d]/g, "");
  var svar2 = (c, id) => String(c.felter?.[id]?.svar ?? "").trim();
  var mangler = (c) => Object.entries(c.felter || {}).filter(([id]) => !svar2(c, id)).map(([id, f]) => ({ id, ...f }));
  function koder(c) {
    const ud = Object.entries(c.felter || {}).filter(([id, f]) => lignerKode(f, svar2(c, id))).map(([, f]) => f.navn);
    const gaa = (v) => typeof v === "string" ? lignerKode(null, v) : v && typeof v === "object" ? Object.values(v).some(gaa) : false;
    liste(c.sider).filter(gaa).forEach((s) => ud.push(`Siden "${s.titel}"`));
    if (gaa(liste(c.numre))) ud.push("Vigtige numre");
    return ud;
  }
  function sidetal(c) {
    const tal = { forside: 1, numre: 2, steder: 3 };
    liste(c.sider).forEach((s, i) => {
      tal[s.id] = i + 4;
    });
    tal.mangler = liste(c.sider).length + 4;
    return tal;
  }
  function tjek(c) {
    const fejl = [];
    const tal = sidetal(c);
    if (!liste(c.sider).length) fejl.push("Der er ingen sider.");
    const numre = new Set(liste(c.numre).map((n) => n.id));
    const set = /* @__PURE__ */ new Set();
    liste(c.sider).forEach((s) => {
      if (!s.id || !s.titel) fejl.push("En side mangler id eller titel.");
      if (set.has(s.id) || ["forside", "numre", "steder", "mangler"].includes(s.id)) fejl.push(`Siden "${s.id}" findes to gange.`);
      set.add(s.id);
      liste(s.ring).forEach((r) => {
        if (!numre.has(r)) fejl.push(`Siden "${s.titel}" bruger nummeret "${r}", som ikke findes.`);
      });
    });
    liste(c.numre).forEach((n) => {
      if (n.felt && !c.felter?.[n.felt]) fejl.push(`Nummeret "${n.navn}" bruger feltet "${n.felt}", som ikke findes.`);
    });
    for (const m of JSON.stringify(c).matchAll(/\{\{(felt|side):([\w-]+)\}\}/g)) {
      if (m[1] === "felt" && !c.felter?.[m[2]]) fejl.push(`Feltet "${m[2]}" findes ikke.`);
      if (m[1] === "side" && !tal[m[2]]) fejl.push(`Siden "${m[2]}" findes ikke.`);
    }
    return [...new Set(fejl)];
  }
  var hop = (x, id, indre, klasse = "") => x.form === "kort" ? `<button type="button" class="${klasse}" data-side="${esc2(id)}">${indre}</button>` : `<a class="${klasse}" href="#${esc2(id)}">${indre}</a>`;
  function tekst(c, x, raa) {
    const tal = sidetal(c);
    return esc2(raa).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\{\{side:([\w-]+)\}\}/g, (_, id) => hop(x, id, x.form === "kort" ? `»${esc2(liste(c.sider).find((q) => q.id === id)?.kort || id)}«` : `side ${tal[id] ?? "?"}`, "sidehop")).replace(/\{\{felt:([\w-]+)\}\}/g, (_, id) => {
      const s = svar2(c, id);
      if (s) return `<span class="svar">${telGoer(s)}</span>`;
      return `<span class="udfyld"><b>Udfyld:</b> ${esc2(c.felter?.[id]?.navn || id)}</span>`;
    });
  }
  function telGoer(s) {
    let ud = "";
    let naaet = 0;
    for (const n of findNumre(s)) {
      ud += `${esc2(s.slice(naaet, n.fra))}<a class="tel" href="tel:${telLink2(n.nr)}">${esc2(n.vis)}</a>`;
      naaet = n.til;
    }
    return ud + esc2(s.slice(naaet));
  }
  function nummerRaekke(c, x, n, stor) {
    const nr = String((n.felt ? svar2(c, n.felt) : n.nummer) || "").trim();
    const h = n.haster ? " haster" : "";
    const numre = findNumre(nr);
    const knap = (t) => `<a class="nr" href="tel:${telLink2(t.nr)}">${ikon2("telefon")}<span>${esc2(t.vis)}</span></a>`;
    let hoejre = '<span class="nr tom"><b>Udfyld</b></span>';
    let hvem = "";
    if (numre.length) {
      hoejre = numre.length > 1 ? `<span class="flere">${numre.map(knap).join("")}</span>` : knap(numre[0]);
      hvem = numre.length > 1 ? nr : udenNumre(nr);
    } else if (nr) hoejre = `<span class="nr tekst"><span>${esc2(nr)}</span></span>`;
    return `<li class="nummer${h}${stor ? " stor" : ""}"><span class="hvem"><b>${esc2(n.navn)}</b>${hvem ? `<span class="navnet">${esc2(hvem)}</span>` : ""}${n.note ? `<small>${tekst(c, x, n.note)}</small>` : ""}</span>${hoejre}</li>`;
  }
  var hoved = (c, x, id, titel, ik, f) => `<header class="hoved" style="--f:${farve(f)}">${ikon2(ik)}<h2>${esc2(titel)}</h2><span class="sidetal"><small>Side</small>${sidetal(c)[id]}</span></header>`;
  var fod = (c, x) => x.form === "kort" ? "" : `<footer class="fod">${hop(x, "forside", `${ikon2("tilbage")}Til forsiden`, "tilforside")}<span>${esc2(c.titel || "Nødmappe")}</span><span>Opdateret ${esc2(c.opdateret || "")}</span></footer>`;
  function forsideHtml(c, x) {
    const tal = sidetal(c);
    const knapper = liste(c.sider).map((s) => hop(
      x,
      s.id,
      `<span class="kikon">${ikon2(s.ikon)}</span><span class="ktekst"><b>${esc2(s.kort || s.titel)}</b>${s.under ? `<small>${esc2(s.under)}</small>` : ""}</span><span class="kside">${x.form === "kort" ? ikon2("pil") : tal[s.id]}</span>`,
      "valg"
    ).replace('class="valg"', `class="valg" style="--f:${farve(s.farve)}"`)).join("");
    const aiGenvej = x.form === "telefon" && !x.udenInteraktivHjaelp && harHjaelp(c) ? `<a class="ai-genvej" href="#hjaelp" style="--f:${farve("blaa")}"><span class="kikon">${ikon2("spoerg")}</span><span class="ktekst"><b>Spørg husets AI om hjælp</b><small>Finder fejlen og foreslår én sikker løsning — virker også uden internet</small></span><span class="kside">${ikon2("pil")}</span></a>` : "";
    const aiInfo = x.form === "tryk" || x.udenInteraktivHjaelp ? `<div class="ai-info">${ikon2("info")}<span><b>Hjælp fra husets AI:</b> Knapperne i Home Assistant og i telefonfilen virker, så længe strøm, server og husets wifi kører — også når internettet er nede. Er strømmen eller wifi nede, så brug denne mappe.</span></div>` : "";
    return `<section class="ark forside" id="forside">
    <div class="top"><p class="over">${esc2(c.titel || "Nødmappe")}</p><h1>Hvad er der galt?</h1></div>
    <a class="et12" href="tel:112">${ikon2("telefon")}<span><b>Fare, brand eller tilskadekomne: ring 112 først</b>${c.adresse ? `<small>Sig adressen: ${tekst(c, x, c.adresse)}</small>` : ""}</span></a>
    <nav class="valgene">${knapper}</nav>
    ${aiGenvej}
    <div class="ekstra">${hop(x, "numre", `${ikon2("telefon")}<span>Vigtige numre</span><i>${x.form === "kort" ? "" : tal.numre}</i>`, "mini")}${hop(x, "steder", `${ikon2("sted")}<span>Her sidder tingene</span><i>${x.form === "kort" ? "" : tal.steder}</i>`, "mini")}</div>
    ${aiInfo}
    ${x.form === "kort" ? "" : `<footer class="fod"><span>${esc2(c.undertitel || "")}</span><span>Opdateret ${esc2(c.opdateret || "")}</span></footer>`}
  </section>`;
  }
  function numreHtml(c, x) {
    return `<section class="ark" id="numre">${hoved(c, x, "numre", "Vigtige numre", "telefon", "roed")}
    ${c.adresse ? `<p class="adresse">${ikon2("sted")}<span><small>Vores adresse</small><b>${tekst(c, x, c.adresse)}</b></span></p>` : ""}
    <ul class="numre">${liste(c.numre).map((n) => nummerRaekke(c, x, n)).join("")}</ul>${fod(c, x)}</section>`;
  }
  function stederHtml(c, x) {
    const steder = Object.entries(c.felter || {}).filter(([, f]) => f.sted);
    return `<section class="ark" id="steder">${hoved(c, x, "steder", "Her sidder tingene", "sted", "blaa")}
    <p class="indled">Gå en tur sammen, og find tingene, mens alt virker.</p>
    <dl class="steder">${steder.map(([id, f]) => {
      const s = svar2(c, id);
      return `<div class="${s ? "" : "tomt"}"><dt>${esc2(f.sted)}</dt><dd>${s ? telGoer(s) : `<span class="udfyld"><b>Udfyld:</b> ${esc2(f.navn)}</span>`}</dd></div>`;
    }).join("")}</dl>${fod(c, x)}</section>`;
  }
  function sideHtml(c, x, id) {
    const s = liste(c.sider).find((e) => e.id === id);
    if (!s) return "";
    let nr = 0;
    const trin = (t) => `<li><span class="tal">${++nr}</span><div>${tekst(c, x, t)}</div></li>`;
    const dele = liste(s.dele).map((d) => {
      nr = 0;
      return `<div class="del"><h3>${esc2(d.titel)}</h3><ol class="trin">${liste(d.trin).map(trin).join("")}</ol></div>`;
    }).join("");
    nr = 0;
    const alene = liste(s.trin).length ? `<ol class="trin">${s.trin.map(trin).join("")}</ol>` : "";
    const lamper = liste(s.lamper).length ? `<ul class="lamper">${s.lamper.map((l) => `<li><i style="--l:${/^#[0-9a-f]{3,8}$/i.test(l.farve) ? l.farve : "transparent"}"></i><b>${esc2(l.navn)}</b><span>${tekst(c, x, l.tekst)}</span></li>`).join("")}</ul>` : "";
    const boks = (klasse, ik, titel, punkter) => liste(punkter).length ? `<div class="boks ${klasse}"><h3>${ikon2(ik)}${titel}</h3><ul>${punkter.map((p) => `<li>${tekst(c, x, p)}</li>`).join("")}</ul></div>` : "";
    const numre = liste(s.ring).map((r) => liste(c.numre).find((n) => n.id === r)).filter(Boolean);
    return `<section class="ark side" id="${esc2(id)}" style="--f:${farve(s.farve)}">${hoved(c, x, id, s.titel, s.ikon, s.farve)}
    ${s.fare ? `<p class="fare">${ikon2("pas")}<span>${tekst(c, x, s.fare)}</span></p>` : ""}
    ${s.rolig ? `<p class="rolig">${ikon2("flueben")}<span>${tekst(c, x, s.rolig)}</span></p>` : ""}
    <div class="venstre">${alene}${lamper}${dele}</div>
    <div class="hoejre">${boks("ikke", "stop", "Lad være med det her", s.ikke)}
    ${numre.length ? `<div class="boks ring"><h3>${ikon2("telefon")}Ring til</h3><ul class="numre">${numre.map((n) => nummerRaekke(c, x, n, true)).join("")}</ul></div>` : ""}
    ${boks("viden", "info", "Godt at vide", s.viden)}</div>
    ${fod(c, x)}</section>`;
  }
  function manglerHtml(c, x) {
    const m = mangler(c);
    if (!m.length) return "";
    return `<section class="ark" id="mangler">${hoved(c, x, "mangler", "Det mangler vi at skrive", "blyant", "graa")}
    <p class="indled">Skriv svarene i Home Assistant på siden Nødmappe, eller skriv dem her med en kuglepen. Skriv aldrig selve koderne, kun hvor de ligger.</p>
    <ol class="skriv">${m.map((f) => `<li><span>${esc2(f.navn)}</span><i></i></li>`).join("")}</ol>${fod(c, x)}</section>`;
  }
  var alleSider = (c, x) => [
    forsideHtml(c, x),
    numreHtml(c, x),
    stederHtml(c, x),
    ...liste(c.sider).map((s) => sideHtml(c, x, s.id)),
    x.form === "telefon" && !x.udenInteraktivHjaelp && harHjaelp(c) ? hjaelpHtml(c, x) : "",
    manglerHtml(c, x)
  ].filter(Boolean).join("\n");
  var FAELLES = `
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
  var PAPIR = `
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
  var A4 = `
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
  var MOBIL = `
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
  var htmlRamme = (titel, css, krop, script = "") => `<!doctype html>
<html lang="da"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><meta name="format-detection" content="telephone=no"><title>${esc2(titel)}</title><style>${css}</style></head><body>${krop}${script}</body></html>`;
  var PAS_IND = `for(const a of document.querySelectorAll('.ark')){let s=a.classList.contains('side')?1.16:1;a.style.setProperty('--s',s);while(a.scrollHeight>a.clientHeight+1&&s>.55){s-=.02;a.style.setProperty('--s',s.toFixed(2))}a.dataset.s=s.toFixed(2);if(a.scrollHeight>a.clientHeight+1)a.dataset.forlang=1}`;
  var trykDokument = (c, { skrift = "" } = {}) => htmlRamme(c.titel || "Nødmappe", skrift + FAELLES + PAPIR + A4, alleSider(c, { form: "tryk" }), `<script>${PAS_IND}<\/script>`);
  var TELEFON_CSS = `${FAELLES}${PAPIR}${MOBIL}`;
  var telefonDokument = (c, { skrift = "", ekstraCss = "", udenInteraktivHjaelp = false } = {}) => {
    const medHjaelp = !udenInteraktivHjaelp && harHjaelp(c);
    const css = `${skrift}${TELEFON_CSS}${medHjaelp ? HJAELP_CSS : ""}body{max-width:640px;margin:0 auto}.ark{border-bottom:14px solid #dfe4e8;min-height:100vh}${ekstraCss}`;
    const script = medHjaelp ? `<script>(${hjaelpKlient.toString()})(document,${JSON.stringify(hjaelpKonfig(c, "telefon")).replace(/<\//g, "<\\/")});<\/script>` : "";
    return htmlRamme(c.titel || "Nødmappe", css, alleSider(c, { form: "telefon", udenInteraktivHjaelp }), script);
  };
  var telefonDele = (c) => ({ css: TELEFON_CSS, krop: alleSider(c, { form: "telefon", udenInteraktivHjaelp: true }), titel: c.titel || "Nødmappe" });
  function maerkatDokument(c, { skrift = "" } = {}) {
    const tal = sidetal(c);
    const m = liste(c.maerkater).flatMap((e) => Array.from({ length: Math.max(1, Math.min(12, e.antal || 1)) }, () => e));
    const sider = [];
    for (let i = 0; i < m.length; i += 12) sider.push(m.slice(i, i + 12));
    const et = (e) => {
      const s = liste(c.sider).find((q) => q.id === e.side);
      return `<div class="mk" style="--f:${farve(s?.farve)}"><div class="mi">${ikon2(s?.ikon || "sted")}</div><div class="mt"><small>${esc2(e.sted)}</small><b>Se side ${tal[e.side]}</b><span>i nødmappen</span>${e.tekst ? `<em>${tekst(c, { form: "tryk" }, e.tekst)}</em>` : ""}</div></div>`;
    };
    return htmlRamme(
      "Mærkater",
      `${skrift}${FAELLES}${PAPIR}@page{size:A4;margin:0}
.mark{width:210mm;height:296.5mm;padding:14mm 13mm;display:grid;grid-template-columns:92mm 92mm;grid-auto-rows:43mm;break-after:page}.mark:last-child{break-after:auto}
.mk{border:.2mm dashed #a9b3bc;padding:1.8mm;display:flex}
.mi{width:20mm;background:var(--f);color:#fff;display:grid;place-items:center;border-radius:3mm 0 0 3mm}.mi .ikon{font-size:12.5mm}
.mt{flex:1;padding:2mm 3.5mm;display:flex;flex-direction:column;justify-content:center;line-height:1.12;border:.6mm solid var(--f);border-left:0;border-radius:0 3mm 3mm 0}.mt small{font-size:11pt;font-weight:700;color:#3f4b56}.mt b{font-size:22pt;font-weight:800;color:var(--f)}.mt span{font-size:12pt;font-weight:700}.mt em{font-style:normal;font-size:9.5pt;margin-top:1.2mm;line-height:1.2}`,
      sider.map((s) => `<div class="mark">${s.map(et).join("")}</div>`).join("")
    );
  }

  // src/pdf.js
  var BREDDE = 390;
  var MINDST = 700;
  var n2 = (v) => String(Math.round(v * 100) / 100);
  var EKSTRA = { "€": 128, "‚": 130, "„": 132, "…": 133, "‘": 145, "’": 146, "“": 147, "”": 148, "•": 149, "–": 150, "—": 151, "™": 153, "Š": 138, "š": 154, "Ž": 142, "ž": 158, "Œ": 140, "œ": 156 };
  var tilHex = (t) => [...t.normalize("NFC")].map((ch) => {
    const k = ch.codePointAt(0);
    const v = EKSTRA[ch] || (k < 127 || k >= 160 && k <= 255 ? k : 63);
    return v.toString(16).padStart(2, "0");
  }).join("");
  var titelHex = (t) => `FEFF${[...Array(t.length).keys()].map((i) => t.charCodeAt(i).toString(16).padStart(4, "0")).join("")}`;
  function farve2(css) {
    const m = String(css).match(/[\d.]+/g);
    if (!m || !/^rgb/.test(css) || m.length > 3 && Number(m[3]) < 0.02) return null;
    return m.slice(0, 3).map((v) => n2(v / 255)).join(" ");
  }
  function stiTilPdf(d, fx, fy, s) {
    const p = d.match(/[a-zA-Z]|-?(?:\d+\.\d*|\.\d+|\d+)(?:e-?\d+)?/g) || [];
    let ud = "";
    let i = 0;
    let k = "";
    let [x, y, x0, y0, cx, cy] = [0, 0, 0, 0, 0, 0];
    let foer = "";
    const P = (a, b) => `${n2(fx + a * s)} ${n2(fy - b * s)}`;
    const tal = () => Number(p[i++]);
    const flag = () => {
      const t = p[i];
      if (t.length > 1) {
        p[i] = t.slice(1);
        return Number(t[0]);
      }
      i += 1;
      return Number(t);
    };
    const kurve = (a, b, c, e, g, h) => {
      ud += `${P(a, b)} ${P(c, e)} ${P(g, h)} c
`;
      cx = c;
      cy = e;
      x = g;
      y = h;
    };
    while (i < p.length) {
      const start = i;
      if (/[a-zA-Z]/.test(p[i])) k = p[i++];
      const r = k === k.toLowerCase();
      const [ox, oy] = r ? [x, y] : [0, 0];
      switch (k.toUpperCase()) {
        case "M":
          x = ox + tal();
          y = oy + tal();
          x0 = x;
          y0 = y;
          ud += `${P(x, y)} m
`;
          k = r ? "l" : "L";
          foer = "M";
          continue;
        case "L":
          x = ox + tal();
          y = oy + tal();
          ud += `${P(x, y)} l
`;
          break;
        case "H":
          x = ox + tal();
          ud += `${P(x, y)} l
`;
          break;
        case "V":
          y = oy + tal();
          ud += `${P(x, y)} l
`;
          break;
        case "C":
          kurve(ox + tal(), oy + tal(), ox + tal(), oy + tal(), ox + tal(), oy + tal());
          break;
        case "S": {
          const [a, b] = /[CS]/.test(foer) ? [2 * x - cx, 2 * y - cy] : [x, y];
          kurve(a, b, ox + tal(), oy + tal(), ox + tal(), oy + tal());
          break;
        }
        case "Q": {
          const [a, b] = [ox + tal(), oy + tal()];
          const [g, h] = [ox + tal(), oy + tal()];
          kurve(x + (a - x) * 2 / 3, y + (b - y) * 2 / 3, g + (a - g) * 2 / 3, h + (b - h) * 2 / 3, g, h);
          break;
        }
        case "A": {
          let rx = Math.abs(tal());
          let ry = Math.abs(tal());
          const v = tal() * Math.PI / 180;
          const stor = flag();
          const med = flag();
          const g = ox + tal();
          const h = oy + tal();
          if (!rx || !ry || g === x && h === y) {
            x = g;
            y = h;
            ud += `${P(x, y)} l
`;
            break;
          }
          const [co, si] = [Math.cos(v), Math.sin(v)];
          const dx = (x - g) / 2;
          const dy = (y - h) / 2;
          const a = co * dx + si * dy;
          const b = -si * dx + co * dy;
          const l = a * a / (rx * rx) + b * b / (ry * ry);
          if (l > 1) {
            rx *= Math.sqrt(l);
            ry *= Math.sqrt(l);
          }
          const q = Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a))) * (stor === med ? -1 : 1);
          const ca = q * rx * b / ry;
          const cb = -q * ry * a / rx;
          const mx = co * ca - si * cb + (x + g) / 2;
          const my = si * ca + co * cb + (y + h) / 2;
          const t1 = Math.atan2((b - cb) / ry, (a - ca) / rx);
          let dt = Math.atan2((-b - cb) / ry, (-a - ca) / rx) - t1;
          if (med && dt < 0) dt += 2 * Math.PI;
          if (!med && dt > 0) dt -= 2 * Math.PI;
          const antal = Math.max(1, Math.ceil(Math.abs(dt) / (Math.PI / 2) - 1e-9));
          const e = dt / antal;
          const f = 4 / 3 * Math.tan(e / 4);
          const pt = (u, w) => [mx + co * rx * u - si * ry * w, my + si * rx * u + co * ry * w];
          for (let j = 0; j < antal; j++) {
            const [u1, u2] = [t1 + j * e, t1 + (j + 1) * e];
            const [c1, s1, c2, s2] = [Math.cos(u1), Math.sin(u1), Math.cos(u2), Math.sin(u2)];
            const slut = j === antal - 1 ? [g, h] : pt(c2, s2);
            kurve(...pt(c1 - f * s1, s1 + f * c1), ...pt(c2 + f * s2, s2 - f * c2), ...slut);
          }
          break;
        }
        case "Z":
          ud += "h\n";
          x = x0;
          y = y0;
          break;
        default:
          return ud;
      }
      foer = k.toUpperCase();
      if (i === start) return ud;
    }
    return ud;
  }
  function kasse(x, y, b, h, r) {
    const q = Math.min(r, b / 2, h / 2);
    if (q < 0.3) return `${n2(x)} ${n2(y - h)} ${n2(b)} ${n2(h)} re
`;
    const c = q * 0.4477;
    const p = (...v) => v.map(n2).join(" ");
    return `${p(x + q, y)} m ${p(x + b - q, y)} l ${p(x + b - c, y, x + b, y - c, x + b, y - q)} c ${p(x + b, y - h + q)} l ${p(x + b, y - h + c, x + b - c, y - h, x + b - q, y - h)} c ${p(x + q, y - h)} l ${p(x + c, y - h, x, y - h + c, x, y - h + q)} c ${p(x, y - q)} l ${p(x, y - c, x + c, y, x + q, y)} c h
`;
  }
  function lavPdf({ css, krop, titel }) {
    const vaert = document.createElement("div");
    vaert.setAttribute("aria-hidden", "true");
    vaert.style.cssText = `position:absolute;left:-10000px;top:0;width:${BREDDE}px;pointer-events:none`;
    const rod = vaert.attachShadow({ mode: "open" });
    rod.innerHTML = `<style>:host{all:initial}.alt{width:${BREDDE}px;color:#14191e;background:#fff;font-family:Helvetica,Arial,"Liberation Sans",sans-serif;text-align:left}${css}.ark{min-height:0;border:0}</style><div class="alt">${krop}</div>`;
    document.body.appendChild(vaert);
    try {
      return tegn([...rod.querySelectorAll(".ark")], titel);
    } finally {
      vaert.remove();
    }
  }
  function tegn(ark, titel) {
    const laerred = document.createElement("canvas").getContext("2d");
    const maalt = /* @__PURE__ */ new Map();
    const skrift = (fed, str) => {
      const n = `${fed ? "bold " : ""}100px Helvetica,Arial,"Liberation Sans",sans-serif`;
      if (!maalt.has(n)) {
        laerred.font = n;
        const m = laerred.measureText("Hg");
        maalt.set(n, m.fontBoundingBoxAscent ? m.fontBoundingBoxAscent / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent) : 0.81);
      }
      laerred.font = n;
      return { top: maalt.get(n), bredde: (t) => laerred.measureText(t).width / 100 * str };
    };
    const sidenr = new Map(ark.map((a, i) => [a.id, i]));
    const sider = ark.map((a) => {
      const o = a.getBoundingClientRect();
      const H = Math.max(Math.ceil(o.height), MINDST);
      const X = (v) => v - o.left;
      const Y = (v) => H - (v - o.top);
      let ud = "";
      const links = [];
      const felt = (r, st) => {
        if (r.width < 0.5 || r.height < 0.5) return;
        const x = X(r.left);
        const y = Y(r.top);
        const rund = st.borderTopLeftRadius.includes("%") ? parseFloat(st.borderTopLeftRadius) / 100 * Math.min(r.width, r.height) : parseFloat(st.borderTopLeftRadius) || 0;
        const bund = farve2(st.backgroundColor);
        const kant = ["Top", "Right", "Bottom", "Left"].map((s) => ({ b: st[`border${s}Style`] === "none" ? 0 : parseFloat(st[`border${s}Width`]) || 0, f: farve2(st[`border${s}Color`]), stil: st[`border${s}Style`] }));
        if (bund) ud += `${bund} rg ${kasse(x, y, r.width, r.height, rund)}f
`;
        const ens = kant.every((k) => k.b && k.b === kant[0].b && k.f === kant[0].f);
        if (ens && kant[0].f) {
          const w = kant[0].b;
          ud += `q ${kant[0].f} RG ${n2(w)} w ${kant[0].stil === "dashed" ? "[4 3] 0 d " : ""}${kasse(x + w / 2, y - w / 2, r.width - w, r.height - w, Math.max(0, rund - w / 2))}S Q
`;
          return;
        }
        const [t, h, b, v] = kant;
        if (!(t.b || h.b || b.b || v.b)) return;
        ud += `q ${kasse(x, y, r.width, r.height, rund)}W n
`;
        if (t.b && t.f) ud += `${t.f} rg ${kasse(x, y, r.width, t.b, 0)}f
`;
        if (b.b && b.f) ud += `${b.f} rg ${kasse(x, y - r.height + b.b, r.width, b.b, 0)}f
`;
        if (v.b && v.f) ud += `${v.f} rg ${kasse(x, y, v.b, r.height, 0)}f
`;
        if (h.b && h.f) ud += `${h.f} rg ${kasse(x + r.width - h.b, y, h.b, r.height, 0)}f
`;
        ud += "Q\n";
      };
      const ord = (knude, st) => {
        const str = parseFloat(st.fontSize);
        const fed = Number(st.fontWeight) >= 600;
        const f = skrift(fed, str);
        const streg = st.textDecorationLine.includes("underline") || knude.parentElement.closest(".sidehop");
        const skriv = (t, r) => {
          if (!t.trim() || r.width < 0.1) return;
          const y = Y(r.top + r.height * f.top);
          const z = r.width / (f.bredde(t) || r.width) * 100;
          ud += `BT ${farve2(st.color) || "0 0 0"} rg /F${fed ? 2 : 1} ${n2(str)} Tf ${n2(Math.abs(z - 100) > 0.4 ? z : 100)} Tz ${n2(X(r.left))} ${n2(y)} Td <${tilHex(t)}20> Tj ET
`;
          if (streg) ud += `${farve2(st.color) || "0 0 0"} rg ${kasse(X(r.left), y - str * 0.1, r.width, Math.max(0.8, str * 0.06), 0)}f
`;
        };
        const omr = document.createRange();
        for (const m of knude.data.matchAll(/\S+/g)) {
          omr.setStart(knude, m.index);
          omr.setEnd(knude, m.index + m[0].length);
          const r = [...omr.getClientRects()].filter((q) => q.width > 0.1);
          if (r.length === 1) {
            skriv(m[0], r[0]);
            continue;
          }
          for (let j = 0; j < m[0].length; j++) {
            omr.setStart(knude, m.index + j);
            omr.setEnd(knude, m.index + j + 1);
            const e = omr.getClientRects()[0];
            if (e) skriv(m[0][j], e);
          }
        }
      };
      const gaa = (el) => {
        const st = getComputedStyle(el);
        if (st.display === "none" || st.visibility === "hidden") return;
        if (el.tagName.toLowerCase() === "svg") {
          const r = el.getBoundingClientRect();
          const f = farve2(st.fill) || farve2(st.color) || "0 0 0";
          ud += `${f} rg
${stiTilPdf(el.querySelector("path").getAttribute("d"), X(r.left), Y(r.top), r.width / 24)}f
`;
          return;
        }
        if (st.display !== "contents") for (const r of el === a ? [] : el.getClientRects()) felt(r, st);
        if (el.tagName === "A") {
          const til = el.getAttribute("href");
          for (const r of el.getClientRects()) links.push([til, [X(r.left), Y(r.bottom), X(r.right), Y(r.top)].map(n2).join(" ")]);
        }
        const prik = getComputedStyle(el, "::before");
        if (prik.content !== "none" && prik.content !== "normal" && prik.position === "absolute" && farve2(prik.backgroundColor)) {
          const r = el.getBoundingClientRect();
          const [b, h] = [parseFloat(prik.width), parseFloat(prik.height)];
          ud += `${farve2(prik.backgroundColor)} rg ${kasse(X(r.left) + parseFloat(prik.left), Y(r.top) - parseFloat(prik.top), b, h, prik.borderTopLeftRadius === "0px" ? 0 : b / 2)}f
`;
        }
        const klip = st.overflow === "hidden" && el !== a;
        if (klip) {
          const r = el.getBoundingClientRect();
          ud += `q ${kasse(X(r.left), Y(r.top), r.width, r.height, parseFloat(st.borderTopLeftRadius) || 0)}W n
`;
        }
        for (const b of el.childNodes) {
          if (b.nodeType === 3) ord(b, st);
          else if (b.nodeType === 1) gaa(b);
        }
        if (klip) ud += "Q\n";
      };
      gaa(a);
      return { H, ud, links };
    });
    const obj = [];
    const side = (i) => 6 + i * 2;
    obj[1] = "<</Type/Catalog/Pages 2 0 R/Lang(da)/ViewerPreferences<</DisplayDocTitle true>>>>";
    obj[2] = `<</Type/Pages/Count ${sider.length}/Kids[${sider.map((_, i) => `${side(i)} 0 R`).join(" ")}]>>`;
    obj[3] = "<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>";
    obj[4] = "<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>";
    obj[5] = `<</Title<${titelHex(titel || "Nødmappe")}>>>`;
    sider.forEach((s, i) => {
      const noter = s.links.map(([til, r]) => {
        const faelles = `<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${r}]`;
        if (/^tel:\+?\d+$/.test(til)) return `${faelles}/A<</S/URI/URI(${til})>>>>`;
        const n = sidenr.get(til.replace(/^#/, ""));
        return n === void 0 ? "" : `${faelles}/Dest[${side(n)} 0 R/XYZ 0 ${sider[n].H} 0]>>`;
      }).join("");
      obj[side(i)] = `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${BREDDE} ${s.H}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${side(i) + 1} 0 R/Annots[${noter}]>>`;
      obj[side(i) + 1] = `<</Length ${s.ud.length}>>stream
${s.ud}
endstream`;
    });
    let fil = "%PDF-1.4\n";
    const plads = [];
    for (let i = 1; i < obj.length; i++) {
      plads[i] = fil.length;
      fil += `${i} 0 obj
${obj[i]}
endobj
`;
    }
    const xref = fil.length;
    fil += `xref
0 ${obj.length}
0000000000 65535 f 
${plads.slice(1).map((v) => `${String(v).padStart(10, "0")} 00000 n 
`).join("")}trailer
<</Size ${obj.length}/Root 1 0 R/Info 5 0 R>>
startxref
${xref}
%%EOF
`;
    return Uint8Array.from(fil, (t) => t.charCodeAt(0));
  }

  // eksempel/skabelon.json
  var skabelon_default = {
    titel: "Husets nødmappe",
    undertitel: "Læg mappen et sted, alle kan finde i mørke.",
    opdateret: "1. januar 2027",
    adresse: "{{felt:adresse}}",
    numre: [
      {
        id: "112",
        navn: "Brand, ulykke, akut sygdom",
        nummer: "112",
        note: "Alarmcentralen",
        haster: true
      },
      {
        id: "politi",
        navn: "Politiet, når det ikke haster",
        nummer: "114"
      },
      {
        id: "gift",
        navn: "Giftlinjen",
        nummer: "82 12 12 12",
        note: "Åbent hele døgnet"
      },
      {
        id: "voksen1",
        navn: "Voksen 1",
        felt: "voksen1"
      },
      {
        id: "voksen2",
        navn: "Voksen 2",
        felt: "voksen2"
      },
      {
        id: "nabo",
        navn: "Nabo eller familie med nøgle",
        felt: "nabo"
      },
      {
        id: "elnet",
        navn: "Elnettet: hele kvarteret er mørkt",
        felt: "elnet"
      },
      {
        id: "varmevaerk",
        navn: "Varmen",
        felt: "varmevaerk"
      },
      {
        id: "alarmselskab",
        navn: "Alarmselskabet",
        felt: "alarmselskab"
      },
      {
        id: "internetselskab",
        navn: "Internettet",
        felt: "internetselskab"
      },
      {
        id: "vvs",
        navn: "VVS'er",
        felt: "vvs"
      },
      {
        id: "elektriker",
        navn: "Elektriker",
        felt: "elektriker"
      },
      {
        id: "vandvaerk",
        navn: "Vandværk",
        felt: "vandvaerk"
      },
      {
        id: "laasesmed",
        navn: "Låsesmed",
        felt: "laasesmed"
      },
      {
        id: "forsikring",
        navn: "Forsikring",
        felt: "forsikring"
      }
    ],
    sider: [
      {
        id: "brand",
        titel: "Røg eller brand",
        kort: "Røg eller brand",
        under: "Ring 112 først",
        ikon: "brand",
        farve: "roed",
        fare: "Er du i tvivl, så gå ud, og ring 112.",
        trin: [
          "**Få alle ud.** Luk dørene efter jer, hvis I kan nå det.",
          "**Ring 112**, når du er ude. Sig adressen: {{felt:adresse}}",
          "**Mødes her:** {{felt:moedested}}",
          "**Gå ikke ind igen.** Vent på brandvæsenet."
        ],
        ikke: [
          "Hæld aldrig vand på brændende olie eller fedt. Læg låg på, og sluk for varmen.",
          "Prøv kun selv at slukke en helt lille brand, og kun når du har fri vej ud."
        ],
        ring: [
          "112"
        ],
        viden: [
          "Brandslukker og brandtæppe: {{felt:brandslukker}}"
        ]
      },
      {
        id: "kulilte",
        titel: "Kulilte",
        kort: "Kulilte",
        under: "Hovedpine, kvalme, svimmel",
        ikon: "kulilte",
        farve: "roed",
        fare: "Har flere i huset ondt i hovedet, kvalme eller er svimle på samme tid? Gå ud nu.",
        trin: [
          "**Gå ud i frisk luft** med det samme. Tag alle med, også dyrene.",
          "**Ring 112.** Sig: »Vi tror, det er kulilte«. Sig adressen: {{felt:adresse}}",
          "**Gå ikke ind igen,** før brandvæsenet siger, at I må."
        ],
        ikke: [
          "Bliv ikke inde for at lufte ud eller lede efter fejlen."
        ],
        ring: [
          "112",
          "gift"
        ],
        viden: [
          "Kulilte kan hverken ses eller lugtes.",
          "Alarm for kulilte: {{felt:kulilte}}"
        ]
      },
      {
        id: "vand",
        titel: "Vandet løber",
        kort: "Vandet løber",
        under: "Læk, oversvømmelse",
        ikon: "vand",
        farve: "blaa",
        fare: "Er der vand ved stikkontakter, lamper eller eltavlen? Rør det ikke. Gå væk, og ring til en elektriker.",
        trin: [
          "**Luk for vandet** til hele huset: {{felt:stophane}}",
          "**Kommer det fra en maskine,** så luk også hanen ved den.",
          "**Ring til en VVS'er.**",
          "**Tag billeder** til forsikringen, og tør op."
        ],
        ikke: [
          "Rør ikke rør med varmt vand. Vandet kan være meget varmt og stå under tryk.",
          "Skru ikke noget fra hinanden."
        ],
        ring: [
          "vvs",
          "varmevaerk",
          "vandvaerk",
          "elektriker"
        ],
        viden: [
          "Kommer vandet fra varmeanlægget, stopper hovedhanen det måske ikke. Ring så til dem, der står for varmen.",
          "Kommer der slet intet vand i hanerne, så ring til vandværket."
        ]
      },
      {
        id: "stroem",
        titel: "Strømmen er gået",
        kort: "Strømmen er gået",
        under: "Alt er dødt i huset eller et rum",
        ikon: "stroem",
        farve: "gul",
        fare: "Lugter tavlen brændt, eller er den varm? Rør den ikke. Gå ud, og ring 112.",
        trin: [
          "**Kig ud.** Er der også mørkt hos naboerne?",
          "**Mørkt hos alle:** Ring til elnettet, og vent.",
          "**Kun mørkt hos os:** Gå til eltavlen: {{felt:tavle}}. Er en kontakt slået fra, så slå den til **én gang**, hvis den ikke er slukket med vilje.",
          "**Slår den fra igen,** så lad den være. Ring til en elektriker.",
          "**Er ingen kontakt slået fra,** så ring til elnettet eller en elektriker."
        ],
        ikke: [
          "Skru aldrig låget af tavlen. Det må kun en elektriker.",
          "Slå ikke den samme kontakt til igen og igen."
        ],
        ring: [
          "elnet",
          "elektriker"
        ],
        viden: [
          "Hold køleskab og fryser lukket, så holder maden sig længere.",
          "Lommelygter: {{felt:lommelygte}}"
        ]
      },
      {
        id: "alarm",
        titel: "Alarmen hyler",
        kort: "Alarmen hyler",
        under: "Falsk alarm eller indbrud",
        ikon: "alarm",
        farve: "orange",
        fare: "Er der røg, så gå til {{side:brand}}. Er en dør eller rude brudt op, så gå ikke ind. Ring 112.",
        trin: [
          "**Slå alarmen fra.** Koden: {{felt:kode_sted}}",
          "**Tag telefonen,** hvis alarmselskabet ringer.",
          "**Hyler den stadig,** så ring til alarmselskabet."
        ],
        ikke: [
          "Gå ikke rundt og led efter en indbrudstyv.",
          "Rør ikke noget, hvis der har været indbrud. Politiet skal se det først."
        ],
        ring: [
          "alarmselskab",
          "politi"
        ],
        viden: []
      },
      {
        id: "varme",
        titel: "Koldt i huset eller intet varmt vand",
        kort: "Koldt eller intet varmt vand",
        under: "Radiatorer og varmt vand",
        ikon: "varme",
        farve: "orange",
        trin: [
          "**Er der strøm?** Ellers gå til {{side:stroem}}.",
          "**Kun koldt i ét rum:** Luk vinduet, og drej termostaten på radiatoren op. Sker der ikke noget, kan den være låst: {{felt:termostat_laas}}",
          "**Koldt i hele huset:** Find varmeanlægget: {{felt:varme_sted}}. Tag et billede af skærmen på det.",
          "**Ring til dem, der står for varmen.** Ellers ring til en VVS'er."
        ],
        ikke: [
          "Skru ikke på rør, ventiler eller tryk. Vandet kan være meget varmt.",
          "Varm aldrig huset op med ovn, grill eller gasblus. Det kan give kulilte."
        ],
        ring: [
          "varmevaerk",
          "vvs"
        ],
        viden: []
      },
      {
        id: "lys",
        titel: "Lyset virker ikke",
        kort: "Lyset virker ikke",
        under: "En lampe, et rum, hele huset",
        ikon: "lys",
        farve: "gul",
        dele: [
          {
            titel: "Én lampe",
            trin: [
              "Tryk på kontakten på væggen.",
              "Har lampen et stik, så tag det ud i 10 sekunder. Hjælper det ikke, kan pæren være gået."
            ]
          },
          {
            titel: "Ét rum",
            trin: [
              "Er stikkontakterne også døde? Gå til {{side:stroem}}."
            ]
          },
          {
            titel: "Hele huset",
            trin: [
              "Er alt dødt? Gå til {{side:stroem}}. Er det kun lyset? Gå til {{side:ha}}."
            ]
          }
        ],
        ikke: [
          "Skift ikke en pære, mens den er tændt eller varm.",
          "Skil ikke lamper og kontakter ad."
        ],
        ring: [
          "voksen1",
          "elektriker"
        ],
        viden: [
          "Lommelygter: {{felt:lommelygte}}"
        ]
      },
      {
        id: "doer",
        titel: "Dør eller lås virker ikke",
        kort: "Dør eller lås",
        under: "Lukket ude eller lukket inde",
        ikon: "doer",
        farve: "lilla",
        dele: [
          {
            titel: "Du står ude",
            trin: [
              "Prøv igen i ro og mag. Prøv også en anden dør.",
              "Brug den ekstra nøgle: {{felt:noegle}}",
              "Ring til naboen med nøgle. Ellers ring til en låsesmed."
            ]
          },
          {
            titel: "Du står inde",
            trin: [
              "Drej på låsen med hånden."
            ]
          }
        ],
        ikke: [
          "Skru ikke låsen af døren.",
          "Luk ikke døren bag dig, før du ved, at nøglen virker."
        ],
        ring: [
          "voksen1",
          "nabo",
          "laasesmed"
        ],
        viden: [
          "Er nogen lukket inde og i fare, så ring 112."
        ]
      },
      {
        id: "internet",
        titel: "Internettet er væk",
        kort: "Internettet er væk",
        under: "Wifi, tv, telefon",
        ikon: "internet",
        farve: "blaa",
        trin: [
          "**Prøv to ting,** for eksempel telefon og tv. Er det kun den ene, så sluk og tænd den.",
          "**Slå wifi fra på telefonen** imens, og brug telefonens eget net.",
          "**Er det stadig væk?** {{felt:internet_genstart}}",
          "**Ring til internetselskabet,** og spørg, om nettet er nede."
        ],
        ikke: [
          "Tryk aldrig på en knap, hvor der står »Reset«. Så glemmer boksen alt."
        ],
        ring: [
          "internetselskab",
          "voksen1"
        ],
        viden: []
      },
      {
        id: "ha",
        titel: "Skærmen er død",
        kort: "Skærmen er død",
        under: "Home Assistant svarer ikke",
        ikon: "skaerm",
        farve: "graa",
        rolig: "Home Assistant svarer ikke. Det er ikke farligt.",
        trin: [
          "**Lys:** Brug kontakterne på væggen.",
          "**Døre:** Brug nøglen, eller drej på låsen indefra.",
          "**Varme:** Drej på termostaten på radiatoren. Er den låst: {{felt:termostat_laas}}",
          "**Vent et kvarter.** Virker det stadig ikke: {{felt:ha_genstart}}"
        ],
        ikke: [
          "Slet ikke appen på telefonen."
        ],
        ring: [
          "voksen1"
        ],
        viden: [
          "Skriv her, hvad der stadig virker hos jer, når Home Assistant er nede."
        ]
      },
      {
        id: "bil",
        titel: "Bilen lader ikke",
        kort: "Bilen lader ikke",
        under: "Laderen ved huset",
        ikon: "bil",
        farve: "groen",
        trin: [
          "**Tjek stikket.** Sidder det helt inde i både bil og lader?",
          "**Er der lys i laderen?** Ellers gå til {{side:stroem}}.",
          "**Venter den på billig strøm?** Det er tit helt normalt.",
          "**Haster det?** {{felt:lad_nu}}"
        ],
        ikke: [
          "Brug ikke laderen, hvis kabel eller stik er varmt, lugter eller er gået i stykker.",
          "Lad ikke bilen med en forlængerledning."
        ],
        ring: [
          "voksen1",
          "elektriker"
        ],
        viden: [
          "Ryger det fra bil eller lader, så gå langt væk, og ring 112."
        ]
      },
      {
        id: "ventilation",
        titel: "Ventilationen",
        kort: "Ventilationen",
        under: "Larm, lugt eller stille",
        ikon: "ventilation",
        farve: "tyrkis",
        rolig: "Det haster sjældent. Åbn vinduerne 10 minutter morgen og aften, til den virker igen.",
        trin: [
          "**Kommer der røg?** Gå til {{side:brand}}.",
          "**Er den helt stille?** Se, om strømmen er gået: {{side:stroem}}.",
          "**Larmer den meget, eller lugter den brændt?** Sluk den: {{felt:ventilation_sluk}}"
        ],
        ikke: [
          "Åbn ikke anlægget, mens det kører."
        ],
        ring: [
          "voksen1"
        ],
        viden: []
      }
    ],
    felter: {
      adresse: {
        navn: "Jeres adresse med postnummer og by",
        vigtig: true,
        svar: ""
      },
      stophane: {
        navn: "Hvor lukker man for vandet til hele huset?",
        sted: "Hovedhanen til vandet",
        vigtig: true,
        svar: ""
      },
      tavle: {
        navn: "Hvor sidder eltavlen?",
        sted: "Eltavlen",
        vigtig: true,
        svar: ""
      },
      voksen1: {
        navn: "Voksen 1: navn og mobilnummer",
        vigtig: true,
        svar: ""
      },
      voksen2: {
        navn: "Voksen 2: navn og mobilnummer",
        vigtig: true,
        svar: ""
      },
      nabo: {
        navn: "Nabo eller familie med nøgle: navn og nummer",
        vigtig: true,
        svar: ""
      },
      noegle: {
        navn: "Hvor ligger den ekstra nøgle?",
        sted: "Ekstra nøgle",
        vigtig: true,
        svar: "",
        kode: true,
        hjaelp: "Skriv ikke koden til en nøgleboks."
      },
      kode_sted: {
        navn: "Hvor ligger koden til alarmen? (ikke selve koden)",
        sted: "Koden til alarmen",
        kode: true,
        vigtig: true,
        svar: ""
      },
      vvs: {
        navn: "VVS'er: navn og nummer",
        vigtig: true,
        svar: ""
      },
      elektriker: {
        navn: "Elektriker: navn og nummer",
        vigtig: true,
        svar: ""
      },
      moedested: {
        navn: "Hvor mødes I, hvis det brænder?",
        sted: "Mødested ved brand",
        vigtig: true,
        svar: ""
      },
      brandslukker: {
        navn: "Hvor er brandslukker og brandtæppe?",
        sted: "Brandslukker og brandtæppe",
        vigtig: true,
        svar: ""
      },
      kulilte: {
        navn: "Har huset en alarm for kulilte, og hvor sidder den?",
        sted: "Alarm for kulilte",
        vigtig: true,
        svar: ""
      },
      varme_sted: {
        navn: "Hvor står varmeanlægget?",
        sted: "Varmeanlægget",
        svar: ""
      },
      termostat_laas: {
        navn: "Hvordan låser man en termostat op på radiatoren?",
        svar: ""
      },
      ventilation_sluk: {
        navn: "Hvor er ventilationsanlægget, og hvordan slukker man det?",
        sted: "Ventilationsanlægget",
        svar: ""
      },
      lommelygte: {
        navn: "Hvor ligger lommelygterne?",
        sted: "Lommelygter",
        svar: ""
      },
      internet_genstart: {
        navn: "Hvordan genstarter man internettet?",
        sted: "Boksen til internettet",
        svar: ""
      },
      ha_genstart: {
        navn: "Hvordan genstarter man Home Assistant, og må andre gøre det?",
        svar: ""
      },
      elnet: {
        navn: "Elnetselskab: navn og nummer til strømafbrydelser",
        svar: ""
      },
      varmevaerk: {
        navn: "Varmeværk eller varmeservice: navn og nummer",
        svar: ""
      },
      alarmselskab: {
        navn: "Alarmselskab: navn og nummer",
        svar: ""
      },
      internetselskab: {
        navn: "Internetselskab: navn og nummer",
        svar: ""
      },
      vandvaerk: {
        navn: "Vandværk: navn og nummer",
        svar: ""
      },
      laasesmed: {
        navn: "Låsesmed: navn og nummer",
        svar: ""
      },
      lad_nu: {
        navn: "Hvordan får man bilen til at lade med det samme?",
        svar: ""
      },
      forsikring: {
        navn: "Forsikring: selskab og nummer",
        svar: ""
      }
    },
    maerkater: [
      {
        sted: "Eltavlen",
        side: "stroem",
        tekst: "Slå kun en kontakt til én gang."
      },
      {
        sted: "Hovedhanen til vandet",
        side: "vand",
        tekst: "Her lukker man for vandet."
      },
      {
        sted: "Varmeanlægget",
        side: "varme",
        tekst: "Skru ikke på noget selv."
      },
      {
        sted: "Teknikskabet",
        side: "internet",
        tekst: "Tryk aldrig på »Reset«."
      },
      {
        sted: "Serveren",
        side: "ha"
      },
      {
        sted: "Ventilationen",
        side: "ventilation"
      },
      {
        sted: "Laderen til bilen",
        side: "bil"
      },
      {
        sted: "Alarmens panel",
        side: "alarm"
      }
    ]
  };

  // src/kort.js
  var VERSION = "0.3.0";
  var LAENGST = 150;
  var TYPE = "custom:husets-noedmappe";
  var netopGemt = 0;
  var GEMT = "Gemt. Husk at gemme på telefonen og printe igen.";
  var kopi = (o) => JSON.parse(JSON.stringify(o));
  var MAANEDER = ["januar", "februar", "marts", "april", "maj", "juni", "juli", "august", "september", "oktober", "november", "december"];
  var iDag = () => {
    const d = /* @__PURE__ */ new Date();
    return `${d.getDate()}. ${MAANEDER[d.getMonth()]} ${d.getFullYear()}`;
  };
  var KORT_CSS = `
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
  function findKort(knude, fundet = []) {
    if (Array.isArray(knude)) knude.forEach((k) => findKort(k, fundet));
    else if (knude && typeof knude === "object") {
      if (knude.type === TYPE) fundet.push(knude);
      else Object.values(knude).forEach((v) => findKort(v, fundet));
    }
    return fundet;
  }
  var HusetsNoedmappe = class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._side = "forside";
      this._kladde = {};
      this._besked = "";
      this.shadowRoot.addEventListener("click", (e) => this._klik(e));
      this.shadowRoot.addEventListener("input", (e) => this._skriv(e));
      this._tilbage = () => {
        this._side = this._fraAdresse();
        this._tegn(true);
      };
    }
    static getStubConfig() {
      return { indhold: kopi(skabelon_default) };
    }
    static getConfigElement() {
      return document.createElement("husets-noedmappe-editor");
    }
    getCardSize() {
      return 12;
    }
    getGridOptions() {
      return { columns: "full" };
    }
    setConfig(config) {
      if (!config) throw new Error("Kortet mangler opsætning.");
      const c = kopi(config.indhold || skabelon_default);
      const fejl = tjek(c);
      if (fejl.length) throw new Error("Nødmappen har fejl: " + fejl.join(" "));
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
      window.addEventListener("popstate", this._tilbage);
      this._side = this._fraAdresse();
      if (Date.now() - netopGemt < 8e3) this._besked = GEMT;
      if (this._c) this._tegn();
    }
    disconnectedCallback() {
      window.removeEventListener("popstate", this._tilbage);
    }
    _fraAdresse() {
      let id = "";
      try {
        id = decodeURIComponent((window.location.hash || "").replace(/^#/, ""));
      } catch {
      }
      return this._findes(id) ? id : "forside";
    }
    _findes(id) {
      return ["forside", "numre", "steder", "udfyld", "hent", "hjaelp"].includes(id) || (this._c?.sider || []).some((s) => s.id === id);
    }
    _gaaTil(id) {
      if (!this._findes(id) || id === this._side) return;
      this._side = id;
      this._besked = "";
      const adresse = window.location.pathname + window.location.search + (id === "forside" ? "" : `#${id}`);
      window.history.pushState({ noedmappe: id }, "", adresse);
      this._tegn(true);
    }
    _tegn(top) {
      const c = this._c;
      if (!c) return;
      const x = { form: "kort" };
      const s = this._side;
      const indhold = s === "forside" ? forsideHtml(c, x) + this._ekstra() : s === "numre" ? numreHtml(c, x) : s === "steder" ? stederHtml(c, x) : s === "udfyld" ? this._udfyld() : s === "hent" ? this._hent() : s === "hjaelp" ? this._hjaelp() : sideHtml(c, x, s);
      const bjaelke = s === "forside" ? "" : `<div class="bjaelke"><button type="button" class="tilbage" data-side="forside">${ikon2("tilbage")}<span>Hvad er der galt?</span></button><a class="ring112" href="tel:112">${ikon2("telefon")}112</a></div>`;
      this.shadowRoot.innerHTML = `<style>${KORT_CSS}</style><div class="flade">${bjaelke}${indhold}</div>`;
      if (s === "hjaelp" && harHjaelp(c)) hjaelpKlient(this.shadowRoot, hjaelpKonfig(c, "kort"));
      if (top) this.scrollIntoView?.({ block: "start" });
    }
    _ekstra() {
      const n = mangler(this._c).length;
      const ai = harHjaelp(this._c) ? `<button type="button" class="ai-genvej" data-side="hjaelp" style="--f:${FARVER.blaa}"><span class="kikon">${ikon2("spoerg")}</span><span class="ktekst"><b>Spørg husets AI om hjælp</b><small>Finder fejlen og foreslår én sikker løsning — virker også uden internet</small></span><span class="kside">${ikon2("pil")}</span></button>` : "";
      const udfyld = this._admin ? `<button type="button" class="mini hent" data-side="udfyld">${ikon2(n ? "blyant" : "flueben")}<span>${n ? `Skriv det, der mangler<small>${n} ting endnu</small>` : "Ret svarene<small>Alt er udfyldt</small>"}</span></button>` : "";
      return `${ai}<div class="ekstra" style="margin-top:12px">${udfyld}<button type="button" class="mini hent" data-side="hent">${ikon2("mobil")}<span>Til telefon og papir<small>Virker, når nettet er nede</small></span></button></div>`;
    }
    _hjaelp() {
      if (!harHjaelp(this._c)) {
        return `<section class="ark" id="hjaelp"><header class="hoved" style="--f:${FARVER.blaa}">${ikon2("spoerg")}<h2>Spørg husets AI om hjælp</h2></header><p class="advarsel">AI-hjælpen er ikke sat op i kortets konfiguration endnu. Brug siderne i nødmappen i stedet.</p></section>`;
      }
      return hjaelpHtml(this._c, { form: "kort" });
    }
    _udfyld() {
      const c = this._c;
      if (!this._admin) return '<section class="ark"><p class="advarsel">Kun en administrator i Home Assistant kan rette svarene.</p></section>';
      const alle = Object.entries(c.felter || {});
      const felt = ([id, f]) => {
        const v = this._kladde[id] ?? svar2(c, id);
        const kode = lignerKode(f, v);
        return `<div class="felt${kode ? " fejl" : ""}" data-ramme="${esc2(id)}"><label for="f-${esc2(id)}">${esc2(f.navn)}</label>
        <textarea id="f-${esc2(id)}" data-felt="${esc2(id)}" rows="2" maxlength="${LAENGST}" autocomplete="off">${esc2(v)}</textarea>
        ${f.hjaelp ? `<small>${esc2(f.hjaelp)}</small>` : ""}<p class="advar" ${kode ? "" : "hidden"}>Det ligner en kode. Skriv kun, hvor den ligger, for eksempel »Koden ligger i skabet«.</p></div>`;
      };
      const blok = (titel, l) => l.length ? `<h3 class="afsnit">${titel}</h3><div class="gruppe">${l.map(felt).join("")}</div>` : "";
      const tom = (e) => !svar2(c, e[0]);
      return `<section class="ark"><header class="hoved" style="--f:${FARVER.graa}">${ikon2("blyant")}<h2>Skriv det, der mangler</h2></header>
      <p class="indled">Skriv kort, så en gæst kan forstå det. Skriv aldrig selve koderne, kun hvor de ligger. Skriver du et telefonnummer sammen med et navn, kan man trykke på nummeret og ringe op.</p>
      ${blok("Vigtigst", alle.filter((e) => tom(e) && e[1].vigtig))}${blok("Når du har tid", alle.filter((e) => tom(e) && !e[1].vigtig))}${blok("Allerede skrevet", alle.filter((e) => !tom(e)))}
      <div class="gem"><button type="button" class="knap" data-gem>${ikon2("flueben")}Gem</button><span class="besked" role="status">${esc2(this._besked)}</span></div></section>`;
    }
    _hent() {
      const k = koder(this._c);
      this._pdf = null;
      if (!k.length) setTimeout(() => {
        if (this._side === "hent" && this.isConnected) this._lavPdf();
      }, 60);
      return `<section class="ark"><header class="hoved" style="--f:${FARVER.blaa}">${ikon2("mobil")}<h2>Til telefon og papir</h2></header>
      ${k.length ? `<p class="fare">${ikon2("pas")}<span>Der ser ud til at stå en kode i mappen. Fjern den først: ${esc2(k.join(", "))}</span></p>` : ""}
      <p class="advarsel">Denne side virker kun, når Home Assistant kører. Gem derfor mappen på telefonen, og hav den også på papir.</p>
      <h3 class="afsnit">På iPhone</h3>
      <ol class="vej"><li>Tryk på <b>Gem på telefonen</b> herunder. Sker der ikke noget, så åbn siden i <b>Safari</b> i stedet for appen.</li>
        <li>Vælg <b>Gem i Arkiver</b>. Bliver du ikke spurgt, ligger filen i appen Arkiver under Overførsler.</li>
        <li>Vælg <b>På min iPhone</b>. Vælg ikke iCloud Drive, for den kan kræve internet.</li>
        <li>Prøv den: Slå flytilstand til, og åbn <b>noedmappe.pdf</b> i appen <b>Arkiver</b>.</li></ol>
      <h3 class="afsnit">På papir</h3>
      <p>Tryk på <b>Print mappen</b> på en computer. Vælg A4, farver og ingen margener. Mærkaterne kan klippes ud og sættes op ved tavle, vand og teknik.</p>
      <div class="gem"><button type="button" class="knap" data-hent="telefon">${ikon2("mobil")}Gem på telefonen</button><button type="button" class="knap lys" data-hent="print">${ikon2("print")}Print mappen</button><button type="button" class="knap lys" data-hent="maerkater">${ikon2("print")}Print mærkater</button><button type="button" class="knap lys" data-hent="html">Gem som webside</button><span class="besked" role="status">${esc2(this._besked)}</span></div>
      <p class="indled">Har du rettet noget, så gem og print igen. Den gamle kopi retter ikke sig selv.</p></section>`;
    }
    _lavPdf() {
      if (!this._pdf) this._pdf = new File([lavPdf(telefonDele(this._c))], "noedmappe.pdf", { type: "application/pdf" });
      return this._pdf;
    }
    _sig(t) {
      this._besked = t;
      const el = this.shadowRoot.querySelector(".besked");
      if (el) el.textContent = t;
    }
    _skriv(e) {
      const id = e.target?.dataset?.felt;
      if (!id) return;
      this._kladde[id] = e.target.value;
      const kode = lignerKode(this._c.felter[id], e.target.value);
      const ramme = e.target.closest("[data-ramme]");
      ramme.classList.toggle("fejl", kode);
      ramme.querySelector(".advar").hidden = !kode;
      if (this._besked) this._sig("");
    }
    _klik(e) {
      const knap = e.composedPath().find((n) => n instanceof HTMLElement && (n.dataset?.side || n.dataset?.hent || n.hasAttribute?.("data-gem")));
      if (!knap) return;
      if (knap.dataset.side) this._gaaTil(knap.dataset.side);
      else if (knap.dataset.hent) this._lav(knap.dataset.hent);
      else this._gem(knap);
    }
    async _gem(knap) {
      const nye = Object.entries(this._kladde).map(([id, v]) => [id, String(v).trim()]).filter(([id, v]) => this._c.felter[id] && v !== svar2(this._c, id));
      if (!nye.length) {
        this._sig("Der er ikke noget nyt at gemme.");
        return;
      }
      if (nye.some(([id, v]) => lignerKode(this._c.felter[id], v))) {
        this._sig("Fjern koden først. Skriv kun, hvor den ligger.");
        return;
      }
      knap.disabled = true;
      this._sig("Gemmer …");
      try {
        const del = window.location.pathname.split("/")[1] || "lovelace";
        const url_path = del === "lovelace" ? null : del;
        const hele = kopi(await this._hass.callWS({ type: "lovelace/config", url_path, force: true }));
        const kort = findKort(hele);
        const mit = kort.length === 1 ? kort[0] : kort.find((k) => JSON.stringify(k) === JSON.stringify(this._raa));
        if (!mit) throw new Error("fandt ikke kortet");
        if (!mit.indhold) mit.indhold = kopi(skabelon_default);
        nye.forEach(([id, v]) => {
          if (mit.indhold.felter?.[id]) mit.indhold.felter[id].svar = v;
        });
        mit.indhold.opdateret = iDag();
        await this._hass.callWS({ type: "lovelace/config/save", url_path, config: hele });
        this._raa = kopi(mit);
        this._c = kopi(mit.indhold);
        nye.forEach(([id]) => delete this._kladde[id]);
        netopGemt = Date.now();
        this._besked = GEMT;
        this._tegn();
      } catch (err) {
        console.warn("husets-noedmappe: kunne ikke gemme", err);
        knap.disabled = false;
        this._sig("Det kunne ikke gemmes. Genindlæs siden, og prøv igen. Det, du har skrevet, står her stadig.");
      }
    }
    async _lav(hvad) {
      if (koder(this._c).length) {
        this._sig("Fjern koden først. Skriv kun, hvor den ligger.");
        return;
      }
      if (hvad === "print" || hvad === "maerkater") {
        this._print(hvad === "print" ? trykDokument(this._c) : maerkatDokument(this._c));
        return;
      }
      let fil;
      try {
        fil = hvad === "html" ? new File([telefonDokument(this._c)], "noedmappe.html", { type: "text/html" }) : this._lavPdf();
      } catch (err) {
        console.warn("husets-noedmappe: kunne ikke lave PDF", err);
        this._sig("PDF-filen kunne ikke laves her. Brug »Gem som webside«, eller prøv en anden browser.");
        return;
      }
      try {
        if (navigator.canShare?.({ files: [fil] }) && window.matchMedia("(pointer:coarse)").matches) {
          await navigator.share({ files: [fil], title: this._c.titel || "Nødmappe" });
          this._sig("Prøv nu at åbne filen med flytilstand slået til.");
          return;
        }
      } catch (err) {
        if (err?.name === "AbortError") return;
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(fil);
      a.download = fil.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
      this._sig(`Filen »${fil.name}« er hentet. Skete der ikke noget, så åbn siden i Safari i stedet for appen.`);
    }
    _print(html) {
      document.getElementById("noedmappe-print")?.remove();
      const f = document.createElement("iframe");
      f.id = "noedmappe-print";
      f.style.cssText = "position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0";
      f.addEventListener("load", () => {
        try {
          const lange = f.contentDocument.querySelectorAll(".ark[data-forlang]").length;
          f.contentWindow.focus();
          f.contentWindow.print();
          this._sig(lange ? "Pas på: Nogle svar er så lange, at teksten bliver skåret af på papiret. Gør dem kortere, og print igen." : "Skete der ikke noget, så åbn siden på en computer.");
        } catch (err) {
          this._sig("Det kan ikke printes herfra. Åbn siden på en computer.");
        }
      }, { once: true });
      f.srcdoc = html;
      document.body.appendChild(f);
    }
  };
  var HusetsNoedmappeEditor = class extends HTMLElement {
    setConfig(config) {
      const ny = kopi(config);
      if (!ny.indhold) ny.indhold = kopi(skabelon_default);
      if (this._k && JSON.stringify(this._k) === JSON.stringify(ny)) return;
      this._k = ny;
      this._tegn();
    }
    set hass(h) {
      this._hass = h;
    }
    _tegn() {
      const c = this._k.indhold;
      const r = this.shadowRoot || this.attachShadow({ mode: "open" });
      const o = (sti, navn, vaerdi, raekker) => `<label>${navn}<textarea data-sti="${sti}" rows="${raekker}">${esc2(vaerdi)}</textarea></label>`;
      r.innerHTML = `<style>:host{display:block}label{display:grid;gap:4px;font-weight:600;margin:10px 0}textarea{font:inherit;font-weight:400;padding:9px;border:1px solid var(--divider-color,#aab4bd);border-radius:8px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#111);resize:vertical}details{border:1px solid var(--divider-color,#cfd6dc);border-radius:10px;padding:8px 14px;margin:8px 0}summary{cursor:pointer;font-weight:700;padding:6px 0}p{color:var(--secondary-text-color,#555)}</style>
      <p>Svar på det gule »Udfyld« skrives på selve siden under »Skriv det, der mangler«. Her kan du rette teksterne. Skriv ét punkt på hver linje. Lad det, der står i {{ }}, være.</p>
      ${o("titel", "Navn på mappen", c.titel, 1)}${o("adresse", "Jeres adresse", c.adresse, 1)}
      ${c.sider.map((s, i) => `<details><summary>${esc2(s.titel)}</summary>${o(`sider.${i}.titel`, "Overskrift", s.titel, 1)}${"fare" in s ? o(`sider.${i}.fare`, "Rød advarsel", s.fare, 2) : ""}
        ${(s.dele || []).map((d, j) => o(`sider.${i}.dele.${j}.trin`, `Trin: ${esc2(d.titel)}`, d.trin.join("\n"), d.trin.length + 1)).join("")}
        ${s.trin ? o(`sider.${i}.trin`, "Trin", s.trin.join("\n"), s.trin.length + 1) : ""}
        ${o(`sider.${i}.ikke`, "Lad være med det her", (s.ikke || []).join("\n"), 3)}${o(`sider.${i}.viden`, "Godt at vide", (s.viden || []).join("\n"), 4)}</details>`).join("")}`;
      if (!this._lytter) {
        this._lytter = true;
        r.addEventListener("change", (e) => this._ret(e));
      }
    }
    _ret(e) {
      const sti = e.target?.dataset?.sti;
      if (!sti) return;
      const dele = sti.split(".");
      const sidste = dele.pop();
      const ny = kopi(this._k);
      const maal = dele.reduce((o, k) => o[k], ny.indhold);
      const t = e.target.value;
      maal[sidste] = ["trin", "ikke", "viden"].includes(sidste) ? t.split("\n").map((l) => l.trim()).filter(Boolean) : t.trim();
      const fejl = tjek(ny.indhold);
      if (lignerKode(null, t)) fejl.push("Det ligner en kode. Skriv kun, hvor den ligger.");
      e.target.setCustomValidity(fejl.join(" "));
      if (fejl.length) {
        e.target.reportValidity();
        return;
      }
      ny.indhold.opdateret = iDag();
      this._k = ny;
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: kopi(ny) }, bubbles: true, composed: true }));
    }
  };
  if (!customElements.get("husets-noedmappe")) customElements.define("husets-noedmappe", HusetsNoedmappe);
  if (!customElements.get("husets-noedmappe-editor")) customElements.define("husets-noedmappe-editor", HusetsNoedmappeEditor);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((k) => k.type === "husets-noedmappe")) {
    window.customCards.push({ type: "husets-noedmappe", name: "Husets nødmappe", description: "Hvad gør vi, når noget i huset svigter? Til skærm, telefon og papir.", preview: false });
  }
  console.info(`%c Husets nødmappe %c ${VERSION} `, "background:#b3261e;color:#fff;border-radius:3px 0 0 3px", "background:#14191e;color:#fff;border-radius:0 3px 3px 0");
})();
