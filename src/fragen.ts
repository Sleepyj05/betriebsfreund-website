// Häufige Fragen: eine Quelle für den FAQ-Bereich der Startseite und den Assistenten unten rechts.
// Antworten nur so, wie die App es wirklich kann.
import { preise } from "./config";

export const fragen = [
  { id: "app", f: "Brauchen meine Mitarbeiter eine App aus dem App Store?", a: "Nein. Die App läuft im Browser und lässt sich mit einem Tipp auf den Startbildschirm legen. Nichts zu installieren." },
  { id: "daten", f: "Wo liegen die Daten?", a: "Auf Servern in Frankfurt am Main. Die DSGVO wird beachtet, einen Auftragsverarbeitungsvertrag bekommen Sie dazu." },
  { id: "start", f: "Wie schnell bin ich startklar?", a: "Ich richte alles gemeinsam mit Ihnen ein: Team, Schichten, Einladungen. Meist geht das am selben Tag." },
  { id: "danach", f: "Was passiert nach dem Angebot?", a: `Danach kostet Basis 5 € pro Mitarbeiter und Monat (bei 10 Mitarbeitern ${preise.pakete[0].regulaer}) und Premium 9 € pro Mitarbeiter und Monat (bei 10 Mitarbeitern ${preise.pakete[1].regulaer}). Monatlich kündbar, keine Mindestlaufzeit.` },
  { id: "arbzg", f: "Prüft die App wirklich das Arbeitszeitgesetz?", a: "Als Hinweis und Warnung: zu kurze Ruhezeiten, fehlende Pausen, zu lange Tage, Minijob-Grenze. Die Verantwortung bleibt beim Arbeitgeber. Keine Rechtsberatung." },
  { id: "kuendigen", f: "Kann ich kündigen und meine Daten mitnehmen?", a: "Ja, jederzeit zum Monatsende. Plan und Teamdaten lassen sich als Tabelle exportieren." },
  { id: "schichtplan", f: "Kann ich damit einen Schichtplan oder Dienstplan erstellen?", a: "Ja. Sie legen Schichten an, planen Ihr Team ein und veröffentlichen den Plan. Jeder Mitarbeiter sieht ihn sofort am Handy. Krankmeldung, Schichttausch und Urlaub laufen über dieselbe App." },
  { id: "koeln", f: "Für welche Betriebe in Köln ist die Dienstplan-App gedacht?", a: "Für Betriebe mit Schichten und wechselnden Zeiten: Gastronomie, Einzelhandel, Friseure, Hotels, Pflegedienste und Dienstleister. Ich sitze in Köln und richte die App gemeinsam mit Ihnen ein." },
];
