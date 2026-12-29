/**
 * ZENTRALE KONFIGURATION
 * ======================
 * Alles, was Sie später ändern wollen (Name, Telefon, Preise, Fristen, Texte), steht NUR hier.
 * Nach einer Änderung: speichern, committen und pushen – Netlify baut die Seite automatisch neu.
 *
 * Stellen mit [ECKIGEN KLAMMERN] sind Platzhalter, die Sie selbst ausfüllen müssen.
 */

/** MARKE (Dach): der Name der Firma/Website. Der Freund des Betriebs: hilft bei Dienstplan, KI und Optimierung. */
export const marke = {
  name: "Betriebsfreund",
  slogan: "Der Freund Ihres Betriebs. Dienstplan, KI und Optimierung aus Köln.",
  /** Ein Satz, überall gleich verwendet (Website, llms.txt, Profile) */
  satz: "Betriebsfreund ist eine Dienstplan-App für kleine Betriebe in Köln, der Umgebung und ganz NRW, persönlich eingerichtet vom Gründer Daniel Odman aus Köln, ab 5 € pro Mitarbeiter und Monat, monatlich kündbar.",
};

/** PRODUKT: die Dienstplan-App. Ein Name für alles: Betriebsfreund (wie auf Flyer, Visitenkarte und in der App). */
export const produkt = {
  name: "Betriebsfreund",
  /** Titel-Tag der Startseite */
  titel: "Betriebsfreund: Dienstplan-App für Betriebe in Köln und NRW",
  /** Beschreibung für Google und Link-Vorschauen (max. 155 Zeichen) */
  beschreibung:
    "Dienstplan-App aus Köln für Betriebe in Köln, Umgebung und NRW, persönlich eingerichtet. Schichttausch, Krankmeldung, Urlaub. Monatlich kündbar.",
};

export const seite = {
  /** Endgültige Adresse der Website (ohne Schrägstrich am Ende). Auch in astro.config.mjs anpassen! */
  url: "https://betriebsfreund.de",
  sprache: "de",
};

export const kontakt = {
  vorname: "Daniel",
  /** Telefon, so wie es angezeigt wird  */
  telefon: "0174 7350533",
  /** WhatsApp-Nummer nur mit Ziffern, mit Ländervorwahl ohne + und ohne Null (49 = Deutschland) */
  whatsapp: "491747350533",
  whatsappText: "Hallo Daniel, ich interessiere mich für Betriebsfreund.",
  email: "betriebsfreund@gmail.com",
  /** Private Adresse, nur im Impressum zusätzlich genannt */
  emailPrivat: "daniel.odman05@gmail.com",
  ort: "Köln",
  /** Vollständige Anschrift (für Impressum und Footer) – Platzhalter aus dem Flyer */
  anschrift: "Ernstbergstraße 101, 50765 Köln",
  /** Zusage nach dem Formular */
  antwortFrist: "innerhalb von 24 Stunden",
};

/** Link zum Demo-Modus der App. Leer lassen, solange es ihn nicht gibt → Button führt dann zum Formular. */
export const demoUrl = ""; // bewusst leer: kein öffentlicher Link zur echten App auf der Website (Demo nur auf Anfrage)

export const preise = {
  /** Stand der Preisangaben (ISO-Datum). Bei jeder Preisänderung hier anpassen. Steht sichtbar auf der Preisseite. */
  stand: "2026-12-19",
  /** Aktion für ALLE Pakete. Nach "bis" blendet sich das Angebot automatisch aus (echter Countdown, kein Neustart). */
  gruender: {
    zeitraum: "Dezember",
    etikett: "Angebot bis Dezember",
    /** Ende des Angebots in deutscher Zeit. Dezember = Winterzeit = +01:00 */
    bis: "2026-12-31T23:59:59+01:00",
    kurzDatum: "31.12.",
  },
  /**
   * Die Pakete. Reihenfolge = Reihenfolge auf der Seite.
   * - gruender: Preis im Aktionszeitraum, regulaer: Preis danach.
   * - neukunde: späterer Preis ab Startdatum (vorbereitet; null = nicht benutzen).
   * - leistungen: die Häkchen-Liste. [BITTE PRÜFEN] Nur Zusagen eintragen, die Sie sicher halten können.
   */
  pakete: [
    {
      id: "basis",
      name: "Basis",
      untertitel: "Der Dienstplan für Ihren Betrieb",
      gruender: "5,55 €",
      regulaer: "50 €",
      bezug: "bei 10 Mitarbeitern",
      modell: { grund: 0, proMitarbeiter: 5, angebotFaktor: 5.55 / 50 }, // Basis regulär: 5 € je Mitarbeiter. Angebot: genau 5,55 € bei 10 Mitarbeitern (11,1 % vom Normalpreis)
      neukunde: { betrag: "59 €", ab: "2027-02-01T00:00:00+01:00", aktiv: false },
      hervorgehoben: false,
      leistungen: [
        "Alle App-Funktionen: Plan am Handy, Krankmeldung, Urlaub, Schichttausch",
        "KI-Vorschlag für offene Schichten und Regelprüfung",
        "Alle Mitarbeiter Ihres Betriebs",
        "Persönliche Einrichtung durch mich",
        "Support per Telefon und WhatsApp",
        "Daten in Deutschland (Frankfurt)",
      ],
    },
    {
      id: "premium",
      name: "Premium",
      untertitel: "Dienstplan und Hilfe im Alltag, damit der Betrieb leichter läuft",
      gruender: "10,00 €",
      regulaer: "90 €",
      bezug: "bei 10 Mitarbeitern",
      modell: { grund: 0, proMitarbeiter: 9, angebotFaktor: 1 / 9 }, // Premium: 9 € je Mitarbeiter, Angebot = ein Neuntel (1 € je Mitarbeiter)
      neukunde: { betrag: "", ab: "", aktiv: false },
      hervorgehoben: true,
      /** Entwurf: "Alles aus Basis" kommt automatisch dazu. [BITTE PRÜFEN] */
      leistungen: [
        "Wöchentliches Gespräch (bis zu 1 Std.): Was läuft gut, was lässt sich vereinfachen?",
        "Abläufe aufräumen: doppelte Listen, Zettel und endlose Nachrichten",
        "KI-Beratung für Ihren Alltag (z. B. Texte, Aushänge, Anfragen)",
        "Zahlen statt Bauchgefühl: einfache Auswertungen zu Stunden und Ausfällen",
        "Persönlich eingerichtete Vorlagen für Schichten und Bereiche",
        "Neue Wünsche zuerst: Sie sagen mir, was fehlt",
      ],
    },
  ],
  /** Regler auf der Preisseite: Mitarbeiterzahl */
  regler: { min: 3, max: 50, standard: 10 },
  /** Zusatz hinter dem Preis */
  zusatz: "pro Monat · monatlich kündbar",
  /** Obergrenze Mitarbeiter im Preis. null = keine Grenze nennen. [BITTE FESTLEGEN] */
  maxMitarbeiter: null as number | null,
  /** "kleinunternehmer" → „Gemäß § 19 UStG …“, "mwst" → „Alle Preise zzgl. MwSt.“ */
  steuer: "kleinunternehmer" as "kleinunternehmer" | "mwst",
};

export const steuerHinweis = {
  kleinunternehmer: "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.",
  mwst: "Alle Preise zzgl. MwSt.",
};

/**
 * Kundenstimmen (Phase 2). Solange die Liste leer ist, wird der Bereich NICHT angezeigt.
 * Bitte nur echte, freigegebene Zitate eintragen.
 */
export const kundenstimmen: { text: string; name: string; betrieb: string }[] = [];

/**
 * RECHNER "Was kostet Sie der Dienstplan heute?" – Annahmen und Formel (grobe Schätzung, bewusst vorsichtig):
 *
 *   Stunden pro Monat = (Mitarbeiter × planMinProMitarbeiterWoche / 60
 *                       + AusfälleProWoche × minProAusfall / 60) × wochenProMonat
 *   Kosten pro Monat  = Stunden pro Monat × Stundensatz
 *
 * Beispiel (Standardwerte): 10 Mitarbeiter, 3 Ausfälle/Woche → (10×12/60 + 3×30/60) × 4,33 ≈ 15 Std. ≈ 380 €
 */
export const rechner = {
  /** Minuten pro Mitarbeiter und Woche für Plan erstellen, anpassen, verteilen und Rückfragen */
  planMinProMitarbeiterWoche: 12,
  /** Minuten pro Ausfall oder Tausch (Anrufe, Nachrichten, Abstimmen, Plan ändern) */
  minProAusfall: 30,
  wochenProMonat: 4.33,
  /** Startwert Stundensatz in €: Mindestlohn als vorsichtige Untergrenze (2026: 13,90 €). Ihre Zeit ist meist mehr wert. */
  stundensatz: 13.9,
  mindestlohn: 13.9,
  /** Aufteilung der Ausfall-Zeit auf drei Tätigkeiten (Summe = 1). Nur eine Schätzung für die Grafik. */
  ausfallAufteilung: [
    { name: "Anrufe und Nachrichten", anteil: 0.5 },
    { name: "Plan umbauen und neu verteilen", anteil: 0.3 },
    { name: "Nachfragen und Absprachen", anteil: 0.2 },
  ],
  standardMitarbeiter: 10,
  standardAusfaelle: 3,
};

/**
 * Weitere Leistungen neben dem Dienstplan (Bereich "Mehr als Dienstplan").
 * [BITTE PRÜFEN] Das ist ein Entwurf – bitte nur eintragen, was Sie wirklich anbieten wollen.
 */
export const weitereLeistungen = [
  { titel: "Abläufe aufräumen", text: "Wir schauen gemeinsam, wo im Alltag Zeit versickert: doppelte Listen, Zettel, endlose Nachrichten. Dann machen wir es einfacher." },
  { titel: "KI im Alltag", text: "Texte, Anfragen und Auswertungen schneller erledigen, mit KI-Werkzeugen, die zu Ihrem Betrieb passen. Verständlich erklärt und datensparsam." },
  { titel: "Zahlen statt Bauchgefühl", text: "Einfache Auswertungen: Wo laufen Stunden auf, wann ist viel los, was lohnt sich? Klar dargestellt, ohne Datenfriedhof." },
];

/**
 * KENNZAHLEN (Band unter dem Hero). Ehrlich: Die Zeitersparnis ist ein RECHENBEISPIEL, keine Messung.
 * Sie wird aus den Annahmen des Rechners (oben) berechnet: Betrieb mit standardMitarbeiter und standardAusfaelle,
 * davon entfällt der Anteil "ersparnisAnteil" (Anrufe, Abstimmung, Plan neu schreiben).
 * Wenn Sie echte Erfahrungswerte von Kunden haben, hier anpassen.
 */
export const kennzahlen = {
  ersparnisAnteil: 0.5,
};

/** Rechtlicher Platzhalter-Hinweis, der auf den Rechtsseiten erscheint */
export const rechtHinweis = "[BITTE AUSFÜLLEN / RECHTLICH PRÜFEN LASSEN]";

/** Netlify Analytics (serverseitig, ohne Cookies). Standardmäßig AUS – wird in Netlify selbst aktiviert, nicht hier. */
export const analytics = { netlify: false };

/* ---------- Abgeleitete Werte (nicht ändern) ---------- */
export const telHref = "tel:+49" + kontakt.telefon.replace(/\D/g, "").replace(/^0/, "");
export const whatsappHref = `https://wa.me/${kontakt.whatsapp}?text=${encodeURIComponent(kontakt.whatsappText)}`;
export const mailHref = `mailto:${kontakt.email}`;
export const demoLink = demoUrl || "/kontakt";
export const demoLinkExtern = Boolean(demoUrl);

/** Ist der Gründerpreis zum Zeitpunkt des Seitenbaus noch gültig? (Der Browser prüft zusätzlich live.) */
export const gruenderAktivBeimBau = Date.now() < Date.parse(preise.gruender.bis);
