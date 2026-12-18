// Ratgeber-Seiten (SEO): kurze Antwort zuerst, Beispielrechnung, Fundstelle. Keine Rechtsberatung.
// Quellen für Werte: Minijob-Zentrale / Deutsche Rentenversicherung (Stand 12/2026).
export interface Abschnitt { h2: string; text?: string[]; liste?: string[]; beispiel?: { titel: string; zeilen: string[] } }
export interface Ratgeber {
  slug: string; titel: string; beschreibung: string; kicker: string; h1: string; lead: string; kurz: string; brotkrumen: string;
  stand: string; abschnitte: Abschnitt[]; fragen: { f: string; a: string }[]; quellen: { t: string; url: string }[];
}

export const ratgeber: Ratgeber[] = [
  {
    slug: "ruhezeit-dienstplan",
    titel: "Ruhezeit im Dienstplan: 11 Stunden richtig planen | Betriebsfreund",
    beschreibung: "Ruhezeit im Dienstplan: 11 Stunden zwischen zwei Schichten (§ 5 ArbZG), Beispielrechnung Früh nach Spät, Ausnahme Gastronomie und typische Fehler.",
    kicker: "Ratgeber Arbeitszeit",
    h1: "Ruhezeit im Dienstplan: 11 Stunden zwischen zwei Schichten",
    lead: "Nach dem Ende der Arbeit müssen Mitarbeiter mindestens 11 Stunden ununterbrochen frei haben (§ 5 Abs. 1 ArbZG). Hier sehen Sie, wie Sie das im Dienstplan rechnen und wo es meistens schiefgeht.",
    kurz: "Ruhezeit",
    brotkrumen: "Ruhezeit im Dienstplan",
    stand: "2026-12-12",
    abschnitte: [
      { h2: "Die Regel in einem Satz", text: [
        "Zwischen dem Ende einer Schicht und dem Beginn der nächsten müssen mindestens <strong>11 Stunden</strong> liegen, in denen nicht gearbeitet wird. Das gilt für alle Arbeitnehmer, auch für Aushilfen und Minijobber.",
        "Es ist ein Überblick aus dem Arbeitszeitgesetz, keine Rechtsberatung. Tarifverträge und Betriebsvereinbarungen können abweichen." ] },
      { h2: "So rechnen Sie es im Dienstplan", beispiel: { titel: "Beispiel: Spätschicht, dann Frühschicht", zeilen: [
        "Spätschicht endet um 23:00 Uhr: frühester Start am nächsten Tag ist <strong>10:00 Uhr</strong>.",
        "Frühschicht um 06:00 Uhr direkt danach: nur 7 Stunden Pause. <strong>Das verstößt gegen die Ruhezeit.</strong>",
        "Spätschicht endet um 22:00 Uhr: frühester Start ist 09:00 Uhr.",
        "Frühschicht um 06:00 Uhr: Am Vorabend muss die Arbeit spätestens um 19:00 Uhr enden." ] },
        text: ["Rechnen Sie immer vom tatsächlichen Schichtende, nicht vom geplanten. Wer regelmäßig länger bleibt, verschiebt den frühesten Start am nächsten Tag."] },
      { h2: "Ausnahme in Gaststätten und Hotels", text: [
        "In Gaststätten und Beherbergungsbetrieben darf die Ruhezeit um bis zu eine Stunde auf 10 Stunden verkürzt werden. Jede Verkürzung muss innerhalb eines Kalendermonats oder von vier Wochen durch eine andere Ruhezeit von mindestens 12 Stunden ausgeglichen werden (§ 5 Abs. 2 ArbZG)."] },
      { h2: "Die häufigsten Fehler", liste: [
        "<strong>Spät auf früh (Clopening):</strong> Der Vorabend und der Morgen werden getrennt geplant, die Lücke dazwischen prüft niemand.",
        "<strong>Schichttausch ohne Prüfung:</strong> Zwei Kollegen tauschen privat, danach passt die Ruhezeit bei einem von beiden nicht mehr.",
        "<strong>Ersatz bei Krankheit:</strong> Wer spontan einspringt, hat am Vortag oft lange gearbeitet.",
        "<strong>Schichten über Mitternacht:</strong> Das Ende liegt am nächsten Kalendertag und wird beim Zählen vergessen.",
        "<strong>Jugendliche:</strong> Für unter 18-Jährige gilt das Jugendarbeitsschutzgesetz mit 12 Stunden Freizeit (§ 13 JArbSchG). Prüfen Sie es vor dem Plan." ] },
      { h2: "Wie die App dabei hilft", text: [
        "Betriebsfreund zeigt eine Warnung, wenn eine Schicht die Ruhezeit unterschreitet, und schlägt bei Krankmeldung nur Kollegen vor, die frei sind, passend qualifiziert sind und genug Ruhezeit haben. Es ist ein Hinweis, die Verantwortung für den Plan bleibt beim Arbeitgeber."] },
    ],
    fragen: [
      { f: "Wie lang muss die Ruhezeit zwischen zwei Schichten sein?", a: "Mindestens 11 Stunden ununterbrochen (§ 5 Abs. 1 ArbZG). In Gaststätten und Beherbergungsbetrieben kann sie unter den gesetzlichen Bedingungen um bis zu eine Stunde verkürzt werden, wenn sie innerhalb eines Kalendermonats oder von vier Wochen durch mindestens 12 Stunden ausgeglichen wird." },
      { f: "Gilt die Ruhezeit auch für Minijobber und Aushilfen?", a: "Ja. Das Arbeitszeitgesetz gilt für Arbeitnehmer, dazu zählen auch Minijobber und Aushilfen." },
      { f: "Darf ein Mitarbeiter auf die Ruhezeit verzichten?", a: "Nach meinem Kenntnisstand nicht durch bloße Zustimmung. Abweichungen sind nur in den im Gesetz oder in Tarifverträgen vorgesehenen Fällen möglich. Im Zweifel fragen Sie Ihre Kammer oder einen Rechtsanwalt." },
    ],
    quellen: [{ t: "§ 5 Arbeitszeitgesetz (ArbZG)", url: "https://www.gesetze-im-internet.de/arbzg/__5.html" }],
  },
  {
    slug: "minijob-dienstplan",
    titel: "Minijob im Dienstplan 2026: 603 Euro, wie viele Stunden? | Betriebsfreund",
    beschreibung: "Minijob 2026: Verdienstgrenze 603 Euro im Monat bei 13,90 Euro Mindestlohn, das sind rund 43 Stunden. Rechenbeispiel, Fehler beim Planen und Ausblick 2027.",
    kicker: "Ratgeber Minijob",
    h1: "Minijob im Dienstplan: 603 Euro im Monat, wie viele Stunden sind das?",
    lead: "2026 liegt die Minijob-Grenze bei 603 Euro im Monat (7.236 Euro im Jahr). Bei 13,90 Euro Mindestlohn sind das rund 43 Stunden im Monat. So planen Sie, ohne die Grenze zu reißen.",
    kurz: "Minijob",
    brotkrumen: "Minijob im Dienstplan",
    stand: "2026-12-12",
    abschnitte: [
      { h2: "Die Zahlen 2026 und 2027", liste: [
        "<strong>2026:</strong> Mindestlohn 13,90 Euro, Minijob-Grenze 603 Euro im Monat, 7.236 Euro im Jahr.",
        "<strong>2027:</strong> Mindestlohn 14,60 Euro, Minijob-Grenze 633 Euro im Monat.",
        "Die Grenze ist seit Oktober 2022 an den Mindestlohn gekoppelt und steigt mit ihm automatisch." ],
        text: ["Stand Dezember 2026. Prüfen Sie den aktuellen Wert bei der Minijob-Zentrale, bevor Sie Stunden verplanen."] },
      { h2: "Wie viele Stunden darf ein Minijobber arbeiten?", beispiel: { titel: "Rechnung für 2026", zeilen: [
        "603 € ÷ 13,90 € = <strong>43,4 Stunden</strong> im Monat, das sind etwa 10 Stunden pro Woche.",
        "Bei 2027 (633 € ÷ 14,60 €) sind es ebenfalls rund 43 Stunden.",
        "Zahlen Sie mehr als den Mindestlohn, sinken die erlaubten Stunden entsprechend." ] } },
      { h2: "Der Fehler im Plan: Monate mit fünf Wochenenden", text: [
        "Ein Beispiel: Jemand arbeitet jeden Samstag und Sonntag je 5 Stunden. In einem Monat mit fünf Wochenenden sind das 10 Schichten, also 50 Stunden und 695 Euro bei Mindestlohn. Das liegt über 603 Euro.",
        "Bei schwankenden Stunden zählt am Ende der Jahresverdienst von 7.236 Euro, trotzdem sollten Sie monatlich mitrechnen, sonst fällt es erst im Dezember auf." ] },
      { h2: "Worauf Sie beim Planen achten", liste: [
        "<strong>Mehrere Minijobs</strong> werden zusammengerechnet. Hat jemand noch einen zweiten Minijob, gilt die Grenze für beide zusammen.",
        "<strong>Krankheitsvertretung:</strong> Ein gelegentliches, nicht vorhersehbares Überschreiten ist in engen Grenzen erlaubt. Planen Sie darauf aber nicht.",
        "<strong>Folge einer Überschreitung:</strong> Der Minijob kann seinen Status verlieren, dann ist die Beschäftigung sozialversicherungspflichtig.",
        "<strong>Mindestlohn zahlen:</strong> Auch Minijobber haben Anspruch darauf." ] },
      { h2: "Wie die App dabei hilft", text: [
        "Betriebsfreund zählt die geplanten Stunden mit und warnt vor der Minijob-Grenze, bevor Sie die Schicht vergeben. Es ist ein Hinweis. Die Verantwortung bleibt beim Arbeitgeber."] },
    ],
    fragen: [
      { f: "Wie hoch ist die Minijob-Grenze 2026?", a: "603 Euro im Monat, das sind 7.236 Euro im Jahr. Grundlage ist der Mindestlohn von 13,90 Euro." },
      { f: "Wie viele Stunden sind das im Monat?", a: "Bei Mindestlohn rund 43 Stunden (603 ÷ 13,90 = 43,4), also etwa 10 Stunden pro Woche." },
      { f: "Was ändert sich 2027?", a: "Der Mindestlohn steigt auf 14,60 Euro, die Minijob-Grenze auf 633 Euro im Monat." },
      { f: "Was passiert, wenn ein Minijobber die Grenze überschreitet?", a: "Der Minijob-Status kann entfallen, die Beschäftigung wird dann sozialversicherungspflichtig. Einzelheiten und Ausnahmen für unvorhersehbare Überschreitungen erklärt die Minijob-Zentrale." },
    ],
    quellen: [
      { t: "Deutsche Rentenversicherung: Verdienstgrenzen im Mini- und Midijob 2026", url: "https://www.deutsche-rentenversicherung.de/DRV/DE/Ueber-uns-und-Presse/Presse/Meldungen/2026/260223-minijob-midijob-verdienstgrenzen-steigen" },
      { t: "Minijob-Zentrale", url: "https://www.minijob-zentrale.de" },
    ],
  },
  {
    slug: "urlaub-dienstplan",
    titel: "Urlaub im Dienstplan planen: Anspruch, Antrag, Engpass | Betriebsfreund",
    beschreibung: "Urlaub im Dienstplan: gesetzlicher Mindestanspruch 20 Tage bei 5-Tage-Woche, Urlaubswünsche und betriebliche Belange (§ 7 BUrlG), Engpässe erkennen.",
    kicker: "Ratgeber Urlaub",
    h1: "Urlaub im Dienstplan planen: Anspruch, Antrag, Engpässe",
    lead: "Der gesetzliche Mindesturlaub beträgt 24 Werktage bei einer 6-Tage-Woche, bei einer 5-Tage-Woche sind das 20 Arbeitstage (§ 3 BUrlG). So bekommen Sie Urlaub und besetzte Schichten unter einen Hut.",
    kurz: "Urlaub",
    brotkrumen: "Urlaub im Dienstplan",
    stand: "2026-12-12",
    abschnitte: [
      { h2: "Wie viel Urlaub steht zu?", beispiel: { titel: "Mindesturlaub nach Arbeitstagen pro Woche", zeilen: [
        "6 Tage pro Woche: <strong>24 Tage</strong>",
        "5 Tage pro Woche: <strong>20 Tage</strong> (24 ÷ 6 × 5)",
        "3 Tage pro Woche: <strong>12 Tage</strong> (24 ÷ 6 × 3)" ] },
        text: ["Das ist der gesetzliche Mindestanspruch nach dem Bundesurlaubsgesetz. Arbeits- oder Tarifvertrag können mehr vorsehen. Minijobber und Teilzeitkräfte haben den gleichen anteiligen Anspruch."] },
      { h2: "Urlaubswünsche und betriebliche Belange", text: [
        "Bei der Festlegung sind die Wünsche der Mitarbeiter zu berücksichtigen, es sei denn, dringende betriebliche Belange oder Urlaubswünsche anderer Mitarbeiter stehen entgegen (§ 7 Abs. 1 BUrlG). Genau deshalb müssen Sie vor der Zusage sehen, wer in der Woche sonst fehlt."] },
      { h2: "Ablauf, der in der Praxis funktioniert", liste: [
        "<strong>Antrag:</strong> Der Mitarbeiter fragt Urlaub mit Datum an, am besten in der App statt per Chat.",
        "<strong>Engpass prüfen:</strong> Wie viele fehlen in diesen Tagen schon? Reicht die Besetzung für Früh- und Spätschicht?",
        "<strong>Entscheiden:</strong> Zusage oder Gegenvorschlag, am gleichen Ort, damit es dokumentiert ist.",
        "<strong>Plan anpassen:</strong> Die Schichten in der Urlaubszeit neu verteilen, bevor der Urlaub beginnt." ] },
      { h2: "Resturlaub und Jahreswechsel", text: [
        "Urlaub muss grundsätzlich im laufenden Kalenderjahr genommen werden. Übertragen werden darf er nur aus dringenden betrieblichen oder persönlichen Gründen, dann in den ersten drei Monaten des Folgejahres (§ 7 Abs. 3 BUrlG).",
        "Nach der Rechtsprechung verfällt Urlaub in der Regel nur, wenn der Arbeitgeber vorher auf den drohenden Verfall hingewiesen hat. Ein Blick auf die Resttage im Dezember lohnt sich also."] },
      { h2: "Wie die App dabei hilft", text: [
        "Bei Betriebsfreund beantragen Mitarbeiter Urlaub in der App, Sie sehen die Engpässe je Woche und entscheiden mit einem Tipp. Resturlaub steht im Profil jedes Mitarbeiters. Die Verantwortung für den Plan bleibt beim Arbeitgeber."] },
    ],
    fragen: [
      { f: "Wie viele Urlaubstage stehen bei einer 5-Tage-Woche zu?", a: "Mindestens 20 Arbeitstage im Jahr. Das ergibt sich aus 24 Werktagen bei einer 6-Tage-Woche (§ 3 BUrlG)." },
      { f: "Darf ich einen Urlaubsantrag ablehnen?", a: "Nur, wenn dringende betriebliche Belange oder Urlaubswünsche anderer Mitarbeiter entgegenstehen, die unter sozialen Gesichtspunkten Vorrang verdienen (§ 7 Abs. 1 BUrlG)." },
      { f: "Verfällt Resturlaub zum Jahresende?", a: "Grundsätzlich muss Urlaub im Kalenderjahr genommen werden. Eine Übertragung ist nur aus dringenden Gründen in die ersten drei Monate des Folgejahres möglich. Nach der Rechtsprechung verfällt Urlaub meist nur, wenn der Arbeitgeber vorher auf den Verfall hingewiesen hat." },
    ],
    quellen: [{ t: "Bundesurlaubsgesetz (BUrlG)", url: "https://www.gesetze-im-internet.de/burlg/" }],
  },
  {
    slug: "krankmeldung-dienstplan",
    titel: "Krankmeldung im Betrieb: Was gilt, was Sie verlangen dürfen | Betriebsfreund",
    beschreibung: "Krankmeldung im Betrieb: unverzügliche Mitteilung, Attest nach drei Kalendertagen, früher verlangbar, eAU-Abruf bei der Krankenkasse (§ 5 EntgFG). Stand Dezember 2026.",
    kicker: "Ratgeber Krankmeldung",
    h1: "Krankmeldung im Betrieb: Was gilt und was Sie verlangen dürfen",
    lead: "Wer krank ist, muss es dem Arbeitgeber unverzüglich sagen und die voraussichtliche Dauer nennen (§ 5 Abs. 1 EntgFG). Hier steht, was das für Ihren Dienstplan heißt, was Sie verlangen dürfen und was sich 2027 ändern könnte.",
    kurz: "Ersatz bei Krankheit",
    brotkrumen: "Krankmeldung im Betrieb",
    stand: "2026-12-19",
    abschnitte: [
      { h2: "Die Regel in drei Sätzen", text: [
        "Der Mitarbeiter muss <strong>unverzüglich</strong> mitteilen, dass er arbeitsunfähig ist und wie lange es voraussichtlich dauert. Das steht in § 5 Abs. 1 Satz 1 des Entgeltfortzahlungsgesetzes (EntgFG).",
        "Dauert die Krankheit <strong>länger als drei Kalendertage</strong>, muss spätestens am folgenden Arbeitstag eine ärztliche Bescheinigung vorliegen. Sie dürfen die Bescheinigung auch früher verlangen, zum Beispiel schon ab dem ersten Tag.",
        "Dauert die Krankheit länger als bescheinigt, ist eine neue Bescheinigung fällig.",
        "Es ist ein Überblick, keine Rechtsberatung. Arbeitsvertrag und Tarifvertrag können zusätzliche Regeln enthalten." ] },
      { h2: "Was der Mitarbeiter nennen muss und was nicht", text: [
        "Das Gesetz verlangt zwei Angaben: dass er arbeitsunfähig ist und die voraussichtliche Dauer. Von einer Diagnose steht dort nichts, Sie brauchen sie für den Dienstplan auch nicht.",
        "Die Meldung kann auch eine andere Person übernehmen, etwa ein Angehöriger. Wichtig ist, dass Sie sie schnell erreicht. Eine feste Form schreibt das Gesetz nicht vor. Legen Sie deshalb im Betrieb einen Weg fest, den alle kennen." ] },
      { h2: "Früh genug erfahren: Beispiel Frühschicht", beispiel: { titel: "Beispiel: Frühschicht ab 06:00 Uhr", zeilen: [
        "Meldet sich der Mitarbeiter um 05:30 Uhr, haben Sie 30 Minuten, um Ersatz zu finden.",
        "Meldet er sich am Vorabend, bleibt Zeit für eine Anfrage an Kollegen, die frei sind.",
        "Beim Ersatz prüfen Sie wieder die <strong>Ruhezeit von 11 Stunden</strong>: Wer bis 23:00 Uhr gearbeitet hat, kann frühestens um 10:00 Uhr wieder anfangen." ] },
        text: ["Eine Frist wie „bis 6 Uhr“ ist keine gesetzliche Vorgabe, sondern Ihre Betriebsregel. Das Gesetz sagt nur „unverzüglich“, also ohne schuldhaftes Zögern."] },
      { h2: "Die elektronische Bescheinigung (eAU)", text: [
        "Bei gesetzlich Krankenversicherten stellt der Arzt die Bescheinigung elektronisch aus und schickt sie an die Krankenkasse. Sie als Arbeitgeber rufen die Daten dort ab, statt einen Zettel zu bekommen.",
        "Die Meldepflicht des Mitarbeiters bleibt trotzdem bestehen. Sie müssen ja erst einmal wissen, dass und wie lange er fehlt, um den Abruf zu machen.",
        "Rufen Sie nicht am selben Tag ab: Die Daten kommen zeitversetzt bei der Krankenkasse an, ein zu früher Abruf liefert noch kein Ergebnis." ] },
      { h2: "Was sich 2027 ändern könnte", text: [
        "CDU, CSU und SPD haben sich im Juli 2026 darauf verständigt, die Attestpflicht auf den ersten Krankheitstag vorzuziehen und die telefonische Krankschreibung abzuschaffen.",
        "<strong>Stand Dezember 2026: Das ist kein beschlossenes Gesetz.</strong> Die Bundesregierung hat bislang keinen verbindlichen Starttermin bestätigt, auch den 1. Januar 2027 nicht. Bis zu einem Beschluss gilt die Regel oben.",
        "Schauen Sie vor einer Änderung Ihrer Betriebsregeln in den aktuellen Gesetzestext." ] },
      { h2: "Wie die App dabei hilft", text: [
        "Bei Betriebsfreund melden sich Mitarbeiter in der App krank, ohne eine Diagnose zu nennen. Sie sehen die Meldung sofort und die App schlägt Kollegen vor, die frei sind, passend qualifiziert sind und genug Ruhezeit haben. Die Meldung ersetzt nicht die Bescheinigung, wenn Sie eine verlangen, und die Verantwortung für den Plan bleibt beim Arbeitgeber."] },
    ],
    fragen: [
      { f: "Ab wann braucht ein Mitarbeiter ein Attest?", a: "Nach dem Gesetz, wenn die Krankheit länger als drei Kalendertage dauert, dann spätestens am folgenden Arbeitstag (§ 5 Abs. 1 EntgFG). Der Arbeitgeber darf das Attest auch früher verlangen, zum Beispiel schon am ersten Tag." },
      { f: "Muss der Mitarbeiter die Diagnose nennen?", a: "Nein. Das Gesetz verlangt nur die Mitteilung der Arbeitsunfähigkeit und ihrer voraussichtlichen Dauer." },
      { f: "Wie melde ich mich krank, wenn es eine eAU gibt?", a: "Der Mitarbeiter muss sich trotzdem selbst beim Arbeitgeber melden. Die elektronische Bescheinigung ersetzt nur den Zettel, nicht die Mitteilung." },
      { f: "Kommt die Attestpflicht ab dem ersten Tag 2027?", a: "Sie ist politisch angekündigt, nach den Quellen von Ende Oktober 2026 aber weder beschlossen noch mit einem bestätigten Starttermin versehen. Maßgeblich ist, was im Bundesgesetzblatt steht." },
    ],
    quellen: [
      { t: "§ 5 Entgeltfortzahlungsgesetz (EntgFG)", url: "https://www.gesetze-im-internet.de/entgfg/__5.html" },
      { t: "IHK Gera: Arbeitsunfähigkeit richtig beurteilen (eAU-Abruf)", url: "https://www.ihk.de/gera/recht-und-steuern/fokust-krank-im-arbeitsverhaeltnis/krankschreibung-und-teilkrankschreibung-7210130" },
      { t: "AOK: eAU, die elektronische AU-Bescheinigung (Arbeitgeber)", url: "https://www.aok.de/fk/sozialversicherung/entgeltfortzahlung-und-ausgleichsverfahren/eau-die-elektronische-au-bescheinigung/" },
      { t: "Stuttgarter Zeitung: Krankmeldung ab dem 1. Tag, Stand der Reform", url: "https://www.stuttgarter-zeitung.de/wirtschaft/krankmeldung-ab-dem-1-tag-gilt-die-neue-pflicht-ab-dem-01012027-79637680.html" },
    ],
  },
];
