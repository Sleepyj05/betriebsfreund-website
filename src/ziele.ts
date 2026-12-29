// Branchenseiten für die Suche (SEO). Eine Quelle für Seitentitel, Texte und FAQ.
// Regel: Nur Funktionen nennen, die die App wirklich hat. Preise nicht hier festschreiben, sie stehen auf der Startseite.

export interface Ziel {
  slug: string;
  /** Seitentitel für Google, möglichst unter 60 Zeichen */
  titel: string;
  /** Beschreibung für Google, möglichst unter 155 Zeichen */
  beschreibung: string;
  kicker: string;
  h1: string;
  lead: string;
  brotkrumen: string;
  paare: { p: string; l: string }[];
  kartenTitel: string;
  karten: { t: string; x: string }[];
  fragen: { f: string; a: string }[];
}

const gemeinsamFragen = {
  einrichtung: { f: "Wer richtet mir die Dienstplan-App ein?", a: "Daniel Odman, der Gründer von Betriebsfreund, richtet die App persönlich für Sie ein, meist noch am selben Tag. Sie sprechen direkt mit ihm, per WhatsApp, Telefon oder Video, auf Wunsch auch vor Ort in Köln und Umgebung. Das gilt für Betriebe in ganz NRW. Es gibt kein Callcenter." },
  hardware: { f: "Brauche ich dafür neue Geräte?", a: "Nein. Ihre Mitarbeiter nutzen ihr Handy, Sie ein Handy, Tablet oder einen Laptop mit Browser. Eine App aus dem App Store ist nicht nötig, die App lässt sich mit einem Tipp auf den Startbildschirm legen." },
  preis: { f: "Was kostet die Dienstplan-App?", a: "Der Preis richtet sich nach der Zahl Ihrer Mitarbeiter und ist monatlich kündbar. Die aktuellen Preise und das Angebot stehen auf der Startseite im Abschnitt Preise." },
};

export const ziele: Ziel[] = [
  {
    slug: "dienstplan-koeln",
    titel: "Dienstplan-App Köln mit persönlicher Einrichtung | Betriebsfreund",
    beschreibung: "Dienstplan-App aus Köln für Köln, Umgebung und NRW: Ich richte sie persönlich für Ihren Betrieb ein, auf Wunsch vor Ort. Monatlich kündbar.",
    kicker: "Dienstplan-App aus Köln",
    h1: "Dienstplan für Betriebe in Köln und NRW, persönlich eingerichtet",
    lead: "Betriebsfreund ist eine Dienstplan-App für kleine Betriebe mit Schichten. Für Betriebe in Köln, der Umgebung und ganz NRW. Der Unterschied zu großen Anbietern: Sie bekommen keinen Vertreter und keine Warteschleife, sondern den Gründer aus Köln. Er richtet alles für Sie ein, meist noch am selben Tag.",
    brotkrumen: "Dienstplan Köln",
    paare: [
      { p: "Ich habe keine Zeit, mich in eine neue Software einzuarbeiten.", l: "Sie müssen es nicht. Ich richte Team, Schichten und Regeln für Sie ein, und Sie sehen am Handy, wie es läuft." },
      { p: "Bei großen Anbietern lande ich in der Warteschleife.", l: "Bei Betriebsfreund schreiben oder rufen Sie den an, der die App gebaut hat." },
      { p: "Der Plan hängt als Foto im Gruppenchat, und jeder hat eine andere Version.", l: "Ein Plan, immer aktuell, auf dem Handy Ihres Teams. Krankmeldung und Schichttausch laufen in der App." },
    ],
    kartenTitel: "Was Sie von einem lokalen Helfer erwarten können",
    karten: [
      { t: "Persönliche Einrichtung", x: "Ich lege Ihr Team, Ihre Schichten und Ihre Qualifikationen mit Ihnen an, meist noch am selben Tag." },
      { t: "Erreichbar per WhatsApp und Telefon", x: "Fragen beantworte ich selbst, nicht ein Callcenter." },
      { t: "Auf Wunsch vor Ort in Köln und Umgebung", x: "Ich komme gern kurz vorbei und zeige Ihnen in 5 Minuten am Handy, wie der Plan läuft." },
      { t: "Schichttausch und Krankmeldung", x: "Ihr Team fragt in der App an, Sie geben mit einem Tipp frei. Ersatz sehen Sie sofort." },
      { t: "Warnung bei Regelverstößen", x: "Ruhezeit, Pausen, Tageslänge, Minijob-Grenze. Als Hinweis, die Verantwortung bleibt bei Ihnen. Keine Rechtsberatung." },
      { t: "Läuft im Browser", x: "Kein App-Store. Ihr Team legt die App auf den Startbildschirm und bekommt Benachrichtigungen aufs Handy." },
    ],
    fragen: [
      gemeinsamFragen.einrichtung,
      { f: "Gibt es Dienstplan-Apps mit persönlicher Betreuung in Köln?", a: "Ja, Betriebsfreund. Die App ist ein Einzelunternehmen aus Köln. Betreuung, Einrichtung und Fragen laufen direkt über den Gründer, per WhatsApp, Telefon oder auf Wunsch vor Ort in Köln und Umgebung. Betriebe in ganz NRW sind willkommen." },
      { f: "Für welche Betriebe ist Betriebsfreund gedacht?", a: "Für kleine Betriebe mit Schichten, zum Beispiel Gastronomie, Einzelhandel und Friseursalons. Die App ist nicht für Konzerne mit Lohn- oder DATEV-Anbindung gedacht." },
      { f: "Welche gesetzlichen Feiertage gelten in NRW?", a: "In Nordrhein-Westfalen gibt es 11 gesetzliche Feiertage: Neujahr, Karfreitag, Ostermontag, 1. Mai, Christi Himmelfahrt, Pfingstmontag, Fronleichnam, 3. Oktober, Allerheiligen sowie den 1. und 2. Weihnachtstag. Fronleichnam und Allerheiligen gelten nicht in allen Bundesländern, in NRW schon. Quelle: Feiertagsgesetz NW." },
      { f: "Ist Rosenmontag in Köln ein gesetzlicher Feiertag?", a: "Nein. Rosenmontag ist in keinem Bundesland ein gesetzlicher Feiertag, auch nicht in Köln. Frei gibt es nur durch Urlaub, Betriebsvereinbarung oder eine betriebliche Regelung. 2027 fällt Rosenmontag auf den 8. Februar. Legen Sie Ihre Regel früh fest und sagen Sie sie dem Team, bevor der Plan erscheint." },
      gemeinsamFragen.preis,
      gemeinsamFragen.hardware,
    ],
  },
  {
    slug: "dienstplan-gastronomie-koeln",
    titel: "Dienstplan Gastronomie Köln | Betriebsfreund",
    beschreibung: "Dienstplan-App für Restaurants, Cafés und Bars in Köln: Schichttausch, Krankmeldung, Minijob-Warnung, Ruhezeit-Prüfung. Monatlich kündbar.",
    kicker: "Dienstplan-App für die Gastronomie",
    h1: "Dienstplan für Gastronomie in Köln",
    lead: "Restaurant, Café, Bar oder Imbiss: Ihr Team sieht den Plan am Handy, Krankmeldungen landen in der App statt im Gruppenchat, und die App warnt, bevor eine Ruhezeit oder die Minijob-Grenze kippt.",
    brotkrumen: "Dienstplan Gastronomie Köln",
    paare: [
      { p: "Samstag, 17 Uhr: zwei Krankmeldungen, die Küche ist voll.", l: "Die App zeigt, wer frei ist, die passende Qualifikation hat und die Ruhezeit einhält. Sie geben frei." },
      { p: "Aushilfen und Minijobber: Wer hat diesen Monat wie viele Stunden?", l: "Die App warnt, bevor jemand über die Minijob-Grenze geplant wird." },
      { p: "Spätschicht am Abend, Frühschicht am nächsten Morgen. Reicht die Ruhezeit?", l: "Die App warnt bei kurzer Ruhezeit, fehlender Pause und langen Tagen. Sie entscheiden." },
    ],
    kartenTitel: "Was Ihr Dienstplan in der Gastronomie können muss",
    karten: [
      { t: "Schichttausch ohne Telefonkette", x: "Mitarbeiter fragen einen Tausch an. Gezeigt wird er nur Kollegen, die passen: Qualifikation, Ruhezeit und Abwesenheit sind vorher geprüft." },
      { t: "Krankmeldung in der App", x: "Ihr Team meldet sich krank, ohne Diagnose. Sie sehen sofort, welche Schicht offen ist und wen Sie als Ersatz fragen können." },
      { t: "Urlaub mit Engpass-Warnung", x: "Urlaubsanträge sehen Sie samt Warnung, wenn in einer Woche zu wenige Leute übrig bleiben." },
      { t: "Warnung bei Regelverstößen", x: "Ruhezeit, Pausen, Tageslänge, Minijob-Grenze und Regeln für unter 18-Jährige. Als Hinweis, die Verantwortung bleibt bei Ihnen. Keine Rechtsberatung." },
      { t: "Qualifikationen selbst anlegen", x: "Wer darf Kasse, wer Küche, wer Bar? Sie legen die Qualifikationen an, die App beachtet sie beim Ersatz und beim Tausch." },
      { t: "Läuft im Browser", x: "Kein App-Store. Ihr Team legt die App auf den Startbildschirm und bekommt Benachrichtigungen aufs Handy." },
    ],
    fragen: [
      { f: "Kann ich Minijobber und Aushilfen einplanen?", a: "Ja. Die App warnt, wenn eine Planung die Minijob-Grenze überschreiten würde. Die Verantwortung bleibt beim Arbeitgeber." },
      gemeinsamFragen.einrichtung,
      gemeinsamFragen.preis,
      gemeinsamFragen.hardware,
    ],
  },
  {
    slug: "dienstplan-friseur-koeln",
    titel: "Dienstplan Friseur Köln | Betriebsfreund",
    beschreibung: "Dienstplan-App für Friseursalons in Köln: Plan am Handy, Urlaub mit Engpass-Warnung, Azubi-Regeln, Krankmeldung. Monatlich kündbar.",
    kicker: "Dienstplan-App für Friseursalons",
    h1: "Dienstplan für Friseursalons in Köln",
    lead: "Teilzeit, Azubis, Samstagsdienst: Mit der Dienstplan-App sieht jede Mitarbeiterin und jeder Mitarbeiter den aktuellen Plan am Handy. Kein Zettel am Spiegel, keine WhatsApp-Gruppe, keine Rückfrage.",
    brotkrumen: "Dienstplan Friseur Köln",
    paare: [
      { p: "Der Plan hängt am Spiegel und jeder hat eine andere Version im Kopf.", l: "Ein Plan, immer aktuell, auf dem Handy Ihres Teams." },
      { p: "Der Azubi ist noch unter 18. Wie lange darf er eigentlich arbeiten?", l: "Die App prüft die Regeln für unter 18-Jährige und warnt vor Verstößen. Die Verantwortung bleibt bei Ihnen." },
      { p: "Zwei wollen im August frei, aber der Salon darf nicht leer sein.", l: "Urlaubsanträge kommen mit Engpass-Warnung. Sie sehen, wann es zu eng wird." },
    ],
    kartenTitel: "Was Ihr Dienstplan im Salon können muss",
    karten: [
      { t: "Plan am Handy", x: "Jede Mitarbeiterin und jeder Mitarbeiter sieht Schichten und Änderungen sofort und bekommt Benachrichtigungen." },
      { t: "Urlaub und Engpässe", x: "Urlaub beantragen, entscheiden, Engpass je Woche im Blick behalten." },
      { t: "Qualifikationen selbst anlegen", x: "Zum Beispiel, wer Farbe macht oder wer die Kasse bedient. Die App beachtet das bei Ersatz und Tausch." },
      { t: "Krankmeldung ohne Diagnose", x: "Ihr Team meldet sich in der App krank. Diagnosen werden nicht gespeichert." },
      { t: "Teilzeit und Minijob im Blick", x: "Die App warnt vor der Minijob-Grenze und vor zu kurzen Ruhezeiten." },
      { t: "Schichttausch", x: "Wer tauschen will, fragt an. Passende Kolleginnen und Kollegen sehen die Anfrage, Sie geben frei." },
    ],
    fragen: [
      { f: "Ersetzt die App mein Terminbuch für Kunden?", a: "Nein. Betriebsfreund ist ein Dienstplan für Ihr Team und kein Terminbuch für Kundentermine. Es plant Schichten, Urlaub, Krankmeldungen und Schichttausch." },
      { f: "Lohnt sich die App für einen kleinen Salon?", a: "Wenn Ihr Team den Plan bisher per Zettel oder Gruppenchat abstimmt, spart die App Rückfragen und Anrufe. Der Preis richtet sich nach der Zahl Ihrer Mitarbeiter." },
      gemeinsamFragen.einrichtung,
      gemeinsamFragen.preis,
    ],
  },
  {
    slug: "dienstplan-baeckerei-koeln",
    titel: "Dienstplan Bäckerei Köln | Betriebsfreund",
    beschreibung: "Dienstplan-App für Bäckereien und Filialen in Köln: Früh- und Spätschicht, Wochenende, Aushilfen, Krankmeldung, Ruhezeit-Prüfung. Monatlich kündbar.",
    kicker: "Dienstplan-App für Bäckereien",
    h1: "Dienstplan für Bäckereien in Köln",
    lead: "Frühschicht im Verkauf, Wochenende, Aushilfen: Mit der Dienstplan-App sieht jede Mitarbeiterin und jeder Mitarbeiter den aktuellen Plan am Handy. Kein Zettel in der Backstube, kein Anruf um vier Uhr morgens.",
    brotkrumen: "Dienstplan Bäckerei Köln",
    paare: [
      { p: "Jemand fällt früh morgens aus, und Sie telefonieren die Liste durch.", l: "Die App zeigt, wer einspringen könnte. Sie rufen an, die Person sagt zu, Sie teilen mit einem Tipp ein." },
      { p: "Verkauf und Backstube haben unterschiedliche Aufgaben.", l: "Sie legen Qualifikationen selbst an. Die App beachtet sie bei Ersatz und Tausch." },
      { p: "Aushilfen und Minijobber haben jede Woche andere Zeiten.", l: "Die App warnt vor der Minijob-Grenze und vor zu kurzen Ruhezeiten. Die Verantwortung bleibt bei Ihnen." },
    ],
    kartenTitel: "Was Ihr Dienstplan in der Bäckerei können muss",
    karten: [
      { t: "Plan am Handy", x: "Jede Filiale und jedes Teammitglied sieht Schichten und Änderungen sofort und bekommt Benachrichtigungen." },
      { t: "Früh- und Spätschicht", x: "Schichten anlegen, tauschen und bei Ausfall neu besetzen, ohne Gruppenchat." },
      { t: "Krankmeldung ohne Diagnose", x: "Ihr Team meldet sich in der App krank. Diagnosen werden nicht gespeichert." },
      { t: "Urlaub und Engpässe", x: "Urlaub beantragen, entscheiden, Engpass je Woche im Blick behalten." },
      { t: "Warnung bei Regelverstößen", x: "Ruhezeit, Pausen, Tageslänge, Minijob-Grenze. Als Hinweis. Keine Rechtsberatung." },
      { t: "Schichttausch", x: "Wer tauschen will, fragt an. Passende Kolleginnen und Kollegen sehen die Anfrage, Sie geben frei." },
    ],
    fragen: [
      { f: "Kann ich mehrere Filialen planen?", a: "Ja. Sie können mehrere Standorte anlegen und Ihr Team daran zuordnen." },
      { f: "Brauchen meine Mitarbeiter ein eigenes Handy?", a: "Ihre Mitarbeiter nutzen ihr Handy im Browser, eine App aus dem App Store ist nicht nötig. Wie Sie Mitarbeiter ohne Smartphone einbinden, klären wir bei der Einrichtung im Gespräch." },
      gemeinsamFragen.einrichtung,
      gemeinsamFragen.preis,
    ],
  },
  {
    slug: "dienstplan-einzelhandel-koeln",
    titel: "Dienstplan Einzelhandel Köln | Betriebsfreund",
    beschreibung: "Dienstplan-App für Läden und Filialen in Köln: mehrere Standorte, Feiertage, Minijob-Warnung, Schichttausch. Persönlich eingerichtet, monatlich kündbar.",
    kicker: "Dienstplan-App für den Einzelhandel",
    h1: "Dienstplan für den Einzelhandel in Köln",
    lead: "Ladenöffnung, Samstage, Feiertage, Aushilfen: Die Dienstplan-App hält Ihren Plan an einem Ort und zeigt Ihrem Team, wann es arbeitet. Auch wenn Sie mehr als einen Standort haben.",
    brotkrumen: "Dienstplan Einzelhandel Köln",
    paare: [
      { p: "Zwei Läden, eine Tabelle, drei Versionen davon.", l: "Eine App für alle Standorte. Jeder sieht seinen Plan auf dem Handy." },
      { p: "Feiertage: Wer arbeitet, wer hat schon wie oft?", l: "Feiertage sind im Plan hinterlegt, Sie sehen sofort, wo sie liegen." },
      { p: "Vor Weihnachten kommen Aushilfen. Wie viele Stunden dürfen sie?", l: "Die App warnt, bevor die Minijob-Grenze erreicht wird." },
    ],
    kartenTitel: "Was Ihr Dienstplan im Handel können muss",
    karten: [
      { t: "Mehrere Standorte", x: "Legen Sie Standorte an und planen Sie Ihr Team an einem Ort." },
      { t: "Feiertage im Plan", x: "Feiertage lassen sich hinterlegen und stehen im Plan." },
      { t: "Schichttausch", x: "Wer tauschen will, fragt an. Passende Kolleginnen und Kollegen sehen die Anfrage, Sie geben frei." },
      { t: "Urlaub und Engpässe", x: "Urlaub beantragen und entscheiden, mit Warnung bei Engpässen je Woche." },
      { t: "Krankmeldung in der App", x: "Ihr Team meldet sich krank, ohne Diagnose. Sie sehen sofort, wo Ersatz fehlt." },
      { t: "Regelwarnungen", x: "Ruhezeit, Pausen, Tageslänge, Minijob-Grenze. Als Hinweis, die Verantwortung bleibt bei Ihnen. Keine Rechtsberatung." },
    ],
    fragen: [
      { f: "Kann ich mehrere Filialen planen?", a: "Ja. Sie können mehrere Standorte anlegen und Ihr Team daran zuordnen." },
      { f: "Gibt es eine Anbindung an Kasse, Lohn oder DATEV?", a: "Nein, derzeit nicht. Plan und Teamdaten lassen sich als Tabelle exportieren." },
      gemeinsamFragen.einrichtung,
      gemeinsamFragen.preis,
    ],
  },
];
