// Englische Version: erzeugt nach "astro build" aus dist/*.html die Seiten unter dist/en/.
// Texte stehen in src/i18n/en.json (Schlüssel = deutscher Text, Wert = englischer Text, übersetzt mit DeepL).
// Was nicht im Wörterbuch steht, bleibt deutsch und wird gemeldet.
//
// Aufruf:
//   node tools/en.mjs            -> dist/en/ erzeugen (im Build)
//   node tools/en.mjs extract X  -> alle deutschen Texte (noch ohne Übersetzung) nach X (JSON-Liste) schreiben
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, copyFileSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const SITE = "https://betriebsfreund.de";
// Rechtstexte und Prüfdatei bleiben deutsch und werden nicht übersetzt.
const NICHT = new Set(["datenschutz", "agb", "impressum"]);
const NICHT_DATEI = (n) => n.startsWith("google") || NICHT.has(n.replace(/\.html$/, ""));

const INLINE = new Set(["a", "b", "strong", "em", "i", "span", "br", "small", "mark", "sup", "sub", "time", "q", "u", "abbr", "code", "kbd", "s", "wbr", "img", "cite", "del", "ins"]);
const VOID = new Set(["meta", "link", "img", "br", "hr", "input", "source", "wbr", "area", "base", "col", "embed", "track", "param"]);
const TEXT_ATTR = ["alt", "placeholder", "aria-label", "title", "aria-description", "data-label", "data-text"];
const LD_SKIP = new Set(["@context", "@type", "url", "@id", "sameAs", "image", "logo", "telephone", "email", "inLanguage", "item", "dateModified", "datePublished", "priceCurrency", "price", "mainEntityOfPage"]);

const dekodiere = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp|shy|ndash|mdash);/gi, (m, e) => {
    const l = e.toLowerCase();
    if (l[0] === "#") return String.fromCodePoint(l[1] === "x" ? parseInt(l.slice(2), 16) : parseInt(l.slice(1), 10));
    return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", shy: "­", ndash: "–", mdash: "—" }[l];
  });
const kodiereText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const kodiereAttr = (s) => kodiereText(s).replace(/"/g, "&quot;");
const hatBuchstaben = (s) => /[A-Za-zÄÖÜäöüß]{2,}/.test(s);
const norm = (s) => s.replace(/\s+/g, " ").trim();

function tokenisiere(html) {
  const re = /<!--[\s\S]*?-->|<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>|<!doctype[^>]*>|<\/?[a-zA-Z][^>]*>|[^<]+|</gi;
  const t = [];
  let m;
  while ((m = re.exec(html))) {
    const raw = m[0];
    if (raw.startsWith("<!--")) t.push({ k: "kom", raw });
    else if (m[1]) t.push({ k: m[1].toLowerCase() === "svg" ? "svg" : "roh", name: m[1].toLowerCase(), raw });
    else if (/^<!doctype/i.test(raw)) t.push({ k: "kom", raw });
    else if (raw[0] === "<" && raw.length > 1) {
      const zu = raw[1] === "/";
      const name = /^<\/?([a-zA-Z][\w:-]*)/.exec(raw)[1].toLowerCase();
      t.push({ k: zu ? "zu" : "auf", name, raw, leer: !zu && (VOID.has(name) || /\/>$/.test(raw)) });
    } else t.push({ k: "text", raw });
  }
  return t;
}

// Attribute lesen: { name: [Wert, Start, Ende] }
function attrs(raw) {
  const out = {};
  const re = /\s([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m;
  const innen = raw.replace(/^<[^\s>/]+/, "");
  const off = raw.length - innen.length;
  while ((m = re.exec(innen))) {
    const wert = m[2] ?? m[3] ?? m[4];
    if (wert !== undefined) out[m[1].toLowerCase()] = { wert, start: off + m.index, ende: off + m.index + m[0].length, quote: m[2] !== undefined ? '"' : m[3] !== undefined ? "'" : "" };
  }
  return out;
}

function setzeAttr(raw, name, neu) {
  const a = attrs(raw)[name];
  if (!a) return raw;
  const von = raw.slice(a.start, a.ende);
  const kopf = von.slice(0, von.indexOf("=") + 1);
  return raw.slice(0, a.start) + kopf + '"' + kodiereAttr(neu) + '"' + raw.slice(a.ende);
}

// Plain-Texte aus Attributen (und Meta-Inhalten) eines Start-Tags
function attrTexte(tok) {
  const a = attrs(tok.raw);
  const liste = [];
  const namen = [...TEXT_ATTR];
  if (tok.name === "meta") {
    const n = (a.name?.wert || a.property?.wert || "").toLowerCase();
    if (["description", "og:title", "og:description", "og:image:alt", "twitter:title", "twitter:description", "twitter:image:alt"].includes(n)) namen.push("content");
  }
  for (const n of namen) if (a[n]) liste.push(n);
  return liste.map((n) => [n, dekodiere(a[n].wert)]);
}

// Läufe aus Text und Inline-Tags. Zwei Elemente auf oberster Ebene direkt nebeneinander (z. B. Menülinks) sind getrennte Läufe.
function laeufe(tokens) {
  const result = [];
  let lauf = [];
  let tiefe = 0;
  let letzteEbene0Ende = false; // zuletzt war ein Element auf Ebene 0 abgeschlossen (nur Leerraum seitdem)
  const spuele = () => {
    if (lauf.length) result.push(lauf);
    lauf = [];
    tiefe = 0;
    letzteEbene0Ende = false;
  };
  tokens.forEach((tok, i) => {
    const el = (tok.k === "auf" || tok.k === "zu") && INLINE.has(tok.name);
    const inl = tok.k === "text" || tok.k === "svg" || tok.k === "kom" || el;
    if (!inl) return spuele();
    if (tok.k === "text") {
      if (tok.raw.trim()) letzteEbene0Ende = false;
    } else if (tok.k === "auf" && !tok.leer) {
      if (tiefe === 0 && letzteEbene0Ende) spuele();
      tiefe++;
    } else if (tok.k === "auf" || tok.k === "svg") {
      if (tiefe === 0 && letzteEbene0Ende) spuele();
      if (tiefe === 0) letzteEbene0Ende = tok.k === "auf";
    } else if (tok.k === "zu") {
      tiefe = Math.max(0, tiefe - 1);
      if (tiefe === 0) letzteEbene0Ende = true;
    }
    lauf.push(i);
  });
  spuele();
  return result;
}

// Lauf -> Schlüssel mit <x1>…</x1>; liefert null, wenn kein Text oder unausgewogen.
function bauSchluessel(tokens, idxs) {
  let von = 0;
  let bis = idxs.length;
  // Unpaarige Tags am Rand (z. B. ein <span>, dessen Inhalt in einem Block-Element weitergeht) gehören nicht zum Text.
  const offen = [];
  const gepaart = new Set();
  idxs.forEach((ix) => {
    const t = tokens[ix];
    if (t.k === "auf" && !t.leer) offen.push(ix);
    else if (t.k === "zu") {
      const o = offen.pop();
      if (o !== undefined) { gepaart.add(o); gepaart.add(ix); }
    }
  });
  const unpaar = (ix) => { const t = tokens[ix]; return (t.k === "auf" && !t.leer && !gepaart.has(ix)) || (t.k === "zu" && !gepaart.has(ix)); };
  while (von < bis && (unpaar(idxs[von]) || (tokens[idxs[von]].k === "text" && !tokens[idxs[von]].raw.trim()))) von++;
  while (bis > von && (unpaar(idxs[bis - 1]) || (tokens[idxs[bis - 1]].k === "text" && !tokens[idxs[bis - 1]].raw.trim()))) bis--;
  // Umschließende Inline-Tags abschälen, wenn sie den ganzen Lauf umfassen
  for (;;) {
    while (von < bis && tokens[idxs[von]].k === "text" && !tokens[idxs[von]].raw.trim()) von++;
    while (bis > von && tokens[idxs[bis - 1]].k === "text" && !tokens[idxs[bis - 1]].raw.trim()) bis--;
    if (bis - von >= 2 && tokens[idxs[von]].k === "auf" && !tokens[idxs[von]].leer && tokens[idxs[bis - 1]].k === "zu" && tokens[idxs[bis - 1]].name === tokens[idxs[von]].name) {
      let tiefe = 0;
      let ganz = true;
      for (let q = von; q < bis; q++) {
        const t = tokens[idxs[q]];
        if (t.k === "auf" && !t.leer && t.name === tokens[idxs[von]].name) tiefe++;
        if (t.k === "zu" && t.name === tokens[idxs[von]].name) tiefe--;
        if (tiefe === 0 && q < bis - 1) { ganz = false; break; }
      }
      if (ganz) { von++; bis--; continue; }
    }
    break;
  }
  let schl = "";
  let n = 0;
  const stapel = [];
  const platz = []; // [{n, idx}] in Reihenfolge
  let buchstaben = false;
  for (let q = von; q < bis; q++) {
    const t = tokens[idxs[q]];
    if (t.k === "text") {
      const d = dekodiere(t.raw);
      if (hatBuchstaben(d)) buchstaben = true;
      schl += d;
    } else if (t.k === "kom") continue;
    else if (t.k === "svg" || (t.k === "auf" && t.leer)) { n++; platz.push({ n, idx: idxs[q] }); schl += `<x${n}/>`; }
    else if (t.k === "auf") { n++; stapel.push(n); platz.push({ n, idx: idxs[q] }); schl += `<x${n}>`; }
    else if (t.k === "zu") {
      const o = stapel.pop();
      if (o === undefined) return null;
      platz.push({ n: o, idx: idxs[q], zu: true });
      schl += `</x${o}>`;
    }
  }
  if (!buchstaben || stapel.length) return null;
  const roh = schl;
  const lead = /^\s*/.exec(roh)[0];
  const trail = /\s*$/.exec(roh)[0];
  return { schluessel: norm(roh), von, bis, idxs, platz, lead: lead ? " " : "", trail: trail ? " " : "" };
}

function tagsEinesTexts(s) {
  return [...s.matchAll(/<(\/?)x(\d+)(\/?)>/g)].map((m) => `${m[1]}${m[2]}${m[3]}`).sort().join(",");
}

function sammle(html, wb, meldungen, name) {
  const tokens = tokenisiere(html);
  const schl = [];
  // Attribute
  for (const tok of tokens) if (tok.k === "auf") for (const [, w] of attrTexte(tok)) if (hatBuchstaben(w)) schl.push(norm(w));
  // Läufe
  for (const idxs of laeufe(tokens)) {
    const u = bauSchluessel(tokens, idxs);
    if (u) schl.push(u.schluessel);
  }
  // JSON-LD
  for (const tok of tokens) if (tok.k === "roh" && /ld\+json/.test(tok.raw)) {
    try {
      const j = JSON.parse(/>([\s\S]*)<\/script>/i.exec(tok.raw)[1]);
      walkLd(j, (s) => { if (hatBuchstaben(s) && /\s/.test(s)) schl.push(norm(s)); return s; });
    } catch (e) { meldungen.push(`${name}: JSON-LD nicht lesbar`); }
  }
  return schl;
}

function walkLd(o, f) {
  if (typeof o === "string") return f(o);
  if (Array.isArray(o)) return o.map((x) => walkLd(x, f));
  if (o && typeof o === "object") {
    const r = {};
    for (const [k, v] of Object.entries(o)) r[k] = LD_SKIP.has(k) ? v : walkLd(v, f);
    return r;
  }
  return o;
}

function seiten() {
  return readdirSync(DIST).filter((n) => n.endsWith(".html") && !NICHT_DATEI(n));
}

const pfadZu = (datei) => (datei === "index.html" ? "/" : "/" + datei.replace(/\.html$/, ""));
const aufEn = (pfad) => (pfad === "/" ? "/en/" : "/en" + pfad);

function exportiere(ziel) {
  const alle = new Set();
  const m = [];
  for (const n of seiten()) for (const s of sammle(readFileSync(join(DIST, n), "utf8"), null, m, n)) alle.add(s);
  const liste = [...alle];
  writeFileSync(ziel, JSON.stringify(liste, null, 0));
  console.log(`${liste.length} Texte, ${liste.reduce((a, s) => a + s.length, 0)} Zeichen -> ${ziel}`);
  m.forEach((x) => console.warn(x));
}

if (process.argv[2] === "extract") {
  exportiere(process.argv[3] || "/tmp/en/units.json");
  process.exit(0);
}

// ---------- Bau ----------
const woerterbuch = JSON.parse(readFileSync("src/i18n/en.json", "utf8"));
const fehlend = new Map();
const kaputt = [];
const hole = (de, ort) => {
  const en = woerterbuch[de];
  if (en === undefined) { fehlend.set(de, ort); return null; }
  return en;
};

const seitenListe = seiten();
const uebersetzt = new Set(seitenListe.map(pfadZu));

function linkAufEn(href) {
  if (!href || !href.startsWith("/") || href.startsWith("//")) return href;
  const m = /^([^?#]*)(.*)$/.exec(href);
  let p = m[1].replace(/\.html$/, "").replace(/\/index$/, "/") || "/";
  if (p.length > 1) p = p.replace(/\/$/, "");
  if (uebersetzt.has(p) || p === "/") return aufEn(p) + m[2];
  return href;
}

function bauSeite(datei) {
  const html = readFileSync(join(DIST, datei), "utf8");
  const pfad = pfadZu(datei);
  const tokens = tokenisiere(html);

  // 1. Attribute
  for (const tok of tokens) {
    if (tok.k !== "auf") continue;
    for (const [n, w] of attrTexte(tok)) {
      if (!hatBuchstaben(w)) continue;
      const en = hole(norm(w), datei);
      if (en !== null) tok.raw = setzeAttr(tok.raw, n, en);
    }
  }

  // 2. Läufe aus Text und Inline-Tags
  const ersetzt = new Map(); // tokenindex -> neuer Rohtext
  for (const idxs of laeufe(tokens)) {
    const u = bauSchluessel(tokens, idxs);
    if (!u) continue;
    const en = hole(u.schluessel, datei);
    if (en === null) continue;
    if (tagsEinesTexts(en) !== tagsEinesTexts(u.schluessel)) { kaputt.push(`${datei}: Tags passen nicht: ${u.schluessel.slice(0, 70)}`); continue; }
    const raws = new Map(u.platz.filter((p) => !p.zu).map((p) => [p.n, tokens[p.idx].raw]));
    const zus = new Map(u.platz.filter((p) => p.zu).map((p) => [p.n, tokens[p.idx].raw]));
    const teile = en.split(/(<\/?x\d+\/?>)/);
    const ausgabe = teile
      .map((t) => {
        const mm = /^<(\/?)x(\d+)(\/?)>$/.exec(t);
        if (!mm) return kodiereText(t);
        return mm[1] ? zus.get(+mm[2]) : raws.get(+mm[2]);
      })
      .join("");
    // Erster und letzter Token des gekürzten Laufs: alles dazwischen ersetzen
    const ersterIdx = u.idxs[u.von];
    const letzterIdx = u.idxs[u.bis - 1];
    for (let q = u.von; q < u.bis; q++) ersetzt.set(u.idxs[q], q === u.von ? u.lead + ausgabe + u.trail : "");
    void ersterIdx; void letzterIdx;
  }

  // 3. JSON-LD
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok.k !== "roh" || !/ld\+json/.test(tok.raw)) continue;
    const m = /^(<script[^>]*>)([\s\S]*)(<\/script>)$/i.exec(tok.raw);
    try {
      const j = walkLd(JSON.parse(m[2]), (s) => {
        if (!(hatBuchstaben(s) && /\s/.test(s))) return s;
        const en = hole(norm(s), datei + " (JSON-LD)");
        return en ?? s;
      });
      const text = JSON.stringify(j, (k, v) => (typeof v === "string" ? v.replace(/https:\/\/betriebsfreund\.de(\/[^"\s]*)?/g, (all, p) => (p === undefined || p === "/" ? SITE + "/en/" : uebersetzt.has(p.replace(/\.html$/, "")) ? SITE + aufEn(p.replace(/\.html$/, "")) : all)) : v));
      tok.raw = m[1] + text.replace(/</g, "\\u003c") + m[3];
    } catch (e) { kaputt.push(`${datei}: JSON-LD`); }
  }

  // 4. Zusammensetzen mit Anpassungen an Kopf und Links
  let aus = tokens.map((t, i) => (ersetzt.has(i) ? ersetzt.get(i) : t.raw));
  let seite = aus.join("");
  seite = seite.replace(/^(<!DOCTYPE html>\s*<html[^>]*?) lang="de"/i, '$1 lang="en"');
  seite = seite.replace(/(<meta property="og:locale" content=")de_DE(")/, "$1en_US$2");
  seite = seite.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${SITE}${aufEn(pfad)}$2`);
  seite = seite.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}${aufEn(pfad)}$2`);
  seite = seite.replace(/(<script id="Cookiebot")/, '$1 data-culture="EN"');
  seite = seite.replace(/<a\b[^>]*>/g, (tag) => {
    const a = attrs(tag).href;
    if (!a) return tag;
    const neu = linkAufEn(dekodiere(a.wert));
    return neu === dekodiere(a.wert) ? tag : setzeAttr(tag, "href", neu);
  });
  seite = seite.replace(/<form\b[^>]*>/g, (tag) => {
    const a = attrs(tag).action;
    if (!a) return tag;
    const neu = linkAufEn(dekodiere(a.wert));
    return neu === dekodiere(a.wert) ? tag : setzeAttr(tag, "action", neu);
  });
  // Assistent-Daten (JSON im Attribut): Fragen und Antworten übersetzen
  seite = seite.replace(/data-bot="([^"]*)"/, (m, wert) => {
    try {
      const json = JSON.parse(wert.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"));
      const t = (x) => (typeof x === "string" && JS.exact[x] != null ? JS.exact[x] : x);
      for (const th of json.themen || []) {
        th.f = t(th.f);
        th.a = (th.a || []).map(t);
        (th.links || []).forEach((l) => { l.t = t(l.t); });
      }
      json.frist = t(json.frist);
      const roh = JSON.stringify(json).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      return `data-bot="${roh}"`;
    } catch { return m; }
  });
  seite = seite.replace("</body>", '<script src="/en-runtime.js" defer></script></body>');
  // Sprachwahl im Kopf: aktive Sprache und Ziele auf der englischen Seite
  seite = seite.replace(/(<div class="sprache" data-sprachwahl[^>]*>)([\s\S]*?)(<\/div>)/g, (m, auf, inner, zu) => {
    const svg = (inner.match(/<svg[\s\S]*?<\/svg>/) || [""])[0];
    return auf.replace(/aria-label="[^"]*"/, 'aria-label="Language"') + svg + `<a href="${pfad}" lang="de" hreflang="de" title="Deutsch">DE</a><a href="${aufEn(pfad)}" lang="en" hreflang="en" aria-current="true" title="English">EN</a>` + zu;
  });
  // Sprachumschalter: zeigt auf die deutsche Seite
  seite = seite.replace(/<a\b[^>]*data-sprache[^>]*>[\s\S]*?<\/a>/g, (tag) => {
    const a = attrs(tag.match(/^<a\b[^>]*>/)[0]);
    void a;
    return tag.replace(/href="[^"]*"/, `href="${pfad}"`).replace(/hreflang="[^"]*"/, 'hreflang="de"').replace(/(?<![a-z])lang="[^"]*"/, 'lang="de"').replace(/>[^<]*<\/a>$/, ">Deutsch</a>");
  });
  return seite;
}

function hreflangs(pfad) {
  const de = SITE + (pfad === "/" ? "/" : pfad);
  const en = SITE + aufEn(pfad);
  return `<link rel="alternate" hreflang="de" href="${de}"><link rel="alternate" hreflang="en" href="${en}"><link rel="alternate" hreflang="x-default" href="${de}">`;
}

const JS = existsSync("src/i18n/en-js.json") ? JSON.parse(readFileSync("src/i18n/en-js.json", "utf8")) : { exact: {}, pattern: {}, tage: {} };
if (existsSync("tools/en-runtime.js")) writeFileSync(join(DIST, "en-runtime.js"), readFileSync("tools/en-runtime.js", "utf8").replace("__DICT__", JSON.stringify(JS)));
if (!existsSync("src/i18n/en.json")) { console.error("src/i18n/en.json fehlt"); process.exit(1); }
mkdirSync(join(DIST, "en"), { recursive: true });
for (const datei of seitenListe) {
  const pfad = pfadZu(datei);
  const en = bauSeite(datei).replace("</head>", hreflangs(pfad) + "</head>");
  writeFileSync(join(DIST, "en", datei), en);
  // deutsche Seite bekommt die Gegenstücke ebenfalls
  const dePfad = join(DIST, datei);
  const de = readFileSync(dePfad, "utf8");
  if (!de.includes('hreflang="en"')) writeFileSync(dePfad, de.replace("</head>", hreflangs(pfad) + "</head>"));
}

// Sitemap ergänzen
const smPfad = join(DIST, "sitemap-0.xml");
if (existsSync(smPfad)) {
  let sm = readFileSync(smPfad, "utf8");
  const neue = seitenListe
    .filter((d) => !/danke|404/.test(d))
    .map((d) => `<url><loc>${SITE}${aufEn(pfadZu(d))}</loc></url>`)
    .join("");
  if (!sm.includes("/en/")) sm = sm.replace("</urlset>", neue + "</urlset>");
  writeFileSync(smPfad, sm);
}

console.log(`Englisch: ${seitenListe.length} Seiten erzeugt, ${fehlend.size} Texte ohne Übersetzung, ${kaputt.length} Fehler`);
if (fehlend.size) { for (const [k, v] of [...fehlend].slice(0, 15)) console.warn(`  fehlt (${v}): ${k.slice(0, 90)}`); }
kaputt.slice(0, 15).forEach((x) => console.warn("  " + x));
if (process.env.EN_STRENG && (fehlend.size || kaputt.length)) process.exit(1);
