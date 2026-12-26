// Meldet alle Seiten der Sitemap an IndexNow (Bing, Yandex u. a.; Bing speist ChatGPT und Copilot).
// Nach jedem Deploy ausführen: npm run indexnow   (die Seite muss schon online sein, der Schlüssel liegt unter /<schluessel>.txt)
import { readFileSync, readdirSync } from "node:fs";

const HOST = "betriebsfreund.de";
const KEY = "6b7cf3e71038ed93621d404dfc0d45c3";
const dateien = readdirSync("dist").filter((f) => /^sitemap-\d+\.xml$/.test(f));
if (!dateien.length) { console.error("dist/sitemap-0.xml fehlt: erst npm run build ausführen."); process.exit(1); }
const urls = dateien.flatMap((f) => [...readFileSync("dist/" + f, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
const antwort = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} Adressen gemeldet, Antwort ${antwort.status} (200/202 = angenommen)`);
