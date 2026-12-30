// Nach "astro build": Content-Security-Policy erzeugen und in dist/_headers schreiben.
// Erlaubt sind nur Skripte von dieser Seite und die Inline-Skripte, die gerade gebaut wurden (per SHA-256-Hash).
// So bleibt die CSP streng und bricht trotzdem nicht, wenn sich ein Inline-Skript ändert.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const DIST = "dist";
const dateien = [];
(function sammeln(ordner) {
  for (const n of readdirSync(ordner)) {
    const p = join(ordner, n);
    if (statSync(p).isDirectory()) sammeln(p); else if (p.endsWith(".html")) dateien.push(p);
  }
})(DIST);

const hashes = new Set();
for (const f of dateien) {
  const html = readFileSync(f, "utf8");
  for (const m of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1];
    if (/\bsrc=/.test(attrs)) continue;
    // Datenblöcke (JSON) werden nicht ausgeführt und brauchen keine Freigabe
    const typ = /type="([^"]+)"/.exec(attrs)?.[1];
    if (typ && typ !== "module" && typ !== "text/javascript") continue;
    hashes.add(`'sha256-${createHash("sha256").update(m[2], "utf8").digest("base64")}'`);
  }
}

// Cookiebot (Einwilligungsbanner): nur diese Adressen zusätzlich erlaubt
const COOKIEBOT_SKRIPT = "https://consent.cookiebot.com https://consentcdn.cookiebot.com";
const COOKIEBOT_BILD = "https://imgsct.cookiebot.com https://consent.cookiebot.com https://consentcdn.cookiebot.com";

// Microsoft Clarity (nur nach Einwilligung für Statistik geladen)
const CLARITY_SKRIPT = "https://www.clarity.ms https://scripts.clarity.ms";
const CLARITY_VERBINDUNG = "https://*.clarity.ms https://c.bing.com";
const CLARITY_BILD = "https://*.clarity.ms https://c.bing.com";

const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].sort().join(" ")} ${COOKIEBOT_SKRIPT} ${CLARITY_SKRIPT}`.trim(),
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: ${COOKIEBOT_BILD} ${CLARITY_BILD}`,
  "font-src 'self'",
  `connect-src 'self' ${COOKIEBOT_SKRIPT} ${CLARITY_VERBINDUNG}`,
  "form-action 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const ziel = join(DIST, "_headers");
const vorher = existsSync(ziel) ? readFileSync(ziel, "utf8") + "\n" : "";
writeFileSync(ziel, `${vorher}/*\n  Content-Security-Policy: ${csp}\n`);
console.log(`CSP geschrieben: ${hashes.size} Inline-Skripte freigegeben, ${dateien.length} Seiten geprüft`);
