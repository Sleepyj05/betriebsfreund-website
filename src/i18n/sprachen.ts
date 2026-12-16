// Fremdsprachige Fassungen der Seite. Die Liste steuert die Links in der Fußzeile;
// gebaut werden die Sprachen von tools/i18n.mjs, sobald src/i18n/<code>.json vorhanden ist.
export const SPRACHEN = [
  { c: "en", name: "English" },
  { c: "ru", name: "Русский" },
  { c: "tr", name: "Türkçe" },
];

// Rechtstexte bleiben deutsch.
export const nurDeutsch = (pfad: string) => ["/datenschutz", "/agb", "/impressum"].includes(pfad) || pfad.startsWith("/google");

export const sprachPfad = (code: string, pfad: string) => (pfad === "/" ? `/${code}/` : `/${code}${pfad}`);

export const seitenPfad = (url: URL) => url.pathname.replace(/index\.html$/, "").replace(/\.html$/, "").replace(/\/$/, "") || "/";
