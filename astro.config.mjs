// Astro-Konfiguration. Die Adresse der Seite (für kanonische Links, Sitemap) steht in src/config.ts → seite.url.
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://betriebsfreund.de", // MUSS mit src/config.ts → seite.url übereinstimmen
  output: "static",
  trailingSlash: "never",
  build: { format: "file" }, // /demo statt /demo/index.html → saubere URLs auch ohne Weiterleitung
  compressHTML: true,
  integrations: [sitemap({
      filter: (u) => !/\/(danke|demo|404)$/.test(u.replace(/\/$/, "")),
      lastmod: new Date(),
      changefreq: "monthly",
      serialize(item) { item.priority = item.url === "https://betriebsfreund.de/" ? 1 : /dienstplan-koeln|preise|funktionen/.test(item.url) ? 0.9 : 0.7; return item; },
    })],
});
