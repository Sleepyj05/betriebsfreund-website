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
    titel: "Ruhezeit im Dienstplan: 11 Stunden, Ausnahme Gastronomie | Betriebsfreund",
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
        text: ["Rechnen Sie immer vom tatsächlichen Schichtende, nicht vom geplanten. Wer regelmäßig länger bleibt, verschiebt den frühesten Start am nächsten Tag.",
        "Bei geteilten Diensten (Mittag und Abend) zählt die Lücke dazwischen nach der gängigen Auslegung nicht als Ruhezeit. Gerechnet wird ab dem Ende des letzten Teildienstes."] },
      { h2: "Ausnahme in Gaststätten und Hotels", text: [
        "In Gaststätten und Beherbergungsbetrieben darf die Ruhezeit um bis zu eine Stunde auf 10 Stunden verkürzt werden. Jede Verkürzung muss innerhalb eines Kalendermonats oder von vier Wochen durch eine andere Ruhezeit von mindestens 12 Stunden ausgeglichen werden (§ 5 Abs. 2 ArbZG).",
        "Beispiel: Endet die Spätschicht um 23:00 Uhr, wäre der Start sonst frühestens um 10:00 Uhr erlaubt. Mit der Ausnahme geht es um 09:00 Uhr, aber nur, wenn dieselbe Person danach innerhalb des Ausgleichszeitraums einmal mindestens 12 Stunden Ruhezeit bekommt.",
        "Die Verkürzung ist eine Ausnahme mit Ausgleichspflicht und keine neue Regelzeit. Ob Ihr Betrieb darunter fällt, klären Sie im Zweifel mit Ihrer Kammer oder einem Rechtsanwalt. Tarifverträge können weitere Abweichungen vorsehen (§ 7 ArbZG)."] },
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
      { f: "Gilt in der Gastronomie 10 oder 11 Stunden Ruhezeit?", a: "Grundsätzlich 11 Stunden. In Gaststätten und Beherbergungsbetrieben darf sie um bis zu eine Stunde auf 10 Stunden verkürzt werden, wenn jede Verkürzung innerhalb eines Kalendermonats oder von vier Wochen durch eine andere Ruhezeit von mindestens 12 Stunden ausgeglichen wird (§ 5 Abs. 2 ArbZG)." },
      { f: "Gilt die Ruhezeit auch für Minijobber und Aushilfen?", a: "Ja. Das Arbeitszeitgesetz gilt für Arbeitnehmer, dazu zählen auch Minijobber und Aushilfen." },
      { f: "Darf ein Mitarbeiter auf die Ruhezeit verzichten?", a: "Nach meinem Kenntnisstand nicht durch bloße Zustimmung. Abweichungen sind nur in den im Gesetz oder in Tarifverträgen vorgesehenen Fällen möglich. Im Zweifel fragen Sie Ihre Kammer oder einen Rechtsanwalt." },
    ],
    quellen: [{ t: "§ 5 Arbeitszeitgesetz (ArbZG)", url: "https://www.gesetze-im-internet.de/arbzg/__5.html" }, { t: "Hamburg: Ruhezeit nach dem Arbeitszeitgesetz", url: "https://www.hamburg.de/politik-und-verwaltung/behoerden/bjv/themen/verbraucherschutz/arbeitsschutz/themen/arbeitszeit/ruhezeit-87190" }],
  },
  {
    slug: "minijob-dienstplan",
    titel: "Minijob im Dienstplan 2027: 633 Euro, wie viele Stunden? | Betriebsfreund",
    beschreibung: "Minijob ab 1. Januar 2027: Verdienstgrenze 633 Euro im Monat bei 14,60 Euro Mindestlohn, das sind rund 43 Stunden. Rechenbeispiel, Planungsfehler und die Werte für 2026.",
    kicker: "Ratgeber Minijob",
    h1: "Minijob im Dienstplan: 633 Euro im Monat, wie viele Stunden sind das?",
    lead: "Ab dem 1. Januar 2027 liegt die Minijob-Grenze bei 633 Euro im Monat (7.596 Euro im Jahr). Bei 14,60 Euro Mindestlohn sind das rund 43 Stunden im Monat. Bis Ende 2026 gelten noch 603 Euro. So planen Sie, ohne die Grenze zu reißen.",
    kurz: "Minijob",
    brotkrumen: "Minijob im Dienstplan",
    stand: "2026-12-29",
    abschnitte: [
      { h2: "Die Zahlen 2026 und 2027", liste: [
        "<strong>Bis 31.12.2026:</strong> Mindestlohn 13,90 Euro, Minijob-Grenze 603 Euro im Monat, 7.236 Euro im Jahr.",
        "<strong>Ab 1.1.2027:</strong> Mindestlohn 14,60 Euro, Minijob-Grenze 633 Euro im Monat, 7.596 Euro im Jahr.",
        "Die Grenze ist seit Oktober 2022 an den Mindestlohn gekoppelt. Sie ist so berechnet, dass bei Mindestlohn zehn Wochenstunden möglich sind, und steigt mit dem Mindestlohn automatisch." ],
        text: ["Stand Dezember 2026. Prüfen Sie den aktuellen Wert bei der Minijob-Zentrale, bevor Sie Stunden verplanen."] },
      { h2: "Wie viele Stunden darf ein Minijobber arbeiten?", beispiel: { titel: "Rechnung für 2027", zeilen: [
        "633 € ÷ 14,60 € = <strong>43,4 Stunden</strong> im Monat, das sind etwa 10 Stunden pro Woche.",
        "Zum Vergleich 2026: 603 € ÷ 13,90 € = ebenfalls 43,4 Stunden. Die erlaubte Stundenzahl bleibt also fast gleich, nur der Betrag steigt.",
        "Zahlen Sie mehr als den Mindestlohn, sinken die erlaubten Stunden entsprechend: Bei 15 Euro Stundenlohn sind es rund 42 Stunden." ] },
        text: ["Wichtig: Wer bisher weniger als 14,60 Euro pro Stunde bekommt, hat ab Januar 2027 grundsätzlich Anspruch auf mindestens diesen Lohn. Für einzelne Gruppen, etwa Minderjährige ohne abgeschlossene Berufsausbildung, gelten Ausnahmen vom Mindestlohn."] },
      { h2: "Der Fehler im Plan: Monate mit fünf Wochenenden", text: [
        "Ein Beispiel: Jemand arbeitet jeden Samstag und Sonntag je 5 Stunden. In einem Monat mit fünf Wochenenden sind das 10 Schichten, also 50 Stunden und 730 Euro bei Mindestlohn 2027. Das liegt über 633 Euro.",
        "Bei schwankenden Stunden zählt am Ende der Jahresverdienst von 7.596 Euro. Trotzdem sollten Sie monatlich mitrechnen, sonst fällt es erst im Dezember auf." ] },
      { h2: "Worauf Sie beim Planen achten", liste: [
        "<strong>Mehrere Minijobs</strong> werden zusammengerechnet. Hat jemand noch einen zweiten Minijob, gilt die Grenze für beide zusammen.",
        "<strong>Krankheitsvertretung:</strong> Ein gelegentliches, nicht vorhersehbares Überschreiten ist in engen Grenzen erlaubt. Planen Sie darauf aber nicht.",
        "<strong>Folge einer Überschreitung:</strong> Der Minijob kann seinen Status verlieren, dann ist die Beschäftigung sozialversicherungspflichtig.",
        "<strong>Mindestlohn zahlen:</strong> Auch Minijobber haben Anspruch darauf." ] },
      { h2: "Wie die App dabei hilft", text: [
        "Betriebsfreund zählt die geplanten Stunden mit und warnt vor der Minijob-Grenze, bevor Sie die Schicht vergeben. In der Demo können Sie den Rechner für 2026 und 2027 selbst ausprobieren. Es ist ein Hinweis, die Verantwortung bleibt beim Arbeitgeber."] },
    ],
    fragen: [
      { f: "Wie hoch ist die Minijob-Grenze 2027?", a: "633 Euro im Monat, das sind 7.596 Euro im Jahr. Grundlage ist der Mindestlohn von 14,60 Euro ab 1. Januar 2027." },
      { f: "Wie hoch ist die Minijob-Grenze 2026?", a: "603 Euro im Monat bis zum 31. Dezember 2026, das sind 7.236 Euro im Jahr. Grundlage ist der Mindestlohn von 13,90 Euro." },
      { f: "Wie viele Stunden sind das im Monat?", a: "Bei Mindestlohn rund 43 Stunden (633 ÷ 14,60 = 43,4), also etwa 10 Stunden pro Woche. Bei höherem Stundenlohn entsprechend weniger." },
      { f: "Was passiert, wenn ein Minijobber die Grenze überschreitet?", a: "Der Minijob-Status kann entfallen, die Beschäftigung wird dann sozialversicherungspflichtig. Einzelheiten und Ausnahmen für unvorhersehbare Überschreitungen erklärt die Minijob-Zentrale." },
    ],
    quellen: [
      { t: "Bundesregierung: Fragen und Antworten zum Mindestlohn", url: "https://www.bundesregierung.de/breg-de/service/fragen-und-antworten/mindestlohn-faq-1688186" },
      { t: "IHK Magdeburg: Änderungen beim Mindestlohn 2027", url: "https://www.ihk.de/magdeburg/recht/arbeitsrecht-ordner/gesetze/anhebung-des-gesetzlichen-mindestlohns-4303334" },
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
  {
    slug: "dienstplan-bekanntgabe",
    titel: "Dienstplan bekannt geben: Wie lange im Voraus? | Betriebsfreund",
    beschreibung: "Wie lange im Voraus muss ein Dienstplan bekannt sein? Keine allgemeine gesetzliche Frist, vier Tage bei Arbeit auf Abruf (§ 12 TzBfG), Tarif und Betriebsvereinbarung beachten.",
    kicker: "Ratgeber Dienstplan",
    h1: "Dienstplan bekannt geben: Wie lange im Voraus muss er stehen?",
    lead: "Eine allgemeine gesetzliche Frist für die Bekanntgabe des Dienstplans gibt es nicht. Die oft genannten vier Tage stammen aus dem Gesetz zur Arbeit auf Abruf. Was das für Ihren Betrieb heißt, steht hier.",
    kurz: "Bekanntgabe",
    brotkrumen: "Dienstplan bekannt geben",
    stand: "2026-12-29",
    abschnitte: [
      { h2: "Die Antwort in drei Sätzen", text: [
        "Weder das Arbeitszeitgesetz noch ein anderes Bundesgesetz nennt eine feste Frist, bis wann ein Dienstplan bekannt sein muss.",
        "Bei <strong>Arbeit auf Abruf</strong> gilt: Der Mitarbeiter muss nur arbeiten, wenn Sie ihm die Lage der Arbeitszeit mindestens <strong>vier Tage im Voraus</strong> mitteilen (§ 12 Abs. 3 TzBfG). Das gilt ausdrücklich für diese Vertragsform.",
        "Tarifverträge und Betriebsvereinbarungen können eine eigene Frist festlegen. Es ist ein Überblick, keine Rechtsberatung." ] },
      { h2: "Warum oft „vier Tage“ zu lesen ist", text: [
        "Die Vier-Tage-Frist steht in § 12 Abs. 3 TzBfG und betrifft Abrufarbeit. Manche Arbeitsrechtler nutzen sie als Orientierung auch für normale Dienstpläne. Eine ausdrückliche gesetzliche Regel dafür gibt es nicht.",
        "Wer sicher gehen will, plant deutlich früher. Die vier Tage sind eine Untergrenze, kein gutes Ziel." ] },
      { h2: "Wer sonst mitreden kann", liste: [
        "<strong>Arbeitsvertrag:</strong> Dort kann eine Frist oder ein Verfahren stehen.",
        "<strong>Tarifvertrag und Betriebsvereinbarung:</strong> Sie regeln die Bekanntgabe in vielen Betrieben ausdrücklich.",
        "<strong>Betriebsrat:</strong> Gibt es einen, hat er bei Beginn und Ende der täglichen Arbeitszeit und der Verteilung auf die Wochentage mitzubestimmen (§ 87 Abs. 1 Nr. 2 BetrVG).",
        "<strong>Weisungsrecht:</strong> Ohne solche Regeln legt der Arbeitgeber die Arbeitszeit nach billigem Ermessen fest (§ 106 GewO) und muss dabei auch die Interessen der Mitarbeiter berücksichtigen. Ein Plan, der erst am Vorabend erscheint, ist dafür ein schlechtes Beispiel." ] },
      { h2: "Was Praxisratgeber empfehlen", text: [
        "Als Faustregel nennen Fachseiten häufig zwei bis vier Wochen Vorlauf, bei einem Vier-Wochen-Plan mindestens zwei Wochen. Das ist eine Empfehlung für verlässliche Planung und keine Rechtspflicht.",
        "Wichtiger als die Zahl: Der Plan muss bei allen ankommen. Ein Aushang, den im Urlaub niemand sieht, zählt nicht als Bekanntgabe." ] },
      { h2: "Und wenn sich der Plan ändert?", text: [
        "Für Änderungen gibt es ebenfalls keine allgemeine gesetzliche Frist. Maßgeblich sind Vertrag, Tarif oder Betriebsvereinbarung und die Zumutbarkeit im Einzelfall. Bei unvorhersehbarem Ausfall, etwa durch Krankheit, sind kurzfristige Änderungen eher zu rechtfertigen als bei einem bloßen Wunsch des Betriebs.",
        "Fragen Sie bei kurzfristigen Änderungen nach der Zusage der Person, statt sie nur einzutragen. Prüfen Sie dabei wieder die 11 Stunden Ruhezeit." ] },
      { h2: "Wie die App dabei hilft", text: [
        "In Betriebsfreund sehen alle Mitarbeiter den Plan sofort am Handy, sobald er veröffentlicht ist. Änderungen erscheinen dort ebenfalls, und bei Ersatz für einen Ausfall schlägt die App nur Kollegen vor, die frei sind. Die Frist legen Sie selbst fest, die Verantwortung bleibt beim Arbeitgeber."] },
    ],
    fragen: [
      { f: "Gibt es eine gesetzliche Frist für die Bekanntgabe des Dienstplans?", a: "Keine allgemeine. Bei Arbeit auf Abruf muss die Lage der Arbeitszeit mindestens vier Tage vorher mitgeteilt werden (§ 12 Abs. 3 TzBfG). Tarifverträge und Betriebsvereinbarungen können mehr verlangen." },
      { f: "Gelten die vier Tage auch für Minijobber?", a: "Die Frist gilt für Arbeit auf Abruf, unabhängig davon, ob es ein Minijob ist. Sind feste Arbeitszeiten vereinbart, ist sie nicht der Maßstab." },
      { f: "Darf der Chef den Dienstplan kurzfristig ändern?", a: "Das hängt von Vertrag, Tarif oder Betriebsvereinbarung und der Zumutbarkeit ab. Der Arbeitgeber entscheidet nach billigem Ermessen (§ 106 GewO). Bei unvorhersehbarem Ausfall ist eine kurzfristige Änderung eher gerechtfertigt." },
      { f: "Muss der Betriebsrat dem Dienstplan zustimmen?", a: "Gibt es einen Betriebsrat, hat er bei Beginn und Ende der täglichen Arbeitszeit und der Verteilung auf die Wochentage mitzubestimmen (§ 87 Abs. 1 Nr. 2 BetrVG)." },
    ],
    quellen: [
      { t: "§ 12 Teilzeit- und Befristungsgesetz (TzBfG)", url: "https://www.gesetze-im-internet.de/tzbfg/__12.html" },
      { t: "anwalt.de: Wie lange im Voraus muss der Dienstplan veröffentlicht werden?", url: "https://www.anwalt.de/rechtstipps/rechtliche-vorgaben-zur-dienstplanerstellung-wie-lange-im-voraus-muss-der-dienstplan-veroeffentlicht-werden-231599.html" },
      { t: "Wikipedia: Dienstplan", url: "https://de.wikipedia.org/wiki/Dienstplan" },
    ],
  },
  {
    slug: "pausen-dienstplan",
    titel: "Pausen im Dienstplan: 30 und 45 Minuten richtig planen | Betriebsfreund",
    beschreibung: "Pausen im Dienstplan nach § 4 ArbZG: 30 Minuten bei mehr als 6 bis 9 Stunden, 45 Minuten bei mehr als 9 Stunden, Aufteilung in 15 Minuten, Beispielrechnung und Jugendliche.",
    kicker: "Ratgeber Arbeitszeit",
    h1: "Pausen im Dienstplan: Wie lang, wann und wie eintragen?",
    lead: "Wer mehr als sechs bis zu neun Stunden arbeitet, braucht mindestens 30 Minuten Pause, ab mehr als neun Stunden sind es 45 Minuten (§ 4 ArbZG). So tragen Sie Pausen in den Dienstplan ein und rechnen sie richtig.",
    kurz: "Pausen",
    brotkrumen: "Pausen im Dienstplan",
    stand: "2026-12-29",
    abschnitte: [
      { h2: "Die Regel in einem Satz", text: [
        "Die Arbeit ist durch im Voraus feststehende Ruhepausen zu unterbrechen: mindestens <strong>30 Minuten</strong> bei einer Arbeitszeit von mehr als sechs bis zu neun Stunden und mindestens <strong>45 Minuten</strong> bei mehr als neun Stunden (§ 4 ArbZG).",
        "Die Pausen dürfen in Abschnitte von jeweils mindestens 15 Minuten aufgeteilt werden. Länger als sechs Stunden hintereinander darf niemand ohne Pause arbeiten.",
        "Es ist ein Überblick aus dem Arbeitszeitgesetz, keine Rechtsberatung. Tarifverträge können abweichen (§ 7 ArbZG)." ] },
      { h2: "So rechnen Sie es im Dienstplan", beispiel: { titel: "Beispiele", zeilen: [
        "Schicht 06:00 bis 12:00 Uhr, genau 6 Stunden Arbeitszeit: <strong>keine Pause vorgeschrieben</strong>.",
        "Schicht 14:00 bis 22:00 Uhr, 8 Stunden Anwesenheit: mindestens <strong>30 Minuten</strong> Pause, die Arbeitszeit beträgt dann höchstens 7,5 Stunden.",
        "Schicht 10:00 bis 20:30 Uhr, 10,5 Stunden Anwesenheit: Mit 30 Minuten Pause sind es 10 Stunden Arbeitszeit, das reicht nicht. Nötig sind <strong>45 Minuten</strong> (dann 9,75 Stunden Arbeitszeit)." ] },
        text: ["Die Pause zählt nicht zur Arbeitszeit. Rechnen Sie deshalb immer: Anwesenheit minus Pause ergibt die Arbeitszeit, und die entscheidet über die Pausenlänge."] },
      { h2: "Im Voraus feststehen heißt: in den Plan", text: [
        "Das Gesetz verlangt Pausen, die im Voraus feststehen. Tragen Sie die Pause deshalb mit Beginn und Ende oder zumindest als feste Dauer in den Dienstplan ein. „Machen wir irgendwann“ erfüllt das nicht.",
        "Wer wegen Betrieb keine Pause nehmen kann, darf sie nicht einfach streichen. Planen Sie mit einer Springerin oder verschieben Sie die Pause, statt sie auszulassen." ] },
      { h2: "Jugendliche haben andere Zeiten", text: [
        "Für Jugendliche gilt das Jugendarbeitsschutzgesetz: mindestens 30 Minuten bei mehr als viereinhalb bis zu sechs Stunden Arbeitszeit und 60 Minuten bei mehr als sechs Stunden (§ 11 JArbSchG). Prüfen Sie das vor dem Plan."] },
      { h2: "Die häufigsten Fehler", liste: [
        "<strong>Pause nur geplant, nicht genommen:</strong> Im Alltag fällt sie weg, der Plan sagt etwas anderes.",
        "<strong>Falsch gerechnet:</strong> Die Schicht dauert 10 Stunden, die Pause beträgt 30 Minuten, die Arbeitszeit liegt mit 9,5 Stunden über neun Stunden. Dann fehlen 15 Minuten.",
        "<strong>Zu spät:</strong> Die Pause liegt erst nach mehr als sechs Stunden Arbeit, die Regel sagt höchstens sechs Stunden am Stück.",
        "<strong>Zu kurze Stücke:</strong> Als Pause zählen nur Abschnitte ab 15 Minuten." ] },
      { h2: "Wie die App dabei hilft", text: [
        "In der Regelprüfung von Betriebsfreund sehen Sie, welche Schichten eine Pause brauchen und ob 30 oder 45 Minuten nötig sind. Es ist ein Hinweis, die Verantwortung für den Plan bleibt beim Arbeitgeber."] },
    ],
    fragen: [
      { f: "Wie lange ist die Pause bei einer 8-Stunden-Schicht?", a: "Mindestens 30 Minuten (§ 4 ArbZG). Ab mehr als neun Stunden Arbeitszeit sind es 45 Minuten." },
      { f: "Muss bei genau 6 Stunden Arbeit eine Pause sein?", a: "Nach dem Gesetz ist eine Pause erst bei mehr als sechs Stunden Arbeitszeit vorgeschrieben. Länger als sechs Stunden am Stück darf niemand ohne Pause arbeiten." },
      { f: "Darf die Pause aufgeteilt werden?", a: "Ja, in Abschnitte von jeweils mindestens 15 Minuten (§ 4 Satz 2 ArbZG)." },
      { f: "Zählt die Pause zur Arbeitszeit?", a: "Nein, die Ruhepause gehört nicht zur Arbeitszeit. Ob sie bezahlt wird, regeln Vertrag oder Tarif." },
    ],
    quellen: [
      { t: "§ 4 Arbeitszeitgesetz (ArbZG)", url: "https://www.gesetze-im-internet.de/arbzg/__4.html" },
      { t: "§ 11 Jugendarbeitsschutzgesetz (JArbSchG)", url: "https://www.gesetze-im-internet.de/jarbschg/__11.html" },
    ],
  },
];
